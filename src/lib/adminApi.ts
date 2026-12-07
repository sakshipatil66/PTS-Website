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

export interface AdminLeadRecord {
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
  updatedAt: string;
  status: LeadStatus;
  priority: LeadPriority;
  assignee: string;
  followUpDate: string;
  internalNotes: string;
  commLog: LeadNoteEntry[];
  aiAnalysis?: LeadAiAnalysis;
}

export interface AdminSubscriberRecord {
  id: string;
  email: string;
  source: string;
  subscribedAt: string;
}

export interface AdminClientRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  active: boolean;
  createdAt: string;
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
  authorRole: "pts_team" | "client";
  authorName: string;
  kind: "update" | "milestone" | "document" | "status";
  message: string;
  createdAt: string;
}

export interface AdminProjectRecord {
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

export interface AdminAppointmentRecord {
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

export interface AdminTicketRecord {
  id: string;
  clientId: string;
  projectId: string;
  subject: string;
  priority: "normal" | "high" | "urgent";
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
  updatedAt: string;
  messages: Array<{
    id: string;
    senderRole: "client" | "pts_team";
    senderName: string;
    message: string;
    createdAt: string;
  }>;
}

export interface AuditRecord {
  id: string;
  timestamp: string;
  actorRole: "public" | "admin" | "client";
  actorLabel: string;
  action: string;
  targetType: string;
  targetId: string;
  detail: string;
}

export interface AdminEmailStatus {
  configured: boolean;
  senderMode: "custom_domain" | "resend_sandbox" | "unconfigured";
  recipientConfigured: boolean;
  customerConfirmationEnabled?: boolean;
  dryRunMode?: boolean;
  lastAttemptAt: string | null;
  lastOutcome: "sent" | "failed" | "skipped" | null;
  lastReason: string | null;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
  auditSummary?: {
    sent: number;
    failed: number;
    skipped: number;
    customerSent?: number;
    customerFailed?: number;
    customerSkipped?: number;
  };
}

export interface AdminOverviewData {
  aiConfigured: boolean;
  aiAvailable?: boolean;
  aiReason?: string;
  emailConfigured?: boolean;
  emailStatus?: AdminEmailStatus;
  range?: {
    preset: string;
    from: string;
    to: string;
  };
  metrics: {
    totalLeads: number;
    newLeads: number;
    activePipeline: number;
    wonDeals: number;
    lostDeals: number;
    conversionRate: number;
    totalSubscribers: number;
    totalClients: number;
    activeProjects: number;
    completedProjects: number;
    avgProjectProgress: number;
    openTickets: number;
    totalAppointments: number;
    confirmedAppointments: number;
    upcomingAppointments: number;
    overdueFollowUps: number;
    upcomingFollowUps: number;
  };
  statusCounts: Record<string, number>;
  typeCounts: Record<string, number>;
  trend: Array<{
    date: string;
    label: string;
    leads: number;
    subscribers: number;
    appointments?: number;
  }>;
  monthlyTrend: Array<{
    month: string;
    label: string;
    leads: number;
    won: number;
    appointments: number;
    subscribers: number;
  }>;
  appointmentAnalytics: {
    byStatus: Record<string, number>;
    byConsultationType: Record<string, number>;
    topServices: Array<{ service: string; count: number }>;
  };
  projectAnalytics: {
    byStatus: Record<string, number>;
    averageProgress: number;
    totalMilestones: number;
    completedMilestones: number;
  };
  ticketAnalytics: {
    byStatus: Record<string, number>;
    byPriority: Record<string, number>;
  };
  recentAudit: AuditRecord[];
}

async function adminFetch<T>(
  url: string,
  token: string,
  init: RequestInit = {}
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(url, { ...init, headers });
  const data = (await response.json().catch(() => ({}))) as T & {
    ok?: boolean;
    error?: string;
  };
  if (!response.ok || (data as { ok?: boolean }).ok === false) {
    throw new Error(
      (data as { error?: string }).error || `Request failed (${response.status})`
    );
  }
  return data;
}

export async function getAdminBootstrapStatus(): Promise<{
  envConfigured: boolean;
  claimed: boolean;
  requiresSetup: boolean;
}> {
  const res = await fetch("/api/admin/bootstrap-status");
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Unable to inspect admin status.");
  }
  return data;
}

export async function claimAdminWorkspace(passcode: string): Promise<{
  token: string;
  expiresAt: string;
}> {
  const res = await fetch("/api/admin/claim", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode }),
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Failed to initialize admin access.");
  }
  return data;
}

