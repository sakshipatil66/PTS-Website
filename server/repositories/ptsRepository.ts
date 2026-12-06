import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { PoolClient } from "pg";
import { isDatabaseConfigured, pgQuery, withPgTransaction } from "../db.js";
import { isR2Configured } from "../r2.js";
import {
  APPOINTMENTS_FILE,
  AUDIT_FILE,
  AUTH_FILE,
  BLOG_COMMENTS_FILE,
  LEADS_FILE,
  NEWSLETTER_FILE,
  PORTAL_FILE,
  UPLOADS_DIR,
  appendAuditEntry,
  enqueueWrite,
  getStoragePersistenceMode,
  normalizeAppointmentSlot,
  normalizeLead,
  readAuthState,
  readJsonArray,
  readPortalState,
  revokeSessionToken,
  toDateString,
  toIsoTimestamp,
  writeJsonFile,
  type AppointmentRecord,
  type AuditEntry,
  type ClientAccount,
  type ClientNotification,
  type ClientProject,
  type ClientTicket,
  type LeadAiAnalysis,
  type LeadNoteEntry,
  type LeadPriority,
  type LeadStatus,
  type NormalizedLead,
  type PortalState,
  type ProjectDocument,
  type ProjectMilestone,
  type ProjectTimelineEntry,
  type StoredBlogComment,
  type StoredLead,
  type StoredSubscriber,
  type TicketMessage,
} from "../storage.js";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const STORED_NAME_REGEX = /^[a-f0-9-]+-[a-zA-Z0-9._-]+$/;

export interface UploadRecordEntry {
  storedName: string;
  kind: "resume" | "salary_slip";
  originalFileName: string;
  mimeType: string;
  objectKey: string;
  sizeBytes: number;
  storageProvider: "r2" | "local";
  status: "pending" | "verified";
  createdAt: string;
  verifiedAt?: string;
}

export interface ProjectPatchInput {
  status?: ClientProject["status"];
  progress?: number;
  summary?: string;
  targetDate?: string;
  milestoneTitle?: string;
  milestoneDueDate?: string;
  milestoneStatus?: ProjectMilestone["status"];
  toggleMilestoneId?: string;
  nextMilestoneStatus?: ProjectMilestone["status"];
  documentTitle?: string;
  documentType?: ProjectDocument["type"];
  documentUrl?: string;
  removeDocumentId?: string;
}

export function getRepositoryPersistenceInfo(): {
  dbConfigured: boolean;
  r2Configured: boolean;
  isEphemeralServerless: boolean;
  storageMode: "postgres-r2" | "postgres" | "serverless-tmp" | "filesystem";
  rateLimitMode: "postgres" | "memory";
} {
  const dbConfigured = isDatabaseConfigured();
  const r2Configured = isR2Configured();
  const fsMode = getStoragePersistenceMode();
  const storageMode = dbConfigured
    ? r2Configured
      ? "postgres-r2"
      : "postgres"
    : fsMode.isEphemeralServerless
    ? "serverless-tmp"
    : "filesystem";

  return {
    dbConfigured,
    r2Configured,
    isEphemeralServerless: !dbConfigured && fsMode.isEphemeralServerless,
    storageMode,
    rateLimitMode: dbConfigured ? "postgres" : "memory",
  };
}

// ============================================================================
// SCHEMA METADATA HELPERS (SAFE COMPATIBILITY FOR DATE & ARRAY/JSONB COLUMNS)
// ============================================================================
interface ColumnSchemaMeta {
  dataType: string;
  udtName: string;
  isNullable: boolean;
}

let cachedColumnMetaPromise: Promise<Map<string, ColumnSchemaMeta>> | null = null;

async function getPublicColumnMetaMap(): Promise<Map<string, ColumnSchemaMeta>> {
  if (!isDatabaseConfigured()) return new Map();
  if (!cachedColumnMetaPromise) {
    cachedColumnMetaPromise = pgQuery<{
      table_name: string;
      column_name: string;
      data_type: string;
      udt_name: string;
      is_nullable: string;
    }>(
      `SELECT table_name, column_name, data_type, udt_name, is_nullable
       FROM information_schema.columns
       WHERE table_schema = 'public'`
    )
      .then((res) => {
        const map = new Map<string, ColumnSchemaMeta>();
        for (const r of res.rows) {
          map.set(`${r.table_name}.${r.column_name}`, {
            dataType: String(r.data_type).toLowerCase(),
            udtName: String(r.udt_name).toLowerCase(),
            isNullable: String(r.is_nullable).toUpperCase() === "YES",
          });
        }
        return map;
      })
      .catch(() => {
        cachedColumnMetaPromise = null;
        return new Map<string, ColumnSchemaMeta>();
      });
  }
  return cachedColumnMetaPromise;
}

async function formatDateFieldForColumn(
  tableName: string,
  columnName: string,
  rawValue: string
): Promise<string | null> {
  const trimmed = rawValue.trim();
  const metaMap = await getPublicColumnMetaMap();
  const meta = metaMap.get(`${tableName}.${columnName}`);
  if (!trimmed) {
    if (meta && meta.dataType === "date" && meta.isNullable) {
      return null;
    }
    return "";
  }
  if (meta && meta.dataType === "date") {
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      return trimmed.slice(0, 10);
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
    return meta.isNullable ? null : trimmed;
  }
  return trimmed;
}

async function getRecommendedServicesColumnType(): Promise<"jsonb" | "text_array"> {
  const metaMap = await getPublicColumnMetaMap();
  const meta = metaMap.get("lead_ai_analyses.recommended_services");
  if (meta && (meta.udtName === "jsonb" || meta.udtName === "json")) {
    return "jsonb";
  }
  return "text_array";
}

// ============================================================================
// ROW MAPPERS
// ============================================================================
function mapPgLeadCommLogRow(row: Record<string, unknown>): LeadNoteEntry {
  return {
    id: String(row.id),
    author: String(row.author ?? "PTS Desk"),
    channel: (row.channel as LeadNoteEntry["channel"]) || "note",
    content: String(row.content ?? ""),
    createdAt: toIsoTimestamp(row.created_at),
  };
}

function mapPgLeadAiAnalysisRow(row: Record<string, unknown>): LeadAiAnalysis {
  let recommendedServices: string[] = [];
  if (Array.isArray(row.recommended_services)) {
    recommendedServices = row.recommended_services.map(String);
  } else if (typeof row.recommended_services === "string") {
    try {
      const parsed = JSON.parse(row.recommended_services);
      if (Array.isArray(parsed)) {
        recommendedServices = parsed.map(String);
      }
    } catch {
      recommendedServices = row.recommended_services
        ? row.recommended_services.split(",").map((s) => s.trim()).filter(Boolean)
        : [];
    }
  }
  return {
    suggestedPriority: (row.suggested_priority as LeadPriority) || "medium",
    categorySummary: String(row.category_summary ?? ""),
    recommendedServices,
    suggestedReply: String(row.suggested_reply ?? ""),
    analyzedAt: toIsoTimestamp(row.analyzed_at),
  };
}

function mapPgLeadRow(
  row: Record<string, unknown>,
  commLog: LeadNoteEntry[] = [],
  aiAnalysis?: LeadAiAnalysis
): NormalizedLead {
  let parsedMeta: StoredLead["meta"] | undefined;
  if (row.meta && typeof row.meta === "object" && !Array.isArray(row.meta)) {
    parsedMeta = row.meta as StoredLead["meta"];
  }
  return normalizeLead({
    id: String(row.id),
    type: row.type as StoredLead["type"],
    name: String(row.name),
    email: String(row.email),
    phone: String(row.phone ?? ""),
    company: String(row.company ?? ""),
    service: String(row.service ?? ""),
    budgetRange: String(row.budget_range ?? ""),
    preferredDate: toDateString(row.preferred_date),
    message: String(row.message ?? ""),
    source: String(row.source ?? "website"),
    meta: parsedMeta,
    receivedAt: toIsoTimestamp(row.received_at),
    status: row.status as LeadStatus,
    priority: row.priority as LeadPriority,
    assignee: String(row.assignee ?? ""),
    followUpDate: toDateString(row.follow_up_date),
    internalNotes: String(row.internal_notes ?? ""),
    commLog,
    aiAnalysis,
    updatedAt: toIsoTimestamp(row.updated_at),
  });
}

function mapPgAppointmentRow(row: Record<string, unknown>): AppointmentRecord {
  return {
    id: String(row.id),
    bookingRef: String(row.booking_ref),
    date: toDateString(row.date),
    timeSlot: String(row.time_slot),
    timezone: String(row.timezone ?? "Asia/Kolkata"),
    visitorTimezone: String(row.visitor_timezone ?? "Asia/Kolkata"),
    consultationType: row.consultation_type as AppointmentRecord["consultationType"],
    service: String(row.service),
    department: String(row.department ?? "General Inquiry"),
    name: String(row.name),
    email: String(row.email),
    phone: String(row.phone),
    company: String(row.company ?? ""),
    message: String(row.message ?? ""),
    status: row.status as AppointmentRecord["status"],
    assignee: String(row.assignee ?? ""),
    meetingNotes: String(row.meeting_notes ?? ""),
    leadId: row.lead_id ? String(row.lead_id) : undefined,
    createdAt: toIsoTimestamp(row.created_at),
    updatedAt: toIsoTimestamp(row.updated_at),
  };
}

function mapPgClientRow(row: Record<string, unknown>): ClientAccount {
  return {
    id: String(row.id),
    name: String(row.name),
    company: String(row.company),
    email: String(row.email),
    phone: String(row.phone ?? ""),
    passcodeSalt: String(row.passcode_salt),
    passcodeHash: String(row.passcode_hash),
    active: Boolean(row.active),
    createdAt: toIsoTimestamp(row.created_at),
  };
}

function mapPgProjectMilestoneRow(row: Record<string, unknown>): ProjectMilestone {
  return {
    id: String(row.id),
    title: String(row.title),
    dueDate: toDateString(row.due_date),
    status: (row.status as ProjectMilestone["status"]) || "planned",
  };
}

function mapPgProjectDocumentRow(row: Record<string, unknown>): ProjectDocument {
  return {
    id: String(row.id),
    title: String(row.title),
    type: (row.type as ProjectDocument["type"]) || "deliverable",
    url: String(row.url),
    addedAt: toIsoTimestamp(row.added_at),
  };
}

function mapPgProjectTimelineRow(row: Record<string, unknown>): ProjectTimelineEntry {
  return {
    id: String(row.id),
    authorRole: (row.author_role as ProjectTimelineEntry["authorRole"]) || "pts_team",
    authorName: String(row.author_name ?? "PTS Team"),
    kind: (row.kind as ProjectTimelineEntry["kind"]) || "update",
    message: String(row.message ?? ""),
    createdAt: toIsoTimestamp(row.created_at),
  };
}

