import type { AppointmentRecord, NormalizedLead } from "./storage.js";

const DEFAULT_TO_EMAIL = "Pawartechnologyservices@gmail.com";
const DEFAULT_FROM_EMAIL =
  "Pawar Technology Services <onboarding@resend.dev>";

export type EmailSenderMode =
  | "custom_domain"
  | "resend_sandbox"
  | "unconfigured";

export interface EmailSendResult {
  sent: boolean;
  messageId?: string;
  reason?: string;
  statusCode?: number;
  attempts?: number;
}

export interface EmailServiceStatus {
  configured: boolean;
  senderMode: EmailSenderMode;
  recipientConfigured: boolean;
  lastAttemptAt: string | null;
  lastOutcome: "sent" | "failed" | "skipped" | null;
  lastReason: string | null;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
}

const emailTelemetry: {
  lastAttemptAt: string | null;
  lastOutcome: "sent" | "failed" | "skipped" | null;
  lastReason: string | null;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
} = {
  lastAttemptAt: null,
  lastOutcome: null,
  lastReason: null,
  sentCount: 0,
  failedCount: 0,
  skippedCount: 0,
};

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

function getNotificationRecipient(): string {
  return process.env.PTS_NOTIFICATION_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
}

function getNotificationSender(): string {
  return process.env.PTS_NOTIFICATION_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
}

export function getEmailSenderMode(): EmailSenderMode {
  if (!isEmailConfigured()) return "unconfigured";
  const sender = getNotificationSender().toLowerCase();
  return sender.includes("@resend.dev") ? "resend_sandbox" : "custom_domain";
}

export function getEmailServiceStatus(): EmailServiceStatus {
  return {
    configured: isEmailConfigured(),
    senderMode: getEmailSenderMode(),
    recipientConfigured: Boolean(getNotificationRecipient()),
    lastAttemptAt: emailTelemetry.lastAttemptAt,
    lastOutcome: emailTelemetry.lastOutcome,
    lastReason: emailTelemetry.lastReason,
    sentCount: emailTelemetry.sentCount,
    failedCount: emailTelemetry.failedCount,
    skippedCount: emailTelemetry.skippedCount,
  };
}

