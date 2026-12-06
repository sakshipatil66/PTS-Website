import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const CONFIGURED_DATA_DIR =
  process.env.PTS_DATA_DIR?.trim() || process.env.DATA_DIR?.trim() || "";

export const DATA_DIR = CONFIGURED_DATA_DIR
  ? path.resolve(process.cwd(), CONFIGURED_DATA_DIR)
  : process.env.VERCEL
  ? path.join(os.tmpdir(), "pts-data")
  : path.resolve(process.cwd(), "data");

export function getStoragePersistenceMode(): {
  dataDir: string;
  isEphemeralServerless: boolean;
} {
  return {
    dataDir: DATA_DIR,
    isEphemeralServerless: Boolean(process.env.VERCEL && !CONFIGURED_DATA_DIR),
  };
}

export const LEADS_FILE = path.join(DATA_DIR, "leads.json");
export const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");
export const AUTH_FILE = path.join(DATA_DIR, "auth.json");
export const PORTAL_FILE = path.join(DATA_DIR, "portal.json");
export const AUDIT_FILE = path.join(DATA_DIR, "audit.json");
export const APPOINTMENTS_FILE = path.join(DATA_DIR, "appointments.json");
export const REVOKED_TOKENS_FILE = path.join(DATA_DIR, "revoked_tokens.json");
export const BLOG_COMMENTS_FILE = path.join(DATA_DIR, "blog_comments.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

export interface StoredBlogComment {
  id: string;
  slug: string;
  name: string;
  email: string;
  comment: string;
  createdAt: string;
}

export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "lost"
  | "archived";

export type LeadPriority = "low" | "medium" | "high";

export interface LeadNoteEntry {
  id: string;
  author: string;
  channel: "note" | "email" | "call" | "whatsapp" | "meeting";
  content: string;
  createdAt: string;
}

export interface LeadAiAnalysis {
  suggestedPriority: LeadPriority;
  categorySummary: string;
  recommendedServices: string[];
  suggestedReply: string;
  analyzedAt: string;
}

export interface StoredLead {
  id: string;
  type:
    | "contact"
    | "demo"
    | "booking"
    | "appointment"
    | "solution_finder"
    | "roi_calculator"
    | "product_configurator"
    | "readiness_assessment"
    | "career";
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budgetRange: string;
  preferredDate: string;
  message: string;
  source: string;
  meta?: Record<string, string | number | boolean>;
  receivedAt: string;
  status?: LeadStatus;
  priority?: LeadPriority;
  assignee?: string;
  followUpDate?: string;
  internalNotes?: string;
  commLog?: LeadNoteEntry[];
  aiAnalysis?: LeadAiAnalysis;
  updatedAt?: string;
}

export interface NormalizedLead extends StoredLead {
  status: LeadStatus;
  priority: LeadPriority;
  assignee: string;
  followUpDate: string;
  internalNotes: string;
  commLog: LeadNoteEntry[];
  updatedAt: string;
}

export interface StoredSubscriber {
  id: string;
  email: string;
  source: string;
  subscribedAt: string;
}

export interface ClientAccount {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  passcodeSalt: string;
  passcodeHash: string;
  active: boolean;
  createdAt: string;
}

export interface PublicClientAccount {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  active: boolean;
  createdAt: string;
}

export interface AuthState {
  adminSalt?: string;
  adminHash?: string;
  adminClaimedAt?: string;
  clients: ClientAccount[];
}

export interface ProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  status: "planned" | "in_progress" | "completed";
}

export interface ProjectDocument {
  id: string;
  title: string;
  type: "proposal" | "architecture" | "invoice" | "deliverable";
  url: string;
  addedAt: string;
}

export interface ProjectTimelineEntry {
  id: string;
  authorRole: "client" | "pts_team";
  authorName: string;
  kind: "update" | "milestone" | "document" | "status";
  message: string;
  createdAt: string;
}

export interface ClientProject {
  id: string;
  clientId: string;
  title: string;
  serviceCategory: string;
  status: "onboarding" | "in_progress" | "review" | "completed";
  progress: number;
  leadName: string;
  startDate: string;
  targetDate: string;
  summary: string;
  milestones: ProjectMilestone[];
  documents: ProjectDocument[];
  timeline?: ProjectTimelineEntry[];
  updatedAt: string;
}

export type ConsultationType = "video" | "in_person" | "phone";
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rescheduled";