function mapPgProjectRow(
  row: Record<string, unknown>,
  milestones: ProjectMilestone[] = [],
  documents: ProjectDocument[] = [],
  timeline: ProjectTimelineEntry[] = []
): ClientProject {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    title: String(row.title),
    serviceCategory: String(row.service_category),
    status: row.status as ClientProject["status"],
    progress: Number(row.progress ?? 0),
    leadName: String(row.lead_name ?? "Rahul Pawar"),
    startDate: toDateString(row.start_date),
    targetDate: toDateString(row.target_date),
    summary: String(row.summary ?? ""),
    milestones,
    documents,
    timeline,
    updatedAt: toIsoTimestamp(row.updated_at),
  };
}

function mapPgTicketMessageRow(row: Record<string, unknown>): TicketMessage {
  return {
    id: String(row.id),
    senderRole: (row.sender_role as TicketMessage["senderRole"]) || "client",
    senderName: String(row.sender_name ?? ""),
    message: String(row.message ?? ""),
    createdAt: toIsoTimestamp(row.created_at),
  };
}

function mapPgTicketRow(
  row: Record<string, unknown>,
  messages: TicketMessage[] = []
): ClientTicket {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    projectId: row.project_id ? String(row.project_id) : "",
    subject: String(row.subject),
    priority: row.priority as ClientTicket["priority"],
    status: row.status as ClientTicket["status"],
    createdAt: toIsoTimestamp(row.created_at),
    updatedAt: toIsoTimestamp(row.updated_at),
    messages,
  };
}

function mapPgNotificationRow(row: Record<string, unknown>): ClientNotification {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    title: String(row.title),
    detail: String(row.detail),
    createdAt: toIsoTimestamp(row.created_at),
  };
}

async function fetchProjectWithRelationsPg(
  client: PoolClient,
  projectId: string
): Promise<ClientProject | null> {
  const projRes = await client.query(
    `SELECT * FROM public.projects WHERE id = $1 LIMIT 1`,
    [projectId]
  );
  if (!projRes.rows[0]) return null;
  const [msRes, docRes, tlRes] = await Promise.all([
    client.query(
      `SELECT * FROM public.project_milestones WHERE project_id = $1 ORDER BY sort_order ASC, id ASC`,
      [projectId]
    ),
    client.query(
      `SELECT * FROM public.project_documents WHERE project_id = $1 ORDER BY added_at ASC`,
      [projectId]
    ),
    client.query(
      `SELECT * FROM public.project_timeline_entries WHERE project_id = $1 ORDER BY created_at DESC LIMIT 60`,
      [projectId]
    ),
  ]);
  return mapPgProjectRow(
    projRes.rows[0],
    msRes.rows.map(mapPgProjectMilestoneRow),
    docRes.rows.map(mapPgProjectDocumentRow),
    tlRes.rows.map(mapPgProjectTimelineRow)
  );
}

async function fetchProjectsGraphPg(clientId?: string): Promise<ClientProject[]> {
  const projRes = clientId
    ? await pgQuery(
        `SELECT * FROM public.projects WHERE client_id = $1 ORDER BY updated_at DESC`,
        [clientId]
      )
    : await pgQuery(`SELECT * FROM public.projects ORDER BY updated_at DESC`);

  if (projRes.rows.length === 0) return [];
  const projectIds = projRes.rows.map((r) => String(r.id));

  const [msRes, docRes, tlRes] = await Promise.all([
    pgQuery(
      `SELECT * FROM public.project_milestones WHERE project_id = ANY($1::text[]) ORDER BY sort_order ASC, id ASC`,
      [projectIds]
    ),
    pgQuery(
      `SELECT * FROM public.project_documents WHERE project_id = ANY($1::text[]) ORDER BY added_at ASC`,
      [projectIds]
    ),
    pgQuery(
      `SELECT * FROM public.project_timeline_entries WHERE project_id = ANY($1::text[]) ORDER BY created_at DESC`,
      [projectIds]
    ),
  ]);

  const msMap = new Map<string, ProjectMilestone[]>();
  for (const r of msRes.rows) {
    const pid = String(r.project_id);
    const list = msMap.get(pid) || [];
    list.push(mapPgProjectMilestoneRow(r));
    msMap.set(pid, list);
  }

  const docMap = new Map<string, ProjectDocument[]>();
  for (const r of docRes.rows) {
    const pid = String(r.project_id);
    const list = docMap.get(pid) || [];
    list.push(mapPgProjectDocumentRow(r));
    docMap.set(pid, list);
  }

  const tlMap = new Map<string, ProjectTimelineEntry[]>();
  for (const r of tlRes.rows) {
    const pid = String(r.project_id);
    const list = tlMap.get(pid) || [];
    if (list.length < 60) {
      list.push(mapPgProjectTimelineRow(r));
      tlMap.set(pid, list);
    }
  }

  return projRes.rows.map((r) => {
    const pid = String(r.id);
    return mapPgProjectRow(
      r,
      msMap.get(pid) || [],
      docMap.get(pid) || [],
      tlMap.get(pid) || []
    );
  });
}

async function fetchTicketsGraphPg(clientId?: string): Promise<ClientTicket[]> {
  const tickRes = clientId
    ? await pgQuery(
        `SELECT * FROM public.tickets WHERE client_id = $1 ORDER BY updated_at DESC`,
        [clientId]
      )
    : await pgQuery(`SELECT * FROM public.tickets ORDER BY updated_at DESC`);

  if (tickRes.rows.length === 0) return [];
  const ticketIds = tickRes.rows.map((r) => String(r.id));

  const msgRes = await pgQuery(
    `SELECT * FROM public.ticket_messages WHERE ticket_id = ANY($1::text[]) ORDER BY created_at ASC`,
    [ticketIds]
  );

  const msgMap = new Map<string, TicketMessage[]>();
  for (const r of msgRes.rows) {
    const tid = String(r.ticket_id);
    const list = msgMap.get(tid) || [];
    list.push(mapPgTicketMessageRow(r));
    msgMap.set(tid, list);
  }

  return tickRes.rows.map((r) => mapPgTicketRow(r, msgMap.get(String(r.id)) || []));
}

async function upsertLeadAiAnalysisPg(
  client: PoolClient,
  leadId: string,
  analysis: LeadAiAnalysis
): Promise<void> {
  const colType = await getRecommendedServicesColumnType();
  if (colType === "jsonb") {
    await client.query(
      `INSERT INTO public.lead_ai_analyses (
        lead_id, suggested_priority, category_summary, recommended_services, suggested_reply, analyzed_at
      ) VALUES ($1, $2, $3, $4::jsonb, $5, $6)
      ON CONFLICT (lead_id) DO UPDATE
        SET suggested_priority = EXCLUDED.suggested_priority,
            category_summary = EXCLUDED.category_summary,
            recommended_services = EXCLUDED.recommended_services,
            suggested_reply = EXCLUDED.suggested_reply,
            analyzed_at = EXCLUDED.analyzed_at`,
      [
        leadId,
        analysis.suggestedPriority,
        analysis.categorySummary,
        JSON.stringify(analysis.recommendedServices || []),
        analysis.suggestedReply,
        analysis.analyzedAt,
      ]
    );
  } else {
    await client.query(
      `INSERT INTO public.lead_ai_analyses (
        lead_id, suggested_priority, category_summary, recommended_services, suggested_reply, analyzed_at
      ) VALUES ($1, $2, $3, $4::text[], $5, $6)
      ON CONFLICT (lead_id) DO UPDATE
        SET suggested_priority = EXCLUDED.suggested_priority,
            category_summary = EXCLUDED.category_summary,
            recommended_services = EXCLUDED.recommended_services,
            suggested_reply = EXCLUDED.suggested_reply,
            analyzed_at = EXCLUDED.analyzed_at`,
      [
        leadId,
        analysis.suggestedPriority,
        analysis.categorySummary,
        analysis.recommendedServices || [],
        analysis.suggestedReply,
        analysis.analyzedAt,
      ]
    );
  }
}

