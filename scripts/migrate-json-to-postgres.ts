/**
 * MANUAL REVIEW & OPT-IN MIGRATION SCRIPT
 * Copies existing Render / local JSON store (`./data/*.json` + `./data/uploads/*`)
 * into the 17 normalized Supabase PostgreSQL tables + `public.upload_records` and Cloudflare R2
 * idempotently (`ON CONFLICT DO NOTHING` / conditional `admin_auth` claim).
 *
 * SAFETY:
 * - Does NOT delete or modify local `./data` files on Render.
 * - Requires explicit `--confirm` CLI flag AND `DATABASE_URL` to execute.
 * - Quarantines invalid or orphan legacy JSON rows via PostgreSQL SAVEPOINTs without aborting valid rows.
 *
 * Usage (after review & env setup):
 *   npx tsx scripts/migrate-json-to-postgres.ts --dry-run
 *   npx tsx scripts/migrate-json-to-postgres.ts --confirm
 */

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import type { PoolClient } from "pg";
import {
  APPOINTMENTS_FILE,
  AUDIT_FILE,
  AUTH_FILE,
  BLOG_COMMENTS_FILE,
  LEADS_FILE,
  NEWSLETTER_FILE,
  PORTAL_FILE,
  REVOKED_TOKENS_FILE,
  UPLOADS_DIR,
  inferUploadMimeType,
  matchesFileSignature,
  normalizeLead,
  readAuthState,
  readJsonArray,
  readPortalState,
  toIsoTimestamp,
  type AppointmentRecord,
  type AuditEntry,
  type StoredBlogComment,
  type StoredLead,
  type StoredSubscriber,
} from "../server/storage.js";
import { getPgPool, isDatabaseConfigured } from "../server/db.js";
import { getR2BucketName, getR2Client, isR2Configured } from "../server/r2.js";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIGRATION_UPLOAD_EXTS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".jpg",
  ".jpeg",
  ".png",
]);

interface QuarantineItem {
  table: string;
  id: string;
  reason: string;
}

