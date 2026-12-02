import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export const DATA_DIR = path.resolve(process.cwd(), "data");
export const LEADS_FILE = path.join(DATA_DIR, "leads.json");
export const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");
export const AUTH_FILE = path.join(DATA_DIR, "auth.json");
export const PORTAL_FILE = path.join(DATA_DIR, "portal.json");
export const AUDIT_FILE = path.join(DATA_DIR, "audit.json");

export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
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
  type: "contact" | "demo" | "booking" | "appointment" | "solution_finder" | "career";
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

export async function readPortalState(): Promise<PortalState> {
  try {
    const raw = await fs.readFile(PORTAL_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    return {
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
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

// Per-process ephemeral fallback when SESSION_SECRET isn't configured in env.
// Never uses a static literal secret.
const PROCESS_EPHEMERAL_SECRET = crypto.randomBytes(32);

function getSigningKey(): Buffer {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return crypto.createHash("sha256").update(envSecret).digest();
  }
  return PROCESS_EPHEMERAL_SECRET;
}

export interface SessionPayload {
  jti: string;
  role: "admin" | "client";
  sub: string;
  email: string;
  name: string;
  exp: number;
}

const revokedTokenIds = new Set<string>();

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

export function revokeSessionToken(jti: string): void {
  if (jti) {
    revokedTokenIds.add(jti);
  }
}

export function toCsvCell(value: unknown): string {
  let str = String(value ?? "").replace(/\r\n|\r|\n/g, " ");
  if (/^[=+\-@\t]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}