async function insertLeadRecordPg(
  client: PoolClient,
  record: NormalizedLead
): Promise<void> {
  const [preferredDateVal, followUpDateVal] = await Promise.all([
    formatDateFieldForColumn("leads", "preferred_date", record.preferredDate),
    formatDateFieldForColumn("leads", "follow_up_date", record.followUpDate),
  ]);

  await client.query(
    `INSERT INTO public.leads (
      id, type, name, email, phone, company, service, budget_range, preferred_date,
      message, source, meta, received_at, status, priority, assignee, follow_up_date,
      internal_notes, updated_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9,
      $10, $11, $12::jsonb, $13, $14, $15, $16, $17,
      $18, $19
    )`,
    [
      record.id,
      record.type,
      record.name,
      record.email,
      record.phone,
      record.company,
      record.service,
      record.budgetRange,
      preferredDateVal,
      record.message,
      record.source,
      record.meta ? JSON.stringify(record.meta) : null,
      record.receivedAt,
      record.status,
      record.priority,
      record.assignee,
      followUpDateVal,
      record.internalNotes,
      record.updatedAt,
    ]
  );

  for (const entry of record.commLog || []) {
    await client.query(
      `INSERT INTO public.lead_comm_logs (id, lead_id, author, channel, content, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [entry.id, record.id, entry.author, entry.channel, entry.content, entry.createdAt]
    );
  }

  if (record.aiAnalysis) {
    await upsertLeadAiAnalysisPg(client, record.id, record.aiAnalysis);
  }
}

// ============================================================================
// LEADS
// ============================================================================
export async function listLeadsRepo(): Promise<NormalizedLead[]> {
  if (!isDatabaseConfigured()) {
    const raw = await readJsonArray<StoredLead>(LEADS_FILE);
    return raw.map(normalizeLead);
  }

  const [leadsRes, commRes, aiRes] = await Promise.all([
    pgQuery(`SELECT * FROM public.leads ORDER BY received_at DESC`),
    pgQuery(`SELECT * FROM public.lead_comm_logs ORDER BY created_at DESC`),
    pgQuery(`SELECT * FROM public.lead_ai_analyses`),
  ]);

  const commMap = new Map<string, LeadNoteEntry[]>();
  for (const r of commRes.rows) {
    const lid = String(r.lead_id);
    const list = commMap.get(lid) || [];
    list.push(mapPgLeadCommLogRow(r));
    commMap.set(lid, list);
  }

  const aiMap = new Map<string, LeadAiAnalysis>();
  for (const r of aiRes.rows) {
    aiMap.set(String(r.lead_id), mapPgLeadAiAnalysisRow(r));
  }

  return leadsRes.rows.map((r) => {
    const lid = String(r.id);
    return mapPgLeadRow(r, commMap.get(lid) || [], aiMap.get(lid));
  });
}

export async function findLeadByIdRepo(id: string): Promise<NormalizedLead | null> {
  if (!isDatabaseConfigured()) {
    const raw = await readJsonArray<StoredLead>(LEADS_FILE);
    const found = raw.find((item) => item.id === id);
    return found ? normalizeLead(found) : null;
  }

  const [leadRes, commRes, aiRes] = await Promise.all([
    pgQuery(`SELECT * FROM public.leads WHERE id = $1 LIMIT 1`, [id]),
    pgQuery(
      `SELECT * FROM public.lead_comm_logs WHERE lead_id = $1 ORDER BY created_at DESC`,
      [id]
    ),
    pgQuery(`SELECT * FROM public.lead_ai_analyses WHERE lead_id = $1 LIMIT 1`, [id]),
  ]);

  if (!leadRes.rows[0]) return null;
  return mapPgLeadRow(
    leadRes.rows[0],
    commRes.rows.map(mapPgLeadCommLogRow),
    aiRes.rows[0] ? mapPgLeadAiAnalysisRow(aiRes.rows[0]) : undefined
  );
}

export async function createLeadRepo(record: NormalizedLead): Promise<NormalizedLead> {
  if (!isDatabaseConfigured()) {
    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      existing.push(record);
      await writeJsonFile(LEADS_FILE, existing);
    });
    return record;
  }

  await withPgTransaction(async (client) => {
    await insertLeadRecordPg(client, record);
  });
  return record;
}

class CareerUploadValidationError extends Error {
  constructor(
    public readonly reason: "upload_unverified" | "upload_already_used",
    message: string
  ) {
    super(message);
  }
}

export async function createCareerLeadWithUploadRepo(
  record: NormalizedLead,
  rawStoredName: string
): Promise<
  | { ok: true; lead: NormalizedLead }
  | {
      ok: false;
      reason: "upload_unverified" | "upload_already_used";
      error: string;
    }
> {
  const storedName = rawStoredName.trim();
  if (!STORED_NAME_REGEX.test(storedName)) {
    return {
      ok: false,
      reason: "upload_unverified",
      error:
        "Resume upload must be completed and verified before submitting your application.",
    };
  }

  if (!isDatabaseConfigured()) {
    let outcome:
      | { ok: true; lead: NormalizedLead }
      | {
          ok: false;
          reason: "upload_unverified" | "upload_already_used";
          error: string;
        } = {
      ok: false,
      reason: "upload_unverified",
      error:
        "Resume upload must be completed and verified before submitting your application.",
    };

    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const replayExists = existing.some(
        (item) =>
          item.type === "career" &&
          typeof item.meta?.resumeStoredName === "string" &&
          item.meta.resumeStoredName.trim() === storedName
      );
      if (replayExists) {
        outcome = {
          ok: false,
          reason: "upload_already_used",
          error:
            "This uploaded resume has already been linked to an application. Please upload a fresh resume file.",
        };
        return;
      }

      const resolvedFile = path.resolve(UPLOADS_DIR, storedName);
      if (!resolvedFile.startsWith(`${UPLOADS_DIR}${path.sep}`)) {
        return;
      }

      const stat = await fs.stat(resolvedFile).catch(() => null);
      if (!stat || !stat.isFile() || stat.size <= 0 || stat.size > MAX_UPLOAD_BYTES) {
        return;
      }

      const cleanOriginalName = storedName.replace(/^[a-f0-9-]+-/, "");
      const finalRecord: NormalizedLead = {
        ...record,
        meta: {
          ...(record.meta || {}),
          resumeStoredName: storedName,
          resumeFileName:
            typeof record.meta?.resumeFileName === "string" &&
            record.meta.resumeFileName.trim()
              ? record.meta.resumeFileName.trim()
              : cleanOriginalName,
          resumeSizeBytes: stat.size,
          resumeUrl: `/api/admin/uploads/${storedName}`,
        },
      };

      existing.push(finalRecord);
      await writeJsonFile(LEADS_FILE, existing);
      outcome = { ok: true, lead: finalRecord };
    });

    return outcome;
  }

  try {
    const savedLead = await withPgTransaction(async (client) => {
      const uploadRes = await client.query<{
        stored_name: string;
        kind: string;
        original_file_name: string;
        size_bytes: number;
        status: string;
      }>(
        `SELECT stored_name, kind, original_file_name, size_bytes, status
         FROM public.upload_records
         WHERE stored_name = $1
         FOR UPDATE`,
        [storedName]
      );
      const uploadRow = uploadRes.rows[0];
      if (!uploadRow || uploadRow.status !== "verified" || uploadRow.kind !== "resume") {
        throw new CareerUploadValidationError(
          "upload_unverified",
          "Resume upload must be completed and verified before submitting your application."
        );
      }

      const replayRes = await client.query(
        `SELECT 1 FROM public.leads
         WHERE type = 'career' AND meta->>'resumeStoredName' = $1
         LIMIT 1`,
        [storedName]
      );
      if (replayRes.rows[0]) {
        throw new CareerUploadValidationError(
          "upload_already_used",
          "This uploaded resume has already been linked to an application. Please upload a fresh resume file."
        );
      }

      const finalRecord: NormalizedLead = {
        ...record,
        meta: {
          ...(record.meta || {}),
          resumeStoredName: storedName,
          resumeFileName: String(uploadRow.original_file_name),
          resumeSizeBytes: Number(uploadRow.size_bytes),
          resumeUrl: `/api/admin/uploads/${storedName}`,
        },
      };

      await insertLeadRecordPg(client, finalRecord);
      return finalRecord;
    });

    return { ok: true, lead: savedLead };
  } catch (err) {
    if (err instanceof CareerUploadValidationError) {
      return { ok: false, reason: err.reason, error: err.message };
    }
    throw err;
  }
}

export async function updateLeadByIdRepo(
  leadId: string,
  patch: {
    status?: LeadStatus;
    priority?: LeadPriority;
    assignee?: string;
    followUpDate?: string;
    internalNotes?: string;
    aiAnalysis?: LeadAiAnalysis;
  }
): Promise<NormalizedLead | null> {
  if (!isDatabaseConfigured()) {
    let updatedLead: NormalizedLead | null = null;
    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const idx = existing.findIndex((item) => item.id === leadId);
      if (idx === -1) return;
      const current = normalizeLead(existing[idx]);
      updatedLead = {
        ...current,
        ...(patch.status !== undefined ? { status: patch.status } : {}),
        ...(patch.priority !== undefined ? { priority: patch.priority } : {}),
        ...(patch.assignee !== undefined ? { assignee: patch.assignee } : {}),
        ...(patch.followUpDate !== undefined ? { followUpDate: patch.followUpDate } : {}),
        ...(patch.internalNotes !== undefined
          ? { internalNotes: patch.internalNotes }
          : {}),
        ...(patch.aiAnalysis !== undefined ? { aiAnalysis: patch.aiAnalysis } : {}),
        updatedAt: new Date().toISOString(),
      };
      existing[idx] = updatedLead;
      await writeJsonFile(LEADS_FILE, existing);
    });
    return updatedLead;
  }

  const now = new Date().toISOString();
  const hasFollowUpPatch = patch.followUpDate !== undefined;
  const formattedFollowUp = hasFollowUpPatch
    ? await formatDateFieldForColumn("leads", "follow_up_date", patch.followUpDate || "")
    : null;

  return withPgTransaction(async (client) => {
    const res = await client.query(
      `UPDATE public.leads
       SET status = COALESCE($2, status),
           priority = COALESCE($3, priority),
           assignee = COALESCE($4, assignee),
           follow_up_date = CASE WHEN $5::boolean THEN $6 ELSE follow_up_date END,
           internal_notes = COALESCE($7, internal_notes),
           updated_at = $8
       WHERE id = $1
       RETURNING *`,
      [
        leadId,
        patch.status ?? null,
        patch.priority ?? null,
        patch.assignee ?? null,
        hasFollowUpPatch,
        formattedFollowUp,
        patch.internalNotes ?? null,
        now,
      ]
    );
    if (!res.rows[0]) return null;

    if (patch.aiAnalysis) {
      await upsertLeadAiAnalysisPg(client, leadId, patch.aiAnalysis);
    }

    const [commRes, aiRes] = await Promise.all([
      client.query(
        `SELECT * FROM public.lead_comm_logs WHERE lead_id = $1 ORDER BY created_at DESC`,
        [leadId]
      ),
      client.query(`SELECT * FROM public.lead_ai_analyses WHERE lead_id = $1 LIMIT 1`, [
        leadId,
      ]),
    ]);

    return mapPgLeadRow(
      res.rows[0],
      commRes.rows.map(mapPgLeadCommLogRow),
      aiRes.rows[0] ? mapPgLeadAiAnalysisRow(aiRes.rows[0]) : undefined
    );
  });
}

export async function addLeadNoteRepo(
  leadId: string,
  entry: LeadNoteEntry
): Promise<NormalizedLead | null> {
  if (!isDatabaseConfigured()) {
    let updatedLead: NormalizedLead | null = null;
    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const idx = existing.findIndex((item) => item.id === leadId);
      if (idx === -1) return;
      const current = normalizeLead(existing[idx]);
      updatedLead = {
        ...current,
        commLog: [entry, ...current.commLog],
        updatedAt: entry.createdAt,
      };
      existing[idx] = updatedLead;
      await writeJsonFile(LEADS_FILE, existing);
    });
    return updatedLead;
  }

  return withPgTransaction(async (client) => {
    const updRes = await client.query(
      `UPDATE public.leads
       SET updated_at = $2
       WHERE id = $1
       RETURNING *`,
      [leadId, entry.createdAt]
    );
    if (!updRes.rows[0]) return null;

    await client.query(
      `INSERT INTO public.lead_comm_logs (id, lead_id, author, channel, content, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [entry.id, leadId, entry.author, entry.channel, entry.content, entry.createdAt]
    );

    const [commRes, aiRes] = await Promise.all([
      client.query(
        `SELECT * FROM public.lead_comm_logs WHERE lead_id = $1 ORDER BY created_at DESC`,
        [leadId]
      ),
      client.query(`SELECT * FROM public.lead_ai_analyses WHERE lead_id = $1 LIMIT 1`, [
        leadId,
      ]),
    ]);

    return mapPgLeadRow(
      updRes.rows[0],
      commRes.rows.map(mapPgLeadCommLogRow),
      aiRes.rows[0] ? mapPgLeadAiAnalysisRow(aiRes.rows[0]) : undefined
    );
  });
}