export async function loginAdmin(passcode: string): Promise<{
  token: string;
  expiresAt: string;
}> {
  const res = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode }),
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Invalid passcode.");
  }
  return data;
}

export async function logoutAdmin(token: string): Promise<void> {
  await adminFetch("/api/admin/logout", token, { method: "POST" }).catch(() => {});
}

export async function fetchAdminOverview(
  token: string,
  params?: { range?: string; from?: string; to?: string }
): Promise<AdminOverviewData> {
  const query = new URLSearchParams();
  if (params?.range) query.set("range", params.range);
  if (params?.from) query.set("from", params.from);
  if (params?.to) query.set("to", params.to);
  const qs = query.toString();
  return adminFetch<AdminOverviewData>(
    `/api/admin/overview${qs ? `?${qs}` : ""}`,
    token
  );
}

export async function fetchAdminLeads(
  token: string,
  params?: { status?: string; type?: string; search?: string }
): Promise<AdminLeadRecord[]> {
  const query = new URLSearchParams();
  if (params?.status) query.set("status", params.status);
  if (params?.type) query.set("type", params.type);
  if (params?.search) query.set("search", params.search);
  const qs = query.toString();
  const res = await adminFetch<{ leads: AdminLeadRecord[] }>(
    `/api/admin/leads${qs ? `?${qs}` : ""}`,
    token
  );
  return res.leads;
}

export async function updateAdminLead(
  token: string,
  leadId: string,
  patch: Partial<{
    status: LeadStatus;
    priority: LeadPriority;
    assignee: string;
    followUpDate: string;
    internalNotes: string;
  }>
): Promise<AdminLeadRecord> {
  const res = await adminFetch<{ lead: AdminLeadRecord }>(
    `/api/admin/leads/${leadId}`,
    token,
    {
      method: "PATCH",
      body: JSON.stringify(patch),
    }
  );
  return res.lead;
}

export async function addAdminLeadNote(
  token: string,
  leadId: string,
  channel: LeadNoteEntry["channel"],
  content: string
): Promise<AdminLeadRecord> {
  const res = await adminFetch<{ lead: AdminLeadRecord }>(
    `/api/admin/leads/${leadId}/notes`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ channel, content }),
    }
  );
  return res.lead;
}

export async function deleteAdminLead(token: string, leadId: string): Promise<void> {
  await adminFetch(`/api/admin/leads/${leadId}`, token, { method: "DELETE" });
}

export async function analyzeLeadWithAi(
  token: string,
  leadId: string
): Promise<{ analysis: LeadAiAnalysis; lead: AdminLeadRecord }> {
  return adminFetch(`/api/ai/analyze-lead`, token, {
    method: "POST",
    body: JSON.stringify({ leadId }),
  });
}

export async function fetchAdminSubscribers(
  token: string
): Promise<AdminSubscriberRecord[]> {
  const res = await adminFetch<{ subscribers: AdminSubscriberRecord[] }>(
    "/api/admin/newsletter",
    token
  );
  return res.subscribers;
}

export async function deleteAdminSubscriber(
  token: string,
  subscriberId: string
): Promise<void> {
  await adminFetch(`/api/admin/newsletter/${subscriberId}`, token, {
    method: "DELETE",
  });
}

export async function fetchAdminAudit(token: string): Promise<AuditRecord[]> {
  const res = await adminFetch<{ logs: AuditRecord[] }>("/api/admin/audit", token);
  return res.logs;
}

export async function fetchAdminPortalWorkspace(token: string): Promise<{
  clients: AdminClientRecord[];
  projects: AdminProjectRecord[];
  tickets: AdminTicketRecord[];
}> {
  return adminFetch("/api/admin/projects", token);
}

