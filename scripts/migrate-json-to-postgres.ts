/**
 * MANUAL REVIEW & OPT-IN MIGRATION SCRIPT
 * Copies existing Render / local JSON store (`./data/*.json` + `./data/uploads/*`)
 * into Supabase PostgreSQL and Cloudflare R2 idempotently (`ON CONFLICT DO NOTHING`).
 *
 * SAFETY:
 * - Does NOT delete or modify local `./data` files on Render.
 * - Requires explicit `--confirm` CLI flag AND `DATABASE_URL` to execute.
 * - Do NOT run until `supabase/migrations/0001_pts_initial_schema.sql` has been applied.
 *
 * Usage (after review & env setup):
 *   npx tsx scripts/migrate-json-to-postgres.ts --dry-run
 *   npx tsx scripts/migrate-json-to-postgres.ts --confirm
 */

import fs from "node:fs/promises";
import path from "node:path";
import { PutObjectCommand } from "@aws-sdk/client-s3";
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
  readAuthState,
  readJsonArray,
  readPortalState,
  type AppointmentRecord,
  type AuditEntry,
  type StoredBlogComment,
  type StoredLead,
  type StoredSubscriber,
  normalizeLead,
} from "../server/storage.js";
import { getPgPool, isDatabaseConfigured } from "../server/db.js";
import { getR2BucketName, getR2Client, isR2Configured } from "../server/r2.js";

function inferContentType(ext: string): string {
  switch (ext.toLowerCase()) {
    case ".pdf":
      return "application/pdf";
    case ".doc":
      return "application/msword";
    case ".docx":
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    default:
      return "application/octet-stream";
  }
}