export async function deleteLeadByIdRepo(
  leadId: string
): Promise<{ deleted: boolean; removedName: string }> {
  if (!isDatabaseConfigured()) {
    let removedName = "";
    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const target = existing.find((item) => item.id === leadId);
      if (!target) return;
      removedName = target.name;
      await writeJsonFile(
        LEADS_FILE,
        existing.filter((item) => item.id !== leadId)
      );
    });
    return { deleted: Boolean(removedName), removedName };
  }

  return withPgTransaction(async (client) => {
    await client.query(`UPDATE public.appointments SET lead_id = NULL WHERE lead_id = $1`, [
      leadId,
    ]);
    await client.query(`DELETE FROM public.lead_comm_logs WHERE lead_id = $1`, [leadId]);
    await client.query(`DELETE FROM public.lead_ai_analyses WHERE lead_id = $1`, [leadId]);
    const res = await client.query<{ name: string }>(
      `DELETE FROM public.leads WHERE id = $1 RETURNING name`,
      [leadId]
    );
    if (!res.rows[0]) return { deleted: false, removedName: "" };
    return { deleted: true, removedName: String(res.rows[0].name) };
  });
}

// ============================================================================
// NEWSLETTER SUBSCRIBERS
// ============================================================================
export async function listSubscribersRepo(): Promise<StoredSubscriber[]> {
  if (!isDatabaseConfigured()) {
    return readJsonArray<StoredSubscriber>(NEWSLETTER_FILE);
  }
  const res = await pgQuery(
    `SELECT id, email, source, subscribed_at FROM public.newsletter_subscribers ORDER BY subscribed_at DESC`
  );
  return res.rows.map((r) => ({
    id: String(r.id),
    email: String(r.email),
    source: String(r.source ?? "footer"),
    subscribedAt: toIsoTimestamp(r.subscribed_at),
  }));
}

export async function subscribeNewsletterRepo(
  normalizedEmail: string,
  source: string,
  subscribedAt: string
): Promise<{ id: string; alreadySubscribed: boolean; subscribedAt: string }> {
  if (!isDatabaseConfigured()) {
    let resultId = "";
    let alreadySubscribed = false;
    let finalSubscribedAt = subscribedAt;
    await enqueueWrite(async () => {
      const subscribers = await readJsonArray<StoredSubscriber>(NEWSLETTER_FILE);
      const existing = subscribers.find(
        (entry) => entry.email.toLowerCase() === normalizedEmail
      );
      if (existing) {
        alreadySubscribed = true;
        resultId = existing.id;
        finalSubscribedAt = existing.subscribedAt;
        return;
      }
      const newEntry: StoredSubscriber = {
        id: crypto.randomUUID(),
        email: normalizedEmail,
        source,
        subscribedAt,
      };
      subscribers.push(newEntry);
      await writeJsonFile(NEWSLETTER_FILE, subscribers);
      resultId = newEntry.id;
    });
    return { id: resultId, alreadySubscribed, subscribedAt: finalSubscribedAt };
  }

  const candidateId = crypto.randomUUID();
  const inserted = await pgQuery<{ id: string; subscribed_at: string }>(
    `INSERT INTO public.newsletter_subscribers (id, email, source, subscribed_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT ((lower(email))) DO NOTHING
     RETURNING id, subscribed_at`,
    [candidateId, normalizedEmail, source, subscribedAt]
  );

  if (inserted.rows[0]) {
    return {
      id: String(inserted.rows[0].id),
      alreadySubscribed: false,
      subscribedAt: toIsoTimestamp(inserted.rows[0].subscribed_at),
    };
  }

  const existing = await pgQuery<{ id: string; subscribed_at: string }>(
    `SELECT id, subscribed_at FROM public.newsletter_subscribers WHERE lower(email) = $1 LIMIT 1`,
    [normalizedEmail]
  );
  return {
    id: String(existing.rows[0]?.id || candidateId),
    alreadySubscribed: true,
    subscribedAt: existing.rows[0]?.subscribed_at
      ? toIsoTimestamp(existing.rows[0].subscribed_at)
      : subscribedAt,
  };
}

export async function deleteSubscriberByIdRepo(
  subId: string
): Promise<{ deleted: boolean; removedEmail: string }> {
  if (!isDatabaseConfigured()) {
    let removedEmail = "";
    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredSubscriber>(NEWSLETTER_FILE);
      const target = existing.find((s) => s.id === subId);
      if (!target) return;
      removedEmail = target.email;
      await writeJsonFile(
        NEWSLETTER_FILE,
        existing.filter((s) => s.id !== subId)
      );
    });
    return { deleted: Boolean(removedEmail), removedEmail };
  }

  const res = await pgQuery<{ email: string }>(
    `DELETE FROM public.newsletter_subscribers WHERE id = $1 RETURNING email`,
    [subId]
  );
  if (!res.rows[0]) return { deleted: false, removedEmail: "" };
  return { deleted: true, removedEmail: String(res.rows[0].email) };
}

// ============================================================================
// BLOG COMMENTS
// ============================================================================
export async function listBlogCommentsRepo(
  slug: string
): Promise<StoredBlogComment[]> {
  if (!isDatabaseConfigured()) {
    const all = await readJsonArray<StoredBlogComment>(BLOG_COMMENTS_FILE);
    return all
      .filter((entry) => entry.slug === slug)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  const res = await pgQuery(
    `SELECT id, slug, name, email, comment, created_at
     FROM public.blog_comments
     WHERE slug = $1
     ORDER BY created_at DESC`,
    [slug]
  );
  return res.rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    email: String(r.email),
    comment: String(r.comment),
    createdAt: toIsoTimestamp(r.created_at),
  }));
}

