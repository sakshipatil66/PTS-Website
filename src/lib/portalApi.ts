import type {
  AdminClientRecord,
  AdminProjectRecord,
  AdminTicketRecord,
} from "./adminApi";

export interface ClientNotificationRecord {
  id: string;
  clientId: string;
  title: string;
  detail: string;
  createdAt: string;
}

export interface PortalDashboardData {
  client: AdminClientRecord;
  projects: AdminProjectRecord[];
  tickets: AdminTicketRecord[];
  notifications: ClientNotificationRecord[];
}

async function portalFetch<T>(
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

export async function loginClientPortal(
  email: string,
  accessCode: string
): Promise<{
  token: string;
  expiresAt: string;
  client: AdminClientRecord;
}> {
  const res = await fetch("/api/portal/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, accessCode }),
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Invalid email or access code.");
  }
  return data;
}

export async function logoutClientPortal(token: string): Promise<void> {
  await portalFetch("/api/portal/logout", token, { method: "POST" }).catch(() => {});
}

export async function fetchPortalDashboard(
  token: string
): Promise<PortalDashboardData> {
  return portalFetch<PortalDashboardData>("/api/portal/dashboard", token);
}

export async function createClientSupportTicket(
  token: string,
  input: {
    projectId?: string;
    subject: string;
    priority: "normal" | "high" | "urgent";
    message: string;
  }
): Promise<AdminTicketRecord> {
  const res = await portalFetch<{ ticket: AdminTicketRecord }>(
    "/api/portal/tickets",
    token,
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );
  return res.ticket;
}

export async function replyClientSupportTicket(
  token: string,
  ticketId: string,
  message: string
): Promise<AdminTicketRecord> {
  const res = await portalFetch<{ ticket: AdminTicketRecord }>(
    `/api/portal/tickets/${ticketId}/reply`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ message }),
    }
  );
  return res.ticket;
}

export async function postClientProjectTimeline(
  token: string,
  projectId: string,
  message: string
): Promise<AdminProjectRecord> {
  const res = await portalFetch<{ project: AdminProjectRecord }>(
    `/api/portal/projects/${projectId}/timeline`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ message }),
    }
  );
  return res.project;
}
