import express, { type NextFunction, type Request, type Response } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";
import {
  APPOINTMENT_SLOTS_IST,
  DATA_DIR,
  UPLOADS_DIR,
  assertProductionSessionSecret,
  ensureDataDir,
  ensureUploadsDir,
  getConfiguredSessionSecretSource,
  getTodayIstDateString,
  hashSecret,
  inferUploadMimeType,
  issueSessionToken,
  loadRevokedTokens,
  matchesFileSignature,
  normalizeAppointmentSlot,
  toCsvCell,
  toPublicClient,
  verifySecretHash,
  verifySessionToken,
  type AppointmentRecord,
  type AuditEntry,
  type ClientAccount,
  type ClientProject,
  type ClientTicket,
  type NormalizedLead,
  type SessionPayload,
  type StoredBlogComment,
} from "./server/storage.js";
import {
  checkDatabaseReachable,
  consumeDatabaseRateLimit,
  isDatabaseConfigured,
} from "./server/db.js";
import {
  createProtectedR2DownloadUrl,
  createResumePresignedUpload,
  deleteR2Object,
  inspectR2ObjectHeadAndMagicBytes,
  isR2Configured,
} from "./server/r2.js";
import {
  addLeadNoteRepo,
  appendAuditEntryRepo,
  appendProjectTimelineRepo,
  claimAdminCredentialsRepo,
  createBlogCommentRepo,
  createCareerLeadWithUploadRepo,
  createClientAccountRepo,
  createClientProjectRepo,
  createClientTicketRepo,
  createLeadRepo,
  createPendingUploadRecordRepo,
  createVerifiedLocalUploadRecordRepo,
  createAppointmentWithLeadRepo,
  deleteLeadByIdRepo,
  deleteSubscriberByIdRepo,
  deleteUploadRecordRepo,
  findClientByEmailRepo,
  findClientByIdRepo,
  findLeadByIdRepo,
  findUploadRecordRepo,
  getAdminCredentialsRepo,
  getRepositoryPersistenceInfo,
  getTakenSlotsForDateRepo,
  isSessionTokenRevokedRepo,
  listAppointmentsRepo,
  listAuditLogsRepo,
  listBlogCommentsRepo,
  listClientAccountsRepo,
  listLeadsRepo,
  listSubscribersRepo,
  markUploadRecordVerifiedRepo,
  readClientDashboardRepo,
  readPortalSnapshotRepo,
  replyAdminTicketRepo,
  replyClientTicketRepo,
  revokeSessionTokenRepo,
  subscribeNewsletterRepo,
  updateAppointmentByIdRepo,
  updateClientProjectRepo,
  updateLeadByIdRepo,
} from "./server/repositories/ptsRepository.js";
import {
  GeminiServiceError,
  analyzeLeadWithGemini,
  askPtsAssistant,
  getGeminiStatus,
  isGeminiConfigured,
} from "./server/ai.js";
import {
  getEmailServiceStatus,
  isEmailConfigured,
  sendAppointmentConfirmationEmail,
  sendAppointmentNotificationEmail,
  sendLeadConfirmationEmail,
  sendLeadNotificationEmail,
  sendNewsletterConfirmationEmail,
  sendNewsletterNotificationEmail,
  sendSupportTicketNotificationEmail,
  type EmailSendResult,
} from "./server/email.js";
import { timingSafeEqualPlaintext } from "./server/storage.js";

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.PTS_SERVERLESS);

interface AuthedRequest extends Request {
  auth?: SessionPayload;
}

const leadSchema = z.object({
  type: z.enum([
    "contact",
    "demo",
    "booking",
    "appointment",
    "solution_finder",
    "roi_calculator",
    "product_configurator",
    "readiness_assessment",
    "career",
  ]),
  name: z.string().trim().min(2, "Please provide your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default("")
    .refine(
      (val) => {
        if (!val) return true;
        const digits = val.replace(/\D/g, "").length;
        return digits >= 6 && digits <= 15;
      },
      "Please enter a valid phone number (6 to 15 digits)."
    ),
  company: z.string().trim().max(140).optional().default(""),
  service: z.string().trim().max(180).optional().default(""),
  budgetRange: z.string().trim().max(100).optional().default(""),
  preferredDate: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().max(4000).optional().default(""),
  source: z.string().trim().max(120).optional().default("website"),
  meta: z
    .record(z.string(), z.union([z.string().max(400), z.number(), z.boolean()]))
    .optional(),
});

const leadPatchSchema = z.object({
  status: z
    .enum(["new", "contacted", "qualified", "proposal", "won", "lost", "archived"])
    .optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  assignee: z.string().trim().max(100).optional(),
  followUpDate: z.string().trim().max(60).optional(),
  internalNotes: z.string().trim().max(4000).optional(),
});

const leadNoteSchema = z.object({
  channel: z.enum(["note", "email", "call", "whatsapp", "meeting"]).default("note"),
  content: z.string().trim().min(2, "Note cannot be empty.").max(1500),
});

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  source: z.string().trim().max(120).optional().default("footer"),
});

const adminPasscodeSchema = z.object({
  passcode: z
    .string()
    .trim()
    .min(8, "Passcode must be at least 8 characters.")
    .max(128),
});

const clientCreateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(140),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  accessCode: z.string().trim().min(6).max(64).optional(),
});

const clientLoginSchema = z.object({
  email: z.string().trim().email().max(180),
  accessCode: z.string().trim().min(4).max(64),
});

const projectCreateSchema = z.object({
  clientId: z.string().trim().min(1),
  title: z.string().trim().min(2).max(160),
  serviceCategory: z.string().trim().min(2).max(100),
  status: z
    .enum(["onboarding", "in_progress", "review", "completed"])
    .default("onboarding"),
  progress: z.number().min(0).max(100).default(15),
  leadName: z.string().trim().max(100).default("Rahul Pawar"),
  startDate: z.string().trim().max(40).default(""),
  targetDate: z.string().trim().max(40).default(""),
  summary: z.string().trim().max(1500).default(""),
  milestones: z
    .array(
      z.object({
        title: z.string().trim().min(2).max(160),
        dueDate: z.string().trim().max(40).default(""),
        status: z.enum(["planned", "in_progress", "completed"]).default("planned"),
      })
    )
    .max(20)
    .optional(),
  documents: z
    .array(
      z.object({
        title: z.string().trim().min(2).max(140),
        type: z
          .enum(["proposal", "architecture", "invoice", "deliverable"])
          .default("deliverable"),
        url: z
          .string()
          .trim()
          .max(500)
          .refine(
            (val) =>
              val.startsWith("https://") ||
              val.startsWith("http://") ||
              val.startsWith("/"),
            "Document URL must start with /, http://, or https://"
          ),
      })
    )
    .max(20)
    .optional(),
});

const projectPatchSchema = z.object({
  status: z.enum(["onboarding", "in_progress", "review", "completed"]).optional(),
  progress: z.number().min(0).max(100).optional(),
  summary: z.string().trim().max(1500).optional(),
  targetDate: z.string().trim().max(40).optional(),
  milestoneTitle: z.string().trim().min(2).max(160).optional(),
  milestoneDueDate: z.string().trim().max(40).optional(),
  milestoneStatus: z.enum(["planned", "in_progress", "completed"]).optional(),
  toggleMilestoneId: z.string().trim().optional(),
  nextMilestoneStatus: z.enum(["planned", "in_progress", "completed"]).optional(),
  documentTitle: z.string().trim().min(2).max(140).optional(),
  documentType: z
    .enum(["proposal", "architecture", "invoice", "deliverable"])
    .optional(),
  documentUrl: z
    .string()
    .trim()
    .max(500)
    .refine(
      (val) =>
        val.startsWith("https://") ||
        val.startsWith("http://") ||
        val.startsWith("/"),
      "Invalid URL"
    )
    .optional(),
  removeDocumentId: z.string().trim().optional(),
});

const projectTimelineSchema = z.object({
  message: z.string().trim().min(2, "Update message cannot be empty.").max(1500),
  kind: z.enum(["update", "milestone", "document", "status"]).default("update"),
});

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isSundayIsoDate(dateStr: string): boolean {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return false;
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0;
}

const appointmentCreateSchema = z.object({
  date: z.string().trim().regex(ISO_DATE_REGEX, "Invalid date format (YYYY-MM-DD)."),
  timeSlot: z.string().trim().min(4).max(20),
  consultationType: z.enum(["video", "in_person", "phone"]).default("video"),
  visitorTimezone: z.string().trim().max(80).optional().default("Asia/Kolkata"),
  service: z.string().trim().min(2, "Please choose a service.").max(160),
  department: z.string().trim().max(100).optional().default("General Inquiry"),
  name: z.string().trim().min(2, "Please provide your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z
    .string()
    .trim()
    .min(6, "Please provide a valid phone number.")
    .max(40)
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "").length;
        return digits >= 6 && digits <= 15;
      },
      "Please provide a valid phone number (at least 6 digits)."
    ),
  company: z.string().trim().max(140).optional().default(""),
  message: z.string().trim().max(2500).optional().default(""),
  source: z.string().trim().max(100).optional().default("appointment_page"),
});

const appointmentPatchSchema = z.object({
  status: z
    .enum(["pending", "confirmed", "completed", "cancelled", "rescheduled"])
    .optional(),
  date: z.string().trim().regex(ISO_DATE_REGEX).optional(),
  timeSlot: z.string().trim().min(4).max(20).optional(),
  consultationType: z.enum(["video", "in_person", "phone"]).optional(),
  assignee: z.string().trim().max(100).optional(),
  meetingNotes: z.string().trim().max(2000).optional(),
});

const ticketCreateSchema = z.object({
  projectId: z.string().trim().max(100).optional().default(""),
  subject: z.string().trim().min(3, "Please enter a clear subject.").max(180),
  priority: z.enum(["normal", "high", "urgent"]).default("normal"),
  message: z.string().trim().min(4, "Please describe your request.").max(2000),
});

const ticketReplySchema = z.object({
  message: z.string().trim().min(2, "Reply cannot be empty.").max(2000),
  status: z.enum(["open", "in_progress", "resolved"]).optional(),
});

const assistantSchema = z.object({
  question: z.string().trim().min(2, "Please ask a question.").max(800),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().max(800),
      })
    )
    .max(8)
    .optional()
    .default([]),
});

const blogSlugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9-]{2,140}$/, "Invalid article slug.");

const blogCommentSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  comment: z.string().trim().min(2, "Please enter a comment.").max(2000),
});

const uploadResumeSchema = z.object({
  kind: z.enum(["resume", "salary_slip"]),
  fileName: z.string().trim().min(1).max(180),
  mimeType: z.string().trim().max(120).optional().default(""),
  dataBase64: z.string().min(4).max(8 * 1024 * 1024),
});

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_UPLOAD_EXTS: Record<"resume" | "salary_slip", Set<string>> = {
  resume: new Set([".pdf", ".doc", ".docx"]),
  salary_slip: new Set([".pdf", ".jpg", ".jpeg", ".png"]),
};