export async function createBlogCommentRepo(
  record: StoredBlogComment
): Promise<StoredBlogComment> {
  if (!isDatabaseConfigured()) {
    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredBlogComment>(BLOG_COMMENTS_FILE);
      existing.unshift(record);
      await writeJsonFile(BLOG_COMMENTS_FILE, existing);
    });
    return record;
  }

  await pgQuery(
    `INSERT INTO public.blog_comments (id, slug, name, email, comment, created_at)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      record.id,
      record.slug,
      record.name,
      record.email,
      record.comment,
      record.createdAt,
    ]
  );
  return record;
}

// ============================================================================
// APPOINTMENTS
// ============================================================================
class AppointmentConflictError extends Error {}

export async function listAppointmentsRepo(): Promise<AppointmentRecord[]> {
  if (!isDatabaseConfigured()) {
    return readJsonArray<AppointmentRecord>(APPOINTMENTS_FILE);
  }
  const res = await pgQuery(
    `SELECT * FROM public.appointments ORDER BY date DESC, created_at DESC`
  );
  return res.rows.map(mapPgAppointmentRow);
}

export async function getTakenSlotsForDateRepo(date: string): Promise<Set<string>> {
  if (!isDatabaseConfigured()) {
    const appointments = await readJsonArray<AppointmentRecord>(APPOINTMENTS_FILE);
    return new Set(
      appointments
        .filter((a) => a.date === date && a.status !== "cancelled")
        .map((a) => normalizeAppointmentSlot(a.timeSlot))
    );
  }

  const res = await pgQuery<{ time_slot: string }>(
    `SELECT time_slot FROM public.appointments WHERE date = $1 AND status <> 'cancelled'`,
    [date]
  );
  return new Set(res.rows.map((r) => normalizeAppointmentSlot(String(r.time_slot))));
}

export async function createAppointmentWithLeadRepo(
  appointment: AppointmentRecord,
  mirroredLead: NormalizedLead
): Promise<{ ok: true; appointment: AppointmentRecord } | { ok: false; conflictError: string }> {
  if (!isDatabaseConfigured()) {
    let conflictError = "";
    await enqueueWrite(async () => {
      const existing = await readJsonArray<AppointmentRecord>(APPOINTMENTS_FILE);
      const slotTaken = existing.some(
        (a) =>
          a.date === appointment.date &&
          normalizeAppointmentSlot(a.timeSlot) === appointment.timeSlot &&
          a.status !== "cancelled"
      );
      if (slotTaken) {
        conflictError =
          "That IST time slot has already been reserved. Please choose another available slot.";
        return;
      }
      const duplicateEmailSameDay = existing.some(
        (a) =>
          a.date === appointment.date &&
          a.email.toLowerCase() === appointment.email.toLowerCase() &&
          a.status !== "cancelled"
      );
      if (duplicateEmailSameDay) {
        conflictError =
          "An active booking already exists for this email on the selected date. Contact our desk if you need to reschedule.";
        return;
      }

      existing.unshift(appointment);
      await writeJsonFile(APPOINTMENTS_FILE, existing);

      const existingLeads = await readJsonArray<StoredLead>(LEADS_FILE);
      existingLeads.push(mirroredLead);
      await writeJsonFile(LEADS_FILE, existingLeads);
    });
    if (conflictError) return { ok: false, conflictError };
    return { ok: true, appointment };
  }

  const maxAttempts = 3;
  let candidateAppt: AppointmentRecord = { ...appointment };
  let candidateLead: NormalizedLead = {
    ...mirroredLead,
    meta: mirroredLead.meta ? { ...mirroredLead.meta } : undefined,
  };

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      await withPgTransaction(async (client) => {
        const slotRes = await client.query(
          `SELECT 1 FROM public.appointments
           WHERE date = $1 AND time_slot = $2 AND status <> 'cancelled' LIMIT 1`,
          [candidateAppt.date, candidateAppt.timeSlot]
        );
        if (slotRes.rows[0]) {
          throw new AppointmentConflictError(
            "That IST time slot has already been reserved. Please choose another available slot."
          );
        }

        const emailRes = await client.query(
          `SELECT 1 FROM public.appointments
           WHERE date = $1 AND lower(email) = $2 AND status <> 'cancelled' LIMIT 1`,
          [candidateAppt.date, candidateAppt.email.toLowerCase()]
        );
        if (emailRes.rows[0]) {
          throw new AppointmentConflictError(
            "An active booking already exists for this email on the selected date. Contact our desk if you need to reschedule."
          );
        }

        await insertLeadRecordPg(client, candidateLead);

        await client.query(
          `INSERT INTO public.appointments (
            id, booking_ref, date, time_slot, timezone, visitor_timezone, consultation_type,
            service, department, name, email, phone, company, message, status, assignee,
            meeting_notes, lead_id, created_at, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7,
            $8, $9, $10, $11, $12, $13, $14, $15, $16,
            $17, $18, $19, $20
          )`,
          [
            candidateAppt.id,
            candidateAppt.bookingRef,
            candidateAppt.date,
            candidateAppt.timeSlot,
            candidateAppt.timezone,
            candidateAppt.visitorTimezone,
            candidateAppt.consultationType,
            candidateAppt.service,
            candidateAppt.department,
            candidateAppt.name,
            candidateAppt.email,
            candidateAppt.phone,
            candidateAppt.company,
            candidateAppt.message,
            candidateAppt.status,
            candidateAppt.assignee,
            candidateAppt.meetingNotes,
            candidateAppt.leadId || null,
            candidateAppt.createdAt,
            candidateAppt.updatedAt,
          ]
        );
      });
      return { ok: true, appointment: candidateAppt };
    } catch (err) {
      if (err instanceof AppointmentConflictError) {
        return { ok: false, conflictError: err.message };
      }
      const pgErr = err as { code?: string; constraint?: string; detail?: string };
      if (pgErr?.code === "23505") {
        const isBookingRefCollision =
          Boolean(pgErr.constraint?.includes("booking_ref")) ||
          Boolean(pgErr.detail?.includes("booking_ref"));
        if (isBookingRefCollision && attempt < maxAttempts - 1) {
          const freshRef = `PTS-${candidateAppt.date.replace(/-/g, "").slice(2)}-${crypto
            .randomBytes(3)
            .toString("hex")
            .toUpperCase()}`;
          const freshTs = new Date().toISOString();
          candidateAppt = {
            ...candidateAppt,
            bookingRef: freshRef,
            createdAt: freshTs,
            updatedAt: freshTs,
          };
          candidateLead = {
            ...candidateLead,
            internalNotes: `Booking Ref: ${freshRef} (${candidateAppt.consultationType})`,
            meta: {
              ...(candidateLead.meta || {}),
              bookingRef: freshRef,
            },
            receivedAt: freshTs,
            updatedAt: freshTs,
          };
          continue;
        }
        const msg = pgErr.constraint?.includes("email")
          ? "An active booking already exists for this email on the selected date. Contact our desk if you need to reschedule."
          : "That IST time slot has already been reserved. Please choose another available slot.";
        return { ok: false, conflictError: msg };
      }
      throw err;
    }
  }

  return {
    ok: false,
    conflictError: "Unable to reserve consultation reference. Please try again.",
  };
}

export async function updateAppointmentByIdRepo(
  apptId: string,
  patch: {
    status?: AppointmentRecord["status"];
    date?: string;
    timeSlot?: string;
    consultationType?: AppointmentRecord["consultationType"];
    assignee?: string;
    meetingNotes?: string;
  },
  validSlots: readonly string[],
  isSunday: (d: string) => boolean
): Promise<
  | { status: "ok"; appointment: AppointmentRecord }
  | { status: "not_found" }
  | { status: "conflict"; error: string }
> {
  const now = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    let notFound = false;
    let errorMsg = "";
    let updated: AppointmentRecord | null = null;

    await enqueueWrite(async () => {
      const items = await readJsonArray<AppointmentRecord>(APPOINTMENTS_FILE);
      const idx = items.findIndex((a) => a.id === apptId);
      if (idx === -1) {
        notFound = true;
        return;
      }

      const curr = items[idx];
      const targetDate = patch.date ?? curr.date;
      const targetSlot = patch.timeSlot
        ? normalizeAppointmentSlot(patch.timeSlot)
        : curr.timeSlot;
      const targetStatus = patch.status ?? curr.status;

      if (targetStatus !== "cancelled") {
        if (!validSlots.includes(targetSlot)) {
          errorMsg = "Selected time slot is outside IST business hours.";
          return;
        }
        if (isSunday(targetDate)) {
          errorMsg = "Cannot reschedule to a Sunday.";
          return;
        }
        const slotCollision = items.some(
          (a) =>
            a.id !== apptId &&
            a.date === targetDate &&
            normalizeAppointmentSlot(a.timeSlot) === targetSlot &&
            a.status !== "cancelled"
        );
        if (slotCollision) {
          errorMsg = "Another active appointment already occupies that slot.";
          return;
        }
        const emailCollision = items.some(
          (a) =>
            a.id !== apptId &&
            a.date === targetDate &&
            a.email.toLowerCase() === curr.email.toLowerCase() &&
            a.status !== "cancelled"
        );
        if (emailCollision) {
          errorMsg =
            "Another active booking already exists for this client email on the selected date.";
          return;
        }
      }

      updated = {
        ...curr,
        status: targetStatus,
        date: targetDate,
        timeSlot: targetSlot,
        consultationType: patch.consultationType ?? curr.consultationType,
        assignee: patch.assignee !== undefined ? patch.assignee : curr.assignee,
        meetingNotes:
          patch.meetingNotes !== undefined ? patch.meetingNotes : curr.meetingNotes,
        updatedAt: now,
      };
      items[idx] = updated;
      await writeJsonFile(APPOINTMENTS_FILE, items);

      if (curr.leadId) {
        const leads = await readJsonArray<StoredLead>(LEADS_FILE);
        const lIdx = leads.findIndex((l) => l.id === curr.leadId);
        if (lIdx !== -1) {
          const leadNorm = normalizeLead(leads[lIdx]);
          leads[lIdx] = {
            ...leadNorm,
            preferredDate: `${updated.date} · ${updated.timeSlot} IST`,
            assignee: updated.assignee || leadNorm.assignee,
            followUpDate: updated.date,
            status:
              targetStatus === "confirmed" && leadNorm.status === "new"
                ? "qualified"
                : targetStatus === "completed" && leadNorm.status !== "won"
                ? "proposal"
                : leadNorm.status,
            updatedAt: now,
          };
          await writeJsonFile(LEADS_FILE, leads);
        }
      }
    });

    if (notFound) return { status: "not_found" };
    if (errorMsg) return { status: "conflict", error: errorMsg };
    return { status: "ok", appointment: updated! };
  }

  try {
    return await withPgTransaction(async (client) => {
      const currRes = await client.query(
        `SELECT * FROM public.appointments WHERE id = $1 FOR UPDATE`,
        [apptId]
      );
      if (!currRes.rows[0]) {
        return { status: "not_found" as const };
      }
      const curr = mapPgAppointmentRow(currRes.rows[0]);
      const targetDate = patch.date ?? curr.date;
      const targetSlot = patch.timeSlot
        ? normalizeAppointmentSlot(patch.timeSlot)
        : curr.timeSlot;
      const targetStatus = patch.status ?? curr.status;

      if (targetStatus !== "cancelled") {
        if (!validSlots.includes(targetSlot)) {
          return {
            status: "conflict" as const,
            error: "Selected time slot is outside IST business hours.",
          };
        }
        if (isSunday(targetDate)) {
          return { status: "conflict" as const, error: "Cannot reschedule to a Sunday." };
        }
        const colRes = await client.query(
          `SELECT 1 FROM public.appointments
           WHERE id <> $1 AND date = $2 AND time_slot = $3 AND status <> 'cancelled' LIMIT 1`,
          [apptId, targetDate, targetSlot]
        );
        if (colRes.rows[0]) {
          return {
            status: "conflict" as const,
            error: "Another active appointment already occupies that slot.",
          };
        }
        const emailColRes = await client.query(
          `SELECT 1 FROM public.appointments
           WHERE id <> $1 AND date = $2 AND lower(email) = $3 AND status <> 'cancelled' LIMIT 1`,
          [apptId, targetDate, curr.email.toLowerCase()]
        );
        if (emailColRes.rows[0]) {
          return {
            status: "conflict" as const,
            error:
              "Another active booking already exists for this client email on the selected date.",
          };
        }
      }

      const nextAssignee =
        patch.assignee !== undefined ? patch.assignee : curr.assignee;
      const nextNotes =
        patch.meetingNotes !== undefined ? patch.meetingNotes : curr.meetingNotes;
      const nextMode = patch.consultationType ?? curr.consultationType;

      const updRes = await client.query(
        `UPDATE public.appointments
         SET status = $2,
             date = $3,
             time_slot = $4,
             consultation_type = $5,
             assignee = $6,
             meeting_notes = $7,
             updated_at = $8
         WHERE id = $1
         RETURNING *`,
        [
          apptId,
          targetStatus,
          targetDate,
          targetSlot,
          nextMode,
          nextAssignee,
          nextNotes,
          now,
        ]
      );
      const updated = mapPgAppointmentRow(updRes.rows[0]);

      if (curr.leadId) {
        const leadRes = await client.query(
          `SELECT * FROM public.leads WHERE id = $1 FOR UPDATE`,
          [curr.leadId]
        );
        if (leadRes.rows[0]) {
          const leadNorm = mapPgLeadRow(leadRes.rows[0]);
          const nextLeadStatus =
            targetStatus === "confirmed" && leadNorm.status === "new"
              ? "qualified"
              : targetStatus === "completed" && leadNorm.status !== "won"
              ? "proposal"
              : leadNorm.status;
          const [formattedPref, formattedFollowUp] = await Promise.all([
            formatDateFieldForColumn(
              "leads",
              "preferred_date",
              `${updated.date} · ${updated.timeSlot} IST`
            ),
            formatDateFieldForColumn("leads", "follow_up_date", updated.date),
          ]);
          await client.query(
            `UPDATE public.leads
             SET preferred_date = $2,
                 assignee = $3,
                 follow_up_date = $4,
                 status = $5,
                 updated_at = $6
             WHERE id = $1`,
            [
              curr.leadId,
              formattedPref,
              updated.assignee || leadNorm.assignee,
              formattedFollowUp,
              nextLeadStatus,
              now,
            ]
          );
        }
      }

      return { status: "ok" as const, appointment: updated };
    });
  } catch (err) {
    const pgErr = err as { code?: string; constraint?: string };
    if (pgErr?.code === "23505") {
      return {
        status: "conflict",
        error: pgErr.constraint?.includes("email")
          ? "Another active booking already exists for this client email on the selected date."
          : "Another active appointment already occupies that slot.",
      };
    }
    throw err;
  }
}

// ============================================================================
// AUTHENTICATION, SESSIONS & CLIENT ACCOUNTS
// ============================================================================
export async function getAdminCredentialsRepo(): Promise<{
  adminSalt?: string;
  adminHash?: string;
  adminClaimedAt?: string;
}> {
  if (!isDatabaseConfigured()) {
    const auth = await readAuthState();
    return {
      adminSalt: auth.adminSalt,
      adminHash: auth.adminHash,
      adminClaimedAt: auth.adminClaimedAt,
    };
  }
  const res = await pgQuery<{
    admin_salt: string | null;
    admin_hash: string | null;
    admin_claimed_at: string | Date | null;
  }>(
    `SELECT admin_salt, admin_hash, admin_claimed_at
     FROM public.admin_auth
     WHERE id = 'pts-admin'
     LIMIT 1`
  );
  const row = res.rows[0];
  if (!row || !row.admin_salt || !row.admin_hash) return {};
  return {
    adminSalt: String(row.admin_salt),
    adminHash: String(row.admin_hash),
    adminClaimedAt: row.admin_claimed_at
      ? toIsoTimestamp(row.admin_claimed_at)
      : undefined,
  };
}

export async function claimAdminCredentialsRepo(
  salt: string,
  hash: string,
  claimedAt: string
): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    let conflict = false;
    await enqueueWrite(async () => {
      const authState = await readAuthState();
      if (authState.adminHash && authState.adminSalt) {
        conflict = true;
        return;
      }
      authState.adminSalt = salt;
      authState.adminHash = hash;
      authState.adminClaimedAt = claimedAt;
      await writeJsonFile(AUTH_FILE, authState);
    });
    return !conflict;
  }

  const res = await pgQuery<{ id: string }>(
    `INSERT INTO public.admin_auth (id, admin_salt, admin_hash, admin_claimed_at)
     VALUES ('pts-admin', $1, $2, $3)
     ON CONFLICT (id) DO UPDATE
       SET admin_salt = EXCLUDED.admin_salt,
           admin_hash = EXCLUDED.admin_hash,
           admin_claimed_at = EXCLUDED.admin_claimed_at
       WHERE public.admin_auth.admin_salt IS NULL
         AND public.admin_auth.admin_hash IS NULL
     RETURNING id`,
    [salt, hash, claimedAt]
  );
  return Boolean(res.rows[0]);
}

export async function isSessionTokenRevokedRepo(jti: string): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    return false;
  }
  const now = Date.now();
  const res = await pgQuery(
    `SELECT 1 FROM public.revoked_tokens WHERE jti = $1 AND exp > $2 LIMIT 1`,
    [jti, now]
  );
  return Boolean(res.rows[0]);
}

export async function revokeSessionTokenRepo(jti: string, exp?: number): Promise<void> {
  if (!isDatabaseConfigured()) {
    await revokeSessionToken(jti, exp);
    return;
  }
  if (!jti) return;
  const expiry =
    typeof exp === "number" && exp > Date.now()
      ? exp
      : Date.now() + 1000 * 60 * 60 * 12;
  await pgQuery(
    `INSERT INTO public.revoked_tokens (jti, exp) VALUES ($1, $2) ON CONFLICT (jti) DO NOTHING`,
    [jti, expiry]
  );
  if (Math.random() < 0.05) {
    void pgQuery(`DELETE FROM public.revoked_tokens WHERE exp <= $1`, [Date.now()]).catch(
      () => {}
    );
  }
}

export async function listClientAccountsRepo(): Promise<ClientAccount[]> {
  if (!isDatabaseConfigured()) {
    const auth = await readAuthState();
    return auth.clients;
  }
  const res = await pgQuery(
    `SELECT * FROM public.clients ORDER BY created_at DESC`
  );
  return res.rows.map(mapPgClientRow);
}

export async function findClientByEmailRepo(
  email: string
): Promise<ClientAccount | null> {
  const normalized = email.toLowerCase();
  if (!isDatabaseConfigured()) {
    const auth = await readAuthState();
    return auth.clients.find((c) => c.email.toLowerCase() === normalized) || null;
  }
  const res = await pgQuery(
    `SELECT * FROM public.clients WHERE lower(email) = $1 LIMIT 1`,
    [normalized]
  );
  return res.rows[0] ? mapPgClientRow(res.rows[0]) : null;
}

export async function findClientByIdRepo(id: string): Promise<ClientAccount | null> {
  if (!isDatabaseConfigured()) {
    const auth = await readAuthState();
    return auth.clients.find((c) => c.id === id) || null;
  }
  const res = await pgQuery(
    `SELECT * FROM public.clients WHERE id = $1 LIMIT 1`,
    [id]
  );
  return res.rows[0] ? mapPgClientRow(res.rows[0]) : null;
}

export async function createClientAccountRepo(
  client: ClientAccount
): Promise<{ ok: true; client: ClientAccount } | { ok: false; duplicate: true }> {
  if (!isDatabaseConfigured()) {
    let duplicate = false;
    await enqueueWrite(async () => {
      const authState = await readAuthState();
      if (
        authState.clients.some(
          (c) => c.email.toLowerCase() === client.email.toLowerCase()
        )
      ) {
        duplicate = true;
        return;
      }
      authState.clients.push(client);
      await writeJsonFile(AUTH_FILE, authState);
    });
    return duplicate ? { ok: false, duplicate: true } : { ok: true, client };
  }

  try {
    await pgQuery(
      `INSERT INTO public.clients (
        id, name, company, email, phone, passcode_salt, passcode_hash, active, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        client.id,
        client.name,
        client.company,
        client.email.toLowerCase(),
        client.phone,
        client.passcodeSalt,
        client.passcodeHash,
        client.active,
        client.createdAt,
      ]
    );
    return { ok: true, client };
  } catch (err) {
    const pgErr = err as { code?: string };
    if (pgErr?.code === "23505") {
      return { ok: false, duplicate: true };
    }
    throw err;
  }
}