export interface AppointmentRecord {
  id: string;
  bookingRef: string;
  date: string;
  timeSlot: string;
  timezone: string;
  visitorTimezone: string;
  consultationType: ConsultationType;
  service: string;
  department: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  status: AppointmentStatus;
  assignee: string;
  meetingNotes: string;
  leadId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TicketMessage {
  id: string;
  senderRole: "client" | "pts_team";
  senderName: string;
  message: string;
  createdAt: string;
}

export interface ClientTicket {
  id: string;
  clientId: string;
  projectId: string;
  subject: string;
  priority: "normal" | "high" | "urgent";
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface ClientNotification {
  id: string;
  clientId: string;
  title: string;
  detail: string;
  createdAt: string;
}

export interface PortalState {
  projects: ClientProject[];
  tickets: ClientTicket[];
  notifications: ClientNotification[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actorRole: "public" | "admin" | "client";
  actorLabel: string;
  action: string;
  targetType: string;
  targetId: string;
  detail: string;
}

let writeChain: Promise<void> = Promise.resolve();

export function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeChain.then(task, task);
  writeChain = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

export async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function ensureUploadsDir(): Promise<void> {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function readJsonArray<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export async function writeJsonFile(filePath: string, data: unknown): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export async function readAuthState(): Promise<AuthState> {
  try {
    const raw = await fs.readFile(AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<AuthState>;
    return {
      adminSalt: parsed.adminSalt,
      adminHash: parsed.adminHash,
      adminClaimedAt: parsed.adminClaimedAt,
      clients: Array.isArray(parsed.clients) ? parsed.clients : [],
    };
  } catch {
    return { clients: [] };
  }
}

export const APPOINTMENT_SLOTS_IST = [
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
] as const;

export function normalizeAppointmentSlot(slot: string): string {
  const trimmed = slot.trim().toUpperCase();
  const match = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (!match) return trimmed;
  const hh = match[1].padStart(2, "0");
  return `${hh}:${match[2]} ${match[3]}`;
}

export function getTodayIstDateString(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "01";
  const d = parts.find((p) => p.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

export async function readPortalState(): Promise<PortalState> {
  try {
    const raw = await fs.readFile(PORTAL_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    const projects = Array.isArray(parsed.projects)
      ? parsed.projects.map((proj) => ({
          ...proj,
          milestones: Array.isArray(proj.milestones) ? proj.milestones : [],
          documents: Array.isArray(proj.documents) ? proj.documents : [],
          timeline: Array.isArray(proj.timeline) ? proj.timeline : [],
        }))
      : [];
    return {
      projects,
      tickets: Array.isArray(parsed.tickets) ? parsed.tickets : [],
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
    };
  } catch {
    return { projects: [], tickets: [], notifications: [] };
  }
}

export function normalizeLead(lead: StoredLead): NormalizedLead {
  return {
    ...lead,
    phone: lead.phone || "",
    company: lead.company || "",
    service: lead.service || "",
    budgetRange: lead.budgetRange || "",
    preferredDate: lead.preferredDate || "",
    message: lead.message || "",
    source: lead.source || "website",
    status: lead.status || "new",
    priority: lead.priority || "medium",
    assignee: lead.assignee || "",
    followUpDate: lead.followUpDate || "",
    internalNotes: lead.internalNotes || "",
    commLog: Array.isArray(lead.commLog) ? lead.commLog : [],
    updatedAt: lead.updatedAt || lead.receivedAt,
  };
}

export function toPublicClient(client: ClientAccount): PublicClientAccount {
  return {
    id: client.id,
    name: client.name,
    company: client.company,
    email: client.email,
    phone: client.phone,
    active: client.active,
    createdAt: client.createdAt,
  };
}

export async function appendAuditEntry(
  entry: Omit<AuditEntry, "id" | "timestamp">
): Promise<AuditEntry> {
  const fullEntry: AuditEntry = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...entry,
  };
  await enqueueWrite(async () => {
    const existing = await readJsonArray<AuditEntry>(AUDIT_FILE);
    existing.unshift(fullEntry);
    const trimmed = existing.slice(0, 500);
    await writeJsonFile(AUDIT_FILE, trimmed);
  });
  return fullEntry;
}

export function hashSecret(secret: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(secret, salt, 64).toString("hex");
  return { salt, hash };
}

export function verifySecretHash(secret: string, salt: string, expectedHash: string): boolean {
  try {
    const derived = crypto.scryptSync(secret, salt, 64);
    const expected = Buffer.from(expectedHash, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function timingSafeEqualPlaintext(input: string, expected: string): boolean {
  const digestA = crypto.createHash("sha256").update(input).digest();
  const digestB = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

// Lazily initialized per-process in-memory ephemeral fallback for non-production
// local development when SESSION_SECRET isn't configured in env. Never generated
// or used when NODE_ENV === "production".
let devEphemeralSecret: Buffer | null = null;

export function getConfiguredSessionSecretSource():
  | "SESSION_SECRET"
  | "PTS_SESSION_SECRET"
  | "ephemeral" {
  const primary = process.env.SESSION_SECRET?.trim();
  if (primary && primary.length >= 16) {
    return "SESSION_SECRET";
  }
  const legacy = process.env.PTS_SESSION_SECRET?.trim();
  if (legacy && legacy.length >= 16) {
    return "PTS_SESSION_SECRET";
  }
  return "ephemeral";
}

export function assertProductionSessionSecret(): void {
  if (
    process.env.NODE_ENV === "production" &&
    getConfiguredSessionSecretSource() === "ephemeral"
  ) {
    throw new Error(
      "[PTS Auth] Missing or invalid SESSION_SECRET in production. Set SESSION_SECRET to a strong random string of at least 16 characters."
    );
  }
}

function getSigningKey(): Buffer {
  const primary = process.env.SESSION_SECRET?.trim();
  if (primary && primary.length >= 16) {
    return crypto.createHash("sha256").update(primary).digest();
  }
  const legacy = process.env.PTS_SESSION_SECRET?.trim();
  if (legacy && legacy.length >= 16) {
    return crypto.createHash("sha256").update(legacy).digest();
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "[PTS Auth] Missing or invalid SESSION_SECRET in production. Set SESSION_SECRET to a strong random string of at least 16 characters."
    );
  }
  if (!devEphemeralSecret) {
    devEphemeralSecret = crypto.randomBytes(32);
  }
  return devEphemeralSecret;
}

export interface SessionPayload {
  jti: string;
  role: "admin" | "client";
  sub: string;
  email: string;
  name: string;
  exp: number;
}

interface RevokedTokenEntry {
  jti: string;
  exp: number;
}

const revokedTokenIds = new Map<string, number>();
let revokedLoaded = false;

export async function loadRevokedTokens(): Promise<void> {
  if (revokedLoaded) return;
  revokedLoaded = true;
  const entries = await readJsonArray<RevokedTokenEntry>(REVOKED_TOKENS_FILE);
  const now = Date.now();
  for (const item of entries) {
    if (item && typeof item.jti === "string" && typeof item.exp === "number" && item.exp > now) {
      revokedTokenIds.set(item.jti, item.exp);
    }
  }
}

export function issueSessionToken(
  input: Omit<SessionPayload, "jti" | "exp">,
  ttlMs = 1000 * 60 * 60 * 12
): { token: string; expiresAt: string } {
  const exp = Date.now() + ttlMs;
  const payload: SessionPayload = {
    ...input,
    jti: crypto.randomUUID(),
    exp,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSigningKey())
    .update(encodedPayload)
    .digest("base64url");
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [encodedPayload, sig] = parts;
    const expectedSig = crypto
      .createHmac("sha256", getSigningKey())
      .update(encodedPayload)
      .digest();
    const receivedSig = Buffer.from(sig, "base64url");
    if (expectedSig.length !== receivedSig.length) return null;
    if (!crypto.timingSafeEqual(expectedSig, receivedSig)) return null;

    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;

    if (!payload.jti || !payload.role || !payload.sub || typeof payload.exp !== "number") {
      return null;
    }
    if (payload.exp <= Date.now()) return null;
    if (revokedTokenIds.has(payload.jti)) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function revokeSessionToken(jti: string, exp?: number): Promise<void> {
  if (!jti) return;
  const expiry = typeof exp === "number" && exp > Date.now() ? exp : Date.now() + 1000 * 60 * 60 * 12;
  revokedTokenIds.set(jti, expiry);

  await enqueueWrite(async () => {
    const now = Date.now();
    for (const [id, entryExp] of revokedTokenIds.entries()) {
      if (entryExp <= now) revokedTokenIds.delete(id);
    }
    const entries: RevokedTokenEntry[] = Array.from(revokedTokenIds.entries()).map(
      ([id, entryExp]) => ({ jti: id, exp: entryExp })
    );
    await writeJsonFile(REVOKED_TOKENS_FILE, entries);
  });
}

export function toCsvCell(value: unknown): string {
  let str = String(value ?? "").replace(/\r\n|\r|\n/g, " ");
  if (/^[=+\-@\t]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export function toIsoTimestamp(value: unknown): string {
  if (value === null || value === undefined || value === "") return "";
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "" : value.toISOString();
  }
  const str = String(value).trim();
  if (!str) return "";
  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime()) ? str : parsed.toISOString();
}

export function toDateString(value: unknown): string {
  if (value === null || value === undefined || value === "") return "";
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "" : value.toISOString().slice(0, 10);
  }
  const str = String(value).trim();
  if (!str) return "";
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10);
  }
  return str;
}

export function matchesFileSignature(ext: string, buf: Buffer): boolean {
  const normalizedExt = ext.toLowerCase();
  if (buf.length < 4) return false;
  if (normalizedExt === ".pdf") {
    return buf.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  if (normalizedExt === ".png") {
    return (
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (normalizedExt === ".jpg" || normalizedExt === ".jpeg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (normalizedExt === ".docx") {
    return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  }
  if (normalizedExt === ".doc") {
    return buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0;
  }
  return false;
}

export function inferUploadMimeType(ext: string, fallbackMime = ""): string {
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
      return fallbackMime.trim() || "application/octet-stream";
  }
}
