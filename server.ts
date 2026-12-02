import express, { type NextFunction, type Request, type Response } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";
import {
  AUDIT_FILE,
  AUTH_FILE,
  LEADS_FILE,
  NEWSLETTER_FILE,
  PORTAL_FILE,
  appendAuditEntry,
  enqueueWrite,
  hashSecret,
  issueSessionToken,
  normalizeLead,
  readAuthState,
  readJsonArray,
  readPortalState,
  revokeSessionToken,
  timingSafeEqualPlaintext,
  toCsvCell,
  toPublicClient,
  verifySecretHash,
  verifySessionToken,
  writeJsonFile,
  type AuditEntry,
  type ClientAccount,
  type ClientProject,
  type ClientTicket,
  type NormalizedLead,
  type SessionPayload,
  type StoredLead,
  type StoredSubscriber,
} from "./server/storage.js";
import {
  analyzeLeadWithGemini,
  askPtsAssistant,
  isGeminiConfigured,
} from "./server/ai.js";

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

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
    "career",
  ]),
  name: z.string().trim().min(2, "Please provide your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z.string().trim().max(40).optional().default(""),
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
    .enum(["new", "contacted", "qualified", "proposal", "won", "archived"])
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

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  return authHeader.slice(7).trim();
}

function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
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
  const authState = await readAuthState();
  const client = authState.clients.find((c) => c.id === payload.sub && c.active);
  if (!client) {
    res.status(401).json({ ok: false, error: "Client account is inactive or missing." });
    return;
  }
  req.auth = payload;
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable("x-powered-by");

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  app.use(express.json({ limit: "96kb" }));

  // =========================================================================
  // PUBLIC HEALTH & AI STATUS
  // =========================================================================
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "pts-api",
      aiConfigured: isGeminiConfigured(),
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/api/ai/status", (_req, res) => {
    res.json({
      ok: true,
      configured: isGeminiConfigured(),
    });
  });

  app.post("/api/ai/assistant", async (req, res) => {
    if (!isGeminiConfigured()) {
      res.status(503).json({
        ok: false,
        configured: false,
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
      const answer = await askPtsAssistant(parsed.data.question, parsed.data.history);
      res.json({ ok: true, answer });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("[PTS AI /assistant error]:", msg);
      res.status(502).json({
        ok: false,
        error: "AI service is temporarily unavailable. Use Smart Search or contact our Pune team directly.",
      });
    }
  });

  // =========================================================================
  // PUBLIC LEAD & NEWSLETTER CAPTURE
  // =========================================================================
  app.post("/api/leads", async (req, res) => {
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        ok: false,
        error: firstIssue?.message || "Invalid submission fields.",
      });
      return;
    }

    const now = new Date().toISOString();
    const record: NormalizedLead = {
      id: crypto.randomUUID(),
      ...parsed.data,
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
      await enqueueWrite(async () => {
        const existing = await readJsonArray<StoredLead>(LEADS_FILE);
        existing.push(record);
        await writeJsonFile(LEADS_FILE, existing);
      });
      await appendAuditEntry({
        actorRole: "public",
        actorLabel: record.email,
        action: `submitted_${record.type}`,
        targetType: "lead",
        targetId: record.id,
        detail: `${record.name} (${record.service || record.source})`,
      });
      res.status(201).json({
        ok: true,
        id: record.id,
        receivedAt: record.receivedAt,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error:
          "Unable to save your enquiry right now. Please try again or contact us directly.",
      });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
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
      let resultId = "";
      let alreadySubscribed = false;

      await enqueueWrite(async () => {
        const subscribers = await readJsonArray<StoredSubscriber>(NEWSLETTER_FILE);
        const existing = subscribers.find(
          (entry) => entry.email.toLowerCase() === normalizedEmail
        );
        if (existing) {
          alreadySubscribed = true;
          resultId = existing.id;
          return;
        }
        const newEntry: StoredSubscriber = {
          id: crypto.randomUUID(),
          email: normalizedEmail,
          source: parsed.data.source,
          subscribedAt: new Date().toISOString(),
        };
        subscribers.push(newEntry);
        await writeJsonFile(NEWSLETTER_FILE, subscribers);
        resultId = newEntry.id;
      });

      if (!alreadySubscribed) {
        await appendAuditEntry({
          actorRole: "public",
          actorLabel: normalizedEmail,
          action: "subscribed_newsletter",
          targetType: "subscriber",
          targetId: resultId,
          detail: `Subscribed via ${parsed.data.source}`,
        });
      }

      res.status(alreadySubscribed ? 200 : 201).json({
        ok: true,
        id: resultId,
        subscribed: true,
        alreadySubscribed,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: "Unable to subscribe right now. Please try again shortly.",
      });
    }
  });

  // =========================================================================
  // ADMIN AUTHENTICATION & BOOTSTRAP SETUP
  // =========================================================================
  app.get("/api/admin/bootstrap-status", async (_req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const authState = await readAuthState();
    const claimed = Boolean(authState.adminHash && authState.adminSalt);
    res.json({
      ok: true,
      envConfigured: Boolean(envPass),
      claimed,
      requiresSetup: !envPass && !claimed,
    });
  });

  app.post("/api/admin/claim", async (req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      res.status(409).json({
        ok: false,
        error: "Admin access is configured via server environment variables.",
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

    let conflict = false;
    await enqueueWrite(async () => {
      const authState = await readAuthState();
      if (authState.adminHash && authState.adminSalt) {
        conflict = true;
        return;
      }
      const { salt, hash } = hashSecret(parsed.data.passcode);
      authState.adminSalt = salt;
      authState.adminHash = hash;
      authState.adminClaimedAt = new Date().toISOString();
      await writeJsonFile(AUTH_FILE, authState);
    });

    if (conflict) {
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

    await appendAuditEntry({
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

  app.post("/api/admin/login", async (req, res) => {
    const parsed = adminPasscodeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Please enter a valid admin passcode.",
      });
      return;
    }

    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const authState = await readAuthState();

    let authenticated = false;
    if (envPass) {
      authenticated = timingSafeEqualPlaintext(parsed.data.passcode, envPass);
    } else if (authState.adminHash && authState.adminSalt) {
      authenticated = verifySecretHash(
        parsed.data.passcode,
        authState.adminSalt,
        authState.adminHash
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

    await appendAuditEntry({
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

  app.post("/api/admin/logout", requireAdmin, (req: AuthedRequest, res) => {
    if (req.auth?.jti) {
      revokeSessionToken(req.auth.jti);
    }
    res.json({ ok: true });
  });

  app.get("/api/admin/me", requireAdmin, (req: AuthedRequest, res) => {
    res.json({
      ok: true,
      admin: {
        name: req.auth?.name || "PTS Administrator",
        email: req.auth?.email || "Pawartechnologyservices@gmail.com",
      },
      aiConfigured: isGeminiConfigured(),
    });
  });

  // =========================================================================
  // ADMIN OVERVIEW, LEAD CRM, CSV EXPORT, NEWSLETTER, PORTAL & AUDIT
  // =========================================================================
  app.get("/api/admin/overview", requireAdmin, async (_req, res) => {
    const [rawLeads, subscribers, portal, authState, audit] = await Promise.all([
      readJsonArray<StoredLead>(LEADS_FILE),
      readJsonArray<StoredSubscriber>(NEWSLETTER_FILE),
      readPortalState(),
      readAuthState(),
      readJsonArray<AuditEntry>(AUDIT_FILE),
    ]);

    const leads = rawLeads.map(normalizeLead);
    const statusCounts: Record<string, number> = {
      new: 0,
      contacted: 0,
      qualified: 0,
      proposal: 0,
      won: 0,
      archived: 0,
    };
    const typeCounts: Record<string, number> = {
      contact: 0,
      demo: 0,
      booking: 0,
      appointment: 0,
      solution_finder: 0,
      career: 0,
    };

    for (const lead of leads) {
      statusCounts[lead.status] = (statusCounts[lead.status] || 0) + 1;
      typeCounts[lead.type] = (typeCounts[lead.type] || 0) + 1;
    }

    // Build real 7-day trend buckets from stored lead & subscriber timestamps
    const trendDays: Array<{ date: string; label: string; leads: number; subscribers: number }> = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const isoPrefix = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
      trendDays.push({
        date: isoPrefix,
        label,
        leads: leads.filter((l) => l.receivedAt.startsWith(isoPrefix)).length,
        subscribers: subscribers.filter((s) => s.subscribedAt.startsWith(isoPrefix)).length,
      });
    }

    res.json({
      ok: true,
      aiConfigured: isGeminiConfigured(),
      metrics: {
        totalLeads: leads.length,
        newLeads: statusCounts.new,
        activePipeline:
          statusCounts.new +
          statusCounts.contacted +
          statusCounts.qualified +
          statusCounts.proposal,
        wonDeals: statusCounts.won,
        totalSubscribers: subscribers.length,
        totalClients: authState.clients.length,
        activeProjects: portal.projects.filter((p) => p.status !== "completed").length,
        openTickets: portal.tickets.filter((t) => t.status !== "resolved").length,
      },
      statusCounts,
      typeCounts,
      trend: trendDays,
      recentAudit: audit.slice(0, 15),
    });
  });

  app.get("/api/admin/leads", requireAdmin, async (req, res) => {
    const rawLeads = await readJsonArray<StoredLead>(LEADS_FILE);
    let leads = rawLeads.map(normalizeLead);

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
    const rawLeads = await readJsonArray<StoredLead>(LEADS_FILE);
    const leads = rawLeads.map(normalizeLead).sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));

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

    await appendAuditEntry({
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

    const leadId = req.params.id;
    let updatedLead: NormalizedLead | null = null;

    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const idx = existing.findIndex((item) => item.id === leadId);
      if (idx === -1) return;

      const current = normalizeLead(existing[idx]);
      updatedLead = {
        ...current,
        ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
        ...(parsed.data.priority !== undefined ? { priority: parsed.data.priority } : {}),
        ...(parsed.data.assignee !== undefined ? { assignee: parsed.data.assignee } : {}),
        ...(parsed.data.followUpDate !== undefined
          ? { followUpDate: parsed.data.followUpDate }
          : {}),
        ...(parsed.data.internalNotes !== undefined
          ? { internalNotes: parsed.data.internalNotes }
          : {}),
        updatedAt: new Date().toISOString(),
      };
      existing[idx] = updatedLead;
      await writeJsonFile(LEADS_FILE, existing);
    });

    if (!updatedLead) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    await appendAuditEntry({
      actorRole: "admin",
      actorLabel: "PTS Administrator",
      action: "updated_lead",
      targetType: "lead",
      targetId: leadId,
      detail: `Updated lead status/details for ${(updatedLead as NormalizedLead).name}`,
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

    const leadId = req.params.id;
    let updatedLead: NormalizedLead | null = null;

    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const idx = existing.findIndex((item) => item.id === leadId);
      if (idx === -1) return;

      const current = normalizeLead(existing[idx]);
      const entry = {
        id: crypto.randomUUID(),
        author: "PTS Desk",
        channel: parsed.data.channel,
        content: parsed.data.content,
        createdAt: new Date().toISOString(),
      };
      updatedLead = {
        ...current,
        commLog: [entry, ...current.commLog],
        updatedAt: entry.createdAt,
      };
      existing[idx] = updatedLead;
      await writeJsonFile(LEADS_FILE, existing);
    });

    if (!updatedLead) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    await appendAuditEntry({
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
    const leadId = req.params.id;
    let removedName = "";

    await enqueueWrite(async () => {
      const existing = await readJsonArray<StoredLead>(LEADS_FILE);
      const target = existing.find((item) => item.id === leadId);
      if (!target) return;
      removedName = target.name;
      const filtered = existing.filter((item) => item.id !== leadId);
      await writeJsonFile(LEADS_FILE, filtered);
    });

    if (!removedName) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    await appendAuditEntry({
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

    const existing = await readJsonArray<StoredLead>(LEADS_FILE);
    const target = existing.find((item) => item.id === leadId);
    if (!target) {
      res.status(404).json({ ok: false, error: "Lead not found." });
      return;
    }

    try {
      const normalized = normalizeLead(target);
      const analysis = await analyzeLeadWithGemini(normalized);

      let updatedLead: NormalizedLead | null = null;
      await enqueueWrite(async () => {
        const list = await readJsonArray<StoredLead>(LEADS_FILE);
        const idx = list.findIndex((item) => item.id === leadId);
        if (idx === -1) return;
        const curr = normalizeLead(list[idx]);
        updatedLead = {
          ...curr,
          aiAnalysis: analysis,
          updatedAt: new Date().toISOString(),
        };
        list[idx] = updatedLead;
        await writeJsonFile(LEADS_FILE, list);
      });

      await appendAuditEntry({
        actorRole: "admin",
        actorLabel: "PTS Administrator",
        action: "ai_analyzed_lead",
        targetType: "lead",
        targetId: leadId,
        detail: `Generated AI triage brief (${analysis.suggestedPriority} priority).`,
      });

      res.json({ ok: true, analysis, lead: updatedLead });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("[PTS AI /analyze-lead error]:", msg);
      res.status(502).json({
        ok: false,
        error: "Unable to analyze lead right now.",
      });
    }
  });

  app.get("/api/admin/newsletter", requireAdmin, async (_req, res) => {
    const subscribers = await readJsonArray<StoredSubscriber>(NEWSLETTER_FILE);
    subscribers.sort((a, b) => b.subscribedAt.localeCompare(a.subscribedAt));
    res.json({ ok: true, subscribers });
  });

  app.get("/api/admin/newsletter/export", requireAdmin, async (_req, res) => {
    const subscribers = await readJsonArray<StoredSubscriber>(NEWSLETTER_FILE);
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
    const subId = req.params.id;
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

    if (!removedEmail) {
      res.status(404).json({ ok: false, error: "Subscriber not found." });
      return;
    }

    await appendAuditEntry({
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
    const logs = await readJsonArray<AuditEntry>(AUDIT_FILE);
    res.json({ ok: true, logs });
  });

  // =========================================================================
  // ADMIN: CLIENT PORTAL ACCOUNTS, PROJECTS & SUPPORT TICKETS
  // =========================================================================
  app.get("/api/admin/clients", requireAdmin, async (_req, res) => {
    const authState = await readAuthState();
    res.json({
      ok: true,
      clients: authState.clients.map(toPublicClient),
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

    let duplicate = false;
    await enqueueWrite(async () => {
      const authState = await readAuthState();
      if (authState.clients.some((c) => c.email.toLowerCase() === normalizedEmail)) {
        duplicate = true;
        return;
      }
      authState.clients.push(newClient);
      await writeJsonFile(AUTH_FILE, authState);
    });

    if (duplicate) {
      res.status(409).json({
        ok: false,
        error: "A client portal account already exists for that email address.",
      });
      return;
    }

    await appendAuditEntry({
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
    const [portal, authState] = await Promise.all([readPortalState(), readAuthState()]);
    res.json({
      ok: true,
      clients: authState.clients.map(toPublicClient),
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

    const authState = await readAuthState();
    const client = authState.clients.find((c) => c.id === parsed.data.clientId);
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
      updatedAt: now,
    };

    await enqueueWrite(async () => {
      const portal = await readPortalState();
      portal.projects.unshift(project);
      portal.notifications.unshift({
        id: crypto.randomUUID(),
        clientId: client.id,
        title: "New Project Workspace Created",
        detail: `${project.title} has been added to your PTS Client Portal.`,
        createdAt: now,
      });
      await writeJsonFile(PORTAL_FILE, portal);
    });

    await appendAuditEntry({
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

    const projectId = req.params.id;
    let updated: ClientProject | null = null;
    const now = new Date().toISOString();

    await enqueueWrite(async () => {
      const portal = await readPortalState();
      const idx = portal.projects.findIndex((p) => p.id === projectId);
      if (idx === -1) return;

      const curr = { ...portal.projects[idx] };
      if (parsed.data.status !== undefined) curr.status = parsed.data.status;
      if (parsed.data.progress !== undefined) curr.progress = parsed.data.progress;
      if (parsed.data.summary !== undefined) curr.summary = parsed.data.summary;
      if (parsed.data.targetDate !== undefined) curr.targetDate = parsed.data.targetDate;

      if (parsed.data.milestoneTitle) {
        curr.milestones = [
          ...curr.milestones,
          {
            id: crypto.randomUUID(),
            title: parsed.data.milestoneTitle,
            dueDate: parsed.data.milestoneDueDate || "",
            status: parsed.data.milestoneStatus || "planned",
          },
        ];
      }

      if (parsed.data.toggleMilestoneId && parsed.data.nextMilestoneStatus) {
        curr.milestones = curr.milestones.map((m) =>
          m.id === parsed.data.toggleMilestoneId
            ? { ...m, status: parsed.data.nextMilestoneStatus! }
            : m
        );
      }

      if (parsed.data.documentTitle && parsed.data.documentUrl) {
        curr.documents = [
          ...curr.documents,
          {
            id: crypto.randomUUID(),
            title: parsed.data.documentTitle,
            type: parsed.data.documentType || "deliverable",
            url: parsed.data.documentUrl,
            addedAt: now,
          },
        ];
      }

      curr.updatedAt = now;
      portal.projects[idx] = curr;
      updated = curr;

      portal.notifications.unshift({
        id: crypto.randomUUID(),
        clientId: curr.clientId,
        title: `Project Updated: ${curr.title}`,
        detail: `Progress is now ${curr.progress}% (${curr.status.replace("_", " ")}).`,
        createdAt: now,
      });

      await writeJsonFile(PORTAL_FILE, portal);
    });

    if (!updated) {
      res.status(404).json({ ok: false, error: "Project not found." });
      return;
    }

    res.json({ ok: true, project: updated });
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

    const ticketId = req.params.id;
    let updatedTicket: ClientTicket | null = null;
    const now = new Date().toISOString();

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
          message: parsed.data.message,
          createdAt: now,
        },
      ];
      if (parsed.data.status) {
        curr.status = parsed.data.status;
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

    if (!updatedTicket) {
      res.status(404).json({ ok: false, error: "Ticket not found." });
      return;
    }

    res.json({ ok: true, ticket: updatedTicket });
  });

  // =========================================================================
  // CLIENT PORTAL AUTHENTICATION & STRICTLY SCOPED WORKSPACE APIS
  // =========================================================================
  app.post("/api/portal/login", async (req, res) => {
    const parsed = clientLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Please enter both your email and portal access code.",
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const authState = await readAuthState();
    const client = authState.clients.find(
      (c) => c.email.toLowerCase() === normalizedEmail && c.active
    );

    if (
      !client ||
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

    await appendAuditEntry({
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

  app.post("/api/portal/logout", requireClient, (req: AuthedRequest, res) => {
    if (req.auth?.jti) {
      revokeSessionToken(req.auth.jti);
    }
    res.json({ ok: true });
  });

  app.get("/api/portal/me", requireClient, async (req: AuthedRequest, res) => {
    const authState = await readAuthState();
    const client = authState.clients.find((c) => c.id === req.auth?.sub);
    if (!client) {
      res.status(404).json({ ok: false, error: "Client account not found." });
      return;
    }
    res.json({ ok: true, client: toPublicClient(client) });
  });

  app.get("/api/portal/dashboard", requireClient, async (req: AuthedRequest, res) => {
    const clientId = req.auth!.sub;
    const [portal, authState] = await Promise.all([readPortalState(), readAuthState()]);
    const client = authState.clients.find((c) => c.id === clientId);
    if (!client) {
      res.status(404).json({ ok: false, error: "Client not found." });
      return;
    }

    const projects = portal.projects.filter((p) => p.clientId === clientId);
    const tickets = portal.tickets
      .filter((t) => t.clientId === clientId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const notifications = portal.notifications
      .filter((n) => n.clientId === clientId)
      .slice(0, 20);

    res.json({
      ok: true,
      client: toPublicClient(client),
      projects,
      tickets,
      notifications,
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

    let projectOwnershipViolation = false;
    let newTicket: ClientTicket | null = null;

    await enqueueWrite(async () => {
      const portal = await readPortalState();
      if (parsed.data.projectId) {
        const proj = portal.projects.find((p) => p.id === parsed.data.projectId);
        if (!proj || proj.clientId !== clientId) {
          projectOwnershipViolation = true;
          return;
        }
      }

      newTicket = {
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

      portal.tickets.unshift(newTicket);
      await writeJsonFile(PORTAL_FILE, portal);
    });

    if (projectOwnershipViolation) {
      res.status(403).json({
        ok: false,
        error: "You do not have permission to attach this ticket to the selected project.",
      });
      return;
    }

    await appendAuditEntry({
      actorRole: "client",
      actorLabel: req.auth!.email,
      action: "created_support_ticket",
      targetType: "ticket",
      targetId: newTicket!.id,
      detail: parsed.data.subject,
    });

    res.status(201).json({ ok: true, ticket: newTicket });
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
      const ticketId = req.params.id;
      const now = new Date().toISOString();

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
            senderName: clientName,
            message: parsed.data.message,
            createdAt: now,
          },
        ];
        if (curr.status === "resolved") {
          curr.status = "open";
        }
        curr.updatedAt = now;
        portal.tickets[idx] = curr;
        updatedTicket = curr;
        await writeJsonFile(PORTAL_FILE, portal);
      });

      if (notFound) {
        res.status(404).json({ ok: false, error: "Support ticket not found." });
        return;
      }
      if (forbidden) {
        res.status(403).json({
          ok: false,
          error: "Access denied for this support ticket.",
        });
        return;
      }

      res.json({ ok: true, ticket: updatedTicket });
    }
  );

  // Unknown /api/* handler returning clean JSON 404
  app.use("/api", (_req, res) => {
    res.status(404).json({ ok: false, error: "API route not found." });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    await fs.access(distDir).catch(() => {});
    app.use(express.static(distDir, { index: false }));
    app.use((req, res, next) => {
      if (req.method === "GET" && !req.path.startsWith("/api/")) {
        res.sendFile(path.join(distDir, "index.html"));
        return;
      }
      next();
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PTS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