function recordTelemetry(
  outcome: "sent" | "failed" | "skipped",
  reason: string | null
): void {
  emailTelemetry.lastAttemptAt = new Date().toISOString();
  emailTelemetry.lastOutcome = outcome;
  emailTelemetry.lastReason = reason;
  if (outcome === "sent") emailTelemetry.sentCount += 1;
  else if (outcome === "failed") emailTelemetry.failedCount += 1;
  else emailTelemetry.skippedCount += 1;
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const RECENT_EMAIL_TTL_MS = 10 * 60 * 1000;
const MAX_DEDUP_KEYS = 500;
const recentEmailKeys = new Map<string, number>();

function tryAcquireEmailDedup(dedupKey: string): boolean {
  const now = Date.now();
  const prev = recentEmailKeys.get(dedupKey);
  if (prev !== undefined && now - prev < RECENT_EMAIL_TTL_MS) {
    return false;
  }
  recentEmailKeys.set(dedupKey, now);
  if (recentEmailKeys.size > MAX_DEDUP_KEYS) {
    for (const [k, ts] of recentEmailKeys.entries()) {
      if (now - ts >= RECENT_EMAIL_TTL_MS || recentEmailKeys.size > MAX_DEDUP_KEYS) {
        recentEmailKeys.delete(k);
      }
      if (recentEmailKeys.size <= MAX_DEDUP_KEYS) break;
    }
  }
  return true;
}

function sanitizeResendErrorDetail(rawText: string): string {
  if (!rawText) return "No error body";
  try {
    const parsed = JSON.parse(rawText) as { message?: string; name?: string };
    const parts = [parsed.name, parsed.message].filter(Boolean);
    if (parts.length > 0) {
      return parts.join(": ").slice(0, 200);
    }
  } catch {
    // plain text fallback
  }
  return rawText.replace(/\s+/g, " ").trim().slice(0, 200);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function dispatchResendEmail(payload: {
  dedupKey?: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn(
      "[PTS Email] RESEND_API_KEY is not configured; notification skipped."
    );
    recordTelemetry("skipped", "not_configured");
    return { sent: false, reason: "not_configured", attempts: 0 };
  }
  if (payload.dedupKey && !tryAcquireEmailDedup(payload.dedupKey)) {
    recordTelemetry("skipped", "duplicate_suppressed");
    return { sent: false, reason: "duplicate_suppressed", attempts: 0 };
  }

  const sender = getNotificationSender();
  const recipient = getNotificationRecipient();
  const senderMode = getEmailSenderMode();
  const maxAttempts = 2;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          ...(payload.dedupKey ? { "Idempotency-Key": payload.dedupKey } : {}),
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (response.ok) {
        const resJson = (await response.json().catch(() => ({}))) as {
          id?: string;
        };
        recordTelemetry("sent", null);
        return {
          sent: true,
          ...(resJson.id ? { messageId: resJson.id } : {}),
          statusCode: response.status,
          attempts: attempt,
        };
      }

      const errorText = await response.text().catch(() => "");
      const detail = sanitizeResendErrorDetail(errorText);
      const reason = `http_${response.status}`;
      const isTransient = response.status >= 500 || response.status === 429;

      console.warn(
        `[PTS Email] Attempt ${attempt}/${maxAttempts} failed (${senderMode}, HTTP ${response.status}): ${detail}`
      );

      if (isTransient && attempt < maxAttempts) {
        await sleep(250);
        continue;
      }

      recordTelemetry("failed", reason);
      return {
        sent: false,
        reason,
        statusCode: response.status,
        attempts: attempt,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(
        `[PTS Email] Attempt ${attempt}/${maxAttempts} network/timeout failure:`,
        msg
      );
      if (attempt < maxAttempts) {
        await sleep(250);
        continue;
      }
      recordTelemetry("failed", "network_error");
      return { sent: false, reason: "network_error", attempts: attempt };
    }
  }

  recordTelemetry("failed", "unknown_error");
  return { sent: false, reason: "unknown_error", attempts: maxAttempts };
}

export async function sendLeadNotificationEmail(
  lead: NormalizedLead
): Promise<EmailSendResult> {
  const metaEntries = Object.entries(lead.meta || {}).filter(
    ([, val]) => val !== "" && val !== undefined && val !== null
  );

  const metaHtml =
    metaEntries.length > 0
      ? `<h3>Additional Metadata</h3><ul>${metaEntries
          .map(
            ([k, v]) =>
              `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</li>`
          )
          .join("")}</ul>`
      : "";

  const metaText =
    metaEntries.length > 0
      ? `\nAdditional Metadata:\n${metaEntries
          .map(([k, v]) => `- ${k}: ${String(v)}`)
          .join("\n")}`
      : "";

  return dispatchResendEmail({
    dedupKey: `lead:${lead.id}`,
    subject: `[PTS Lead · ${lead.type.toUpperCase()}] ${lead.name}${
      lead.service ? ` — ${lead.service}` : ""
    }`,
    replyTo: lead.email,
    html: `
      <div style="font-family:sans-serif;line-height:1.5;color:#111827">
        <h2>New PTS Website Submission (${escapeHtml(lead.type)})</h2>
        <p><strong>Name:</strong> ${escapeHtml(lead.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
        ${lead.phone ? `<p><strong>Phone:</strong> ${escapeHtml(lead.phone)}</p>` : ""}
        ${lead.company ? `<p><strong>Company:</strong> ${escapeHtml(lead.company)}</p>` : ""}
        ${lead.service ? `<p><strong>Service / Role:</strong> ${escapeHtml(lead.service)}</p>` : ""}
        ${lead.budgetRange ? `<p><strong>Budget:</strong> ${escapeHtml(lead.budgetRange)}</p>` : ""}
        ${lead.preferredDate ? `<p><strong>Preferred Date:</strong> ${escapeHtml(lead.preferredDate)}</p>` : ""}
        <p><strong>Source:</strong> ${escapeHtml(lead.source)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(lead.message || "—").replace(/\n/g, "<br/>")}</p>
        ${metaHtml}
        <p style="color:#6b7280;font-size:12px">Lead ID: ${escapeHtml(lead.id)} · Received: ${escapeHtml(lead.receivedAt)}</p>
      </div>
    `,
    text: [
      `New PTS Website Submission (${lead.type})`,
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      lead.phone ? `Phone: ${lead.phone}` : "",
      lead.company ? `Company: ${lead.company}` : "",
      lead.service ? `Service / Role: ${lead.service}` : "",
      lead.budgetRange ? `Budget: ${lead.budgetRange}` : "",
      lead.preferredDate ? `Preferred Date: ${lead.preferredDate}` : "",
      `Source: ${lead.source}`,
      `Message: ${lead.message || "—"}`,
      metaText,
      `Lead ID: ${lead.id} · Received: ${lead.receivedAt}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });
}

export async function sendAppointmentNotificationEmail(
  appointment: AppointmentRecord
): Promise<EmailSendResult> {
  return dispatchResendEmail({
    dedupKey: `appt:${appointment.id}`,
    subject: `[PTS Appointment · ${appointment.bookingRef}] ${appointment.date} ${appointment.timeSlot} IST — ${appointment.name}`,
    replyTo: appointment.email,
    html: `
      <div style="font-family:sans-serif;line-height:1.5;color:#111827">
        <h2>New Consultation Booking (${escapeHtml(appointment.bookingRef)})</h2>
        <p><strong>Client:</strong> ${escapeHtml(appointment.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(appointment.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(appointment.phone)}</p>
        ${appointment.company ? `<p><strong>Company:</strong> ${escapeHtml(appointment.company)}</p>` : ""}
        <p><strong>Date & Slot:</strong> ${escapeHtml(appointment.date)} · ${escapeHtml(appointment.timeSlot)} IST</p>
        <p><strong>Consultation Mode:</strong> ${escapeHtml(appointment.consultationType)}</p>
        <p><strong>Department:</strong> ${escapeHtml(appointment.department)}</p>
        <p><strong>Service:</strong> ${escapeHtml(appointment.service)}</p>
        <p><strong>Visitor Timezone:</strong> ${escapeHtml(appointment.visitorTimezone)}</p>
        <p><strong>Notes:</strong><br/>${escapeHtml(appointment.message || "—").replace(/\n/g, "<br/>")}</p>
      </div>
    `,
    text: [
      `New Consultation Booking (${appointment.bookingRef})`,
      `Client: ${appointment.name}`,
      `Email: ${appointment.email}`,
      `Phone: ${appointment.phone}`,
      appointment.company ? `Company: ${appointment.company}` : "",
      `Date & Slot: ${appointment.date} · ${appointment.timeSlot} IST`,
      `Mode: ${appointment.consultationType}`,
      `Department: ${appointment.department}`,
      `Service: ${appointment.service}`,
      `Visitor Timezone: ${appointment.visitorTimezone}`,
      `Notes: ${appointment.message || "—"}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });
}

export async function sendNewsletterNotificationEmail(subscriber: {
  email: string;
  source: string;
  subscribedAt: string;
}): Promise<EmailSendResult> {
  return dispatchResendEmail({
    dedupKey: `newsletter:${subscriber.email.toLowerCase()}`,
    subject: `[PTS Newsletter] New subscriber: ${subscriber.email}`,
    replyTo: subscriber.email,
    html: `
      <div style="font-family:sans-serif;line-height:1.5;color:#111827">
        <h2>New Newsletter Subscriber</h2>
        <p><strong>Email:</strong> ${escapeHtml(subscriber.email)}</p>
        <p><strong>Source:</strong> ${escapeHtml(subscriber.source)}</p>
        <p><strong>Subscribed At:</strong> ${escapeHtml(subscriber.subscribedAt)}</p>
      </div>
    `,
    text: `New Newsletter Subscriber\nEmail: ${subscriber.email}\nSource: ${subscriber.source}\nSubscribed At: ${subscriber.subscribedAt}`,
  });
}