// ============================================================================
// CLIENT PORTAL (PROJECTS, TICKETS, NOTIFICATIONS)
// ============================================================================
export async function readPortalSnapshotRepo(): Promise<PortalState> {
  if (!isDatabaseConfigured()) {
    return readPortalState();
  }
  const [projects, tickets, notifRes] = await Promise.all([
    fetchProjectsGraphPg(),
    fetchTicketsGraphPg(),
    pgQuery(
      `SELECT * FROM public.client_notifications ORDER BY created_at DESC LIMIT 500`
    ),
  ]);
  return {
    projects,
    tickets,
    notifications: notifRes.rows.map(mapPgNotificationRow),
  };
}

export async function readClientDashboardRepo(clientId: string): Promise<{
  client: ClientAccount | null;
  projects: ClientProject[];
  tickets: ClientTicket[];
  notifications: ClientNotification[];
}> {
  if (!isDatabaseConfigured()) {
    const [portal, authState] = await Promise.all([readPortalState(), readAuthState()]);
    const client = authState.clients.find((c) => c.id === clientId) || null;
    return {
      client,
      projects: portal.projects.filter((p) => p.clientId === clientId),
      tickets: portal.tickets
        .filter((t) => t.clientId === clientId)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
      notifications: portal.notifications
        .filter((n) => n.clientId === clientId)
        .slice(0, 20),
    };
  }

  const [client, projects, tickets, notifRes] = await Promise.all([
    findClientByIdRepo(clientId),
    fetchProjectsGraphPg(clientId),
    fetchTicketsGraphPg(clientId),
    pgQuery(
      `SELECT * FROM public.client_notifications WHERE client_id = $1 ORDER BY created_at DESC LIMIT 20`,
      [clientId]
    ),
  ]);

  return {
    client,
    projects,
    tickets,
    notifications: notifRes.rows.map(mapPgNotificationRow),
  };
}