const uploadPresignSchema = z.object({
  kind: z.enum(["resume", "salary_slip"]),
  fileName: z.string().trim().min(1).max(180),
  mimeType: z.string().trim().max(120).optional().default(""),
  sizeBytes: z.number().int().min(1).max(MAX_UPLOAD_BYTES),
});

const uploadCompleteSchema = z.object({
  kind: z.enum(["resume", "salary_slip"]),
  storedName: z
    .string()
    .trim()
    .regex(/^[a-f0-9-]+-[a-zA-Z0-9._-]+$/, "Invalid stored file identifier."),
});

async function safeAppendAuditEntry(
  entry: Omit<AuditEntry, "id" | "timestamp">
): Promise<void> {
  try {
    await appendAuditEntryRepo(entry);
  } catch (err) {
    console.warn(
      "[PTS Audit] Post-commit audit write failed:",
      err instanceof Error ? err.message : String(err)
    );
  }
}

async function dispatchAndTrackEmailNotification(
  context: {
    eventType: "lead" | "appointment" | "newsletter" | "ticket";
    audience?: "business" | "customer";
    targetId: string;
    actorLabel: string;
    summary: string;
  },
  task: () => Promise<EmailSendResult>
): Promise<EmailSendResult> {
  let result: EmailSendResult;
  try {
    result = await task();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[PTS Email] Post-commit notification error:", msg);
    result = { sent: false, reason: "unexpected_error" };
  }

  const isCustomer = context.audience === "customer";
  const prefix = isCustomer ? "email_customer_confirmation" : "email_notification";
  const isSkipped =
    result.reason === "not_configured" ||
    result.reason === "duplicate_suppressed" ||
    result.reason === "sandbox_sender_customer_skipped" ||
    result.reason === "customer_confirmation_disabled" ||
    result.reason === "invalid_recipient" ||
    result.reason === "invalid_sender";

  const action = result.sent
    ? `${prefix}_sent`
    : isSkipped
    ? `${prefix}_skipped`
    : `${prefix}_failed`;

  const detail = result.sent
    ? `${context.summary} delivered${result.dryRun ? " [dry-run]" : ""}${
        result.messageId ? ` (id: ${result.messageId})` : ""
      }`
    : `${context.summary} ${isSkipped ? "skipped" : "failed"} (${
        result.reason || "unknown"
      })`;

  await safeAppendAuditEntry({
    actorRole: "public",
    actorLabel: context.actorLabel,
    action,
    targetType: "email",
    targetId: context.targetId,
    detail,
  });

  return result;
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  return authHeader.slice(7).trim();
}

async function requireAdmin(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ ok: false, error: "Admin authentication required." });
    return;
  }
  const payload = verifySessionToken(token);
  if (!payload || payload.role !== "admin") {
    res.status(401).json({ ok: false, error: "Invalid or expired admin session." });
    return;
  }
  if (await isSessionTokenRevokedRepo(payload.jti)) {
    res.status(401).json({ ok: false, error: "Invalid or expired admin session." });
    return;
  }
  req.auth = payload;
  next();
}

async function requireClient(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ ok: false, error: "Client sign-in required." });
    return;
  }
  const payload = verifySessionToken(token);
  if (!payload || payload.role !== "client") {
    res.status(401).json({ ok: false, error: "Invalid or expired client session." });
    return;
  }
  if (await isSessionTokenRevokedRepo(payload.jti)) {
    res.status(401).json({ ok: false, error: "Invalid or expired client session." });
    return;
  }
  const client = await findClientByIdRepo(payload.sub);
  if (!client || !client.active) {
    res.status(401).json({ ok: false, error: "Client account is inactive or missing." });
    return;
  }
  req.auth = payload;
  next();
}

function createEndpointRateLimiter(options: {
  namespace: string;
  windowMs: number;
  max: number;
  message: string;
}) {
  const buckets = new Map<string, { count: number; resetAt: number }>();
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const ip =
      (req.headers["x-forwarded-for"] as string | undefined)
        ?.split(",")[0]
        ?.trim() ||
      req.ip ||
      "unknown";

    if (isDatabaseConfigured()) {
      try {
        const dbResult = await consumeDatabaseRateLimit(
          `${options.namespace}:${ip}`,
          options.windowMs,
          options.max
        );
        if (!dbResult.allowed) {
          res.status(429).json({ ok: false, error: options.message });
          return;
        }
        next();
        return;
      } catch (err) {
        console.warn(
          `[PTS RateLimit:${options.namespace}] Database rate-limit check failed, falling back to process bucket:`,
          err instanceof Error ? err.message : String(err)
        );
      }
    }

    const now = Date.now();
    const bucket = buckets.get(ip);
    if (!bucket || bucket.resetAt <= now) {
      buckets.set(ip, { count: 1, resetAt: now + options.windowMs });
      if (buckets.size > 1000) {
        for (const [k, v] of buckets.entries()) {
          if (v.resetAt <= now) buckets.delete(k);
        }
      }
      next();
      return;
    }
    bucket.count += 1;
    if (bucket.count > options.max) {
      res.status(429).json({ ok: false, error: options.message });
      return;
    }
    next();
  };
}

const authRateLimiter = createEndpointRateLimiter({
  namespace: "auth",
  windowMs: 60_000,
  max: 20,
  message: "Too many sign-in attempts. Please wait a minute and try again.",
});

const aiRateLimiter = createEndpointRateLimiter({
  namespace: "ai",
  windowMs: 60_000,
  max: 25,
  message: "Too many assistant requests. Please wait a moment or use Smart Search.",
});

const bookingRateLimiter = createEndpointRateLimiter({
  namespace: "booking",
  windowMs: 60_000,
  max: 20,
  message: "Too many booking requests. Please wait a minute before trying again.",
});

const commentRateLimiter = createEndpointRateLimiter({
  namespace: "comment",
  windowMs: 60_000,
  max: 12,
  message: "Too many comments posted. Please wait a minute and try again.",
});

const uploadRateLimiter = createEndpointRateLimiter({
  namespace: "upload",
  windowMs: 60_000,
  max: 10,
  message: "Too many file uploads. Please wait a minute and try again.",
});

const leadRateLimiter = createEndpointRateLimiter({
  namespace: "lead",
  windowMs: 60_000,
  max: 20,
  message: "Too many submissions in a short time. Please wait a minute and try again.",
});

const newsletterRateLimiter = createEndpointRateLimiter({
  namespace: "newsletter",
  windowMs: 60_000,
  max: 20,
  message: "Too many subscription attempts. Please wait a minute and try again.",
});

const DUPLICATE_LEAD_WINDOW_MS = 2 * 60 * 1000;
const recentLeadFingerprints = new Map<
  string,
  { id: string; receivedAt: string; expiresAt: number }
>();

function getLeadSubmissionFingerprint(
  req: Request,
  data: z.infer<typeof leadSchema>
): string {
  const idempotencyHeader = req.headers["idempotency-key"];
  if (typeof idempotencyHeader === "string" && idempotencyHeader.trim().length > 0) {
    return crypto
      .createHash("sha256")
      .update(`hdr:${idempotencyHeader.trim()}`)
      .digest("hex");
  }
  const normalized = [
    data.type,
    data.email.trim().toLowerCase(),
    (data.service || "").trim().toLowerCase(),
    (data.message || "").trim().toLowerCase(),
    (data.source || "").trim().toLowerCase(),
  ].join("|");
  return crypto.createHash("sha256").update(normalized).digest("hex");
}

function findRecentDuplicateLead(
  fingerprint: string
): { id: string; receivedAt: string } | null {
  const now = Date.now();
  const existing = recentLeadFingerprints.get(fingerprint);
  if (existing && existing.expiresAt > now) {
    return { id: existing.id, receivedAt: existing.receivedAt };
  }
  if (existing) {
    recentLeadFingerprints.delete(fingerprint);
  }
  return null;
}

function rememberLeadFingerprint(
  fingerprint: string,
  id: string,
  receivedAt: string
): void {
  const now = Date.now();
  recentLeadFingerprints.set(fingerprint, {
    id,
    receivedAt,
    expiresAt: now + DUPLICATE_LEAD_WINDOW_MS,
  });
  if (recentLeadFingerprints.size > 500) {
    for (const [key, val] of recentLeadFingerprints.entries()) {
      if (val.expiresAt <= now || recentLeadFingerprints.size > 500) {
        recentLeadFingerprints.delete(key);
      }
      if (recentLeadFingerprints.size <= 500) break;
    }
  }
}

let cachedAppPromise: Promise<express.Express> | null = null;