async function main(): Promise<void> {
  const args = new Set(process.argv.slice(2));
  const isDryRun = args.has("--dry-run") || !args.has("--confirm");

  console.log("=== PTS JSON-to-Supabase/R2 Migration Tool ===");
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
  const safeUploadFiles = uploadFiles.filter((name) => /^[a-f0-9-]+-[a-zA-Z0-9._-]+$/.test(name));

  console.log(
    JSON.stringify(
      {
        leads: leadsRaw.length,
        appointments: appointments.length,
        subscribers: subscribers.length,
        blogComments: comments.length,
        auditLogs: auditLogs.length,
        adminClaimed: Boolean(authState.adminHash && authState.adminSalt),
        clients: authState.clients.length,
        projects: portalState.projects.length,
        tickets: portalState.tickets.length,
        notifications: portalState.notifications.length,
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

  try {
    await client.query("BEGIN");

    for (const rawLead of leadsRaw) {
      const lead = normalizeLead(rawLead);
      await client.query(
        `INSERT INTO public.leads (
          id, type, name, email, phone, company, service, budget_range, preferred_date,
          message, source, meta, received_at, status, priority, assignee, follow_up_date,
          internal_notes, comm_log, ai_analysis, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9,
          $10, $11, $12::jsonb, $13, $14, $15, $16, $17,
          $18, $19::jsonb, $20::jsonb, $21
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
          lead.preferredDate,
          lead.message,
          lead.source,
          lead.meta ? JSON.stringify(lead.meta) : null,
          lead.receivedAt,
          lead.status,
          lead.priority,
          lead.assignee,
          lead.followUpDate,
          lead.internalNotes,
          JSON.stringify(lead.commLog),
          lead.aiAnalysis ? JSON.stringify(lead.aiAnalysis) : null,
          lead.updatedAt,
        ]
      );
    }

    for (const appt of appointments) {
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
          appt.timezone,
          appt.visitorTimezone,
          appt.consultationType,
          appt.service,
          appt.department,
          appt.name,
          appt.email,
          appt.phone,
          appt.company,
          appt.message,
          appt.status,
          appt.assignee,
          appt.meetingNotes,
          appt.leadId || null,
          appt.createdAt,
          appt.updatedAt,
        ]
      );
    }

    for (const sub of subscribers) {
      await client.query(
        `INSERT INTO public.newsletter_subscribers (id, email, source, subscribed_at)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT DO NOTHING`,
        [sub.id, sub.email.toLowerCase(), sub.source, sub.subscribedAt]
      );
    }

    for (const comment of comments) {
      await client.query(
        `INSERT INTO public.blog_comments (id, slug, name, email, comment, created_at)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO NOTHING`,
        [comment.id, comment.slug, comment.name, comment.email.toLowerCase(), comment.comment, comment.createdAt]
      );
    }

    if (authState.adminSalt && authState.adminHash) {
      await client.query(
        `INSERT INTO public.admin_credentials (id, admin_salt, admin_hash, admin_claimed_at)
         VALUES ('pts-admin', $1, $2, $3)
         ON CONFLICT (id) DO NOTHING`,
        [authState.adminSalt, authState.adminHash, authState.adminClaimedAt || new Date().toISOString()]
      );
    }

    for (const acc of authState.clients) {
      await client.query(
        `INSERT INTO public.client_accounts (
          id, name, company, email, phone, passcode_salt, passcode_hash, active, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT DO NOTHING`,
        [
          acc.id,
          acc.name,
          acc.company,
          acc.email.toLowerCase(),
          acc.phone,
          acc.passcodeSalt,
          acc.passcodeHash,
          acc.active,
          acc.createdAt,
        ]
      );
    }

    for (const proj of portalState.projects) {
      await client.query(
        `INSERT INTO public.client_projects (
          id, client_id, title, service_category, status, progress, lead_name,
          start_date, target_date, summary, milestones, documents, timeline, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12::jsonb, $13::jsonb, $14)
        ON CONFLICT (id) DO NOTHING`,
        [
          proj.id,
          proj.clientId,
          proj.title,
          proj.serviceCategory,
          proj.status,
          proj.progress,
          proj.leadName,
          proj.startDate,
          proj.targetDate,
          proj.summary,
          JSON.stringify(proj.milestones || []),
          JSON.stringify(proj.documents || []),
          JSON.stringify(proj.timeline || []),
          proj.updatedAt,
        ]
      );
    }

    for (const ticket of portalState.tickets) {
      await client.query(
        `INSERT INTO public.client_tickets (
          id, client_id, project_id, subject, priority, status, created_at, updated_at, messages
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)
        ON CONFLICT (id) DO NOTHING`,
        [
          ticket.id,
          ticket.clientId,
          ticket.projectId,
          ticket.subject,
          ticket.priority,
          ticket.status,
          ticket.createdAt,
          ticket.updatedAt,
          JSON.stringify(ticket.messages || []),
        ]
      );
    }

    for (const notif of portalState.notifications) {
      await client.query(
        `INSERT INTO public.client_notifications (id, client_id, title, detail, created_at)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (id) DO NOTHING`,
        [notif.id, notif.clientId, notif.title, notif.detail, notif.createdAt]
      );
    }

    for (const log of auditLogs) {
      await client.query(
        `INSERT INTO public.audit_logs (id, timestamp, actor_role, actor_label, action, target_type, target_id, detail)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (id) DO NOTHING`,
        [log.id, log.timestamp, log.actorRole, log.actorLabel, log.action, log.targetType, log.targetId, log.detail]
      );
    }

    const nowMs = Date.now();
    for (const tok of revoked) {
      if (tok.jti && tok.exp > nowMs) {
        await client.query(
          `INSERT INTO public.revoked_tokens (jti, exp) VALUES ($1, $2) ON CONFLICT (jti) DO NOTHING`,
          [tok.jti, tok.exp]
        );
      }
    }

    await client.query("COMMIT");
    console.log("PostgreSQL migration step completed.");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }

  if (safeUploadFiles.length > 0 && isR2Configured()) {
    const r2 = getR2Client();
    const bucket = getR2BucketName();
    for (const storedName of safeUploadFiles) {
      const fullPath = path.join(UPLOADS_DIR, storedName);
      const buf = await fs.readFile(fullPath);
      const ext = path.extname(storedName);
      const mime = inferContentType(ext);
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
        ON CONFLICT (stored_name) DO NOTHING`,
        [storedName, originalFileName, mime, objectKey, buf.length]
      );
    }
    console.log(`Uploaded ${safeUploadFiles.length} file(s) to R2 and registered in upload_records.`);
  } else if (safeUploadFiles.length > 0) {
    console.log("Skipped R2 upload copy because R2_* environment variables are not set.");
  }

  await pool.end();
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
