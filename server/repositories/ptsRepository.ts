import crypto from "node:crypto";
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
  appendAuditEntry,
  enqueueWrite,
  getStoragePersistenceMode,
  normalizeAppointmentSlot,
  normalizeLead,
  readAuthState,
  readJsonArray,
  readPortalState,
  revokeSessionToken,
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
  type ProjectTimelineEntry,
  type StoredBlogComment,
  type StoredLead,
  type StoredSubscriber,
} from "../storage.js";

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

function mapPgLeadRow(row: Record<string, unknown>): NormalizedLead {
  return normalizeLead({
    id: String(row.id),
    type: row.type as StoredLead["type"],
    name: String(row.name),
    email: String(row.email),
    phone: String(row.phone ?? ""),
    company: String(row.company ?? ""),
    service: String(row.service ?? ""),
    budgetRange: String(row.budget_range ?? ""),
    preferredDate: String(row.preferred_date ?? ""),
    message: String(row.message ?? ""),
    source: String(row.source ?? "website"),
    meta: (row.meta as StoredLead["meta"]) || undefined,
    receivedAt: new Date(String(row.received_at)).toISOString(),
    status: row.status as LeadStatus,
    priority: row.priority as LeadPriority,
    assignee: String(row.assignee ?? ""),
    followUpDate: String(row.follow_up_date ?? ""),
    internalNotes: String(row.internal_notes ?? ""),
    commLog: Array.isArray(row.comm_log) ? (row.comm_log as LeadNoteEntry[]) : [],
    aiAnalysis: (row.ai_analysis as LeadAiAnalysis) || undefined,
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  });
}