export async function createPortalClient(
  token: string,
  input: {
    name: string;
    company: string;
    email: string;
    phone?: string;
    accessCode?: string;
  }
): Promise<{ client: AdminClientRecord; temporaryAccessCode: string }> {
  return adminFetch("/api/admin/clients", token, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function createPortalProject(
  token: string,
  input: {
    clientId: string;
    title: string;
    serviceCategory: string;
    status: AdminProjectRecord["status"];
    progress: number;
    leadName: string;
    targetDate: string;
    summary: string;
    milestones?: Array<{
      title: string;
      dueDate: string;
      status: "planned" | "in_progress" | "completed";
    }>;
  }
): Promise<AdminProjectRecord> {
  const res = await adminFetch<{ project: AdminProjectRecord }>(
    "/api/admin/projects",
    token,
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );
  return res.project;
}

export async function updatePortalProject(
  token: string,
  projectId: string,
  patch: Record<string, unknown>
): Promise<AdminProjectRecord> {
  const res = await adminFetch<{ project: AdminProjectRecord }>(
    `/api/admin/projects/${projectId}`,
    token,
    {
      method: "PATCH",
      body: JSON.stringify(patch),
    }
  );
  return res.project;
}

export async function replyPortalTicketAsAdmin(
  token: string,
  ticketId: string,
  message: string,
  status?: AdminTicketRecord["status"]
): Promise<AdminTicketRecord> {
  const res = await adminFetch<{ ticket: AdminTicketRecord }>(
    `/api/admin/tickets/${ticketId}/reply`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ message, status }),
    }
  );
  return res.ticket;
}

export async function postAdminProjectTimeline(
  token: string,
  projectId: string,
  message: string,
  kind: "update" | "milestone" | "document" | "status" = "update"
): Promise<AdminProjectRecord> {
  const res = await adminFetch<{ project: AdminProjectRecord }>(
    `/api/admin/projects/${projectId}/timeline`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ message, kind }),
    }
  );
  return res.project;
}

export async function fetchAdminAppointments(
  token: string,
  params?: { status?: string; date?: string; search?: string }
): Promise<AdminAppointmentRecord[]> {
  const query = new URLSearchParams();
  if (params?.status) query.set("status", params.status);
  if (params?.date) query.set("date", params.date);
  if (params?.search) query.set("search", params.search);
  const qs = query.toString();
  const res = await adminFetch<{ appointments: AdminAppointmentRecord[] }>(
    `/api/admin/appointments${qs ? `?${qs}` : ""}`,
    token
  );
  return res.appointments;
}

export async function updateAdminAppointment(
  token: string,
  appointmentId: string,
  patch: Partial<{
    status: AppointmentStatus;
    date: string;
    timeSlot: string;
    consultationType: ConsultationType;
    assignee: string;
    meetingNotes: string;
  }>
): Promise<AdminAppointmentRecord> {
  const res = await adminFetch<{ appointment: AdminAppointmentRecord }>(
    `/api/admin/appointments/${appointmentId}`,
    token,
    {
      method: "PATCH",
      body: JSON.stringify(patch),
    }
  );
  return res.appointment;
}

export async function downloadProtectedCsv(
  url: string,
  token: string,
  filename: string
): Promise<void> {
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error("Unable to export CSV right now.");
  }
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}

export async function downloadProtectedFile(
  url: string,
  token: string,
  fallbackFilename = "document"
): Promise<void> {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "X-PTS-Download-Mode": "handoff",
    },
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || "Unable to download file right now.");
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const handoff = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      mode?: string;
      downloadUrl?: string;
      fileName?: string;
      error?: string;
    };
    if (!handoff.ok || !handoff.downloadUrl) {
      throw new Error(handoff.error || "Unable to generate download link.");
    }
    const link = document.createElement("a");
    link.href = handoff.downloadUrl;
    link.download = handoff.fileName || fallbackFilename;
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }

  const disposition = response.headers.get("content-disposition") || "";
  const match = disposition.match(/filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i);
  const resolvedName = match?.[1] ? decodeURIComponent(match[1]) : fallbackFilename;

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = resolvedName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}