function deterministicUuid(namespace: string, ...parts: Array<string | number>): string {
  const hash = crypto
    .createHash("sha256")
    .update(`${namespace}:${parts.map((p) => String(p)).join("|")}`)
    .digest();
  // Set RFC 4122 version 4 and variant bits cleanly
  hash[6] = (hash[6] & 0x0f) | 0x40;
  hash[8] = (hash[8] & 0x3f) | 0x80;
  const hex = hash.subarray(0, 16).toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

async function runWithSavepoint(
  client: PoolClient,
  spName: string,
  quarantined: QuarantineItem[],
  table: string,
  id: string,
  fn: () => Promise<void>
): Promise<boolean> {
  await client.query(`SAVEPOINT ${spName}`);
  try {
    await fn();
    await client.query(`RELEASE SAVEPOINT ${spName}`);
    return true;
  } catch (err) {
    await client.query(`ROLLBACK TO SAVEPOINT ${spName}`);
    await client.query(`RELEASE SAVEPOINT ${spName}`);
    quarantined.push({
      table,
      id,
      reason: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}

interface ColumnMeta {
  dataType: string;
  udtName: string;
  isNullable: boolean;
}

async function loadPublicColumnMeta(client: PoolClient): Promise<Map<string, ColumnMeta>> {
  const map = new Map<string, ColumnMeta>();
  try {
    const res = await client.query<{
      table_name: string;
      column_name: string;
      data_type: string;
      udt_name: string;
      is_nullable: string;
    }>(
      `SELECT table_name, column_name, data_type, udt_name, is_nullable
       FROM information_schema.columns
       WHERE table_schema = 'public'`
    );
    for (const r of res.rows) {
      map.set(`${r.table_name}.${r.column_name}`, {
        dataType: String(r.data_type).toLowerCase(),
        udtName: String(r.udt_name).toLowerCase(),
        isNullable: String(r.is_nullable).toUpperCase() === "YES",
      });
    }
  } catch {
    // Non-fatal fallback
  }
  return map;
}

function formatDateValue(
  colMeta: Map<string, ColumnMeta>,
  table: string,
  col: string,
  rawValue: string
): string | null {
  const trimmed = String(rawValue ?? "").trim();
  const meta = colMeta.get(`${table}.${col}`);
  if (!trimmed) {
    return meta && meta.dataType === "date" && meta.isNullable ? null : "";
  }
  if (meta && meta.dataType === "date") {
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return trimmed.slice(0, 10);
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
    return meta.isNullable ? null : trimmed;
  }
  return trimmed;
}

async function main(): Promise<void> {
  const args = new Set(process.argv.slice(2));
  const isDryRun = args.has("--dry-run") || !args.has("--confirm");

  console.log("=== PTS JSON-to-Supabase/R2 Normalized Migration Tool ===");
  console.log(`Mode: ${isDryRun ? "DRY RUN (no DB or R2 writes)" : "CONFIRMED LIVE COPY"}`);

  const [leadsRaw, subscribers, appointments, comments, auditLogs, authState, portalState, revoked] =
    await Promise.all([
      readJsonArray<StoredLead>(LEADS_FILE),
      readJsonArray<StoredSubscriber>(NEWSLETTER_FILE),
      readJsonArray<AppointmentRecord>(APPOINTMENTS_FILE),
      readJsonArray<StoredBlogComment>(BLOG_COMMENTS_FILE),
      readJsonArray<AuditEntry>(AUDIT_FILE),
      readAuthState(),
      readPortalState(),
      readJsonArray<{ jti: string; exp: number }>(REVOKED_TOKENS_FILE),
    ]);

  const uploadFiles = await fs.readdir(UPLOADS_DIR).catch(() => [] as string[]);
  const safeUploadFiles = uploadFiles.filter((name) =>
    /^[a-f0-9-]+-[a-zA-Z0-9._-]+$/.test(name)
  );

  let leadCommLogsCount = 0;
  let leadAiAnalysesCount = 0;
  for (const l of leadsRaw) {
    if (Array.isArray(l.commLog)) leadCommLogsCount += l.commLog.length;
    if (l.aiAnalysis) leadAiAnalysesCount += 1;
  }
  let milestonesCount = 0;
  let documentsCount = 0;
  let timelineCount = 0;
  for (const p of portalState.projects) {
    milestonesCount += Array.isArray(p.milestones) ? p.milestones.length : 0;
    documentsCount += Array.isArray(p.documents) ? p.documents.length : 0;
    timelineCount += Array.isArray(p.timeline) ? p.timeline.length : 0;
  }
  let ticketMessagesCount = 0;
  for (const t of portalState.tickets) {
    ticketMessagesCount += Array.isArray(t.messages) ? t.messages.length : 0;
  }

  console.log(
    JSON.stringify(
      {
        leads: leadsRaw.length,
        leadCommLogs: leadCommLogsCount,
        leadAiAnalyses: leadAiAnalysesCount,
        appointments: appointments.length,
        newsletterSubscribers: subscribers.length,
        blogComments: comments.length,
        auditLogs: auditLogs.length,
        adminClaimed: Boolean(authState.adminHash && authState.adminSalt),
        clients: authState.clients.length,
        projects: portalState.projects.length,
        projectMilestones: milestonesCount,
        projectDocuments: documentsCount,
        projectTimelineEntries: timelineCount,
        tickets: portalState.tickets.length,
        ticketMessages: ticketMessagesCount,
        clientNotifications: portalState.notifications.length,
        revokedTokens: revoked.length,
        uploadFiles: safeUploadFiles.length,
      },
      null,
      2
    )
  );

  if (isDryRun) {
    console.log("Dry run complete. Re-run with `--confirm` only when DATABASE_URL is ready.");
    return;
  }

  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL must be configured before running with --confirm.");
  }

  const pool = getPgPool();
  const client = await pool.connect();
  const quarantined: QuarantineItem[] = [];

  try {
    await client.query("BEGIN");
    const colMeta = await loadPublicColumnMeta(client);
    const aiServicesType = colMeta.get("lead_ai_analyses.recommended_services")?.udtName;
    const useJsonbForServices = aiServicesType === "jsonb" || aiServicesType === "json";
    let spCounter = 0;
    const nextSp = () => `sp_${++spCounter}`;

    for (const rawLead of leadsRaw) {
      if (!rawLead?.id || !rawLead?.email || !rawLead?.name) {
        quarantined.push({
          table: "leads",
          id: String(rawLead?.id || "missing-id"),
          reason: "Missing required lead id, name, or email",
        });
        continue;
      }
      const lead = normalizeLead(rawLead);
      const inserted = await runWithSavepoint(client, nextSp(), quarantined, "leads", lead.id, async () => {
        await client.query(
          `INSERT INTO public.leads (
            id, type, name, email, phone, company, service, budget_range, preferred_date,
            message, source, meta, received_at, status, priority, assignee, follow_up_date,
            internal_notes, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9,
            $10, $11, $12::jsonb, $13, $14, $15, $16, $17,
            $18, $19
          ) ON CONFLICT (id) DO NOTHING`,
          [
            lead.id,
            lead.type,
            lead.name,
            lead.email,
            lead.phone,
            lead.company,
            lead.service,
            lead.budgetRange,
            formatDateValue(colMeta, "leads", "preferred_date", lead.preferredDate),
            lead.message,
            lead.source,
            lead.meta ? JSON.stringify(lead.meta) : null,
            toIsoTimestamp(lead.receivedAt) || new Date().toISOString(),
            lead.status,
            lead.priority,
            lead.assignee,
            formatDateValue(colMeta, "leads", "follow_up_date", lead.followUpDate),
            lead.internalNotes,
            toIsoTimestamp(lead.updatedAt) || new Date().toISOString(),
          ]
        );
      });
      if (!inserted) continue;

      for (let i = 0; i < (lead.commLog || []).length; i++) {
        const entry = lead.commLog[i];
        const entryId =
          entry.id && entry.id.trim()
            ? entry.id.trim()
            : deterministicUuid("lead_comm_logs", lead.id, i, entry.createdAt || "", entry.content || "");
        await runWithSavepoint(client, nextSp(), quarantined, "lead_comm_logs", entryId, async () => {
          await client.query(
            `INSERT INTO public.lead_comm_logs (id, lead_id, author, channel, content, created_at)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (id) DO NOTHING`,
            [
              entryId,
              lead.id,
              entry.author || "PTS Desk",
              entry.channel || "note",
              entry.content || "",
              toIsoTimestamp(entry.createdAt) || lead.receivedAt,
            ]
          );
        });
      }

      if (lead.aiAnalysis) {
        const ai = lead.aiAnalysis;
        await runWithSavepoint(client, nextSp(), quarantined, "lead_ai_analyses", lead.id, async () => {
          if (useJsonbForServices) {
            await client.query(
              `INSERT INTO public.lead_ai_analyses (
                lead_id, suggested_priority, category_summary, recommended_services, suggested_reply, analyzed_at
              ) VALUES ($1, $2, $3, $4::jsonb, $5, $6)
              ON CONFLICT (lead_id) DO NOTHING`,
              [
                lead.id,
                ai.suggestedPriority || "medium",
                ai.categorySummary || "",
                JSON.stringify(ai.recommendedServices || []),
                ai.suggestedReply || "",
                toIsoTimestamp(ai.analyzedAt) || lead.updatedAt,
              ]
            );
          } else {
            await client.query(
              `INSERT INTO public.lead_ai_analyses (
                lead_id, suggested_priority, category_summary, recommended_services, suggested_reply, analyzed_at
              ) VALUES ($1, $2, $3, $4::text[], $5, $6)
              ON CONFLICT (lead_id) DO NOTHING`,
              [
                lead.id,
                ai.suggestedPriority || "medium",
                ai.categorySummary || "",
                ai.recommendedServices || [],
                ai.suggestedReply || "",
                toIsoTimestamp(ai.analyzedAt) || lead.updatedAt,
              ]
            );
          }
        });
      }
    }

    for (const appt of appointments) {
      if (!appt?.id || !appt?.bookingRef || !appt?.email) {
        quarantined.push({
          table: "appointments",
          id: String(appt?.id || "missing-id"),
          reason: "Missing required appointment id, bookingRef, or email",
        });
        continue;
      }
      await runWithSavepoint(client, nextSp(), quarantined, "appointments", appt.id, async () => {
        await client.query(
          `INSERT INTO public.appointments (
            id, booking_ref, date, time_slot, timezone, visitor_timezone, consultation_type,
            service, department, name, email, phone, company, message, status, assignee,
            meeting_notes, lead_id, created_at, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7,
            $8, $9, $10, $11, $12, $13, $14, $15, $16,
            $17, $18, $19, $20
          ) ON CONFLICT DO NOTHING`,
          [
            appt.id,
            appt.bookingRef,
            appt.date,
            appt.timeSlot,
            appt.timezone || "Asia/Kolkata",
            appt.visitorTimezone || "Asia/Kolkata",
            appt.consultationType || "video",
            appt.service || "General Consultation",
            appt.department || "General Inquiry",
            appt.name,
            appt.email.toLowerCase(),
            appt.phone,
            appt.company || "",
            appt.message || "",
            appt.status || "pending",
            appt.assignee || "",
            appt.meetingNotes || "",
            appt.leadId || null,
            toIsoTimestamp(appt.createdAt) || new Date().toISOString(),
            toIsoTimestamp(appt.updatedAt) || new Date().toISOString(),
          ]
        );
      });
    }

    for (const sub of subscribers) {
      if (!sub?.id || !sub?.email) {
        quarantined.push({
          table: "newsletter_subscribers",
          id: String(sub?.id || "missing-id"),
          reason: "Missing subscriber id or email",
        });
        continue;
      }
      await runWithSavepoint(client, nextSp(), quarantined, "newsletter_subscribers", sub.id, async () => {
        await client.query(
          `INSERT INTO public.newsletter_subscribers (id, email, source, subscribed_at)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT DO NOTHING`,
          [
            sub.id,
            sub.email.toLowerCase(),
            sub.source || "footer",
            toIsoTimestamp(sub.subscribedAt) || new Date().toISOString(),
          ]
        );
      });
    }

    for (const comment of comments) {
      if (!comment?.id || !comment?.slug || !comment?.comment) {
        quarantined.push({
          table: "blog_comments",
          id: String(comment?.id || "missing-id"),
          reason: "Missing blog comment id, slug, or body",
        });
        continue;
      }
      await runWithSavepoint(client, nextSp(), quarantined, "blog_comments", comment.id, async () => {
        await client.query(
          `INSERT INTO public.blog_comments (id, slug, name, email, comment, created_at)
           VALUES ($1, $2, $3, $4, $5, $6)
           ON CONFLICT (id) DO NOTHING`,
          [
            comment.id,
            comment.slug,
            comment.name,
            comment.email.toLowerCase(),
            comment.comment,
            toIsoTimestamp(comment.createdAt) || new Date().toISOString(),
          ]
        );
      });
    }

    if (authState.adminSalt && authState.adminHash) {
      await runWithSavepoint(client, nextSp(), quarantined, "admin_auth", "pts-admin", async () => {
        await client.query(
          `INSERT INTO public.admin_auth (id, admin_salt, admin_hash, admin_claimed_at)
           VALUES ('pts-admin', $1, $2, $3)
           ON CONFLICT (id) DO UPDATE
             SET admin_salt = EXCLUDED.admin_salt,
                 admin_hash = EXCLUDED.admin_hash,
                 admin_claimed_at = EXCLUDED.admin_claimed_at
             WHERE public.admin_auth.admin_salt IS NULL
               AND public.admin_auth.admin_hash IS NULL`,
          [
            authState.adminSalt,
            authState.adminHash,
            toIsoTimestamp(authState.adminClaimedAt) || new Date().toISOString(),
          ]
        );
      });
    }

    for (const acc of authState.clients) {
      if (!acc?.id || !acc?.email || !acc?.passcodeHash || !acc?.passcodeSalt) {
        quarantined.push({
          table: "clients",
          id: String(acc?.id || "missing-id"),
          reason: "Missing required client credentials or email",
        });
        continue;
      }
      await runWithSavepoint(client, nextSp(), quarantined, "clients", acc.id, async () => {
        await client.query(
          `INSERT INTO public.clients (
            id, name, company, email, phone, passcode_salt, passcode_hash, active, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
          ON CONFLICT DO NOTHING`,
          [
            acc.id,
            acc.name,
            acc.company,
            acc.email.toLowerCase(),
            acc.phone || "",
            acc.passcodeSalt,
            acc.passcodeHash,
            acc.active !== false,
            toIsoTimestamp(acc.createdAt) || new Date().toISOString(),
          ]
        );
      });
    }

    for (const proj of portalState.projects) {
      if (!proj?.id || !proj?.clientId || !proj?.title) {
        quarantined.push({
          table: "projects",
          id: String(proj?.id || "missing-id"),
          reason: "Missing project id, clientId, or title",
        });
        continue;
      }
      const projOk = await runWithSavepoint(client, nextSp(), quarantined, "projects", proj.id, async () => {
        await client.query(
          `INSERT INTO public.projects (
            id, client_id, title, service_category, status, progress, lead_name,
            start_date, target_date, summary, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
          ON CONFLICT (id) DO NOTHING`,
          [
            proj.id,
            proj.clientId,
            proj.title,
            proj.serviceCategory || "General Consulting",
            proj.status || "onboarding",
            Number(proj.progress ?? 15),
            proj.leadName || "Rahul Pawar",
            formatDateValue(colMeta, "projects", "start_date", proj.startDate || ""),
            formatDateValue(colMeta, "projects", "target_date", proj.targetDate || ""),
            proj.summary || "",
            toIsoTimestamp(proj.updatedAt) || new Date().toISOString(),
          ]
        );
      });
      if (!projOk) continue;

      const milestones = Array.isArray(proj.milestones) ? proj.milestones : [];
      for (let idx = 0; idx < milestones.length; idx++) {
        const m = milestones[idx];
        const mId =
          m.id && m.id.trim()
            ? m.id.trim()
            : deterministicUuid("project_milestones", proj.id, idx, m.title || "");
        await runWithSavepoint(client, nextSp(), quarantined, "project_milestones", mId, async () => {
          await client.query(
            `INSERT INTO public.project_milestones (id, project_id, title, due_date, status, sort_order)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (id) DO NOTHING`,
            [
              mId,
              proj.id,
              m.title || "Milestone",
              formatDateValue(colMeta, "project_milestones", "due_date", m.dueDate || ""),
              m.status || "planned",
              idx,
            ]
          );
        });
      }

      const documents = Array.isArray(proj.documents) ? proj.documents : [];
      for (let idx = 0; idx < documents.length; idx++) {
        const d = documents[idx];
        const dId =
          d.id && d.id.trim()
            ? d.id.trim()
            : deterministicUuid("project_documents", proj.id, idx, d.title || "", d.url || "");
        await runWithSavepoint(client, nextSp(), quarantined, "project_documents", dId, async () => {
          await client.query(
            `INSERT INTO public.project_documents (id, project_id, title, type, url, added_at)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (id) DO NOTHING`,
            [
              dId,
              proj.id,
              d.title || "Document",
              d.type || "deliverable",
              d.url || "/",
              toIsoTimestamp(d.addedAt) || toIsoTimestamp(proj.updatedAt) || new Date().toISOString(),
            ]
          );
        });
      }

      const timeline = Array.isArray(proj.timeline) ? proj.timeline : [];
      for (let idx = 0; idx < timeline.length; idx++) {
        const t = timeline[idx];
        const tId =
          t.id && t.id.trim()
            ? t.id.trim()
            : deterministicUuid("project_timeline_entries", proj.id, idx, t.createdAt || "", t.message || "");
        await runWithSavepoint(client, nextSp(), quarantined, "project_timeline_entries", tId, async () => {
          await client.query(
            `INSERT INTO public.project_timeline_entries (
              id, project_id, author_role, author_name, kind, message, created_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7)
            ON CONFLICT (id) DO NOTHING`,
            [
              tId,
              proj.id,
              t.authorRole || "pts_team",
              t.authorName || "PTS Delivery Team",
              t.kind || "update",
              t.message || "",
              toIsoTimestamp(t.createdAt) || toIsoTimestamp(proj.updatedAt) || new Date().toISOString(),
            ]
          );
        });
      }
    }

    for (const ticket of portalState.tickets) {
      if (!ticket?.id || !ticket?.clientId || !ticket?.subject) {
        quarantined.push({
          table: "tickets",
          id: String(ticket?.id || "missing-id"),
          reason: "Missing ticket id, clientId, or subject",
        });
        continue;
      }
      const tickOk = await runWithSavepoint(client, nextSp(), quarantined, "tickets", ticket.id, async () => {
        await client.query(
          `INSERT INTO public.tickets (
            id, client_id, project_id, subject, priority, status, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          ON CONFLICT (id) DO NOTHING`,
          [
            ticket.id,
            ticket.clientId,
            ticket.projectId && ticket.projectId.trim() ? ticket.projectId.trim() : null,
            ticket.subject,
            ticket.priority || "normal",
            ticket.status || "open",
            toIsoTimestamp(ticket.createdAt) || new Date().toISOString(),
            toIsoTimestamp(ticket.updatedAt) || new Date().toISOString(),
          ]
        );
      });
      if (!tickOk) continue;

      const messages = Array.isArray(ticket.messages) ? ticket.messages : [];
      for (let idx = 0; idx < messages.length; idx++) {
        const msg = messages[idx];
        const msgId =
          msg.id && msg.id.trim()
            ? msg.id.trim()
            : deterministicUuid("ticket_messages", ticket.id, idx, msg.createdAt || "", msg.message || "");
        await runWithSavepoint(client, nextSp(), quarantined, "ticket_messages", msgId, async () => {
          await client.query(
            `INSERT INTO public.ticket_messages (
              id, ticket_id, sender_role, sender_name, message, created_at
            ) VALUES ($1, $2, $3, $4, $5, $6)
            ON CONFLICT (id) DO NOTHING`,
            [
              msgId,
              ticket.id,
              msg.senderRole || "client",
              msg.senderName || "Client",
              msg.message || "",
              toIsoTimestamp(msg.createdAt) || toIsoTimestamp(ticket.createdAt) || new Date().toISOString(),
            ]
          );
        });
      }
    }

    for (const notif of portalState.notifications) {
      if (!notif?.id || !notif?.clientId) {
        quarantined.push({
          table: "client_notifications",
          id: String(notif?.id || "missing-id"),
          reason: "Missing notification id or clientId",
        });
        continue;
      }
      await runWithSavepoint(client, nextSp(), quarantined, "client_notifications", notif.id, async () => {
        await client.query(
          `INSERT INTO public.client_notifications (id, client_id, title, detail, created_at)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (id) DO NOTHING`,
          [
            notif.id,
            notif.clientId,
            notif.title || "Update",
            notif.detail || "",
            toIsoTimestamp(notif.createdAt) || new Date().toISOString(),
          ]
        );
      });
    }

    for (const log of auditLogs) {
      if (!log?.id) continue;
      await runWithSavepoint(client, nextSp(), quarantined, "audit_logs", log.id, async () => {
        await client.query(
          `INSERT INTO public.audit_logs (
            id, timestamp, actor_role, actor_label, action, target_type, target_id, detail
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          ON CONFLICT (id) DO NOTHING`,
          [
            log.id,
            toIsoTimestamp(log.timestamp) || new Date().toISOString(),
            log.actorRole || "public",
            log.actorLabel || "",
            log.action || "unknown",
            log.targetType || "",
            log.targetId || "",
            log.detail || "",
          ]
        );
      });
    }

    const nowMs = Date.now();
    for (const tok of revoked) {
      if (tok.jti && tok.exp > nowMs) {
        await runWithSavepoint(client, nextSp(), quarantined, "revoked_tokens", tok.jti, async () => {
          await client.query(
            `INSERT INTO public.revoked_tokens (jti, exp) VALUES ($1, $2) ON CONFLICT (jti) DO NOTHING`,
            [tok.jti, tok.exp]
          );
        });
      }
    }

    await client.query("COMMIT");
    console.log("PostgreSQL migration step completed across all 17 normalized tables.");
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }

  if (safeUploadFiles.length > 0 && isR2Configured()) {
    const r2 = getR2Client();
    const bucket = getR2BucketName();
    let migratedUploads = 0;

    for (const storedName of safeUploadFiles) {
      const fullPath = path.join(UPLOADS_DIR, storedName);
      const ext = path.extname(storedName).toLowerCase();
      if (!ALLOWED_MIGRATION_UPLOAD_EXTS.has(ext)) {
        quarantined.push({
          table: "upload_records",
          id: storedName,
          reason: `Unsupported file extension: ${ext}`,
        });
        continue;
      }

      const buf = await fs.readFile(fullPath);
      if (buf.length <= 0 || buf.length > MAX_UPLOAD_BYTES) {
        quarantined.push({
          table: "upload_records",
          id: storedName,
          reason: `Invalid file size (${buf.length} bytes)`,
        });
        continue;
      }

      if (!matchesFileSignature(ext, buf)) {
        quarantined.push({
          table: "upload_records",
          id: storedName,
          reason: "File contents failed magic-byte signature verification",
        });
        continue;
      }

      const existing = await pool.query<{ status: string }>(
        `SELECT status FROM public.upload_records WHERE stored_name = $1 LIMIT 1`,
        [storedName]
      );
      if (existing.rows[0]?.status === "verified") {
        continue;
      }

      const mime = inferUploadMimeType(ext);
      const objectKey = `uploads/${storedName}`;
      await r2.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: objectKey,
          Body: buf,
          ContentType: mime,
        })
      );
      const originalFileName = storedName.replace(/^[a-f0-9-]+-/, "");
      await pool.query(
        `INSERT INTO public.upload_records (
          stored_name, kind, original_file_name, mime_type, object_key, size_bytes,
          storage_provider, status, created_at, verified_at
        ) VALUES ($1, 'resume', $2, $3, $4, $5, 'r2', 'verified', NOW(), NOW())
        ON CONFLICT (stored_name) DO UPDATE
          SET object_key = EXCLUDED.object_key,
              size_bytes = EXCLUDED.size_bytes,
              storage_provider = 'r2',
              status = 'verified',
              verified_at = NOW()`,
        [storedName, originalFileName, mime, objectKey, buf.length]
      );
      migratedUploads += 1;
    }
    console.log(
      `Uploaded ${migratedUploads} verified file(s) to R2 and registered in upload_records.`
    );
  } else if (safeUploadFiles.length > 0) {
    console.log("Skipped R2 upload copy because R2_* environment variables are not set.");
  }

  if (quarantined.length > 0) {
    console.warn(`Quarantined ${quarantined.length} invalid or orphan legacy record(s):`);
    console.warn(JSON.stringify(quarantined, null, 2));
  }

  await pool.end();
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