function mapPgAppointmentRow(row: Record<string, unknown>): AppointmentRecord {
  return {
    id: String(row.id),
    bookingRef: String(row.booking_ref),
    date: String(row.date),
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
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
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
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

function mapPgProjectRow(row: Record<string, unknown>): ClientProject {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    title: String(row.title),
    serviceCategory: String(row.service_category),
    status: row.status as ClientProject["status"],
    progress: Number(row.progress ?? 0),
    leadName: String(row.lead_name ?? "Rahul Pawar"),
    startDate: String(row.start_date ?? ""),
    targetDate: String(row.target_date ?? ""),
    summary: String(row.summary ?? ""),
    milestones: Array.isArray(row.milestones)
      ? (row.milestones as ClientProject["milestones"])
      : [],
    documents: Array.isArray(row.documents)
      ? (row.documents as ClientProject["documents"])
      : [],
    timeline: Array.isArray(row.timeline)
      ? (row.timeline as ProjectTimelineEntry[])
      : [],
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

function mapPgTicketRow(row: Record<string, unknown>): ClientTicket {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    projectId: String(row.project_id ?? ""),
    subject: String(row.subject),
    priority: row.priority as ClientTicket["priority"],
    status: row.status as ClientTicket["status"],
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
    messages: Array.isArray(row.messages)
      ? (row.messages as ClientTicket["messages"])
      : [],
  };
}

function mapPgNotificationRow(row: Record<string, unknown>): ClientNotification {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    title: String(row.title),
    detail: String(row.detail),
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

// ============================================================================
// LEADS
// ============================================================================
export async function listLeadsRepo(): Promise<NormalizedLead[]> {
  if (!isDatabaseConfigured()) {
    const raw = await readJsonArray<StoredLead>(LEADS_FILE);
    return raw.map(normalizeLead);
  }
  const res = await pgQuery(
    `SELECT * FROM public.leads ORDER BY received_at DESC`
  );
  return res.rows.map(mapPgLeadRow);
}

export async function findLeadByIdRepo(id: string): Promise<NormalizedLead | null> {
  if (!isDatabaseConfigured()) {
    const raw = await readJsonArray<StoredLead>(LEADS_FILE);
    const found = raw.find((item) => item.id === id);
    return found ? normalizeLead(found) : null;
  }
  const res = await pgQuery(`SELECT * FROM public.leads WHERE id = $1 LIMIT 1`, [id]);
  return res.rows[0] ? mapPgLeadRow(res.rows[0]) : null;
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

  await pgQuery(
    `INSERT INTO public.leads (
      id, type, name, email, phone, company, service, budget_range, preferred_date,
      message, source, meta, received_at, status, priority, assignee, follow_up_date,
      internal_notes, comm_log, ai_analysis, updated_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9,
      $10, $11, $12::jsonb, $13, $14, $15, $16, $17,
      $18, $19::jsonb, $20::jsonb, $21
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
      record.preferredDate,
      record.message,
      record.source,
      record.meta ? JSON.stringify(record.meta) : null,
      record.receivedAt,
      record.status,
      record.priority,
      record.assignee,
      record.followUpDate,
      record.internalNotes,
      JSON.stringify(record.commLog),
      record.aiAnalysis ? JSON.stringify(record.aiAnalysis) : null,
      record.updatedAt,
    ]
  );
  return record;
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
  const res = await pgQuery(
    `UPDATE public.leads
     SET status = COALESCE($2, status),
         priority = COALESCE($3, priority),
         assignee = COALESCE($4, assignee),
         follow_up_date = COALESCE($5, follow_up_date),
         internal_notes = COALESCE($6, internal_notes),
         ai_analysis = COALESCE($7::jsonb, ai_analysis),
         updated_at = $8
     WHERE id = $1
     RETURNING *`,
    [
      leadId,
      patch.status ?? null,
      patch.priority ?? null,
      patch.assignee ?? null,
      patch.followUpDate ?? null,
      patch.internalNotes ?? null,
      patch.aiAnalysis ? JSON.stringify(patch.aiAnalysis) : null,
      now,
    ]
  );
  return res.rows[0] ? mapPgLeadRow(res.rows[0]) : null;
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
    const currRes = await client.query(
      `SELECT * FROM public.leads WHERE id = $1 FOR UPDATE`,
      [leadId]
    );
    if (!currRes.rows[0]) return null;
    const current = mapPgLeadRow(currRes.rows[0]);
    const nextLog = [entry, ...current.commLog];
    const updRes = await client.query(
      `UPDATE public.leads
       SET comm_log = $2::jsonb, updated_at = $3
       WHERE id = $1
       RETURNING *`,
      [leadId, JSON.stringify(nextLog), entry.createdAt]
    );
    return mapPgLeadRow(updRes.rows[0]);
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

  const res = await pgQuery<{ name: string }>(
    `DELETE FROM public.leads WHERE id = $1 RETURNING name`,
    [leadId]
  );
  if (!res.rows[0]) return { deleted: false, removedName: "" };
  return { deleted: true, removedName: String(res.rows[0].name) };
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
    subscribedAt: new Date(String(r.subscribed_at)).toISOString(),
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
      subscribedAt: new Date(String(inserted.rows[0].subscribed_at)).toISOString(),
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
      ? new Date(String(existing.rows[0].subscribed_at)).toISOString()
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
    createdAt: new Date(String(r.created_at)).toISOString(),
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
          a.email.toLowerCase() === appointment.email &&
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

  try {
    await withPgTransaction(async (client) => {
      const slotRes = await client.query(
        `SELECT 1 FROM public.appointments
         WHERE date = $1 AND time_slot = $2 AND status <> 'cancelled' LIMIT 1`,
        [appointment.date, appointment.timeSlot]
      );
      if (slotRes.rows[0]) {
        throw new AppointmentConflictError(
          "That IST time slot has already been reserved. Please choose another available slot."
        );
      }

      const emailRes = await client.query(
        `SELECT 1 FROM public.appointments
         WHERE date = $1 AND lower(email) = $2 AND status <> 'cancelled' LIMIT 1`,
        [appointment.date, appointment.email.toLowerCase()]
      );
      if (emailRes.rows[0]) {
        throw new AppointmentConflictError(
          "An active booking already exists for this email on the selected date. Contact our desk if you need to reschedule."
        );
      }

      await client.query(
        `INSERT INTO public.leads (
          id, type, name, email, phone, company, service, budget_range, preferred_date,
          message, source, meta, received_at, status, priority, assignee, follow_up_date,
          internal_notes, comm_log, ai_analysis, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9,
          $10, $11, $12::jsonb, $13, $14, $15, $16, $17,
          $18, $19::jsonb, NULL, $20
        )`,
        [
          mirroredLead.id,
          mirroredLead.type,
          mirroredLead.name,
          mirroredLead.email,
          mirroredLead.phone,
          mirroredLead.company,
          mirroredLead.service,
          mirroredLead.budgetRange,
          mirroredLead.preferredDate,
          mirroredLead.message,
          mirroredLead.source,
          mirroredLead.meta ? JSON.stringify(mirroredLead.meta) : null,
          mirroredLead.receivedAt,
          mirroredLead.status,
          mirroredLead.priority,
          mirroredLead.assignee,
          mirroredLead.followUpDate,
          mirroredLead.internalNotes,
          JSON.stringify(mirroredLead.commLog),
          mirroredLead.updatedAt,
        ]
      );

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
          appointment.id,
          appointment.bookingRef,
          appointment.date,
          appointment.timeSlot,
          appointment.timezone,
          appointment.visitorTimezone,
          appointment.consultationType,
          appointment.service,
          appointment.department,
          appointment.name,
          appointment.email,
          appointment.phone,
          appointment.company,
          appointment.message,
          appointment.status,
          appointment.assignee,
          appointment.meetingNotes,
          appointment.leadId || null,
          appointment.createdAt,
          appointment.updatedAt,
        ]
      );
    });
    return { ok: true, appointment };
  } catch (err) {
    if (err instanceof AppointmentConflictError) {
      return { ok: false, conflictError: err.message };
    }
    const pgErr = err as { code?: string; constraint?: string };
    if (pgErr?.code === "23505") {
      const msg = pgErr.constraint?.includes("email")
        ? "An active booking already exists for this email on the selected date. Contact our desk if you need to reschedule."
        : "That IST time slot has already been reserved. Please choose another available slot.";
      return { ok: false, conflictError: msg };
    }
    throw err;
  }
}

class AppointmentConflictError extends Error {}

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

      if (
        (patch.date !== undefined || patch.timeSlot !== undefined) &&
        targetStatus !== "cancelled"
      ) {
        if (!validSlots.includes(targetSlot)) {
          errorMsg = "Selected time slot is outside IST business hours.";
          return;
        }
        if (isSunday(targetDate)) {
          errorMsg = "Cannot reschedule to a Sunday.";
          return;
        }
        const collision = items.some(
          (a) =>
            a.id !== apptId &&
            a.date === targetDate &&
            normalizeAppointmentSlot(a.timeSlot) === targetSlot &&
            a.status !== "cancelled"
        );
        if (collision) {
          errorMsg = "Another active appointment already occupies that slot.";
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

      if (
        (patch.date !== undefined || patch.timeSlot !== undefined) &&
        targetStatus !== "cancelled"
      ) {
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
              `${updated.date} · ${updated.timeSlot} IST`,
              updated.assignee || leadNorm.assignee,
              updated.date,
              nextLeadStatus,
              now,
            ]
          );
        }
      }

      return { status: "ok" as const, appointment: updated };
    });
  } catch (err) {
    const pgErr = err as { code?: string };
    if (pgErr?.code === "23505") {
      return {
        status: "conflict",
        error: "Another active appointment already occupies that slot.",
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
    admin_salt: string;
    admin_hash: string;
    admin_claimed_at: string;
  }>(`SELECT admin_salt, admin_hash, admin_claimed_at FROM public.admin_credentials WHERE id = 'pts-admin' LIMIT 1`);
  if (!res.rows[0]) return {};
  return {
    adminSalt: String(res.rows[0].admin_salt),
    adminHash: String(res.rows[0].admin_hash),
    adminClaimedAt: new Date(String(res.rows[0].admin_claimed_at)).toISOString(),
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
    `INSERT INTO public.admin_credentials (id, admin_salt, admin_hash, admin_claimed_at)
     VALUES ('pts-admin', $1, $2, $3)
     ON CONFLICT (id) DO NOTHING
     RETURNING id`,
    [salt, hash, claimedAt]
  );
  return Boolean(res.rows[0]);
}

export async function isSessionTokenRevokedRepo(jti: string): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    return false; // synchronous verifySessionToken already checks in-memory revokedTokenIds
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
    `SELECT * FROM public.client_accounts ORDER BY created_at DESC`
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
    `SELECT * FROM public.client_accounts WHERE lower(email) = $1 LIMIT 1`,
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
    `SELECT * FROM public.client_accounts WHERE id = $1 LIMIT 1`,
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
      `INSERT INTO public.client_accounts (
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
  const [projRes, tickRes, notifRes] = await Promise.all([
    pgQuery(`SELECT * FROM public.client_projects ORDER BY updated_at DESC`),
    pgQuery(`SELECT * FROM public.client_tickets ORDER BY updated_at DESC`),
    pgQuery(
      `SELECT * FROM public.client_notifications ORDER BY created_at DESC LIMIT 500`
    ),
  ]);
  return {
    projects: projRes.rows.map(mapPgProjectRow),
    tickets: tickRes.rows.map(mapPgTicketRow),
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

  const [client, projRes, tickRes, notifRes] = await Promise.all([
    findClientByIdRepo(clientId),
    pgQuery(
      `SELECT * FROM public.client_projects WHERE client_id = $1 ORDER BY updated_at DESC`,
      [clientId]
    ),
    pgQuery(
      `SELECT * FROM public.client_tickets WHERE client_id = $1 ORDER BY updated_at DESC`,
      [clientId]
    ),
    pgQuery(
      `SELECT * FROM public.client_notifications WHERE client_id = $1 ORDER BY created_at DESC LIMIT 20`,
      [clientId]
    ),
  ]);

  return {
    client,
    projects: projRes.rows.map(mapPgProjectRow),
    tickets: tickRes.rows.map(mapPgTicketRow),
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

  await withPgTransaction(async (client) => {
    await client.query(
      `INSERT INTO public.client_projects (
        id, client_id, title, service_category, status, progress, lead_name,
        start_date, target_date, summary, milestones, documents, timeline, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12::jsonb, $13::jsonb, $14)`,
      [
        project.id,
        project.clientId,
        project.title,
        project.serviceCategory,
        project.status,
        project.progress,
        project.leadName,
        project.startDate,
        project.targetDate,
        project.summary,
        JSON.stringify(project.milestones || []),
        JSON.stringify(project.documents || []),
        JSON.stringify(project.timeline || []),
        project.updatedAt,
      ]
    );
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
  applyUpdate: (curr: ClientProject, now: string) => {
    updated: ClientProject;
    notification: ClientNotification;
  }
): Promise<ClientProject | null> {
  const now = new Date().toISOString();

  if (!isDatabaseConfigured()) {
    let updated: ClientProject | null = null;
    await enqueueWrite(async () => {
      const portal = await readPortalState();
      const idx = portal.projects.findIndex((p) => p.id === projectId);
      if (idx === -1) return;
      const result = applyUpdate(portal.projects[idx], now);
      portal.projects[idx] = result.updated;
      portal.notifications.unshift(result.notification);
      updated = result.updated;
      await writeJsonFile(PORTAL_FILE, portal);
    });
    return updated;
  }

  return withPgTransaction(async (client) => {
    const res = await client.query(
      `SELECT * FROM public.client_projects WHERE id = $1 FOR UPDATE`,
      [projectId]
    );
    if (!res.rows[0]) return null;
    const curr = mapPgProjectRow(res.rows[0]);
    const { updated, notification } = applyUpdate(curr, now);

    await client.query(
      `UPDATE public.client_projects
       SET status = $2,
           progress = $3,
           summary = $4,
           target_date = $5,
           milestones = $6::jsonb,
           documents = $7::jsonb,
           timeline = $8::jsonb,
           updated_at = $9
       WHERE id = $1`,
      [
        projectId,
        updated.status,
        updated.progress,
        updated.summary,
        updated.targetDate,
        JSON.stringify(updated.milestones || []),
        JSON.stringify(updated.documents || []),
        JSON.stringify(updated.timeline || []),
        updated.updatedAt,
      ]
    );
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
    return updated;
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
      `SELECT * FROM public.client_projects WHERE id = $1 FOR UPDATE`,
      [options.projectId]
    );
    if (!res.rows[0]) return { status: "not_found" as const };
    const curr = mapPgProjectRow(res.rows[0]);
    if (options.actorRole === "client" && curr.clientId !== options.clientId) {
      return { status: "forbidden" as const };
    }
    const { entry, notification } = options.buildEntry(curr, now);
    const nextTimeline = [entry, ...(curr.timeline || [])].slice(0, 60);
    const updRes = await client.query(
      `UPDATE public.client_projects
       SET timeline = $2::jsonb, updated_at = $3
       WHERE id = $1
       RETURNING *`,
      [options.projectId, JSON.stringify(nextTimeline), now]
    );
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
    return { status: "ok" as const, project: mapPgProjectRow(updRes.rows[0]) };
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

  return withPgTransaction(async (client) => {
    if (projectId) {
      const projRes = await client.query<{ client_id: string }>(
        `SELECT client_id FROM public.client_projects WHERE id = $1 LIMIT 1`,
        [projectId]
      );
      if (!projRes.rows[0] || String(projRes.rows[0].client_id) !== clientId) {
        return { status: "project_forbidden" as const };
      }
    }
    await client.query(
      `INSERT INTO public.client_tickets (
        id, client_id, project_id, subject, priority, status, created_at, updated_at, messages
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)`,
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
    return { status: "ok" as const, ticket };
  });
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
      `SELECT * FROM public.client_tickets WHERE id = $1 FOR UPDATE`,
      [ticketId]
    );
    if (!res.rows[0]) return null;
    const curr = mapPgTicketRow(res.rows[0]);
    const messages = [
      ...curr.messages,
      {
        id: crypto.randomUUID(),
        senderRole: "pts_team" as const,
        senderName: "PTS Support Team",
        message: messageText,
        createdAt: now,
      },
    ];
    const resolvedStatus = nextStatus
      ? nextStatus
      : curr.status === "open"
      ? "in_progress"
      : curr.status;
    const updRes = await client.query(
      `UPDATE public.client_tickets
       SET status = $2, messages = $3::jsonb, updated_at = $4
       WHERE id = $1
       RETURNING *`,
      [ticketId, resolvedStatus, JSON.stringify(messages), now]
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
    return mapPgTicketRow(updRes.rows[0]);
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
      `SELECT * FROM public.client_tickets WHERE id = $1 FOR UPDATE`,
      [ticketId]
    );
    if (!res.rows[0]) return { status: "not_found" as const };
    const curr = mapPgTicketRow(res.rows[0]);
    if (curr.clientId !== clientId) return { status: "forbidden" as const };

    const messages = [
      ...curr.messages,
      {
        id: crypto.randomUUID(),
        senderRole: "client" as const,
        senderName,
        message: messageText,
        createdAt: now,
      },
    ];
    const nextStatus = curr.status === "resolved" ? "open" : curr.status;
    const updRes = await client.query(
      `UPDATE public.client_tickets
       SET status = $2, messages = $3::jsonb, updated_at = $4
       WHERE id = $1
       RETURNING *`,
      [ticketId, nextStatus, JSON.stringify(messages), now]
    );
    return { status: "ok" as const, ticket: mapPgTicketRow(updRes.rows[0]) };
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
    timestamp: new Date(String(r.timestamp)).toISOString(),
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
    createdAt: new Date(String(r.created_at)).toISOString(),
    verifiedAt: r.verified_at ? new Date(String(r.verified_at)).toISOString() : undefined,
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
