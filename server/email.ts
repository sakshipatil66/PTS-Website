import crypto from "node:crypto";
import { Resend } from "resend";
import type { AppointmentRecord, ClientTicket, NormalizedLead } from "./storage.js";

const DEFAULT_TO_EMAIL = "Pawartechnologyservices@gmail.com";
const DEFAULT_FROM_EMAIL =
  "Pawar Technology Services <onboarding@resend.dev>";

const PTS_OFFICE_ADDRESS =
  "Office No. A1002, Boulevard Towers, Sadhu Vaswani Chowk, Camp, Pune 411001, Maharashtra, India";
const PTS_PHONE_DISPLAY = "+91 90966 49556";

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
  dryRun?: boolean;
}

export interface EmailServiceStatus {
  configured: boolean;
  senderMode: EmailSenderMode;
  recipientConfigured: boolean;
  customerConfirmationEnabled: boolean;
  dryRunMode: boolean;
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

let cachedResendKey = "";
let cachedResendClient: Resend | null = null;

function getResendClient(apiKey: string): Resend {
  if (!cachedResendClient || cachedResendKey !== apiKey) {
    cachedResendKey = apiKey;
    cachedResendClient = new Resend(apiKey);
  }
  return cachedResendClient;
}

export function isEmailDryRunMode(): boolean {
  return process.env.PTS_EMAIL_DRY_RUN?.trim().toLowerCase() === "true";
}

export function isEmailConfigured(): boolean {
  const key = process.env.RESEND_API_KEY?.trim() || "";
  if (key.length < 8) return false;
  if (/^(your_|replace_|placeholder|changeme)/i.test(key)) return false;
  return true;
}

function extractEmailAddress(raw: string): string {
  const trimmed = raw.trim();
  const angleMatch = trimmed.match(/<([^<>]+)>/);
  return (angleMatch ? angleMatch[1] : trimmed).trim();
}

function isValidEmailAddress(raw: string): boolean {
  const addr = extractEmailAddress(raw);
  if (!addr || addr.length > 254 || /[\r\n]/.test(raw)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(addr);
}

function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getNotificationRecipient(): string {
  return stripHeaderControlChars(
    process.env.PTS_NOTIFICATION_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL
  );
}

function getNotificationSender(): string {
  return stripHeaderControlChars(
    process.env.PTS_NOTIFICATION_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL
  );
}

export function getEmailSenderMode(): EmailSenderMode {
  if (!isEmailConfigured()) return "unconfigured";
  const sender = getNotificationSender().toLowerCase();
  return sender.includes("@resend.dev") ? "resend_sandbox" : "custom_domain";
}

export function isCustomerConfirmationEnabled(): boolean {
  const override = process.env.PTS_CUSTOMER_CONFIRMATION_ENABLED?.trim().toLowerCase();
  if (override === "false" || override === "0" || override === "no") {
    return false;
  }
  if (isEmailDryRunMode()) return true;
  return getEmailSenderMode() === "custom_domain";
}

export function getEmailServiceStatus(): EmailServiceStatus {
  return {
    configured: isEmailConfigured(),
    senderMode: getEmailSenderMode(),
    recipientConfigured: isValidEmailAddress(getNotificationRecipient()),
    customerConfirmationEnabled: isCustomerConfirmationEnabled(),
    dryRunMode: isEmailDryRunMode(),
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

function sanitizeResendErrorDetail(error: {
  name?: string;
  message?: string;
  statusCode?: number | null;
}): string {
  const parts = [error.name, error.message].filter(Boolean);
  if (parts.length > 0) {
    return parts
      .join(": ")
      .replace(/re_[A-Za-z0-9_]+/g, "[REDACTED_KEY]")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 200);
  }
  return "Unknown Resend error";
}

function isTransientResendError(statusCode: number | null, name?: string): boolean {
  if (statusCode === 429) return true;
  if (statusCode !== null && statusCode >= 500) return true;
  const normalized = (name || "").toLowerCase();
  return (
    normalized === "rate_limit_exceeded" ||
    normalized === "application_error" ||
    normalized === "internal_server_error"
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function dispatchResendEmail(payload: {
  dedupKey?: string;
  to?: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  audience?: "business" | "customer";
}): Promise<EmailSendResult> {
  const audience = payload.audience ?? "business";
  const dryRun = isEmailDryRunMode();
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";

  if (!dryRun && !isEmailConfigured()) {
    console.warn(
      "[PTS Email] RESEND_API_KEY is not configured; notification skipped."
    );
    if (audience === "business") {
      recordTelemetry("skipped", "not_configured");
    }
    return { sent: false, reason: "not_configured", attempts: 0 };
  }

  const targetTo = stripHeaderControlChars(
    payload.to || getNotificationRecipient()
  );
  if (!isValidEmailAddress(targetTo)) {
    if (audience === "business") {
      recordTelemetry("skipped", "invalid_recipient");
    }
    return { sent: false, reason: "invalid_recipient", attempts: 0 };
  }

  const sender = getNotificationSender();
  if (!isValidEmailAddress(sender)) {
    if (audience === "business") {
      recordTelemetry("skipped", "invalid_sender");
    }
    return { sent: false, reason: "invalid_sender", attempts: 0 };
  }

  if (
    audience === "customer" &&
    !dryRun &&
    !isCustomerConfirmationEnabled()
  ) {
    const reason =
      getEmailSenderMode() === "resend_sandbox"
        ? "sandbox_sender_customer_skipped"
        : "customer_confirmation_disabled";
    return { sent: false, reason, attempts: 0 };
  }

  if (payload.dedupKey && !tryAcquireEmailDedup(payload.dedupKey)) {
    if (audience === "business") {
      recordTelemetry("skipped", "duplicate_suppressed");
    }
    return { sent: false, reason: "duplicate_suppressed", attempts: 0 };
  }

  const safeSubject = stripHeaderControlChars(payload.subject).slice(0, 240);
  const safeReplyTo =
    payload.replyTo && isValidEmailAddress(payload.replyTo)
      ? stripHeaderControlChars(payload.replyTo)
      : undefined;

  if (dryRun) {
    const dryId = `dryrun_${crypto.randomUUID().slice(0, 12)}`;
    if (audience === "business") {
      recordTelemetry("sent", null);
    }
    return {
      sent: true,
      messageId: dryId,
      statusCode: 200,
      attempts: 1,
      dryRun: true,
    };
  }

  const resend = getResendClient(apiKey);
  const senderMode = getEmailSenderMode();
  const retryDelaysMs = [250, 750];
  const maxAttempts = retryDelaysMs.length + 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const { data, error } = await resend.emails.send(
        {
          from: sender,
          to: [targetTo],
          ...(safeReplyTo ? { replyTo: safeReplyTo } : {}),
          subject: safeSubject,
          html: payload.html,
          text: payload.text,
        },
        payload.dedupKey ? { idempotencyKey: payload.dedupKey } : undefined
      );

      if (!error && data?.id) {
        if (audience === "business") {
          recordTelemetry("sent", null);
        }
        return {
          sent: true,
          messageId: data.id,
          statusCode: 200,
          attempts: attempt,
        };
      }

      const statusCode = error?.statusCode ?? 502;
      const reason = `http_${statusCode}`;
      const detail = sanitizeResendErrorDetail(error || {});
      const transient = isTransientResendError(error?.statusCode ?? null, error?.name);

      console.warn(
        `[PTS Email:${audience}] Attempt ${attempt}/${maxAttempts} failed (${senderMode}, HTTP ${statusCode}): ${detail}`
      );

      if (transient && attempt < maxAttempts) {
        await sleep(retryDelaysMs[attempt - 1]);
        continue;
      }

      if (audience === "business") {
        recordTelemetry("failed", reason);
      }
      return {
        sent: false,
        reason,
        statusCode,
        attempts: attempt,
      };
    } catch (err) {
      const msg = (err instanceof Error ? err.message : String(err))
        .replace(/re_[A-Za-z0-9_]+/g, "[REDACTED_KEY]")
        .slice(0, 200);
      console.warn(
        `[PTS Email:${audience}] Attempt ${attempt}/${maxAttempts} network/SDK failure:`,
        msg
      );
      if (attempt < maxAttempts) {
        await sleep(retryDelaysMs[attempt - 1]);
        continue;
      }
      if (audience === "business") {
        recordTelemetry("failed", "network_error");
      }
      return { sent: false, reason: "network_error", attempts: attempt };
    }
  }

  if (audience === "business") {
    recordTelemetry("failed", "unknown_error");
  }
  return { sent: false, reason: "unknown_error", attempts: maxAttempts };
}

function wrapBrandedEmailHtml(title: string, bodyHtml: string): string {
  return `
    <div style="font-family:'Segoe UI',Arial,sans-serif;line-height:1.6;color:#0F172A;max-width:620px;margin:0 auto;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;background:#FFFFFF">
      <div style="background:#071525;padding:20px 24px;border-bottom:2px solid #00D9FF">
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#35E6FF;font-weight:700">Pawar Technology Services (PTS)</div>
        <h2 style="margin:6px 0 0;font-size:18px;color:#F8FAFC;font-weight:700">${escapeHtml(title)}</h2>
      </div>
      <div style="padding:22px 24px">
        ${bodyHtml}
      </div>
      <div style="background:#F8FAFC;padding:14px 24px;border-top:1px solid #E2E8F0;font-size:12px;color:#475569">
        <div><strong>Pawar Technology Services</strong> · Pune, Maharashtra</div>
        <div>${escapeHtml(PTS_OFFICE_ADDRESS)}</div>
        <div>Phone / WhatsApp: ${escapeHtml(PTS_PHONE_DISPLAY)} · Email: ${escapeHtml(DEFAULT_TO_EMAIL)}</div>
      </div>
    </div>
  `;
}

export async function sendLeadNotificationEmail(
  lead: NormalizedLead
): Promise<EmailSendResult> {
  const metaEntries = Object.entries(lead.meta || {}).filter(
    ([, val]) => val !== "" && val !== undefined && val !== null
  );

  const metaHtml =
    metaEntries.length > 0
      ? `<h3 style="margin:18px 0 8px;font-size:14px;color:#0F172A">Additional Details</h3><ul style="margin:0;padding-left:18px;font-size:13px">${metaEntries
          .map(
            ([k, v]) =>
              `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</li>`
          )
          .join("")}</ul>`
      : "";

  const metaText =
    metaEntries.length > 0
      ? `\nAdditional Details:\n${metaEntries
          .map(([k, v]) => `- ${k}: ${String(v)}`)
          .join("\n")}`
      : "";

  return dispatchResendEmail({
    audience: "business",
    dedupKey: `lead:${lead.id}`,
    subject: `[PTS Lead · ${lead.type.toUpperCase()}] ${lead.name}${
      lead.service ? ` — ${lead.service}` : ""
    }`,
    replyTo: lead.email,
    html: wrapBrandedEmailHtml(
      `New Website Submission (${lead.type})`,
      `
        <p style="margin:0 0 8px"><strong>Name:</strong> ${escapeHtml(lead.name)}</p>
        <p style="margin:0 0 8px"><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
        ${lead.phone ? `<p style="margin:0 0 8px"><strong>Phone:</strong> ${escapeHtml(lead.phone)}</p>` : ""}
        ${lead.company ? `<p style="margin:0 0 8px"><strong>Company:</strong> ${escapeHtml(lead.company)}</p>` : ""}
        ${lead.service ? `<p style="margin:0 0 8px"><strong>Service / Role:</strong> ${escapeHtml(lead.service)}</p>` : ""}
        ${lead.budgetRange ? `<p style="margin:0 0 8px"><strong>Budget:</strong> ${escapeHtml(lead.budgetRange)}</p>` : ""}
        ${lead.preferredDate ? `<p style="margin:0 0 8px"><strong>Preferred Date:</strong> ${escapeHtml(lead.preferredDate)}</p>` : ""}
        <p style="margin:0 0 8px"><strong>Source:</strong> ${escapeHtml(lead.source)}</p>
        <p style="margin:12px 0 4px"><strong>Message:</strong></p>
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:12px;font-size:14px">${escapeHtml(lead.message || "—").replace(/\n/g, "<br/>")}</div>
        ${metaHtml}
        <p style="margin:16px 0 0;color:#64748B;font-size:12px">Lead ID: ${escapeHtml(lead.id)} · Received: ${escapeHtml(lead.receivedAt)}</p>
      `
    ),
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

export async function sendLeadConfirmationEmail(
  lead: NormalizedLead
): Promise<EmailSendResult> {
  const isCareer = lead.type === "career";
  const subject = isCareer
    ? `Application Received — ${lead.service || "Careers at Pawar Technology Services"}`
    : `We received your enquiry — Pawar Technology Services`;

  const introText = isCareer
    ? `Thank you for applying for <strong>${escapeHtml(lead.service || "a role")}</strong> at Pawar Technology Services. Our hiring desk has received your application and resume.`
    : `Thank you for reaching out to Pawar Technology Services${lead.service ? ` regarding <strong>${escapeHtml(lead.service)}</strong>` : ""}. Our Pune team has received your enquiry and will respond shortly.`;

  return dispatchResendEmail({
    audience: "customer",
    dedupKey: `lead-confirm:${lead.id}`,
    to: lead.email,
    replyTo: getNotificationRecipient(),
    subject,
    html: wrapBrandedEmailHtml(
      isCareer ? "Application Confirmation" : "Enquiry Confirmation",
      `
        <p style="margin:0 0 12px">Hello ${escapeHtml(lead.name)},</p>
        <p style="margin:0 0 14px">${introText}</p>
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:12px 14px;font-size:13px;margin-bottom:14px">
          <div><strong>Reference ID:</strong> ${escapeHtml(lead.id.slice(0, 8).toUpperCase())}</div>
          ${lead.service ? `<div><strong>Topic / Role:</strong> ${escapeHtml(lead.service)}</div>` : ""}
          ${lead.company ? `<div><strong>Organization:</strong> ${escapeHtml(lead.company)}</div>` : ""}
        </div>
        <p style="margin:0;font-size:13px;color:#334155">If your request is urgent, reply directly to this email or contact us on WhatsApp / phone at <strong>${escapeHtml(PTS_PHONE_DISPLAY)}</strong>.</p>
      `
    ),
    text: [
      `Hello ${lead.name},`,
      "",
      isCareer
        ? `Thank you for applying for ${lead.service || "a role"} at Pawar Technology Services. Our hiring desk has received your application.`
        : `Thank you for contacting Pawar Technology Services${lead.service ? ` regarding ${lead.service}` : ""}. Our Pune team has received your enquiry and will respond shortly.`,
      `Reference ID: ${lead.id.slice(0, 8).toUpperCase()}`,
      "",
      `For urgent requests, call or WhatsApp ${PTS_PHONE_DISPLAY} or reply to this email.`,
      `Pawar Technology Services · ${PTS_OFFICE_ADDRESS}`,
    ].join("\n"),
  });
}

export async function sendAppointmentNotificationEmail(
  appointment: AppointmentRecord
): Promise<EmailSendResult> {
  return dispatchResendEmail({
    audience: "business",
    dedupKey: `appt:${appointment.id}`,
    subject: `[PTS Appointment · ${appointment.bookingRef}] ${appointment.date} ${appointment.timeSlot} IST — ${appointment.name}`,
    replyTo: appointment.email,
    html: wrapBrandedEmailHtml(
      `New Consultation Booking (${appointment.bookingRef})`,
      `
        <p style="margin:0 0 8px"><strong>Client:</strong> ${escapeHtml(appointment.name)}</p>
        <p style="margin:0 0 8px"><strong>Email:</strong> ${escapeHtml(appointment.email)}</p>
        <p style="margin:0 0 8px"><strong>Phone:</strong> ${escapeHtml(appointment.phone)}</p>
        ${appointment.company ? `<p style="margin:0 0 8px"><strong>Company:</strong> ${escapeHtml(appointment.company)}</p>` : ""}
        <p style="margin:0 0 8px"><strong>Date & Slot:</strong> ${escapeHtml(appointment.date)} · ${escapeHtml(appointment.timeSlot)} IST</p>
        <p style="margin:0 0 8px"><strong>Consultation Mode:</strong> ${escapeHtml(appointment.consultationType)}</p>
        <p style="margin:0 0 8px"><strong>Department:</strong> ${escapeHtml(appointment.department)}</p>
        <p style="margin:0 0 8px"><strong>Service:</strong> ${escapeHtml(appointment.service)}</p>
        <p style="margin:0 0 8px"><strong>Visitor Timezone:</strong> ${escapeHtml(appointment.visitorTimezone)}</p>
        <p style="margin:12px 0 4px"><strong>Notes:</strong></p>
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:12px;font-size:14px">${escapeHtml(appointment.message || "—").replace(/\n/g, "<br/>")}</div>
      `
    ),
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

export async function sendAppointmentConfirmationEmail(
  appointment: AppointmentRecord
): Promise<EmailSendResult> {
  const modeLabel =
    appointment.consultationType === "in_person"
      ? `In-Person Meeting (${PTS_OFFICE_ADDRESS})`
      : appointment.consultationType === "phone"
      ? `Phone Strategy Call (${PTS_PHONE_DISPLAY})`
      : "Video Consultation";

  return dispatchResendEmail({
    audience: "customer",
    dedupKey: `appt-confirm:${appointment.id}`,
    to: appointment.email,
    replyTo: getNotificationRecipient(),
    subject: `Consultation Confirmed (${appointment.bookingRef}) — ${appointment.date} at ${appointment.timeSlot} IST`,
    html: wrapBrandedEmailHtml(
      "Consultation Booking Confirmation",
      `
        <p style="margin:0 0 12px">Hello ${escapeHtml(appointment.name)},</p>
        <p style="margin:0 0 14px">Your 30-minute consultation with Pawar Technology Services has been reserved. Here are your booking details:</p>
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:14px;font-size:13px;margin-bottom:14px">
          <div><strong>Booking Reference:</strong> ${escapeHtml(appointment.bookingRef)}</div>
          <div><strong>Date &amp; Time:</strong> ${escapeHtml(appointment.date)} · ${escapeHtml(appointment.timeSlot)} IST</div>
          <div><strong>Mode:</strong> ${escapeHtml(modeLabel)}</div>
          <div><strong>Service Topic:</strong> ${escapeHtml(appointment.service)}</div>
        </div>
        <p style="margin:0;font-size:13px;color:#334155">Need to reschedule? Reply to this email with your booking reference (${escapeHtml(appointment.bookingRef)}) or call/WhatsApp <strong>${escapeHtml(PTS_PHONE_DISPLAY)}</strong>.</p>
      `
    ),
    text: [
      `Hello ${appointment.name},`,
      "",
      `Your 30-minute consultation with Pawar Technology Services is reserved.`,
      `Booking Reference: ${appointment.bookingRef}`,
      `Date & Time: ${appointment.date} · ${appointment.timeSlot} IST`,
      `Mode: ${modeLabel}`,
      `Service Topic: ${appointment.service}`,
      "",
      `To reschedule, reply to this email or call/WhatsApp ${PTS_PHONE_DISPLAY}.`,
    ].join("\n"),
  });
}

export async function sendNewsletterNotificationEmail(subscriber: {
  email: string;
  source: string;
  subscribedAt: string;
}): Promise<EmailSendResult> {
  return dispatchResendEmail({
    audience: "business",
    dedupKey: `newsletter:${subscriber.email.toLowerCase()}`,
    subject: `[PTS Newsletter] New subscriber: ${subscriber.email}`,
    replyTo: subscriber.email,
    html: wrapBrandedEmailHtml(
      "New Newsletter Subscriber",
      `
        <p style="margin:0 0 8px"><strong>Email:</strong> ${escapeHtml(subscriber.email)}</p>
        <p style="margin:0 0 8px"><strong>Source:</strong> ${escapeHtml(subscriber.source)}</p>
        <p style="margin:0"><strong>Subscribed At:</strong> ${escapeHtml(subscriber.subscribedAt)}</p>
      `
    ),
    text: `New Newsletter Subscriber\nEmail: ${subscriber.email}\nSource: ${subscriber.source}\nSubscribed At: ${subscriber.subscribedAt}`,
  });
}

export async function sendNewsletterConfirmationEmail(subscriber: {
  email: string;
}): Promise<EmailSendResult> {
  return dispatchResendEmail({
    audience: "customer",
    dedupKey: `newsletter-confirm:${subscriber.email.toLowerCase()}`,
    to: subscriber.email,
    replyTo: getNotificationRecipient(),
    subject: "Welcome to Pawar Technology Services Updates",
    html: wrapBrandedEmailHtml(
      "Subscription Confirmed",
      `
        <p style="margin:0 0 12px">Thank you for subscribing to updates from Pawar Technology Services.</p>
        <p style="margin:0;font-size:13px;color:#334155">You will receive curated technology, ERP/CRM product updates, and business growth insights from our Pune team. Reply anytime if you would like to discuss a project.</p>
      `
    ),
    text: `Thank you for subscribing to Pawar Technology Services updates.\n\nReply anytime or reach us at ${PTS_PHONE_DISPLAY} to discuss a project.`,
  });
}

export async function sendSupportTicketNotificationEmail(input: {
  ticket: ClientTicket;
  clientEmail: string;
  clientName: string;
}): Promise<EmailSendResult> {
  const initialMsg = input.ticket.messages[0]?.message || "";
  return dispatchResendEmail({
    audience: "business",
    dedupKey: `ticket:${input.ticket.id}`,
    subject: `[PTS Client Portal · ${input.ticket.priority.toUpperCase()}] ${input.ticket.subject}`,
    replyTo: input.clientEmail,
    html: wrapBrandedEmailHtml(
      "New Client Portal Support Ticket",
      `
        <p style="margin:0 0 8px"><strong>Client:</strong> ${escapeHtml(input.clientName)} (${escapeHtml(input.clientEmail)})</p>
        <p style="margin:0 0 8px"><strong>Priority:</strong> ${escapeHtml(input.ticket.priority)}</p>
        <p style="margin:0 0 8px"><strong>Subject:</strong> ${escapeHtml(input.ticket.subject)}</p>
        ${input.ticket.projectId ? `<p style="margin:0 0 8px"><strong>Project ID:</strong> ${escapeHtml(input.ticket.projectId)}</p>` : ""}
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:12px;font-size:14px">${escapeHtml(initialMsg).replace(/\n/g, "<br/>")}</div>
      `
    ),
    text: [
      `New Client Portal Support Ticket`,
      `Client: ${input.clientName} (${input.clientEmail})`,
      `Priority: ${input.ticket.priority}`,
      `Subject: ${input.ticket.subject}`,
      input.ticket.projectId ? `Project ID: ${input.ticket.projectId}` : "",
      `Message: ${initialMsg}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });
}