export async function createClientProjectRepo(
  project: ClientProject,
  notification: ClientNotification
): Promise<ClientProject> {
  if (!isDatabaseConfigured()) {
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      portal.projects.unshift(project);
      portal.notifications.unshift(notification);
      await writeJsonFile(PORTAL_FILE, portal);
    });
    return project;
  }

  const [startDateVal, targetDateVal] = await Promise.all([
    formatDateFieldForColumn("projects", "start_date", project.startDate),
    formatDateFieldForColumn("projects", "target_date", project.targetDate),
  ]);

  await withPgTransaction(async (client) => {
    await client.query(
      `INSERT INTO public.projects (
        id, client_id, title, service_category, status, progress, lead_name,
        start_date, target_date, summary, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [
        project.id,
        project.clientId,
        project.title,
        project.serviceCategory,
        project.status,
        project.progress,
        project.leadName,
        startDateVal,
        targetDateVal,
        project.summary,
        project.updatedAt,
      ]
    );

    const milestones = project.milestones || [];
    for (let i = 0; i < milestones.length; i++) {
      const m = milestones[i];
      const dueDateVal = await formatDateFieldForColumn(
        "project_milestones",
        "due_date",
        m.dueDate || ""
      );
      await client.query(
        `INSERT INTO public.project_milestones (id, project_id, title, due_date, status, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [m.id, project.id, m.title, dueDateVal, m.status, i]
      );
    }

    for (const d of project.documents || []) {
      await client.query(
        `INSERT INTO public.project_documents (id, project_id, title, type, url, added_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [d.id, project.id, d.title, d.type, d.url, d.addedAt]
      );
    }

    for (const t of project.timeline || []) {
      await client.query(
        `INSERT INTO public.project_timeline_entries (
          id, project_id, author_role, author_name, kind, message, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [t.id, project.id, t.authorRole, t.authorName, t.kind, t.message, t.createdAt]
      );
    }

    await client.query(
      `INSERT INTO public.client_notifications (id, client_id, title, detail, created_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        notification.id,
        notification.clientId,
        notification.title,
        notification.detail,
        notification.createdAt,
      ]
    );
  });
  return project;
}

export async function updateClientProjectRepo(
  projectId: string,
  patch: ProjectPatchInput
): Promise<ClientProject | null> {
  const now = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    let updated: ClientProject | null = null;
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      const idx = portal.projects.findIndex((p) => p.id === projectId);
      if (idx === -1) return;
      const existingProj = portal.projects[idx];
      const curr: ClientProject = {
        ...existingProj,
        milestones: [...existingProj.milestones],
        documents: [...existingProj.documents],
        timeline: Array.isArray(existingProj.timeline)
          ? [...existingProj.timeline]
          : [],
      };
      const timelineEvents: ProjectTimelineEntry[] = [];

      if (patch.status !== undefined && patch.status !== curr.status) {
        curr.status = patch.status;
        timelineEvents.push({
          id: crypto.randomUUID(),
          authorRole: "pts_team",
          authorName: curr.leadName || "PTS Team",
          kind: "status",
          message: `Project stage moved to ${patch.status.replace("_", " ")}.`,
          createdAt: now,
        });
      }
      if (patch.progress !== undefined) {
        curr.progress = patch.progress;
      }
      if (patch.summary !== undefined) curr.summary = patch.summary;
      if (patch.targetDate !== undefined) curr.targetDate = patch.targetDate;

      if (patch.milestoneTitle) {
        curr.milestones.push({
          id: crypto.randomUUID(),
          title: patch.milestoneTitle,
          dueDate: patch.milestoneDueDate || "",
          status: patch.milestoneStatus || "planned",
        });
        timelineEvents.push({
          id: crypto.randomUUID(),
          authorRole: "pts_team",
          authorName: curr.leadName || "PTS Team",
          kind: "milestone",
          message: `Added milestone: ${patch.milestoneTitle}`,
          createdAt: now,
        });
      }

      if (patch.toggleMilestoneId && patch.nextMilestoneStatus) {
        const targetMs = curr.milestones.find(
          (m) => m.id === patch.toggleMilestoneId
        );
        if (targetMs) {
          curr.milestones = curr.milestones.map((m) =>
            m.id === patch.toggleMilestoneId
              ? { ...m, status: patch.nextMilestoneStatus! }
              : m
          );
          timelineEvents.push({
            id: crypto.randomUUID(),
            authorRole: "pts_team",
            authorName: curr.leadName || "PTS Team",
            kind: "milestone",
            message: `Milestone "${targetMs.title}" marked ${patch.nextMilestoneStatus.replace("_", " ")}.`,
            createdAt: now,
          });
        }
      }

      if (patch.documentTitle && patch.documentUrl) {
        curr.documents.push({
          id: crypto.randomUUID(),
          title: patch.documentTitle,
          type: patch.documentType || "deliverable",
          url: patch.documentUrl,
          addedAt: now,
        });
        timelineEvents.push({
          id: crypto.randomUUID(),
          authorRole: "pts_team",
          authorName: curr.leadName || "PTS Team",
          kind: "document",
          message: `Shared document: ${patch.documentTitle}`,
          createdAt: now,
        });
      }

      if (patch.removeDocumentId) {
        curr.documents = curr.documents.filter(
          (d) => d.id !== patch.removeDocumentId
        );
      }

      if (timelineEvents.length > 0) {
        curr.timeline = [...timelineEvents, ...(curr.timeline || [])].slice(0, 60);
      }

      curr.updatedAt = now;
      portal.projects[idx] = curr;
      portal.notifications.unshift({
        id: crypto.randomUUID(),
        clientId: curr.clientId,
        title: `Project Updated: ${curr.title}`,
        detail:
          timelineEvents[0]?.message ||
          `Progress is now ${curr.progress}% (${curr.status.replace("_", " ")}).`,
        createdAt: now,
      });
      updated = curr;
      await writeJsonFile(PORTAL_FILE, portal);
    });
    return updated;
  }

  return withPgTransaction(async (client) => {
    const res = await client.query(
      `SELECT * FROM public.projects WHERE id = $1 FOR UPDATE`,
      [projectId]
    );
    if (!res.rows[0]) return null;
    const baseProj = mapPgProjectRow(res.rows[0]);
    const timelineEvents: ProjectTimelineEntry[] = [];

    const nextStatus = patch.status ?? baseProj.status;
    const nextProgress = patch.progress ?? baseProj.progress;
    const nextSummary = patch.summary !== undefined ? patch.summary : baseProj.summary;
    const nextTargetDateRaw =
      patch.targetDate !== undefined ? patch.targetDate : baseProj.targetDate;
    const nextTargetDate = await formatDateFieldForColumn(
      "projects",
      "target_date",
      nextTargetDateRaw
    );

    if (patch.status !== undefined && patch.status !== baseProj.status) {
      timelineEvents.push({
        id: crypto.randomUUID(),
        authorRole: "pts_team",
        authorName: baseProj.leadName || "PTS Team",
        kind: "status",
        message: `Project stage moved to ${patch.status.replace("_", " ")}.`,
        createdAt: now,
      });
    }

    await client.query(
      `UPDATE public.projects
       SET status = $2,
           progress = $3,
           summary = $4,
           target_date = $5,
           updated_at = $6
       WHERE id = $1`,
      [projectId, nextStatus, nextProgress, nextSummary, nextTargetDate, now]
    );

    if (patch.milestoneTitle) {
      const sortRes = await client.query<{ next_sort: number }>(
        `SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_sort
         FROM public.project_milestones
         WHERE project_id = $1`,
        [projectId]
      );
      const nextSort = Number(sortRes.rows[0]?.next_sort ?? 0);
      const dueDateVal = await formatDateFieldForColumn(
        "project_milestones",
        "due_date",
        patch.milestoneDueDate || ""
      );
      await client.query(
        `INSERT INTO public.project_milestones (id, project_id, title, due_date, status, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          crypto.randomUUID(),
          projectId,
          patch.milestoneTitle,
          dueDateVal,
          patch.milestoneStatus || "planned",
          nextSort,
        ]
      );
      timelineEvents.push({
        id: crypto.randomUUID(),
        authorRole: "pts_team",
        authorName: baseProj.leadName || "PTS Team",
        kind: "milestone",
        message: `Added milestone: ${patch.milestoneTitle}`,
        createdAt: now,
      });
    }

    if (patch.toggleMilestoneId && patch.nextMilestoneStatus) {
      const msUpd = await client.query<{ title: string }>(
        `UPDATE public.project_milestones
         SET status = $3
         WHERE id = $1 AND project_id = $2
         RETURNING title`,
        [patch.toggleMilestoneId, projectId, patch.nextMilestoneStatus]
      );
      if (msUpd.rowCount && msUpd.rows[0]) {
        timelineEvents.push({
          id: crypto.randomUUID(),
          authorRole: "pts_team",
          authorName: baseProj.leadName || "PTS Team",
          kind: "milestone",
          message: `Milestone "${msUpd.rows[0].title}" marked ${patch.nextMilestoneStatus.replace("_", " ")}.`,
          createdAt: now,
        });
      }
    }

    if (patch.documentTitle && patch.documentUrl) {
      await client.query(
        `INSERT INTO public.project_documents (id, project_id, title, type, url, added_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          crypto.randomUUID(),
          projectId,
          patch.documentTitle,
          patch.documentType || "deliverable",
          patch.documentUrl,
          now,
        ]
      );
      timelineEvents.push({
        id: crypto.randomUUID(),
        authorRole: "pts_team",
        authorName: baseProj.leadName || "PTS Team",
        kind: "document",
        message: `Shared document: ${patch.documentTitle}`,
        createdAt: now,
      });
    }

    if (patch.removeDocumentId) {
      await client.query(
        `DELETE FROM public.project_documents WHERE id = $1 AND project_id = $2`,
        [patch.removeDocumentId, projectId]
      );
    }

    for (const ev of timelineEvents) {
      await client.query(
        `INSERT INTO public.project_timeline_entries (
          id, project_id, author_role, author_name, kind, message, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [ev.id, projectId, ev.authorRole, ev.authorName, ev.kind, ev.message, ev.createdAt]
      );
    }

    await client.query(
      `INSERT INTO public.client_notifications (id, client_id, title, detail, created_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        crypto.randomUUID(),
        baseProj.clientId,
        `Project Updated: ${baseProj.title}`,
        timelineEvents[0]?.message ||
          `Progress is now ${nextProgress}% (${nextStatus.replace("_", " ")}).`,
        now,
      ]
    );

    return fetchProjectWithRelationsPg(client, projectId);
  });
}

export async function appendProjectTimelineRepo(options: {
  projectId: string;
  actorRole: "pts_team" | "client";
  clientId?: string;
  buildEntry: (curr: ClientProject, now: string) => {
    entry: ProjectTimelineEntry;
    notification?: ClientNotification;
  };
}): Promise<
  | { status: "ok"; project: ClientProject }
  | { status: "not_found" }
  | { status: "forbidden" }
> {
  const now = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    let notFound = false;
    let forbidden = false;
    let updated: ClientProject | null = null;
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      const idx = portal.projects.findIndex((p) => p.id === options.projectId);
      if (idx === -1) {
        notFound = true;
        return;
      }
      const curr = portal.projects[idx];
      if (options.actorRole === "client" && curr.clientId !== options.clientId) {
        forbidden = true;
        return;
      }
      const { entry, notification } = options.buildEntry(curr, now);
      const nextProj: ClientProject = {
        ...curr,
        timeline: [entry, ...(curr.timeline || [])].slice(0, 60),
        updatedAt: now,
      };
      portal.projects[idx] = nextProj;
      updated = nextProj;
      if (notification) portal.notifications.unshift(notification);
      await writeJsonFile(PORTAL_FILE, portal);
    });
    if (notFound) return { status: "not_found" };
    if (forbidden) return { status: "forbidden" };
    return { status: "ok", project: updated! };
  }

  return withPgTransaction(async (client) => {
    const res = await client.query(
      `SELECT * FROM public.projects WHERE id = $1 FOR UPDATE`,
      [options.projectId]
    );
    if (!res.rows[0]) return { status: "not_found" as const };
    const curr = mapPgProjectRow(res.rows[0]);
    if (options.actorRole === "client" && curr.clientId !== options.clientId) {
      return { status: "forbidden" as const };
    }
    const { entry, notification } = options.buildEntry(curr, now);

    await client.query(
      `INSERT INTO public.project_timeline_entries (
        id, project_id, author_role, author_name, kind, message, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        entry.id,
        options.projectId,
        entry.authorRole,
        entry.authorName,
        entry.kind,
        entry.message,
        entry.createdAt,
      ]
    );
    await client.query(`UPDATE public.projects SET updated_at = $2 WHERE id = $1`, [
      options.projectId,
      now,
    ]);

    if (notification) {
      await client.query(
        `INSERT INTO public.client_notifications (id, client_id, title, detail, created_at)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          notification.id,
          notification.clientId,
          notification.title,
          notification.detail,
          notification.createdAt,
        ]
      );
    }

    const fullProject = await fetchProjectWithRelationsPg(client, options.projectId);
    return { status: "ok" as const, project: fullProject! };
  });
}

export async function createClientTicketRepo(
  clientId: string,
  projectId: string,
  ticket: ClientTicket
): Promise<{ status: "ok"; ticket: ClientTicket } | { status: "project_forbidden" }> {
  if (!isDatabaseConfigured()) {
    let forbidden = false;
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      if (projectId) {
        const proj = portal.projects.find((p) => p.id === projectId);
        if (!proj || proj.clientId !== clientId) {
          forbidden = true;
          return;
        }
      }
      portal.tickets.unshift(ticket);
      await writeJsonFile(PORTAL_FILE, portal);
    });
    return forbidden ? { status: "project_forbidden" } : { status: "ok", ticket };
  }

  try {
    return await withPgTransaction(async (client) => {
      if (projectId) {
        const projRes = await client.query<{ client_id: string }>(
          `SELECT client_id FROM public.projects WHERE id = $1 LIMIT 1`,
          [projectId]
        );
        if (!projRes.rows[0] || String(projRes.rows[0].client_id) !== clientId) {
          return { status: "project_forbidden" as const };
        }
      }

      await client.query(
        `INSERT INTO public.tickets (
          id, client_id, project_id, subject, priority, status, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          ticket.id,
          ticket.clientId,
          projectId || null,
          ticket.subject,
          ticket.priority,
          ticket.status,
          ticket.createdAt,
          ticket.updatedAt,
        ]
      );

      for (const msg of ticket.messages || []) {
        await client.query(
          `INSERT INTO public.ticket_messages (
            id, ticket_id, sender_role, sender_name, message, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6)`,
          [msg.id, ticket.id, msg.senderRole, msg.senderName, msg.message, msg.createdAt]
        );
      }

      return { status: "ok" as const, ticket };
    });
  } catch (err) {
    const pgErr = err as { code?: string };
    if (pgErr?.code === "23503") {
      return { status: "project_forbidden" };
    }
    throw err;
  }
}