async function buildApp(): Promise<express.Express> {
  assertProductionSessionSecret();
  if (!IS_SERVERLESS || !isDatabaseConfigured()) {
    await ensureDataDir();
    await ensureUploadsDir();
  }
  if (!isDatabaseConfigured()) {
    await loadRevokedTokens();
  }

  const app = express();
  app.disable("x-powered-by");

  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=()"
    );
    if (IS_PRODUCTION) {
      res.setHeader(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains"
      );
    }
    if (req.path.startsWith("/api/admin") || req.path.startsWith("/api/portal")) {
      res.setHeader("Cache-Control", "no-store");
    }
    next();
  });

  const standardJsonParser = express.json({ limit: "96kb" });
  app.use((req, res, next) => {
    if (req.path === "/api/uploads/resume") {
      next();
      return;
    }
    standardJsonParser(req, res, next);
  });

  // =========================================================================
  // PUBLIC HEALTH & AI STATUS
  // =========================================================================
  app.get("/api/health", async (_req, res) => {
    const aiStatus = await getGeminiStatus(isGeminiConfigured());
    const sessionSecretSource = getConfiguredSessionSecretSource();
    const persistence = getRepositoryPersistenceInfo();
    let dataWritable = false;
    if (persistence.dbConfigured) {
      dataWritable = await checkDatabaseReachable();
    } else {
      try {
        await ensureDataDir();
        await fs.access(DATA_DIR);
        dataWritable = true;
      } catch {
        dataWritable = false;
      }
    }

    res.json({
      ok: true,
      service: "pts-api",
      environment: IS_PRODUCTION ? "production" : "development",
      runtime: IS_SERVERLESS ? "serverless" : "node",
      aiConfigured: aiStatus.configured,
      aiAvailable: aiStatus.available,
      aiModel: aiStatus.model,
      ...(aiStatus.reason ? { aiReason: aiStatus.reason } : {}),
      emailConfigured: isEmailConfigured(),
      emailStatus: getEmailServiceStatus(),
      storageMode: persistence.storageMode,
      databaseConfigured: persistence.dbConfigured,
      r2Configured: persistence.r2Configured,
      rateLimitMode: persistence.rateLimitMode,
      sessionPersistent: sessionSecretSource !== "ephemeral",
      sessionSecretSource,
      adminPasscodeConfigured: Boolean(process.env.ADMIN_PASSCODE?.trim()),
      dataWritable,
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/api/ai/status", async (req, res) => {
    const forceProbe = req.query.probe === "true" || req.query.probe === "1";
    const skipProbe = req.query.probe === "false" || req.query.probe === "0";
    const status = await getGeminiStatus(forceProbe || (!skipProbe && isGeminiConfigured()));
    res.json({
      ok: true,
      ...status,
    });
  });

  app.post("/api/ai/assistant", aiRateLimiter, async (req, res) => {
    if (!isGeminiConfigured()) {
      res.status(503).json({
        ok: false,
        configured: false,
        fallback: true,
        reason: "not_configured",
        error: "AI assistant is not configured on the server.",
      });
      return;
    }
    const parsed = assistantSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid question.",
      });
      return;
    }

    try {
      const historyTurns = parsed.data.history.map((h) => ({
        role: h.role ?? "user",
        text: h.text ?? "",
      }));
      const answer = await askPtsAssistant(parsed.data.question, historyTurns);
      res.json({ ok: true, answer });
    } catch (err) {
      if (err instanceof GeminiServiceError) {
        const logFn =
          err.reason === "invalid_api_key" ||
          err.reason === "permission_denied" ||
          err.reason === "quota_exceeded"
            ? console.warn
            : console.error;
        logFn(`[PTS AI /assistant ${err.reason}]: ${err.userMessage}`);
        res.status(err.statusCode).json({
          ok: false,
          configured: true,
          fallback: true,
          reason: err.reason,
          error: err.userMessage,
        });
        return;
      }
      const msg = err instanceof Error ? err.message : String(err);
      console.error("[PTS AI /assistant error]:", msg);
      res.status(502).json({
        ok: false,
        configured: true,
        fallback: true,
        reason: "upstream_unavailable",
        error:
          "AI service is temporarily unavailable. Use Smart Search or contact our Pune team directly.",
      });
    }
  });

  // =========================================================================
  // PUBLIC LEAD & NEWSLETTER CAPTURE
  // =========================================================================
  app.post("/api/leads", leadRateLimiter, async (req, res) => {
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        ok: false,
        error: firstIssue?.message || "Invalid submission fields.",
      });
      return;
    }

    const fingerprint = getLeadSubmissionFingerprint(req, parsed.data);
    const duplicate = findRecentDuplicateLead(fingerprint);
    if (duplicate) {
      res.status(200).json({
        ok: true,
        id: duplicate.id,
        receivedAt: duplicate.receivedAt,
        duplicateSuppressed: true,
        emailNotification: {
          sent: false,
          reason: "duplicate_suppressed",
        },
      });
      return;
    }

    const now = new Date().toISOString();
    const baseRecord: NormalizedLead = {
      id: crypto.randomUUID(),
      type: parsed.data.type,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? "",
      company: parsed.data.company ?? "",
      service: parsed.data.service ?? "",
      budgetRange: parsed.data.budgetRange ?? "",
      preferredDate: parsed.data.preferredDate ?? "",
      message: parsed.data.message ?? "",
      source: parsed.data.source ?? "website",
      meta: parsed.data.meta,
      receivedAt: now,
      updatedAt: now,
      status: "new",
      priority:
        parsed.data.type === "booking" || parsed.data.type === "appointment"
          ? "high"
          : "medium",
      assignee: "",
      followUpDate: "",
      internalNotes: "",
      commLog: [],
    };

    try {
      let savedRecord = baseRecord;
      if (parsed.data.type === "career") {
        const storedName =
          typeof parsed.data.meta?.resumeStoredName === "string"
            ? parsed.data.meta.resumeStoredName.trim()
            : "";
        if (!storedName) {
          res.status(400).json({
            ok: false,
            error:
              "Please upload a valid resume file before submitting your application.",
          });
          return;
        }
        const careerResult = await createCareerLeadWithUploadRepo(
          baseRecord,
          storedName
        );
        if (careerResult.ok === false) {
          res
            .status(careerResult.reason === "upload_already_used" ? 409 : 400)
            .json({
              ok: false,
              error: careerResult.error,
            });
          return;
        }
        savedRecord = careerResult.lead;
      } else {
        await createLeadRepo(savedRecord);
      }

      rememberLeadFingerprint(fingerprint, savedRecord.id, savedRecord.receivedAt);

      await safeAppendAuditEntry({
        actorRole: "public",
        actorLabel: savedRecord.email,
        action: `submitted_${savedRecord.type}`,
        targetType: "lead",
        targetId: savedRecord.id,
        detail: `${savedRecord.name} (${savedRecord.service || savedRecord.source})`,
      });
      const emailResult = await dispatchAndTrackEmailNotification(
        {
          eventType: "lead",
          audience: "business",
          targetId: savedRecord.id,
          actorLabel: savedRecord.email,
          summary: `Lead alert (${savedRecord.type}) for ${savedRecord.name}`,
        },
        () => sendLeadNotificationEmail(savedRecord)
      );
      const confirmationResult = await dispatchAndTrackEmailNotification(
        {
          eventType: "lead",
          audience: "customer",
          targetId: savedRecord.id,
          actorLabel: savedRecord.email,
          summary: `Customer confirmation (${savedRecord.type}) to ${savedRecord.email}`,
        },
        () => sendLeadConfirmationEmail(savedRecord)
      );
      res.status(201).json({
        ok: true,
        id: savedRecord.id,
        receivedAt: savedRecord.receivedAt,
        emailNotification: {
          sent: emailResult.sent,
          ...(emailResult.reason ? { reason: emailResult.reason } : {}),
        },
        customerConfirmation: {
          sent: confirmationResult.sent,
          ...(confirmationResult.reason
            ? { reason: confirmationResult.reason }
            : {}),
        },
      });
    } catch {
      res.status(500).json({
        ok: false,
        error:
          "Unable to save your enquiry right now. Please try again or contact us directly.",
      });
    }
  });

  app.post("/api/newsletter", newsletterRateLimiter, async (req, res) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        ok: false,
        error: firstIssue?.message || "Please enter a valid email address.",
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();

    try {
      const subResult = await subscribeNewsletterRepo(
        normalizedEmail,
        parsed.data.source,
        new Date().toISOString()
      );

      let emailResult: EmailSendResult | null = null;
      let confirmationResult: EmailSendResult | null = null;
      if (!subResult.alreadySubscribed) {
        await safeAppendAuditEntry({
          actorRole: "public",
          actorLabel: normalizedEmail,
          action: "subscribed_newsletter",
          targetType: "subscriber",
          targetId: subResult.id,
          detail: `Subscribed via ${parsed.data.source}`,
        });
        emailResult = await dispatchAndTrackEmailNotification(
          {
            eventType: "newsletter",
            audience: "business",
            targetId: subResult.id,
            actorLabel: normalizedEmail,
            summary: `Newsletter alert for ${normalizedEmail}`,
          },
          () =>
            sendNewsletterNotificationEmail({
              email: normalizedEmail,
              source: parsed.data.source,
              subscribedAt: subResult.subscribedAt,
            })
        );
        confirmationResult = await dispatchAndTrackEmailNotification(
          {
            eventType: "newsletter",
            audience: "customer",
            targetId: subResult.id,
            actorLabel: normalizedEmail,
            summary: `Newsletter confirmation to ${normalizedEmail}`,
          },
          () => sendNewsletterConfirmationEmail({ email: normalizedEmail })
        );
      }

      res.status(subResult.alreadySubscribed ? 200 : 201).json({
        ok: true,
        id: subResult.id,
        subscribed: true,
        alreadySubscribed: subResult.alreadySubscribed,
        ...(emailResult
          ? {
              emailNotification: {
                sent: emailResult.sent,
                ...(emailResult.reason ? { reason: emailResult.reason } : {}),
              },
            }
          : {}),
        ...(confirmationResult
          ? {
              customerConfirmation: {
                sent: confirmationResult.sent,
                ...(confirmationResult.reason
                  ? { reason: confirmationResult.reason }
                  : {}),
              },
            }
          : {}),
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: "Unable to subscribe right now. Please try again shortly.",
      });
    }
  });

  // =========================================================================
  // BLOG COMMENTS & CAREER DOCUMENT UPLOADS
  // =========================================================================
  app.get("/api/blog/:slug/comments", async (req, res) => {
    const parsedSlug = blogSlugSchema.safeParse(req.params.slug);
    if (!parsedSlug.success) {
      res.status(400).json({ ok: false, error: "Invalid article slug." });
      return;
    }
    const slug = parsedSlug.data;
    const allComments = await listBlogCommentsRepo(slug);
    const publicComments = allComments.map((entry) => ({
      id: entry.id,
      slug: entry.slug,
      name: entry.name,
      comment: entry.comment,
      createdAt: entry.createdAt,
    }));
    res.json({ ok: true, comments: publicComments });
  });

  app.post("/api/blog/:slug/comments", commentRateLimiter, async (req, res) => {
    const parsedSlug = blogSlugSchema.safeParse(req.params.slug);
    if (!parsedSlug.success) {
      res.status(400).json({ ok: false, error: "Invalid article slug." });
      return;
    }
    const parsedBody = blogCommentSchema.safeParse(req.body);
    if (!parsedBody.success) {
      res.status(400).json({
        ok: false,
        error: parsedBody.error.issues[0]?.message || "Invalid comment details.",
      });
      return;
    }

    const record: StoredBlogComment = {
      id: crypto.randomUUID(),
      slug: parsedSlug.data,
      name: parsedBody.data.name,
      email: parsedBody.data.email.toLowerCase(),
      comment: parsedBody.data.comment,
      createdAt: new Date().toISOString(),
    };

    try {
      await createBlogCommentRepo(record);
      await safeAppendAuditEntry({
        actorRole: "public",
        actorLabel: record.email,
        action: "posted_blog_comment",
        targetType: "blog_comment",
        targetId: record.id,
        detail: `${record.name} commented on ${record.slug}`,
      });
      res.status(201).json({
        ok: true,
        comment: {
          id: record.id,
          slug: record.slug,
          name: record.name,
          comment: record.comment,
          createdAt: record.createdAt,
        },
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: "Unable to post comment right now. Please try again.",
      });
    }
  });

  app.post("/api/uploads/resume/presign", uploadRateLimiter, async (req, res) => {
    const parsed = uploadPresignSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid upload request.",
      });
      return;
    }

    const rawBaseName = path.basename(parsed.data.fileName);
    const ext = path.extname(rawBaseName).toLowerCase();
    if (!ALLOWED_UPLOAD_EXTS[parsed.data.kind].has(ext)) {
      res.status(400).json({
        ok: false,
        error:
          parsed.data.kind === "resume"
            ? "Resume must be a PDF, DOC, or DOCX file."
            : "Salary slip must be a PDF, JPG, or PNG file.",
      });
      return;
    }

    if (isR2Configured()) {
      if (IS_SERVERLESS && !isDatabaseConfigured()) {
        res.status(503).json({
          ok: false,
          error:
            "Persistent PostgreSQL storage (DATABASE_URL) is required alongside Cloudflare R2 in serverless mode.",
        });
        return;
      }

      const safeBaseName = rawBaseName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
      const storedName = `${crypto.randomUUID()}-${safeBaseName}`;
      const objectKey = `uploads/${storedName}`;
      const contentType = inferUploadMimeType(ext, parsed.data.mimeType);

      try {
        await createPendingUploadRecordRepo({
          storedName,
          kind: parsed.data.kind,
          originalFileName: safeBaseName,
          mimeType: contentType,
          objectKey,
          sizeBytes: parsed.data.sizeBytes,
          storageProvider: "r2",
        });
        const presigned = await createResumePresignedUpload({
          objectKey,
          contentType,
          expiresInSeconds: 300,
        });
        res.json({
          ok: true,
          mode: "r2",
          fileName: safeBaseName,
          storedName,
          objectKey,
          uploadUrl: presigned.uploadUrl,
          expiresInSeconds: presigned.expiresInSeconds,
        });
      } catch {
        await deleteUploadRecordRepo(storedName).catch(() => {});
        res.status(500).json({
          ok: false,
          error: "Unable to initialize secure document upload right now.",
        });
      }
      return;
    }

    if (IS_SERVERLESS) {
      res.status(503).json({
        ok: false,
        error:
          "Cloudflare R2 private object storage is required for serverless resume uploads.",
      });
      return;
    }

    res.json({ ok: true, mode: "local" });
  });

  app.post("/api/uploads/resume/complete", uploadRateLimiter, async (req, res) => {
    if (!isR2Configured()) {
      res.status(400).json({
        ok: false,
        error: "Direct R2 upload completion is only used when R2 storage is active.",
      });
      return;
    }

    const parsed = uploadCompleteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid upload confirmation payload.",
      });
      return;
    }

    const record = await findUploadRecordRepo(parsed.data.storedName);
    if (!record || record.storageProvider !== "r2" || record.kind !== parsed.data.kind) {
      res.status(404).json({
        ok: false,
        error: "Upload session not found or expired. Please upload your file again.",
      });
      return;
    }
    if (record.status !== "pending") {
      res.status(409).json({
        ok: false,
        error: "This upload has already been verified. Submit your application or upload a new file.",
      });
      return;
    }

    const ext = path.extname(record.originalFileName).toLowerCase();
    try {
      const inspected = await inspectR2ObjectHeadAndMagicBytes(record.objectKey);
      if (inspected.sizeBytes <= 0 || inspected.sizeBytes > MAX_UPLOAD_BYTES) {
        await deleteR2Object(record.objectKey).catch(() => {});
        await deleteUploadRecordRepo(record.storedName).catch(() => {});
        res.status(400).json({
          ok: false,
          error: "Uploaded file must be between 1 byte and 5 MB.",
        });
        return;
      }

      if (!matchesFileSignature(ext, inspected.headerBytes)) {
        await deleteR2Object(record.objectKey).catch(() => {});
        await deleteUploadRecordRepo(record.storedName).catch(() => {});
        res.status(400).json({
          ok: false,
          error: "File contents do not match the declared document format.",
        });
        return;
      }

      await markUploadRecordVerifiedRepo(record.storedName, inspected.sizeBytes);
      res.status(201).json({
        ok: true,
        fileName: record.originalFileName,
        storedName: record.storedName,
        sizeBytes: inspected.sizeBytes,
        url: `/api/admin/uploads/${record.storedName}`,
      });
    } catch {
      res.status(400).json({
        ok: false,
        error: "Could not verify uploaded file in private storage. Please try again.",
      });
    }
  });

  app.post(
    "/api/uploads/resume",
    uploadRateLimiter,
    express.json({ limit: "8mb" }),
    async (req, res) => {
      if (IS_SERVERLESS) {
        res.status(isR2Configured() ? 400 : 503).json({
          ok: false,
          error: isR2Configured()
            ? "Use direct presigned upload via /api/uploads/resume/presign."
            : "Cloudflare R2 private object storage is required on serverless deployments.",
        });
        return;
      }

      const parsed = uploadResumeSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid upload payload.",
        });
        return;
      }

      const rawBaseName = path.basename(parsed.data.fileName);
      const ext = path.extname(rawBaseName).toLowerCase();
      if (!ALLOWED_UPLOAD_EXTS[parsed.data.kind].has(ext)) {
        res.status(400).json({
          ok: false,
          error:
            parsed.data.kind === "resume"
              ? "Resume must be a PDF, DOC, or DOCX file."
              : "Salary slip must be a PDF, JPG, or PNG file.",
        });
        return;
      }

      const cleanedBase64 = parsed.data.dataBase64.replace(
        /^data:[^;]+;base64,/i,
        ""
      );
      const fileBuffer = Buffer.from(cleanedBase64, "base64");
      if (fileBuffer.length === 0 || fileBuffer.length > MAX_UPLOAD_BYTES) {
        res.status(400).json({
          ok: false,
          error: "Uploaded file must be between 1 byte and 5 MB.",
        });
        return;
      }

      if (!matchesFileSignature(ext, fileBuffer)) {
        res.status(400).json({
          ok: false,
          error: "File contents do not match the declared document format.",
        });
        return;
      }

      const safeBaseName = rawBaseName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
      const storedName = `${crypto.randomUUID()}-${safeBaseName}`;
      const resolvedDest = path.resolve(UPLOADS_DIR, storedName);
      if (!resolvedDest.startsWith(`${UPLOADS_DIR}${path.sep}`)) {
        res.status(400).json({ ok: false, error: "Invalid destination path." });
        return;
      }

      try {
        await ensureUploadsDir();
        await fs.writeFile(resolvedDest, fileBuffer);
        if (isDatabaseConfigured()) {
          try {
            await createVerifiedLocalUploadRecordRepo({
              storedName,
              kind: parsed.data.kind,
              originalFileName: safeBaseName,
              mimeType: inferUploadMimeType(ext, parsed.data.mimeType),
              objectKey: storedName,
              sizeBytes: fileBuffer.length,
            });
          } catch (dbErr) {
            await fs.unlink(resolvedDest).catch(() => {});
            throw dbErr;
          }
        }
        res.status(201).json({
          ok: true,
          fileName: safeBaseName,
          storedName,
          sizeBytes: fileBuffer.length,
          url: `/api/admin/uploads/${storedName}`,
        });
      } catch {
        res.status(500).json({
          ok: false,
          error: "Unable to save uploaded document right now.",
        });
      }
    }
  );

  app.get("/api/admin/uploads/:filename", requireAdmin, async (req, res) => {
    const filename = String(req.params.filename || "").trim();
    if (!/^[a-f0-9-]+-[a-zA-Z0-9._-]+$/.test(filename)) {
      res.status(400).json({ ok: false, error: "Invalid file identifier." });
      return;
    }

    let downloadName = filename;
    if (isDatabaseConfigured()) {
      const record = await findUploadRecordRepo(filename);
      if (!record || record.status !== "verified") {
        res.status(404).json({
          ok: false,
          error: "Uploaded file not found or not verified.",
        });
        return;
      }
      downloadName = record.originalFileName || filename;
      if (record.storageProvider === "r2") {
        if (!isR2Configured()) {
          res.status(503).json({
            ok: false,
            error: "Cloudflare R2 storage is required to download this file.",
          });
          return;
        }
        try {
          const downloadUrl = await createProtectedR2DownloadUrl({
            objectKey: record.objectKey,
            fileName: downloadName,
            contentType: record.mimeType || undefined,
            expiresInSeconds: 60,
          });
          if (req.headers["x-pts-download-mode"] === "handoff") {
            res.json({
              ok: true,
              mode: "signed_url",
              downloadUrl,
              fileName: downloadName,
            });
            return;
          }
          res.redirect(302, downloadUrl);
          return;
        } catch {
          res.status(500).json({
            ok: false,
            error: "Unable to generate secure download link right now.",
          });
          return;
        }
      }
    }

    const resolvedFile = path.resolve(UPLOADS_DIR, filename);
    if (!resolvedFile.startsWith(`${UPLOADS_DIR}${path.sep}`)) {
      res.status(400).json({ ok: false, error: "Invalid file path." });
      return;
    }
    try {
      await fs.access(resolvedFile);
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.download(resolvedFile, downloadName);
    } catch {
      res.status(404).json({ ok: false, error: "Uploaded file not found." });
    }
  });

  // =========================================================================
  // PUBLIC SMART APPOINTMENT AVAILABILITY & BOOKING
  // =========================================================================
  app.get("/api/appointments/availability", async (req, res) => {
    const rawDate =
      typeof req.query.date === "string"
        ? req.query.date.trim()
        : getTodayIstDateString();
    if (!ISO_DATE_REGEX.test(rawDate)) {
      res.status(400).json({ ok: false, error: "Invalid date format (YYYY-MM-DD)." });
      return;
    }

    const todayIst = getTodayIstDateString();
    const isPast = rawDate < todayIst;
    const isSunday = isSundayIsoDate(rawDate);
    const takenSlots = await getTakenSlotsForDateRepo(rawDate);

    const slots = APPOINTMENT_SLOTS_IST.map((slot) => ({
      time: slot,
      available: !isPast && !isSunday && !takenSlots.has(slot),
    }));

    res.json({
      ok: true,
      date: rawDate,
      timezone: "Asia/Kolkata",
      isPast,
      isSunday,
      slots,
    });
  });

  app.post("/api/appointments", bookingRateLimiter, async (req, res) => {
    const parsed = appointmentCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid booking details.",
      });
      return;
    }

    const normalizedSlot = normalizeAppointmentSlot(parsed.data.timeSlot);
    if (
      !(APPOINTMENT_SLOTS_IST as readonly string[]).includes(normalizedSlot)
    ) {
      res.status(400).json({
        ok: false,
        error: "Please select one of our active IST consultation slots (9:30 AM – 6:00 PM).",
      });
      return;
    }

    const todayIst = getTodayIstDateString();
    if (parsed.data.date < todayIst) {
      res.status(400).json({
        ok: false,
        error: "Cannot schedule a consultation for a past date.",
      });
      return;
    }

    if (isSundayIsoDate(parsed.data.date)) {
      res.status(400).json({
        ok: false,
        error: "Our office is closed on Sundays. Please pick Monday through Saturday.",
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const now = new Date().toISOString();
    const leadId = crypto.randomUUID();
    const appointmentId = crypto.randomUUID();
    const bookingRef = `PTS-${parsed.data.date.replace(/-/g, "").slice(2)}-${crypto
      .randomBytes(2)
      .toString("hex")
      .toUpperCase()}`;

    const createdAppointment: AppointmentRecord = {
      id: appointmentId,
      bookingRef,
      date: parsed.data.date,
      timeSlot: normalizedSlot,
      timezone: "Asia/Kolkata",
      visitorTimezone: parsed.data.visitorTimezone || "Asia/Kolkata",
      consultationType: parsed.data.consultationType,
      service: parsed.data.service,
      department: parsed.data.department || "General Inquiry",
      name: parsed.data.name,
      email: normalizedEmail,
      phone: parsed.data.phone,
      company: parsed.data.company || "",
      message: parsed.data.message || "",
      status: "pending",
      assignee: "",
      meetingNotes: "",
      leadId,
      createdAt: now,
      updatedAt: now,
    };

    const mirroredLead: NormalizedLead = {
      id: leadId,
      type: "appointment",
      name: parsed.data.name,
      email: normalizedEmail,
      phone: parsed.data.phone,
      company: parsed.data.company || "",
      service: parsed.data.service,
      budgetRange: "Consultation",
      preferredDate: `${parsed.data.date} · ${normalizedSlot} IST`,
      message:
        parsed.data.message ||
        `${parsed.data.consultationType.replace("_", " ")} consultation booked (${bookingRef}).`,
      source: parsed.data.source || "appointment_page",
      meta: {
        bookingRef,
        appointmentId,
        consultationType: parsed.data.consultationType,
        timeSlot: normalizedSlot,
        visitorTimezone: parsed.data.visitorTimezone || "Asia/Kolkata",
        department: parsed.data.department || "General Inquiry",
      },
      receivedAt: now,
      updatedAt: now,
      status: "new",
      priority: "high",
      assignee: "",
      followUpDate: parsed.data.date,
      internalNotes: `Booking Ref: ${bookingRef} (${parsed.data.consultationType})`,
      commLog: [],
    };

    try {
      const bookingResult = await createAppointmentWithLeadRepo(
        createdAppointment,
        mirroredLead
      );
      if (bookingResult.ok === false) {
        res.status(409).json({ ok: false, error: bookingResult.conflictError });
        return;
      }

      await safeAppendAuditEntry({
        actorRole: "public",
        actorLabel: normalizedEmail,
        action: "booked_appointment",
        targetType: "appointment",
        targetId: appointmentId,
        detail: `${parsed.data.name} booked ${parsed.data.service} (${parsed.data.date} ${normalizedSlot} IST · ${bookingResult.appointment.bookingRef})`,
      });

      const emailResult = await dispatchAndTrackEmailNotification(
        {
          eventType: "appointment",
          audience: "business",
          targetId: appointmentId,
          actorLabel: normalizedEmail,
          summary: `Appointment alert (${bookingResult.appointment.bookingRef}) for ${parsed.data.name}`,
        },
        () => sendAppointmentNotificationEmail(bookingResult.appointment)
      );

      const confirmationResult = await dispatchAndTrackEmailNotification(
        {
          eventType: "appointment",
          audience: "customer",
          targetId: appointmentId,
          actorLabel: normalizedEmail,
          summary: `Appointment confirmation (${bookingResult.appointment.bookingRef}) to ${normalizedEmail}`,
        },
        () => sendAppointmentConfirmationEmail(bookingResult.appointment)
      );

      res.status(201).json({
        ok: true,
        appointment: bookingResult.appointment,
        emailNotification: {
          sent: emailResult.sent,
          ...(emailResult.reason ? { reason: emailResult.reason } : {}),
        },
        customerConfirmation: {
          sent: confirmationResult.sent,
          ...(confirmationResult.reason
            ? { reason: confirmationResult.reason }
            : {}),
        },
      });
    } catch {
      res.status(500).json({
        ok: false,
        error:
          "Unable to save your appointment right now. Please try again or reach us via WhatsApp/Email.",
      });
    }
  });

  // =========================================================================
  // ADMIN AUTHENTICATION & BOOTSTRAP SETUP
  // =========================================================================
  app.get("/api/admin/bootstrap-status", async (_req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const creds = await getAdminCredentialsRepo();
    const claimed = Boolean(creds.adminHash && creds.adminSalt);
    const sessionSecretSource = getConfiguredSessionSecretSource();
    const serverlessMissingPersistence = IS_SERVERLESS && !isDatabaseConfigured();
    res.json({
      ok: true,
      envConfigured: Boolean(envPass),
      claimed,
      requiresSetup: !envPass && !claimed && !serverlessMissingPersistence,
      ...(serverlessMissingPersistence && !envPass
        ? {
            bootstrapBlockedReason:
              "Configure ADMIN_PASSCODE or DATABASE_URL in Vercel environment variables.",
          }
        : {}),
      sessionPersistent: sessionSecretSource !== "ephemeral",
    });
  });

  app.post("/api/admin/claim", authRateLimiter, async (req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      res.status(409).json({
        ok: false,
        error: "Admin access is configured via server environment variables.",
      });
      return;
    }

    if (IS_SERVERLESS && !isDatabaseConfigured()) {
      res.status(503).json({
        ok: false,
        error:
          "Admin workspace cannot be initialized in ephemeral serverless storage. Configure DATABASE_URL or ADMIN_PASSCODE.",
      });
      return;
    }

    const parsed = adminPasscodeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Passcode must be at least 8 characters.",
      });
      return;
    }

    const { salt, hash } = hashSecret(parsed.data.passcode);
    const claimed = await claimAdminCredentialsRepo(
      salt,
      hash,
      new Date().toISOString()
    );

    if (!claimed) {
      res.status(409).json({
        ok: false,
        error: "Admin workspace has already been initialized. Please sign in.",
      });
      return;
    }

    const session = issueSessionToken({
      role: "admin",
      sub: "pts-admin",
      email: "Pawartechnologyservices@gmail.com",
      name: "PTS Administrator",
    });

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "claimed_admin_workspace",
      targetType: "auth",
      targetId: "pts-admin",
      detail: "Initial admin console passcode initialized.",
    });

    res.status(201).json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      admin: { name: "PTS Administrator", email: "Pawartechnologyservices@gmail.com" },
    });
  });

  app.post("/api/admin/login", authRateLimiter, async (req, res) => {
    const parsed = adminPasscodeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Please enter a valid admin passcode.",
      });
      return;
    }

    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const creds = await getAdminCredentialsRepo();

    let authenticated = false;
    if (envPass) {
      authenticated = timingSafeEqualPlaintext(parsed.data.passcode, envPass);
    } else if (creds.adminHash && creds.adminSalt) {
      authenticated = verifySecretHash(
        parsed.data.passcode,
        creds.adminSalt,
        creds.adminHash
      );
    } else {
      res.status(412).json({
        ok: false,
        error: "Admin workspace has not been initialized yet.",
      });
      return;
    }

    if (!authenticated) {
      res.status(401).json({
        ok: false,
        error: "Incorrect admin passcode.",
      });
      return;
    }

    const session = issueSessionToken({
      role: "admin",
      sub: "pts-admin",
      email: "Pawartechnologyservices@gmail.com",
      name: "PTS Administrator",
    });

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "admin_login",
      targetType: "auth",
      targetId: "pts-admin",
      detail: "Signed into PTS Admin CRM Console.",
    });

    res.json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      admin: { name: "PTS Administrator", email: "Pawartechnologyservices@gmail.com" },
    });
  });

  app.post("/api/admin/logout", requireAdmin, async (req: AuthedRequest, res) => {
    if (req.auth?.jti) {
      await revokeSessionTokenRepo(req.auth.jti, req.auth.exp);
    }
    res.json({ ok: true });
  });

  app.get("/api/admin/me", requireAdmin, async (req: AuthedRequest, res) => {
    const aiStatus = await getGeminiStatus(false);
    res.json({
      ok: true,
      admin: {
        name: req.auth?.name || "PTS Administrator",
        email: req.auth?.email || "Pawartechnologyservices@gmail.com",
      },
      aiConfigured: aiStatus.configured,
      aiAvailable: aiStatus.available,
      ...(aiStatus.reason ? { aiReason: aiStatus.reason } : {}),
    });
  });

  // =========================================================================
  // ADMIN OVERVIEW, LEAD CRM, CSV EXPORT, NEWSLETTER, PORTAL & AUDIT
  // =========================================================================
  app.get("/api/admin/overview", requireAdmin, async (req, res) => {
    const [allLeads, subscribers, portal, clients, audit, rawAppointments, aiStatus] =
      await Promise.all([
        listLeadsRepo(),
        listSubscribersRepo(),
        readPortalSnapshotRepo(),
        listClientAccountsRepo(),
        listAuditLogsRepo(15),
        listAppointmentsRepo(),
        getGeminiStatus(isGeminiConfigured()),
      ]);

    const rangeParam =
      typeof req.query.range === "string" ? req.query.range : "30d";
    const fromParam =
      typeof req.query.from === "string" && ISO_DATE_REGEX.test(req.query.from)
        ? req.query.from
        : "";
    const toParam =
      typeof req.query.to === "string" && ISO_DATE_REGEX.test(req.query.to)
        ? req.query.to
        : "";

    const now = new Date();
    const todayIst = getTodayIstDateString();
    let rangeStartIso = "";
    let rangeEndIso = `${todayIst}T23:59:59.999Z`;

    if (fromParam || toParam) {
      if (fromParam) rangeStartIso = `${fromParam}T00:00:00.000Z`;
      if (toParam) rangeEndIso = `${toParam}T23:59:59.999Z`;
    } else if (rangeParam === "7d" || rangeParam === "30d" || rangeParam === "90d") {
      const days = rangeParam === "7d" ? 7 : rangeParam === "30d" ? 30 : 90;
      const start = new Date(now);
      start.setDate(now.getDate() - (days - 1));
      start.setHours(0, 0, 0, 0);
      rangeStartIso = start.toISOString();
    }

    const inRange = (iso: string): boolean => {
      if (!iso) return false;
      if (rangeStartIso && iso < rangeStartIso) return false;
      if ((fromParam || toParam) && iso > rangeEndIso) return false;
      return true;
    };

    const leads = rangeParam === "all" && !fromParam && !toParam
      ? allLeads
      : allLeads.filter((l) => inRange(l.receivedAt));
    const filteredSubscribers =
      rangeParam === "all" && !fromParam && !toParam
        ? subscribers
        : subscribers.filter((s) => inRange(s.subscribedAt));
    const filteredAppointments =
      rangeParam === "all" && !fromParam && !toParam
        ? rawAppointments
        : rawAppointments.filter((a) => inRange(a.createdAt));

    const statusCounts: Record<string, number> = {
      new: 0,
      contacted: 0,
      qualified: 0,
      proposal: 0,
      won: 0,
      lost: 0,
      archived: 0,
    };
    const typeCounts: Record<string, number> = {
      contact: 0,
      demo: 0,
      booking: 0,
      appointment: 0,
      solution_finder: 0,
      roi_calculator: 0,
      product_configurator: 0,
      readiness_assessment: 0,
      career: 0,
    };

    for (const lead of leads) {
      statusCounts[lead.status] = (statusCounts[lead.status] || 0) + 1;
      typeCounts[lead.type] = (typeCounts[lead.type] || 0) + 1;
    }

    const nonArchivedLeads = Math.max(0, leads.length - (statusCounts.archived || 0));
    const conversionRate =
      nonArchivedLeads > 0
        ? Number(((statusCounts.won / nonArchivedLeads) * 100).toFixed(1))
        : 0;

    let overdueFollowUps = 0;
    let upcomingFollowUps = 0;
    for (const lead of allLeads) {
      if (
        lead.followUpDate &&
        lead.status !== "won" &&
        lead.status !== "lost" &&
        lead.status !== "archived"
      ) {
        if (lead.followUpDate < todayIst) overdueFollowUps += 1;
        else upcomingFollowUps += 1;
      }
    }

    // Build daily trend buckets (7 days or up to 14 days for wider ranges)
    const bucketDays = rangeParam === "7d" ? 7 : 14;
    const trendDays: Array<{
      date: string;
      label: string;
      leads: number;
      subscribers: number;
      appointments: number;
    }> = [];
    for (let i = bucketDays - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const isoPrefix = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
      trendDays.push({
        date: isoPrefix,
        label,
        leads: allLeads.filter((l) => l.receivedAt.startsWith(isoPrefix)).length,
        subscribers: subscribers.filter((s) => s.subscribedAt.startsWith(isoPrefix))
          .length,
        appointments: rawAppointments.filter((a) =>
          a.createdAt.startsWith(isoPrefix)
        ).length,
      });
    }

    // Monthly enquiry trend (last 6 months)
    const monthlyTrend: Array<{
      month: string;
      label: string;
      leads: number;
      won: number;
      appointments: number;
      subscribers: number;
    }> = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      monthlyTrend.push({
        month: ym,
        label,
        leads: allLeads.filter((l) => l.receivedAt.startsWith(ym)).length,
        won: allLeads.filter(
          (l) => l.status === "won" && l.receivedAt.startsWith(ym)
        ).length,
        appointments: rawAppointments.filter((a) => a.createdAt.startsWith(ym))
          .length,
        subscribers: subscribers.filter((s) => s.subscribedAt.startsWith(ym))
          .length,
      });
    }

    // Appointment analytics
    const apptByStatus: Record<string, number> = {
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
      rescheduled: 0,
    };
    const apptByType: Record<string, number> = {
      video: 0,
      in_person: 0,
      phone: 0,
    };
    const apptServiceCounts: Record<string, number> = {};
    for (const appt of filteredAppointments) {
      apptByStatus[appt.status] = (apptByStatus[appt.status] || 0) + 1;
      apptByType[appt.consultationType] =
        (apptByType[appt.consultationType] || 0) + 1;
      if (appt.service) {
        apptServiceCounts[appt.service] =
          (apptServiceCounts[appt.service] || 0) + 1;
      }
    }
    const topAppointmentServices = Object.entries(apptServiceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([service, count]) => ({ service, count }));

    // Project & Support Ticket analytics
    const projByStatus: Record<string, number> = {
      onboarding: 0,
      in_progress: 0,
      review: 0,
      completed: 0,
    };
    let totalMilestones = 0;
    let completedMilestones = 0;
    let progressSum = 0;
    for (const proj of portal.projects) {
      projByStatus[proj.status] = (projByStatus[proj.status] || 0) + 1;
      progressSum += proj.progress;
      totalMilestones += proj.milestones.length;
      completedMilestones += proj.milestones.filter(
        (m) => m.status === "completed"
      ).length;
    }
    const avgProjectProgress =
      portal.projects.length > 0
        ? Math.round(progressSum / portal.projects.length)
        : 0;

    const ticketByStatus: Record<string, number> = {
      open: 0,
      in_progress: 0,
      resolved: 0,
    };
    const ticketByPriority: Record<string, number> = {
      normal: 0,
      high: 0,
      urgent: 0,
    };
    for (const t of portal.tickets) {
      ticketByStatus[t.status] = (ticketByStatus[t.status] || 0) + 1;
      ticketByPriority[t.priority] = (ticketByPriority[t.priority] || 0) + 1;
    }

    const allAuditLogs = await listAuditLogsRepo(200);
    const emailAuditSummary = {
      sent: allAuditLogs.filter((a) => a.action === "email_notification_sent").length,
      failed: allAuditLogs.filter((a) => a.action === "email_notification_failed").length,
      skipped: allAuditLogs.filter((a) => a.action === "email_notification_skipped").length,
      customerSent: allAuditLogs.filter(
        (a) => a.action === "email_customer_confirmation_sent"
      ).length,
      customerFailed: allAuditLogs.filter(
        (a) => a.action === "email_customer_confirmation_failed"
      ).length,
      customerSkipped: allAuditLogs.filter(
        (a) => a.action === "email_customer_confirmation_skipped"
      ).length,
    };

    res.json({
      ok: true,
      aiConfigured: aiStatus.configured,
      aiAvailable: aiStatus.available,
      ...(aiStatus.reason ? { aiReason: aiStatus.reason } : {}),
      emailConfigured: isEmailConfigured(),
      emailStatus: {
        ...getEmailServiceStatus(),
        auditSummary: emailAuditSummary,
      },
      range: {
        preset: rangeParam,
        from: fromParam || rangeStartIso.slice(0, 10),
        to: toParam || todayIst,
      },
      metrics: {
        totalLeads: leads.length,
        newLeads: statusCounts.new,
        activePipeline:
          statusCounts.new +
          statusCounts.contacted +
          statusCounts.qualified +
          statusCounts.proposal,
        wonDeals: statusCounts.won,
        lostDeals: statusCounts.lost || 0,
        conversionRate,
        totalSubscribers: filteredSubscribers.length,
        totalClients: clients.length,
        activeProjects: portal.projects.filter((p) => p.status !== "completed")
          .length,
        completedProjects: portal.projects.filter((p) => p.status === "completed")
          .length,
        avgProjectProgress,
        openTickets: portal.tickets.filter((t) => t.status !== "resolved").length,
        totalAppointments: filteredAppointments.length,
        confirmedAppointments: apptByStatus.confirmed,
        upcomingAppointments: rawAppointments.filter(
          (a) =>
            a.date >= todayIst &&
            a.status !== "cancelled" &&
            a.status !== "completed"
        ).length,
        overdueFollowUps,
        upcomingFollowUps,
      },
      statusCounts,
      typeCounts,
      trend: trendDays,
      monthlyTrend,
      appointmentAnalytics: {
        byStatus: apptByStatus,
        byConsultationType: apptByType,
        topServices: topAppointmentServices,
      },
      projectAnalytics: {
        byStatus: projByStatus,
        averageProgress: avgProjectProgress,
        totalMilestones,
        completedMilestones,
      },
      ticketAnalytics: {
        byStatus: ticketByStatus,
        byPriority: ticketByPriority,
      },
      recentAudit: audit.slice(0, 15),
    });
  });

  app.get("/api/admin/analytics/export", requireAdmin, async (_req, res) => {
    const [leads, subscribers, portal, appointments] = await Promise.all([
      listLeadsRepo(),
      listSubscribersRepo(),
      readPortalSnapshotRepo(),
      listAppointmentsRepo(),
    ]);
    const header = ["Metric Category", "Metric", "Value"].join(",");
    const won = leads.filter((l) => l.status === "won").length;
    const lost = leads.filter((l) => l.status === "lost").length;
    const active = leads.filter((l) =>
      ["new", "contacted", "qualified", "proposal"].includes(l.status)
    ).length;

    const rowsData: Array<[string, string, string | number]> = [
      ["Leads", "Total Inbound Leads", leads.length],
      ["Leads", "Active Pipeline", active],
      ["Leads", "Won Deals", won],
      ["Leads", "Lost Deals", lost],
      ["Leads", "Subscribers", subscribers.length],
      ["Appointments", "Total Appointments", appointments.length],
      [
        "Appointments",
        "Confirmed",
        appointments.filter((a) => a.status === "confirmed").length,
      ],
      [
        "Appointments",
        "Completed",
        appointments.filter((a) => a.status === "completed").length,
      ],
      [
        "Appointments",
        "Cancelled",
        appointments.filter((a) => a.status === "cancelled").length,
      ],
      ["Projects", "Total Client Projects", portal.projects.length],
      [
        "Projects",
        "Active Projects",
        portal.projects.filter((p) => p.status !== "completed").length,
      ],
      ["Tickets", "Total Support Tickets", portal.tickets.length],
      [
        "Tickets",
        "Open / In-Progress Tickets",
        portal.tickets.filter((t) => t.status !== "resolved").length,
      ],
    ];

    const rows = rowsData.map((r) => r.map(toCsvCell).join(","));
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="pts-analytics-${getTodayIstDateString()}.csv"`
    );
    res.send([header, ...rows].join("\n"));
  });

  // =========================================================================
  // ADMIN: APPOINTMENTS MANAGEMENT
  // =========================================================================
  app.get("/api/admin/appointments", requireAdmin, async (req, res) => {
    let items = await listAppointmentsRepo();
    const statusFilter =
      typeof req.query.status === "string" ? req.query.status : "";
    const dateFilter =
      typeof req.query.date === "string" ? req.query.date : "";
    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim().toLowerCase()
        : "";

    if (statusFilter && statusFilter !== "all") {
      items = items.filter((a) => a.status === statusFilter);
    }
    if (dateFilter && ISO_DATE_REGEX.test(dateFilter)) {
      items = items.filter((a) => a.date === dateFilter);
    }
    if (search) {
      items = items.filter(
        (a) =>
          a.name.toLowerCase().includes(search) ||
          a.email.toLowerCase().includes(search) ||
          a.bookingRef.toLowerCase().includes(search) ||
          a.service.toLowerCase().includes(search) ||
          a.company.toLowerCase().includes(search)
      );
    }

    items.sort((a, b) => {
      const dateCmp = b.date.localeCompare(a.date);
      if (dateCmp !== 0) return dateCmp;
      return b.createdAt.localeCompare(a.createdAt);
    });
    res.json({ ok: true, appointments: items });
  });

  app.get("/api/admin/appointments/export", requireAdmin, async (_req, res) => {
    const items = await listAppointmentsRepo();
    items.sort((a, b) => b.date.localeCompare(a.date));

    const header = [
      "Booking Ref",
      "Status",
      "Date (IST)",
      "Time Slot (IST)",
      "Consultation Type",
      "Service",
      "Department",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Visitor Timezone",
      "Assignee",
      "Meeting Notes",
      "Created At",
    ].join(",");

    const rows = items.map((a) =>
      [
        toCsvCell(a.bookingRef),
        toCsvCell(a.status),
        toCsvCell(a.date),
        toCsvCell(a.timeSlot),
        toCsvCell(a.consultationType),
        toCsvCell(a.service),
        toCsvCell(a.department),
        toCsvCell(a.name),
        toCsvCell(a.email),
        toCsvCell(a.phone),
        toCsvCell(a.company),
        toCsvCell(a.visitorTimezone),
        toCsvCell(a.assignee),
        toCsvCell(a.meetingNotes),
        toCsvCell(a.createdAt),
      ].join(",")
    );

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="pts-appointments-${getTodayIstDateString()}.csv"`
    );
    res.send([header, ...rows].join("\n"));
  });

  app.patch("/api/admin/appointments/:id", requireAdmin, async (req, res) => {
    const parsed = appointmentPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid appointment update.",
      });
      return;
    }

    const apptId = String(req.params.id || "");
    const result = await updateAppointmentByIdRepo(
      apptId,
      parsed.data,
      APPOINTMENT_SLOTS_IST,
      isSundayIsoDate
    );

    if (result.status === "not_found") {
      res.status(404).json({ ok: false, error: "Appointment not found." });
      return;
    }
    if (result.status === "conflict") {
      res.status(409).json({ ok: false, error: result.error });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "updated_appointment",
      targetType: "appointment",
      targetId: apptId,
      detail: `Updated appointment ${result.appointment.bookingRef} (${result.appointment.status} · ${result.appointment.date} ${result.appointment.timeSlot})`,
    });

    res.json({ ok: true, appointment: result.appointment });
  });

  app.get("/api/admin/leads", requireAdmin, async (req, res) => {
    let leads = await listLeadsRepo();

    const statusFilter = typeof req.query.status === "string" ? req.query.status : "";
    const typeFilter = typeof req.query.type === "string" ? req.query.type : "";
    const search =
      typeof req.query.search === "string" ? req.query.search.trim().toLowerCase() : "";

    if (statusFilter && statusFilter !== "all") {
      leads = leads.filter((l) => l.status === statusFilter);
    }
    if (typeFilter && typeFilter !== "all") {
      leads = leads.filter((l) => l.type === typeFilter);
    }
    if (search) {
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(search) ||
          l.email.toLowerCase().includes(search) ||
          l.company.toLowerCase().includes(search) ||
          l.service.toLowerCase().includes(search) ||
          l.message.toLowerCase().includes(search)
      );
    }

    leads.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
    res.json({ ok: true, leads });
  });

  // Exact route BEFORE /:id
  app.get("/api/admin/leads/export", requireAdmin, async (_req, res) => {
    const rawLeads = await listLeadsRepo();
    const leads = rawLeads.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));

    const header = [
      "ID",
      "Type",
      "Status",
      "Priority",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Service",
      "Budget",
      "Preferred Date",
      "Assignee",
      "Follow Up Date",
      "Source",
      "Message",
      "Received At",
    ].join(",");

    const rows = leads.map((l) =>
      [
        toCsvCell(l.id),
        toCsvCell(l.type),
        toCsvCell(l.status),
        toCsvCell(l.priority),
        toCsvCell(l.name),
        toCsvCell(l.email),
        toCsvCell(l.phone),
        toCsvCell(l.company),
        toCsvCell(l.service),
        toCsvCell(l.budgetRange),
        toCsvCell(l.preferredDate),
        toCsvCell(l.assignee),
        toCsvCell(l.followUpDate),
        toCsvCell(l.source),
        toCsvCell(l.message),
        toCsvCell(l.receivedAt),
      ].join(",")
    );

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "exported_leads_csv",
      targetType: "lead",
      targetId: "all",
      detail: `Exported ${leads.length} lead records to CSV.`,
    });

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="pts-leads-${new Date().toISOString().slice(0, 10)}.csv"`
    );
    res.send([header, ...rows].join("\n"));
  });

  app.patch("/api/admin/leads/:id", requireAdmin, async (req, res) => {
    const parsed = leadPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ ok: false, error: "Invalid update fields." });
      return;
    }

    const leadId = String(req.params.id || "");
    const updatedLead = await updateLeadByIdRepo(leadId, parsed.data);

    if (!updatedLead) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "updated_lead",
      targetType: "lead",
      targetId: leadId,
      detail: `Updated lead status/details for ${updatedLead.name}`,
    });

    res.json({ ok: true, lead: updatedLead });
  });

  app.post("/api/admin/leads/:id/notes", requireAdmin, async (req, res) => {
    const parsed = leadNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid note.",
      });
      return;
    }

    const leadId = String(req.params.id || "");
    const entry = {
      id: crypto.randomUUID(),
      author: "PTS Desk",
      channel: parsed.data.channel,
      content: parsed.data.content,
      createdAt: new Date().toISOString(),
    };
    const updatedLead = await addLeadNoteRepo(leadId, entry);

    if (!updatedLead) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "logged_communication",
      targetType: "lead",
      targetId: leadId,
      detail: `Logged ${parsed.data.channel} interaction.`,
    });

    res.status(201).json({ ok: true, lead: updatedLead });
  });

  app.delete("/api/admin/leads/:id", requireAdmin, async (req, res) => {
    const leadId = String(req.params.id || "");
    const { deleted, removedName } = await deleteLeadByIdRepo(leadId);

    if (!deleted) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "deleted_lead",
      targetType: "lead",
      targetId: leadId,
      detail: `Deleted lead record (${removedName}).`,
    });

    res.json({ ok: true });
  });

  app.post("/api/ai/analyze-lead", requireAdmin, async (req, res) => {
    if (!isGeminiConfigured()) {
      res.status(503).json({
        ok: false,
        configured: false,
        error: "GEMINI_API_KEY is not configured on the server.",
      });
      return;
    }

    const leadId = typeof req.body?.leadId === "string" ? req.body.leadId : "";
    if (!leadId) {
      res.status(400).json({ ok: false, error: "leadId is required." });
      return;
    }

    const target = await findLeadByIdRepo(leadId);
    if (!target) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    try {
      const analysis = await analyzeLeadWithGemini(target);
      const updatedLead = await updateLeadByIdRepo(leadId, { aiAnalysis: analysis });

      await safeAppendAuditEntry({
        actorRole: "admin",
        actorLabel: "PTS Administrator",
        action: "ai_analyzed_lead",
        targetType: "lead",
        targetId: leadId,
        detail: `Generated AI triage brief (${analysis.suggestedPriority} priority).`,
      });

      res.json({ ok: true, analysis, lead: updatedLead });
    } catch (err) {
      if (err instanceof GeminiServiceError) {
        const logFn =
          err.reason === "invalid_api_key" ||
          err.reason === "permission_denied" ||
          err.reason === "quota_exceeded"
            ? console.warn
            : console.error;
        logFn(`[PTS AI /analyze-lead ${err.reason}]: ${err.userMessage}`);
        res.status(err.statusCode).json({
          ok: false,
          reason: err.reason,
          error: err.userMessage,
        });
        return;
      }
      const msg = err instanceof Error ? err.message : String(err);
      console.error("[PTS AI /analyze-lead error]:", msg);
      res.status(502).json({
        ok: false,
        reason: "upstream_unavailable",
        error: "Unable to analyze lead right now.",
      });
    }
  });

  app.get("/api/admin/newsletter", requireAdmin, async (_req, res) => {
    const subscribers = await listSubscribersRepo();
    subscribers.sort((a, b) => b.subscribedAt.localeCompare(a.subscribedAt));
    res.json({ ok: true, subscribers });
  });

  app.get("/api/admin/newsletter/export", requireAdmin, async (_req, res) => {
    const subscribers = await listSubscribersRepo();
    const header = ["ID", "Email", "Source", "Subscribed At"].join(",");
    const rows = subscribers.map((s) =>
      [
        toCsvCell(s.id),
        toCsvCell(s.email),
        toCsvCell(s.source),
        toCsvCell(s.subscribedAt),
      ].join(",")
    );

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="pts-subscribers-${new Date().toISOString().slice(0, 10)}.csv"`
    );
    res.send([header, ...rows].join("\n"));
  });

  app.delete("/api/admin/newsletter/:id", requireAdmin, async (req, res) => {
    const subId = String(req.params.id || "");
    const { deleted, removedEmail } = await deleteSubscriberByIdRepo(subId);

    if (!deleted) {
      res.status(404).json({ ok: false, error: "Subscriber not found." });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "deleted_subscriber",
      targetType: "subscriber",
      targetId: subId,
      detail: `Removed subscriber ${removedEmail}.`,
    });

    res.json({ ok: true });
  });

  app.get("/api/admin/audit", requireAdmin, async (_req, res) => {
    const logs = await listAuditLogsRepo(500);
    res.json({ ok: true, logs });
  });

  // =========================================================================
  // ADMIN: CLIENT PORTAL ACCOUNTS, PROJECTS & SUPPORT TICKETS
  // =========================================================================
  app.get("/api/admin/clients", requireAdmin, async (_req, res) => {
    const clients = await listClientAccountsRepo();
    res.json({
      ok: true,
      clients: clients.map(toPublicClient),
    });
  });

  app.post("/api/admin/clients", requireAdmin, async (req, res) => {
    const parsed = clientCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid client account details.",
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const issuedAccessCode =
      parsed.data.accessCode ||
      `PTS-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const { salt, hash } = hashSecret(issuedAccessCode);

    const newClient: ClientAccount = {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      company: parsed.data.company,
      email: normalizedEmail,
      phone: parsed.data.phone,
      passcodeSalt: salt,
      passcodeHash: hash,
      active: true,
      createdAt: new Date().toISOString(),
    };

    const created = await createClientAccountRepo(newClient);
    if (!created.ok) {
      res.status(409).json({
        ok: false,
        error: "A client portal account already exists for that email address.",
      });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "created_client_account",
      targetType: "client",
      targetId: newClient.id,
      detail: `Provisioned portal access for ${newClient.company} (${newClient.email}).`,
    });

    res.status(201).json({
      ok: true,
      client: toPublicClient(newClient),
      temporaryAccessCode: issuedAccessCode,
    });
  });

  app.get("/api/admin/projects", requireAdmin, async (_req, res) => {
    const [portal, clients] = await Promise.all([
      readPortalSnapshotRepo(),
      listClientAccountsRepo(),
    ]);
    res.json({
      ok: true,
      clients: clients.map(toPublicClient),
      projects: portal.projects,
      tickets: portal.tickets,
    });
  });

  app.post("/api/admin/projects", requireAdmin, async (req, res) => {
    const parsed = projectCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid project fields.",
      });
      return;
    }

    const client = await findClientByIdRepo(parsed.data.clientId);
    if (!client) {
      res.status(404).json({ ok: false, error: "Client account not found." });
      return;
    }

    const now = new Date().toISOString();
    const project: ClientProject = {
      id: crypto.randomUUID(),
      clientId: client.id,
      title: parsed.data.title,
      serviceCategory: parsed.data.serviceCategory,
      status: parsed.data.status,
      progress: parsed.data.progress,
      leadName: parsed.data.leadName,
      startDate: parsed.data.startDate || now.slice(0, 10),
      targetDate: parsed.data.targetDate,
      summary: parsed.data.summary,
      milestones: (parsed.data.milestones || []).map((m) => ({
        id: crypto.randomUUID(),
        title: m.title,
        dueDate: m.dueDate,
        status: m.status,
      })),
      documents: (parsed.data.documents || []).map((d) => ({
        id: crypto.randomUUID(),
        title: d.title,
        type: d.type,
        url: d.url,
        addedAt: now,
      })),
      timeline: [
        {
          id: crypto.randomUUID(),
          authorRole: "pts_team",
          authorName: parsed.data.leadName || "PTS Delivery Team",
          kind: "status",
          message: `Project workspace initialized (${parsed.data.serviceCategory}).`,
          createdAt: now,
        },
      ],
      updatedAt: now,
    };

    await createClientProjectRepo(project, {
      id: crypto.randomUUID(),
      clientId: client.id,
      title: "New Project Workspace Created",
      detail: `${project.title} has been added to your PTS Client Portal.`,
      createdAt: now,
    });

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "created_client_project",
      targetType: "project",
      targetId: project.id,
      detail: `Created project "${project.title}" for ${client.company}.`,
    });

    res.status(201).json({ ok: true, project });
  });

  app.patch("/api/admin/projects/:id", requireAdmin, async (req, res) => {
    const parsed = projectPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid project update.",
      });
      return;
    }

    const projectId = String(req.params.id || "");
    const updated = await updateClientProjectRepo(projectId, parsed.data);

    if (!updated) {
      res.status(404).json({ ok: false, error: "Project not found." });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "updated_client_project",
      targetType: "project",
      targetId: projectId,
      detail: `Updated project "${updated.title}" (${updated.status}, ${updated.progress}%).`,
    });

    res.json({ ok: true, project: updated });
  });

  app.post("/api/admin/projects/:id/timeline", requireAdmin, async (req, res) => {
    const parsed = projectTimelineSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid timeline update.",
      });
      return;
    }

    const projectId = String(req.params.id || "");
    const result = await appendProjectTimelineRepo({
      projectId,
      actorRole: "pts_team",
      buildEntry: (curr, now) => ({
        entry: {
          id: crypto.randomUUID(),
          authorRole: "pts_team",
          authorName: curr.leadName || "PTS Delivery Team",
          kind: parsed.data.kind,
          message: parsed.data.message,
          createdAt: now,
        },
        notification: {
          id: crypto.randomUUID(),
          clientId: curr.clientId,
          title: `Project Communication: ${curr.title}`,
          detail: parsed.data.message.slice(0, 140),
          createdAt: now,
        },
      }),
    });

    if (result.status !== "ok") {
      res.status(404).json({ ok: false, error: "Project not found." });
      return;
    }

    res.status(201).json({ ok: true, project: result.project });
  });

  app.post("/api/admin/tickets/:id/reply", requireAdmin, async (req, res) => {
    const parsed = ticketReplySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid reply.",
      });
      return;
    }

    const ticketId = String(req.params.id || "");
    const updatedTicket = await replyAdminTicketRepo(
      ticketId,
      parsed.data.message,
      parsed.data.status
    );

    if (!updatedTicket) {
      res.status(404).json({ ok: false, error: "Ticket not found." });
      return;
    }

    res.json({ ok: true, ticket: updatedTicket });
  });

  // =========================================================================
  // CLIENT PORTAL AUTHENTICATION & STRICTLY SCOPED WORKSPACE APIS
  // =========================================================================
  app.post("/api/portal/login", authRateLimiter, async (req, res) => {
    const parsed = clientLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Please enter both your email and portal access code.",
      });
      return;
    }

    const client = await findClientByEmailRepo(parsed.data.email);

    if (
      !client ||
      !client.active ||
      !verifySecretHash(parsed.data.accessCode, client.passcodeSalt, client.passcodeHash)
    ) {
      res.status(401).json({
        ok: false,
        error: "Invalid client email or access code.",
      });
      return;
    }

    const session = issueSessionToken({
      role: "client",
      sub: client.id,
      email: client.email,
      name: client.name,
    });

    await safeAppendAuditEntry({
      actorRole: "client",
      actorLabel: client.email,
      action: "client_login",
      targetType: "client",
      targetId: client.id,
      detail: `${client.company} accessed Client Portal.`,
    });

    res.json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      client: toPublicClient(client),
    });
  });

  app.post("/api/portal/logout", requireClient, async (req: AuthedRequest, res) => {
    if (req.auth?.jti) {
      await revokeSessionTokenRepo(req.auth.jti, req.auth.exp);
    }
    res.json({ ok: true });
  });

  app.get("/api/portal/me", requireClient, async (req: AuthedRequest, res) => {
    const client = req.auth?.sub ? await findClientByIdRepo(req.auth.sub) : null;
    if (!client) {
      res.status(404).json({ ok: false, error: "Client account not found." });
      return;
    }
    res.json({ ok: true, client: toPublicClient(client) });
  });

  app.get("/api/portal/dashboard", requireClient, async (req: AuthedRequest, res) => {
    const clientId = req.auth!.sub;
    const dashboard = await readClientDashboardRepo(clientId);
    if (!dashboard.client) {
      res.status(404).json({ ok: false, error: "Client not found." });
      return;
    }

    res.json({
      ok: true,
      client: toPublicClient(dashboard.client),
      projects: dashboard.projects,
      tickets: dashboard.tickets,
      notifications: dashboard.notifications,
    });
  });

  app.post("/api/portal/tickets", requireClient, async (req: AuthedRequest, res) => {
    const parsed = ticketCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid support ticket fields.",
      });
      return;
    }

    const clientId = req.auth!.sub;
    const clientName = req.auth!.name;
    const now = new Date().toISOString();

    const newTicket: ClientTicket = {
      id: crypto.randomUUID(),
      clientId,
      projectId: parsed.data.projectId,
      subject: parsed.data.subject,
      priority: parsed.data.priority,
      status: "open",
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: crypto.randomUUID(),
          senderRole: "client",
          senderName: clientName,
          message: parsed.data.message,
          createdAt: now,
        },
      ],
    };

    const ticketResult = await createClientTicketRepo(
      clientId,
      parsed.data.projectId,
      newTicket
    );

    if (ticketResult.status === "project_forbidden") {
      res.status(403).json({
        ok: false,
        error: "You do not have permission to attach this ticket to the selected project.",
      });
      return;
    }

    await safeAppendAuditEntry({
      actorRole: "client",
      actorLabel: req.auth!.email,
      action: "created_support_ticket",
      targetType: "ticket",
      targetId: newTicket.id,
      detail: parsed.data.subject,
    });

    await dispatchAndTrackEmailNotification(
      {
        eventType: "ticket",
        audience: "business",
        targetId: newTicket.id,
        actorLabel: req.auth!.email,
        summary: `Support ticket alert (${newTicket.priority}) from ${clientName}`,
      },
      () =>
        sendSupportTicketNotificationEmail({
          ticket: ticketResult.ticket,
          clientEmail: req.auth!.email,
          clientName,
        })
    );

    res.status(201).json({ ok: true, ticket: ticketResult.ticket });
  });

  app.post(
    "/api/portal/tickets/:id/reply",
    requireClient,
    async (req: AuthedRequest, res) => {
      const parsed = ticketReplySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid reply.",
        });
        return;
      }

      const clientId = req.auth!.sub;
      const clientName = req.auth!.name;
      const ticketId = String(req.params.id || "");
      const replyResult = await replyClientTicketRepo(
        ticketId,
        clientId,
        clientName,
        parsed.data.message
      );

      if (replyResult.status === "not_found") {
        res.status(404).json({ ok: false, error: "Support ticket not found." });
        return;
      }
      if (replyResult.status === "forbidden") {
        res.status(403).json({
          ok: false,
          error: "Access denied for this support ticket.",
        });
        return;
      }

      res.json({ ok: true, ticket: replyResult.ticket });
    }
  );

  app.post(
    "/api/portal/projects/:id/timeline",
    requireClient,
    async (req: AuthedRequest, res) => {
      const parsed = projectTimelineSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid project message.",
        });
        return;
      }

      const clientId = req.auth!.sub;
      const clientName = req.auth!.name;
      const projectId = String(req.params.id || "");

      const timelineResult = await appendProjectTimelineRepo({
        projectId,
        actorRole: "client",
        clientId,
        buildEntry: (_curr, now) => ({
          entry: {
            id: crypto.randomUUID(),
            authorRole: "client",
            authorName: clientName,
            kind: "update",
            message: parsed.data.message,
            createdAt: now,
          },
        }),
      });

      if (timelineResult.status === "not_found") {
        res.status(404).json({ ok: false, error: "Project not found." });
        return;
      }
      if (timelineResult.status === "forbidden") {
        res.status(403).json({
          ok: false,
          error: "Access denied for this project.",
        });
        return;
      }

      await safeAppendAuditEntry({
        actorRole: "client",
        actorLabel: req.auth!.email,
        action: "posted_project_update",
        targetType: "project",
        targetId: projectId,
        detail: parsed.data.message.slice(0, 120),
      });

      res.status(201).json({ ok: true, project: timelineResult.project });
    }
  );

  // Unknown /api/* handler returning clean JSON 404
  app.use("/api", (_req, res) => {
    res.status(404).json({ ok: false, error: "API route not found." });
  });

  if (!IS_SERVERLESS) {
    if (!IS_PRODUCTION) {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true, hmr: false },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } else {
      const distDir = path.resolve(process.cwd(), "dist");
      const indexPath = path.join(distDir, "index.html");
      const hasDist = await fs
        .access(indexPath)
        .then(() => true)
        .catch(() => false);
      if (!hasDist) {
        console.warn(
          "[PTS Server] dist/index.html not found. Run `npm run build` before starting in production mode."
        );
      }
      app.use(
        "/assets",
        express.static(path.join(distDir, "assets"), {
          immutable: true,
          maxAge: "365d",
        })
      );
      app.use(
        express.static(distDir, {
          index: false,
          maxAge: "1h",
        })
      );
      app.use((req, res, next) => {
        if (req.method === "GET" && !req.path.startsWith("/api/")) {
          res.setHeader("Cache-Control", "no-cache");
          res.sendFile(indexPath);
          return;
        }
        next();
      });
    }
  }

  return app;
}

export async function createApp(): Promise<express.Express> {
  if (!cachedAppPromise) {
    cachedAppPromise = buildApp().catch((err) => {
      cachedAppPromise = null;
      throw err;
    });
  }
  return cachedAppPromise;
}

async function startServer(): Promise<void> {
  const app = await createApp();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PTS server listening on http://0.0.0.0:${PORT}`);
    if (!IS_PRODUCTION) {
      if (getConfiguredSessionSecretSource() === "ephemeral") {
        console.log(
          "[PTS Dev] SESSION_SECRET not set: using in-memory per-process session key (tokens reset on server restart; SESSION_SECRET is mandatory when NODE_ENV=production)."
        );
      }
      if (!process.env.ADMIN_PASSCODE?.trim()) {
        console.log(
          "[PTS Dev] ADMIN_PASSCODE not set: one-time Admin claim/bootstrap flow at /admin is enabled."
        );
      }
    }
  });
}

if (!IS_SERVERLESS) {
  startServer().catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
}
