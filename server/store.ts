import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export const DATA_DIR = path.resolve(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

export const LEADS_FILE = path.join(DATA_DIR, "leads.json");
export const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");
export const USERS_FILE = path.join(DATA_DIR, "users.json");
export const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
export const TICKETS_FILE = path.join(DATA_DIR, "tickets.json");
export const AUDIT_LOGS_FILE = path.join(DATA_DIR, "audit_logs.json");
export const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

export type LeadType =
  | "contact"
  | "demo"
  | "booking"
  | "appointment"
  | "solution_finder"
  | "roi_calculator"
  | "product_configurator"
  | "readiness_assessment"
  | "career";

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal"
  | "Converted"
  | "Lost";

export type LeadPriority = "Low" | "Medium" | "High" | "Urgent";

export type UserRole = "super_admin" | "manager" | "sales" | "client";

export interface LeadNote {
  id: string;
  text: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export interface LeadActivity {
  id: string;
  kind:
    | "created"
    | "status_change"
    | "note"
    | "communication"
    | "assignment"
    | "ai_analysis"
    | "updated";
  summary: string;
  actorName: string;
  createdAt: string;
}

export interface LeadAiAnalysis {
  category: string;
  suggestedPriority: LeadPriority;
  summary: string;
  nextSteps: string[];
  draftReply: string;
  analyzedAt: string;
}

export interface StoredLead {
  id: string;
  type: LeadType;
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
  // CRM Extensions (Phase 3)
  status: LeadStatus;
  priority: LeadPriority;
  industry: string;
  assignedToUserId: string;
  assignedToName: string;
  followUpDate: string;
  estimatedValueInr: number;
  tags: string[];
  notes: LeadNote[];
  activity: LeadActivity[];
  aiAnalysis: LeadAiAnalysis | null;
  updatedAt: string;
}

export interface StoredSubscriber {
  id: string;
  email: string;
  source: string;
  subscribedAt: string;
}

export interface UserNotificationPrefs {
  emailAlerts: boolean;
  followUpDigest: boolean;
  portalUpdates: boolean;
}

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company: string;
  phone: string;
  active: boolean;
  passwordHash: string;
  notifications: UserNotificationPrefs;
  createdAt: string;
  lastLoginAt: string | null;
}

export type PublicUser = Omit<StoredUser, "passwordHash">;

export interface ProjectMilestone {
  id: string;
  title: string;
  status: "Pending" | "Active" | "Completed";
  dueDate: string;
  notes: string;
}

export interface ProjectFileRecord {
  id: string;
  originalName: string;
  storedName: string;
  mimeType: string;
  sizeBytes: number;
  uploadedByUserId: string;
  uploadedByName: string;
  visibility: "shared" | "client_upload";
  uploadedAt: string;
}

export interface ProjectUpdateItem {
  id: string;
  message: string;
  authorName: string;
  authorRole: UserRole;
  createdAt: string;
}

export interface ClientProject {
  id: string;
  title: string;
  serviceCategory: string;
  clientUserId: string;
  clientEmail: string;
  clientName: string;
  companyName: string;
  status: "Discovery" | "In Progress" | "Review" | "Completed" | "On Hold";
  progressPercent: number;
  startDate: string;
  targetDate: string;
  summary: string;
  managerName: string;
  milestones: ProjectMilestone[];
  files: ProjectFileRecord[];
  updates: ProjectUpdateItem[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketMessage {
  id: string;
  body: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  projectId: string;
  clientUserId: string;
  clientEmail: string;
  clientName: string;
  subject: string;
  category:
    | "Technical Support"
    | "Feature Request"
    | "Billing & Account"
    | "General";
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole | "system";
  action: string;
  targetType: string;
  targetId: string;
  details: string;
  createdAt: string;
}

export interface WorkspaceSettings {
  leadEmailAlerts: boolean;
  followUpRemindersEnabled: boolean;
  clientTicketAlerts: boolean;
  defaultLeadAssigneeId: string;
  companyTagline: string;
  updatedAt: string;
}

const DEFAULT_SETTINGS: WorkspaceSettings = {
  leadEmailAlerts: true,
  followUpRemindersEnabled: true,
  clientTicketAlerts: true,
  defaultLeadAssigneeId: "",
  companyTagline: "Building Tomorrow. Transforming Business Today.",
  updatedAt: new Date(0).toISOString(),
};

let writeChain: Promise<void> = Promise.resolve();

export function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeChain.then(task, task);
  writeChain = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

export async function ensureStorageDirs(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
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

export async function writeJsonFile(
  filePath: string,
  payload: unknown
): Promise<void> {
  await ensureStorageDirs();
  await fs.writeFile(filePath, JSON.stringify(payload, null, 2), "utf8");
}

export function normalizeLead(raw: Partial<StoredLead>): StoredLead {
  const receivedAt = raw.receivedAt || new Date().toISOString();
  const baseActivity: LeadActivity[] =
    Array.isArray(raw.activity) && raw.activity.length > 0
      ? raw.activity
      : [
          {
            id: crypto.randomUUID(),
            kind: "created",
            summary: `Captured ${raw.type || "contact"} submission from ${raw.source || "website"}.`,
            actorName: raw.name || "Website Visitor",
            createdAt: receivedAt,
          },
        ];

  return {
    id: raw.id || crypto.randomUUID(),
    type: raw.type || "contact",
    name: raw.name || "",
    email: raw.email || "",
    phone: raw.phone || "",
    company: raw.company || "",
    service: raw.service || "",
    budgetRange: raw.budgetRange || "",
    preferredDate: raw.preferredDate || "",
    message: raw.message || "",
    source: raw.source || "website",
    meta: raw.meta,
    receivedAt,
    status: raw.status || "New",
    priority: raw.priority || "Medium",
    industry: raw.industry || "",
    assignedToUserId: raw.assignedToUserId || "",
    assignedToName: raw.assignedToName || "",
    followUpDate: raw.followUpDate || "",
    estimatedValueInr:
      typeof raw.estimatedValueInr === "number" &&
      Number.isFinite(raw.estimatedValueInr)
        ? raw.estimatedValueInr
        : 0,
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    notes: Array.isArray(raw.notes) ? raw.notes : [],
    activity: baseActivity,
    aiAnalysis: raw.aiAnalysis || null,
    updatedAt: raw.updatedAt || receivedAt,
  };
}

export async function getAllLeads(): Promise<StoredLead[]> {
  const list = await readJsonArray<Partial<StoredLead>>(LEADS_FILE);
  return list.map(normalizeLead);
}

export async function getSettings(): Promise<WorkspaceSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<WorkspaceSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function appendAuditLog(entry: {
  actorId: string;
  actorName: string;
  actorRole: UserRole | "system";
  action: string;
  targetType: string;
  targetId: string;
  details: string;
}): Promise<void> {
  await enqueueWrite(async () => {
    const existing = await readJsonArray<AuditLogEntry>(AUDIT_LOGS_FILE);
    existing.unshift({
      id: crypto.randomUUID(),
      ...entry,
      createdAt: new Date().toISOString(),
    });
    // Retain latest 500 audit log records cleanly
    await writeJsonFile(AUDIT_LOGS_FILE, existing.slice(0, 500));
  });
}

export function sanitizePublicUser(user: StoredUser): PublicUser {
  const { passwordHash: _removed, ...rest } = user;
  return rest;
}

export function resolveSafeUploadPath(storedName: string): string | null {
  const cleanName = path.basename(storedName);
  if (!cleanName || cleanName !== storedName) {
    return null;
  }
  const resolved = path.resolve(UPLOAD_DIR, cleanName);
  if (!resolved.startsWith(UPLOAD_DIR + path.sep)) {
    return null;
  }
  return resolved;
}