export async function replyAdminTicketRepo(
  ticketId: string,
  messageText: string,
  nextStatus?: ClientTicket["status"]
): Promise<ClientTicket | null> {
  const now = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    let updatedTicket: ClientTicket | null = null;
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      const idx = portal.tickets.findIndex((t) => t.id === ticketId);
      if (idx === -1) return;
      const curr = { ...portal.tickets[idx] };
      curr.messages = [
        ...curr.messages,
        {
          id: crypto.randomUUID(),
          senderRole: "pts_team",
          senderName: "PTS Support Team",
          message: messageText,
          createdAt: now,
        },
      ];
      if (nextStatus) {
        curr.status = nextStatus;
      } else if (curr.status === "open") {
        curr.status = "in_progress";
      }
      curr.updatedAt = now;
      portal.tickets[idx] = curr;
      updatedTicket = curr;

      portal.notifications.unshift({
        id: crypto.randomUUID(),
        clientId: curr.clientId,
        title: `Support Reply: ${curr.subject}`,
        detail: "The PTS engineering desk posted an update on your request.",
        createdAt: now,
      });
      await writeJsonFile(PORTAL_FILE, portal);
    });
    return updatedTicket;
  }

  return withPgTransaction(async (client) => {
    const res = await client.query(
      `SELECT * FROM public.tickets WHERE id = $1 FOR UPDATE`,
      [ticketId]
    );
    if (!res.rows[0]) return null;
    const curr = mapPgTicketRow(res.rows[0]);
    const resolvedStatus = nextStatus
      ? nextStatus
      : curr.status === "open"
      ? "in_progress"
      : curr.status;

    const updRes = await client.query(
      `UPDATE public.tickets
       SET status = $2, updated_at = $3
       WHERE id = $1
       RETURNING *`,
      [ticketId, resolvedStatus, now]
    );

    await client.query(
      `INSERT INTO public.ticket_messages (
        id, ticket_id, sender_role, sender_name, message, created_at
      ) VALUES ($1, $2, 'pts_team', 'PTS Support Team', $3, $4)`,
      [crypto.randomUUID(), ticketId, messageText, now]
    );

    await client.query(
      `INSERT INTO public.client_notifications (id, client_id, title, detail, created_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        crypto.randomUUID(),
        curr.clientId,
        `Support Reply: ${curr.subject}`,
        "The PTS engineering desk posted an update on your request.",
        now,
      ]
    );

    const msgRes = await client.query(
      `SELECT * FROM public.ticket_messages WHERE ticket_id = $1 ORDER BY created_at ASC`,
      [ticketId]
    );

    return mapPgTicketRow(updRes.rows[0], msgRes.rows.map(mapPgTicketMessageRow));
  });
}

export async function replyClientTicketRepo(
  ticketId: string,
  clientId: string,
  senderName: string,
  messageText: string
): Promise<
  | { status: "ok"; ticket: ClientTicket }
  | { status: "not_found" }
  | { status: "forbidden" }
> {
  const now = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    let notFound = false;
    let forbidden = false;
    let updatedTicket: ClientTicket | null = null;
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      const idx = portal.tickets.findIndex((t) => t.id === ticketId);
      if (idx === -1) {
        notFound = true;
        return;
      }
      if (portal.tickets[idx].clientId !== clientId) {
        forbidden = true;
        return;
      }
      const curr = { ...portal.tickets[idx] };
      curr.messages = [
        ...curr.messages,
        {
          id: crypto.randomUUID(),
          senderRole: "client",
          senderName,
          message: messageText,
          createdAt: now,
        },
      ];
      if (curr.status === "resolved") curr.status = "open";
      curr.updatedAt = now;
      portal.tickets[idx] = curr;
      updatedTicket = curr;
      await writeJsonFile(PORTAL_FILE, portal);
    });
    if (notFound) return { status: "not_found" };
    if (forbidden) return { status: "forbidden" };
    return { status: "ok", ticket: updatedTicket! };
  }

  return withPgTransaction(async (client) => {
    const res = await client.query(
      `SELECT * FROM public.tickets WHERE id = $1 FOR UPDATE`,
      [ticketId]
    );
    if (!res.rows[0]) return { status: "not_found" as const };
    const curr = mapPgTicketRow(res.rows[0]);
    if (curr.clientId !== clientId) return { status: "forbidden" as const };

    const nextStatus = curr.status === "resolved" ? "open" : curr.status;
    const updRes = await client.query(
      `UPDATE public.tickets
       SET status = $2, updated_at = $3
       WHERE id = $1
       RETURNING *`,
      [ticketId, nextStatus, now]
    );

    await client.query(
      `INSERT INTO public.ticket_messages (
        id, ticket_id, sender_role, sender_name, message, created_at
      ) VALUES ($1, $2, 'client', $3, $4, $5)`,
      [crypto.randomUUID(), ticketId, senderName, messageText, now]
    );

    const msgRes = await client.query(
      `SELECT * FROM public.ticket_messages WHERE ticket_id = $1 ORDER BY created_at ASC`,
      [ticketId]
    );

    return {
      status: "ok" as const,
      ticket: mapPgTicketRow(updRes.rows[0], msgRes.rows.map(mapPgTicketMessageRow)),
    };
  });
}

// ============================================================================
// AUDIT LOGS
// ============================================================================
export async function appendAuditEntryRepo(
  entry: Omit<AuditEntry, "id" | "timestamp">
): Promise<AuditEntry> {
  if (!isDatabaseConfigured()) {
    return appendAuditEntry(entry);
  }
  const fullEntry: AuditEntry = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...entry,
  };
  await pgQuery(
    `INSERT INTO public.audit_logs (
      id, timestamp, actor_role, actor_label, action, target_type, target_id, detail
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      fullEntry.id,
      fullEntry.timestamp,
      fullEntry.actorRole,
      fullEntry.actorLabel,
      fullEntry.action,
      fullEntry.targetType,
      fullEntry.targetId,
      fullEntry.detail,
    ]
  );
  return fullEntry;
}

export async function listAuditLogsRepo(limit = 500): Promise<AuditEntry[]> {
  if (!isDatabaseConfigured()) {
    const logs = await readJsonArray<AuditEntry>(AUDIT_FILE);
    return logs.slice(0, limit);
  }
  const res = await pgQuery(
    `SELECT * FROM public.audit_logs ORDER BY timestamp DESC LIMIT $1`,
    [limit]
  );
  return res.rows.map((r) => ({
    id: String(r.id),
    timestamp: toIsoTimestamp(r.timestamp),
    actorRole: r.actor_role as AuditEntry["actorRole"],
    actorLabel: String(r.actor_label),
    action: String(r.action),
    targetType: String(r.target_type),
    targetId: String(r.target_id),
    detail: String(r.detail),
  }));
}

// ============================================================================
// UPLOAD VERIFICATION REGISTRY (CLOUDFLARE R2 + LOCAL TRACKING)
// ============================================================================
export async function createPendingUploadRecordRepo(
  record: Omit<UploadRecordEntry, "status" | "createdAt" | "verifiedAt">
): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await pgQuery(
    `INSERT INTO public.upload_records (
      stored_name, kind, original_file_name, mime_type, object_key, size_bytes,
      storage_provider, status, created_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', NOW())`,
    [
      record.storedName,
      record.kind,
      record.originalFileName,
      record.mimeType,
      record.objectKey,
      record.sizeBytes,
      record.storageProvider,
    ]
  );
}

export async function createVerifiedLocalUploadRecordRepo(
  record: Omit<UploadRecordEntry, "status" | "createdAt" | "verifiedAt" | "storageProvider">
): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await pgQuery(
    `INSERT INTO public.upload_records (
      stored_name, kind, original_file_name, mime_type, object_key, size_bytes,
      storage_provider, status, created_at, verified_at
    ) VALUES ($1, $2, $3, $4, $5, $6, 'local', 'verified', NOW(), NOW())`,
    [
      record.storedName,
      record.kind,
      record.originalFileName,
      record.mimeType,
      record.objectKey,
      record.sizeBytes,
    ]
  );
}

export async function findUploadRecordRepo(
  storedName: string
): Promise<UploadRecordEntry | null> {
  if (!isDatabaseConfigured()) return null;
  const res = await pgQuery(
    `SELECT * FROM public.upload_records WHERE stored_name = $1 LIMIT 1`,
    [storedName]
  );
  if (!res.rows[0]) return null;
  const r = res.rows[0];
  return {
    storedName: String(r.stored_name),
    kind: r.kind as "resume" | "salary_slip",
    originalFileName: String(r.original_file_name),
    mimeType: String(r.mime_type ?? ""),
    objectKey: String(r.object_key),
    sizeBytes: Number(r.size_bytes),
    storageProvider: r.storage_provider as "r2" | "local",
    status: r.status as "pending" | "verified",
    createdAt: toIsoTimestamp(r.created_at),
    verifiedAt: r.verified_at ? toIsoTimestamp(r.verified_at) : undefined,
  };
}

export async function markUploadRecordVerifiedRepo(
  storedName: string,
  actualSizeBytes: number
): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await pgQuery(
    `UPDATE public.upload_records
     SET status = 'verified', size_bytes = $2, verified_at = NOW()
     WHERE stored_name = $1`,
    [storedName, actualSizeBytes]
  );
}

export async function deleteUploadRecordRepo(storedName: string): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await pgQuery(`DELETE FROM public.upload_records WHERE stored_name = $1`, [
    storedName,
  ]);
}
