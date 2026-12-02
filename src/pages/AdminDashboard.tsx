import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import { AmbientCyanField, RevealBlock } from "@/components/common/MotionPrimitives";
import {
  addAdminLeadNote,
  analyzeLeadWithAi,
  claimAdminWorkspace,
  createPortalClient,
  createPortalProject,
  deleteAdminLead,
  deleteAdminSubscriber,
  downloadProtectedCsv,
  fetchAdminAudit,
  fetchAdminLeads,
  fetchAdminOverview,
  fetchAdminPortalWorkspace,
  fetchAdminSubscribers,
  getAdminBootstrapStatus,
  loginAdmin,
  logoutAdmin,
  replyPortalTicketAsAdmin,
  updateAdminLead,
  updatePortalProject,
  type AdminClientRecord,
  type AdminLeadRecord,
  type AdminOverviewData,
  type AdminProjectRecord,
  type AdminSubscriberRecord,
  type AdminTicketRecord,
  type AuditRecord,
  type LeadNoteEntry,
  type LeadPriority,
  type LeadStatus,
} from "@/lib/adminApi";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Briefcase,
  CheckCircle2,
  ClipboardCopy,
  Download,
  FolderPlus,
  Inbox,
  KeyRound,
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";

type AdminTab = "overview" | "leads" | "clients" | "subscribers" | "audit";

const STATUS_OPTIONS: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "archived",
];

const TYPE_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "contact", label: "Contact" },
  { value: "demo", label: "Product Demo" },
  { value: "booking", label: "Booking" },
  { value: "appointment", label: "Appointment" },
  { value: "solution_finder", label: "Solution Finder" },
  { value: "career", label: "Career" },
];

export default function AdminDashboard() {
  const prefersReduced = useReducedMotion();
  // Token kept strictly in React state memory — never persisted to Web Storage
  const [token, setToken] = useState<string | null>(null);
  const [bootstrap, setBootstrap] = useState<{
    envConfigured: boolean;
    claimed: boolean;
    requiresSetup: boolean;
  } | null>(null);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [loadingData, setLoadingData] = useState(false);

  // Core data states
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [leads, setLeads] = useState<AdminLeadRecord[]>([]);
  const [subscribers, setSubscribers] = useState<AdminSubscriberRecord[]>([]);
  const [clients, setClients] = useState<AdminClientRecord[]>([]);
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [tickets, setTickets] = useState<AdminTicketRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditRecord[]>([]);

  // Leads filters & selection
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  // Selected lead editable fields
  const [noteChannel, setNoteChannel] = useState<LeadNoteEntry["channel"]>("note");
  const [noteContent, setNoteContent] = useState("");
  const [savingLead, setSavingLead] = useState(false);
  const [analyzingAi, setAnalyzingAi] = useState(false);
  const [crmNotice, setCrmNotice] = useState<string | null>(null);

  // Client & Project creation states
  const [newClientName, setNewClientName] = useState("");
  const [newClientCompany, setNewClientCompany] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [createdCredential, setCreatedCredential] = useState<{
    email: string;
    accessCode: string;
  } | null>(null);
  const [creatingClient, setCreatingClient] = useState(false);

  const [projClientId, setProjClientId] = useState("");
  const [projTitle, setProjTitle] = useState("");
  const [projCategory, setProjCategory] = useState("Website & App Development");
  const [projLeadName, setProjLeadName] = useState("Rahul Pawar");
  const [projSummary, setProjSummary] = useState("");
  const [creatingProject, setCreatingProject] = useState(false);

  const [ticketReplyMap, setTicketReplyMap] = useState<Record<string, string>>({});

  useEffect(() => {
    void getAdminBootstrapStatus()
      .then((status) => setBootstrap(status))
      .catch(() =>
        setBootstrap({ envConfigured: false, claimed: false, requiresSetup: false })
      );
  }, []);

  const refreshWorkspace = useCallback(async (activeToken: string) => {
    setLoadingData(true);
    try {
      const [ov, ld, sub, portalData, logs] = await Promise.all([
        fetchAdminOverview(activeToken),
        fetchAdminLeads(activeToken),
        fetchAdminSubscribers(activeToken),
        fetchAdminPortalWorkspace(activeToken),
        fetchAdminAudit(activeToken),
      ]);
      setOverview(ov);
      setLeads(ld);
      setSubscribers(sub);
      setClients(portalData.clients);
      setProjects(portalData.projects);
      setTickets(portalData.tickets);
      setAuditLogs(logs);
      if (portalData.clients.length > 0 && !projClientId) {
        setProjClientId(portalData.clients[0].id);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Session expired.");
      setToken(null);
    } finally {
      setLoadingData(false);
    }
  }, [projClientId]);

  useEffect(() => {
    if (token) {
      void refreshWorkspace(token);
    }
  }, [token, refreshWorkspace]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;
    setAuthError(null);

    if (bootstrap?.requiresSetup) {
      if (passcodeInput.trim().length < 8) {
        setAuthError("Admin passcode must be at least 8 characters.");
        return;
      }
      if (passcodeInput !== confirmPasscode) {
        setAuthError("Passcodes do not match.");
        return;
      }
      setAuthSubmitting(true);
      try {
        const res = await claimAdminWorkspace(passcodeInput.trim());
        setToken(res.token);
        setPasscodeInput("");
        setConfirmPasscode("");
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : "Setup failed.");
      } finally {
        setAuthSubmitting(false);
      }
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await loginAdmin(passcodeInput.trim());
      setToken(res.token);
      setPasscodeInput("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await logoutAdmin(token);
    }
    setToken(null);
    setOverview(null);
  };

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (typeFilter !== "all" && l.type !== typeFilter) return false;
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.service.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q)
      );
    });
  }, [leads, typeFilter, statusFilter, searchQuery]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  const handleLeadUpdate = async (
    leadId: string,
    patch: Partial<{
      status: LeadStatus;
      priority: LeadPriority;
      assignee: string;
      followUpDate: string;
      internalNotes: string;
    }>
  ) => {
    if (!token) return;
    setSavingLead(true);
    setCrmNotice(null);
    try {
      const updated = await updateAdminLead(token, leadId, patch);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
      setCrmNotice("Lead record saved.");
      void fetchAdminOverview(token).then(setOverview).catch(() => {});
    } catch (err) {
      setCrmNotice(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedLead || noteContent.trim().length < 2) return;
    setSavingLead(true);
    try {
      const updated = await addAdminLeadNote(
        token,
        selectedLead.id,
        noteChannel,
        noteContent.trim()
      );
      setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? updated : l)));
      setNoteContent("");
      setCrmNotice("Communication note logged.");
    } catch (err) {
      setCrmNotice(err instanceof Error ? err.message : "Unable to add note.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!token) return;
    await deleteAdminLead(token, leadId);
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
    if (selectedLeadId === leadId) setSelectedLeadId(null);
    void fetchAdminOverview(token).then(setOverview).catch(() => {});
  };

  const handleAiAnalyzeLead = async (leadId: string) => {
    if (!token) return;
    setAnalyzingAi(true);
    setCrmNotice(null);
    try {
      const res = await analyzeLeadWithAi(token, leadId);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? res.lead : l)));
      setCrmNotice("AI lead triage brief updated.");
    } catch (err) {
      setCrmNotice(err instanceof Error ? err.message : "AI analysis unavailable.");
    } finally {
      setAnalyzingAi(false);
    }
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || creatingClient) return;
    setCreatingClient(true);
    setCreatedCredential(null);
    try {
      const res = await createPortalClient(token, {
        name: newClientName.trim(),
        company: newClientCompany.trim(),
        email: newClientEmail.trim(),
        phone: newClientPhone.trim(),
      });
      setClients((prev) => [res.client, ...prev]);
      setProjClientId(res.client.id);
      setCreatedCredential({
        email: res.client.email,
        accessCode: res.temporaryAccessCode,
      });
      setNewClientName("");
      setNewClientCompany("");
      setNewClientEmail("");
      setNewClientPhone("");
      void fetchAdminOverview(token).then(setOverview).catch(() => {});
    } catch (err) {
      setCrmNotice(err instanceof Error ? err.message : "Unable to create client.");
    } finally {
      setCreatingClient(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || creatingProject || !projClientId) return;
    setCreatingProject(true);
    try {
      const project = await createPortalProject(token, {
        clientId: projClientId,
        title: projTitle.trim(),
        serviceCategory: projCategory,
        status: "in_progress",
        progress: 20,
        leadName: projLeadName.trim() || "Rahul Pawar",
        targetDate: "",
        summary: projSummary.trim(),
        milestones: [
          { title: "Discovery & Architecture Sign-off", dueDate: "", status: "completed" },
          { title: "Core Build & Staging Preview", dueDate: "", status: "in_progress" },
          { title: "QA & Production Go-Live", dueDate: "", status: "planned" },
        ],
      });
      setProjects((prev) => [project, ...prev]);
      setProjTitle("");
      setProjSummary("");
      void fetchAdminOverview(token).then(setOverview).catch(() => {});
    } catch (err) {
      setCrmNotice(err instanceof Error ? err.message : "Unable to create project.");
    } finally {
      setCreatingProject(false);
    }
  };

  const handleBumpProgress = async (proj: AdminProjectRecord, nextProgress: number) => {
    if (!token) return;
    const status = nextProgress >= 100 ? "completed" : "in_progress";
    const updated = await updatePortalProject(token, proj.id, {
      progress: nextProgress,
      status,
    });
    setProjects((prev) => prev.map((p) => (p.id === proj.id ? updated : p)));
  };

  const handleReplyTicket = async (
    ticketId: string,
    status: AdminTicketRecord["status"]
  ) => {
    if (!token) return;
    const msg = (ticketReplyMap[ticketId] || "").trim();
    if (msg.length < 2) return;
    const updated = await replyPortalTicketAsAdmin(token, ticketId, msg, status);
    setTickets((prev) => prev.map((t) => (t.id === ticketId ? updated : t)));
    setTicketReplyMap((prev) => ({ ...prev, [ticketId]: "" }));
  };

  return (
    <Layout>
      <SeoHead
        title="Admin Console & Lead CRM | Pawar Technology Services"
        description="Internal business operations and lead management workspace for Pawar Technology Services."
        path="/admin"
        noIndex
      />

      <div className="bg-obsidian-cinema relative min-h-[85vh] overflow-x-clip pb-20 pt-28 text-[#F7F9FC] sm:pt-32">
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          {!token ? (
            <RevealBlock>
              <div className="pts-glass-dark relative mx-auto max-w-md overflow-hidden p-7 sm:p-9">
                <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px" />
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/45 bg-[#071525] text-[#00D9FF]">
                  <KeyRound className="h-5 w-5" />
                </span>
                <div>
                  <p className="pts-eyebrow text-[#00D9FF]">
                    Executive Operations
                  </p>
                  <h1 className="pts-subsection-title text-[#F7F9FC]">
                    {bootstrap?.requiresSetup
                      ? "Initialize Admin Console"
                      : "PTS Admin CRM"}
                  </h1>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-[#C7D2DE] sm:text-sm">
                {bootstrap?.requiresSetup
                  ? "First-time setup: create a strong Admin passcode (min 8 characters) to lock and manage leads, subscribers, and client workspaces."
                  : "Sign in with your administrator passcode to manage inbound enquiries, bookings, CSV exports, and Client Portal projects."}
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C7D2DE]">
                    {bootstrap?.requiresSetup ? "New Admin Passcode" : "Admin Passcode"}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Enter at least 8 characters"
                    className="pts-input-dark mt-1.5"
                  />
                </div>

                {bootstrap?.requiresSetup && (
                  <div>
                    <label className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C7D2DE]">
                      Confirm Passcode
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={confirmPasscode}
                      onChange={(e) => setConfirmPasscode(e.target.value)}
                      placeholder="Re-enter passcode"
                      className="pts-input-dark mt-1.5"
                    />
                  </div>
                )}

                {authError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                  >
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="pts-btn-cyan w-full disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {authSubmitting
                      ? "Processing..."
                      : bootstrap?.requiresSetup
                      ? "Claim & Open Console"
                      : "Sign In"}
                  </span>
                </button>
              </form>
              </div>
            </RevealBlock>
          ) : (
            <RevealBlock className="space-y-6">
              {/* Top Bar */}
              <div className="pts-glass-dark relative flex flex-col gap-4 overflow-hidden p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px" />
                <div>
                  <p className="pts-eyebrow text-[#00D9FF]">
                    Pawar Technology Services · Business Operations
                  </p>
                  <h1 className="pts-subsection-title mt-1 text-[#F7F9FC]">
                    Admin Dashboard &amp;{" "}
                    <span className="font-editorial font-normal italic text-[#35E6FF]">
                      Lead CRM
                    </span>
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void refreshWorkspace(token)}
                    disabled={loadingData}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 text-[#00D9FF] ${
                        loadingData ? "animate-spin" : ""
                      }`}
                    />
                    <span>Sync</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void downloadProtectedCsv(
                        "/api/admin/leads/export",
                        token,
                        `pts-leads-${new Date().toISOString().slice(0, 10)}.csv`
                      )
                    }
                    className="pts-btn-secondary-dark text-xs"
                  >
                    <Download className="h-3.5 w-3.5 text-[#35E6FF]" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#14283D] bg-[#071525] px-4 text-xs font-semibold text-[#F7F9FC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                  >
                    <LogOut className="h-3.5 w-3.5 text-[#00D9FF]" />
                    <span>Lock</span>
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex flex-wrap gap-2.5 border-b border-[#14283D] pb-4">
                {[
                  { id: "overview" as const, label: "Overview & Analytics", icon: Activity },
                  {
                    id: "leads" as const,
                    label: `Lead CRM (${leads.length})`,
                    icon: Inbox,
                  },
                  {
                    id: "clients" as const,
                    label: `Client Portal & Projects (${projects.length})`,
                    icon: Briefcase,
                  },
                  {
                    id: "subscribers" as const,
                    label: `Subscribers (${subscribers.length})`,
                    icon: Mail,
                  },
                  { id: "audit" as const, label: "Audit Log", icon: ShieldCheck },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                        active
                          ? "bg-[#00D9FF] text-[#071525] shadow-[0_8px_22px_rgba(0,217,255,0.28)]"
                          : "border border-[#14283D] bg-[#0B1930] text-[#C7D2DE] hover:border-[#00D9FF]/60 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
              {/* OVERVIEW TAB */}
              {activeTab === "overview" && overview && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: "Total Inbound Leads", value: overview.metrics.totalLeads, sub: `${overview.metrics.newLeads} awaiting first touch` },
                      { label: "Active Pipeline", value: overview.metrics.activePipeline, sub: `${overview.metrics.wonDeals} won engagements` },
                      { label: "Client Accounts", value: overview.metrics.totalClients, sub: `${overview.metrics.activeProjects} active projects` },
                      { label: "Newsletter & Support", value: overview.metrics.totalSubscribers, sub: `${overview.metrics.openTickets} open portal tickets` },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="pts-glass-dark relative overflow-hidden p-5"
                      >
                        <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                          {card.label}
                        </p>
                        <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#F7F9FC]">
                          {card.value}
                        </p>
                        <p className="mt-1 text-xs text-[#35E6FF]">{card.sub}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="pts-glass-dark relative overflow-hidden p-6">
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-60" />
                      <h2 className="font-display text-base font-bold text-[#F7F9FC]">
                        7-Day Submission Volume
                      </h2>
                      <p className="mt-1 text-xs text-[#C7D2DE]">
                        Live daily counts aggregated directly from stored enquiries and subscribers.
                      </p>
                      <div className="mt-5 h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={overview.trend}>
                            <CartesianGrid stroke="#14283D" strokeDasharray="3 3" />
                            <XAxis
                              dataKey="label"
                              stroke="#94A3B8"
                              tick={{ fontSize: 11 }}
                            />
                            <YAxis
                              allowDecimals={false}
                              stroke="#94A3B8"
                              tick={{ fontSize: 11 }}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#071525",
                                borderColor: "rgba(0,217,255,0.4)",
                                color: "#F7F9FC",
                                fontSize: "12px",
                              }}
                            />
                            <Bar
                              dataKey="leads"
                              name="Leads & Demos"
                              fill="#00D9FF"
                              radius={[4, 4, 0, 0]}
                            />
                            <Bar
                              dataKey="subscribers"
                              name="Subscribers"
                              fill="#C7D2DE"
                              radius={[4, 4, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="pts-glass-dark relative overflow-hidden p-6">
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-60" />
                      <h2 className="font-display text-base font-bold text-[#F7F9FC]">
                        Pipeline &amp; Channel Breakdown
                      </h2>
                      <div className="mt-4 space-y-2.5">
                        {STATUS_OPTIONS.map((st) => (
                          <div
                            key={st}
                            className="flex items-center justify-between rounded-lg border border-[#14283D] bg-[#071525] px-3.5 py-2 text-xs"
                          >
                            <span className="font-mono uppercase text-[#C7D2DE]">
                              {st}
                            </span>
                            <span className="font-mono font-bold tabular-nums text-[#35E6FF]">
                              {overview.statusCounts[st] || 0}
                            </span>
                          </div>
                        ))}
                      </div>

                      <h3 className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                        Recent Audit Events
                      </h3>
                      <div className="mt-2.5 space-y-2">
                        {overview.recentAudit.slice(0, 4).map((ev) => (
                          <div
                            key={ev.id}
                            className="rounded-lg border border-[#14283D] bg-[#071525] px-3 py-2 text-xs"
                          >
                            <p className="font-semibold text-[#F7F9FC]">{ev.detail}</p>
                            <p className="mt-0.5 font-mono text-xs text-[#35E6FF]">
                              {ev.action} · {new Date(ev.timestamp).toLocaleString("en-IN")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* LEAD CRM TAB */}
              {activeTab === "leads" && (
                <div className="space-y-5">
                  <div className="pts-glass-dark flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00D9FF]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search name, company, service, email..."
                        className="pts-input-dark pl-9 text-xs"
                      />
                    </div>

                    <select
                      aria-label="Filter by submission type"
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="pts-input-dark text-xs sm:w-auto"
                    >
                      {TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by lead status"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="pts-input-dark text-xs sm:w-auto"
                    >
                      <option value="all">All Statuses</option>
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                    {/* Leads Table */}
                    <div className="pts-glass-dark overflow-hidden">
                      {filteredLeads.length === 0 ? (
                        <div className="p-10 text-center text-sm text-[#C5D0DC]">
                          No matching leads found yet. Inbound submissions from Contact, Demos, Bookings, Solution Finder, and Careers appear here automatically.
                        </div>
                      ) : (
                        <div className="divide-y divide-[#14283D]">
                          {filteredLeads.map((lead) => {
                            const selected = lead.id === selectedLeadId;
                            return (
                              <button
                                key={lead.id}
                                type="button"
                                onClick={() => setSelectedLeadId(lead.id)}
                                className={`flex w-full items-start justify-between gap-4 p-4 text-left transition ${
                                  selected
                                    ? "bg-[#0B1930] ring-1 ring-inset ring-[#00D9FF]/55"
                                    : "hover:bg-[#071525]/70"
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-display text-sm font-bold text-[#F7F9FC]">
                                      {lead.name}
                                    </span>
                                    <span className="rounded border border-[#00D9FF]/35 bg-[#071525] px-2 py-0.5 font-mono text-xs uppercase text-[#35E6FF]">
                                      {lead.type.replace("_", " ")}
                                    </span>
                                    {lead.priority === "high" && (
                                      <span className="rounded border border-amber-500/40 bg-amber-950/50 px-2 py-0.5 font-mono text-xs uppercase text-amber-300">
                                        HIGH
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-1 truncate text-xs text-[#C7D2DE]">
                                    {lead.email}
                                    {lead.company ? ` · ${lead.company}` : ""}
                                    {lead.service ? ` · ${lead.service}` : ""}
                                  </p>
                                  <p className="mt-1 truncate text-xs text-[#94A3B8]">
                                    {lead.message || "No additional message"}
                                  </p>
                                </div>

                                <div className="shrink-0 text-right">
                                  <span className="block rounded border border-[#14283D] bg-[#071525] px-2 py-1 font-mono text-xs font-semibold uppercase text-[#35E6FF]">
                                    {lead.status}
                                  </span>
                                  <span className="mt-1.5 block font-mono text-xs text-[#94A3B8] tabular-nums">
                                    {new Date(lead.receivedAt).toLocaleDateString("en-IN")}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Lead Dossier Inspector */}
                    <div className="pts-glass-dark relative h-fit overflow-hidden p-6">
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                      {!selectedLead ? (
                        <div className="py-10 text-center text-sm text-[#C7D2DE]">
                          Select any lead on the left to inspect its full details, assign ownership, update stage, or log communications.
                        </div>
                      ) : (
                        <div className="space-y-5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#00D9FF]">
                                {selectedLead.type.replace("_", " ")} · {selectedLead.source}
                              </p>
                              <h2 className="mt-1 font-display text-xl font-bold text-[#F7F9FC]">
                                {selectedLead.name}
                              </h2>
                              <p className="text-xs text-[#C7D2DE]">
                                {selectedLead.email}
                                {selectedLead.phone ? ` · ${selectedLead.phone}` : ""}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => void handleDeleteLead(selectedLead.id)}
                              aria-label="Delete lead"
                              className="grid h-10 w-10 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition hover:border-red-500/50 hover:text-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="rounded-xl border border-[#14283D] bg-[#071525] p-4 text-xs leading-6 text-[#C7D2DE]">
                            <p>
                              <strong className="text-[#F7F9FC]">Company:</strong>{" "}
                              {selectedLead.company || "—"}
                            </p>
                            <p>
                              <strong className="text-[#F7F9FC]">Service:</strong>{" "}
                              {selectedLead.service || "—"}
                            </p>
                            <p>
                              <strong className="text-[#F7F9FC]">Budget / Date:</strong>{" "}
                              {selectedLead.budgetRange || "—"}{" "}
                              {selectedLead.preferredDate
                                ? `· ${selectedLead.preferredDate}`
                                : ""}
                            </p>
                            <p className="mt-2 border-t border-[#14283D] pt-2 text-[#F7F9FC]">
                              {selectedLead.message || "No enquiry message provided."}
                            </p>
                          </div>

                          {/* CRM Controls */}
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                Stage
                              </label>
                              <select
                                value={selectedLead.status}
                                disabled={savingLead}
                                onChange={(e) =>
                                  void handleLeadUpdate(selectedLead.id, {
                                    status: e.target.value as LeadStatus,
                                  })
                                }
                                className="mt-1 h-10 w-full rounded-lg border border-[#14283D] bg-[#071525] px-2.5 text-xs text-[#F7F9FC]"
                              >
                                {STATUS_OPTIONS.map((st) => (
                                  <option key={st} value={st}>
                                    {st.toUpperCase()}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                Priority
                              </label>
                              <select
                                value={selectedLead.priority}
                                disabled={savingLead}
                                onChange={(e) =>
                                  void handleLeadUpdate(selectedLead.id, {
                                    priority: e.target.value as LeadPriority,
                                  })
                                }
                                className="mt-1 h-10 w-full rounded-lg border border-[#14283D] bg-[#071525] px-2.5 text-xs text-[#F7F9FC]"
                              >
                                <option value="low">LOW</option>
                                <option value="medium">MEDIUM</option>
                                <option value="high">HIGH</option>
                              </select>
                            </div>

                            <div>
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                Assignee
                              </label>
                              <input
                                type="text"
                                defaultValue={selectedLead.assignee}
                                onBlur={(e) => {
                                  if (e.target.value !== selectedLead.assignee) {
                                    void handleLeadUpdate(selectedLead.id, {
                                      assignee: e.target.value,
                                    });
                                  }
                                }}
                                placeholder="e.g. Samina Begum"
                                className="mt-1 h-10 w-full rounded-lg border border-[#14283D] bg-[#071525] px-2.5 text-xs text-[#F7F9FC]"
                              />
                            </div>

                            <div>
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                Follow-up Date
                              </label>
                              <input
                                type="date"
                                value={selectedLead.followUpDate}
                                onChange={(e) =>
                                  void handleLeadUpdate(selectedLead.id, {
                                    followUpDate: e.target.value,
                                  })
                                }
                                className="mt-1 h-10 w-full rounded-lg border border-[#14283D] bg-[#071525] px-2.5 text-xs text-[#F7F9FC]"
                              />
                            </div>
                          </div>

                          {/* Optional Server-Side Gemini AI Triage */}
                          {overview?.aiConfigured && (
                            <div className="rounded-xl border border-[#00D9FF]/40 bg-[#071525] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                                  <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
                                  AI Lead Triage
                                </span>
                                <button
                                  type="button"
                                  disabled={analyzingAi}
                                  onClick={() => void handleAiAnalyzeLead(selectedLead.id)}
                                  className="min-h-[36px] rounded-lg bg-[#00D9FF] px-3 py-1.5 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF] disabled:opacity-60"
                                >
                                  {analyzingAi ? "Analyzing..." : "Analyze & Draft Reply"}
                                </button>
                              </div>

                              {selectedLead.aiAnalysis && (
                                <div className="mt-3 space-y-2 text-xs text-[#C7D2DE]">
                                  <p className="text-[#F7F9FC]">
                                    {selectedLead.aiAnalysis.categorySummary}
                                  </p>
                                  <p className="rounded-lg border border-[#14283D] bg-[#0B1930] p-2.5 text-xs leading-5">
                                    <strong className="text-[#35E6FF]">Draft Reply:</strong>{" "}
                                    {selectedLead.aiAnalysis.suggestedReply}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Communication Log */}
                          <div className="border-t border-[#14283D] pt-4">
                            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                              Communication Log
                            </h3>

                            <form onSubmit={handleAddNote} className="mt-2.5 flex flex-wrap gap-2">
                              <select
                                value={noteChannel}
                                onChange={(e) =>
                                  setNoteChannel(
                                    e.target.value as LeadNoteEntry["channel"]
                                  )
                                }
                                className="h-10 rounded-lg border border-[#14283D] bg-[#071525] px-2 text-xs text-[#F7F9FC]"
                              >
                                <option value="note">Note</option>
                                <option value="call">Call</option>
                                <option value="whatsapp">WhatsApp</option>
                                <option value="email">Email</option>
                                <option value="meeting">Meeting</option>
                              </select>
                              <input
                                type="text"
                                value={noteContent}
                                onChange={(e) => setNoteContent(e.target.value)}
                                placeholder="Log call summary or next step..."
                                className="h-10 min-w-[160px] flex-1 rounded-lg border border-[#14283D] bg-[#071525] px-3 text-xs text-[#F7F9FC]"
                              />
                              <button
                                type="submit"
                                disabled={savingLead}
                                className="h-10 rounded-lg bg-[#00D9FF] px-3.5 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF]"
                              >
                                Log
                              </button>
                            </form>

                            {crmNotice && (
                              <p className="mt-2 text-xs text-[#35E6FF]">{crmNotice}</p>
                            )}

                            <div className="mt-3 max-h-44 space-y-2 overflow-y-auto">
                              {selectedLead.commLog.map((entry) => (
                                <div
                                  key={entry.id}
                                  className="rounded-lg border border-[#14283D] bg-[#071525] p-2.5 text-xs"
                                >
                                  <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-[#35E6FF]">
                                    <span className="uppercase">{entry.channel}</span>
                                    <span className="text-[#94A3B8] tabular-nums">
                                      {new Date(entry.createdAt).toLocaleString("en-IN")}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-[#F7F9FC]">{entry.content}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* CLIENT PORTAL & PROJECTS TAB */}
              {activeTab === "clients" && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Create Client Account */}
                    <form
                      onSubmit={handleCreateClient}
                      className="pts-glass-dark relative overflow-hidden p-6"
                    >
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                      <div className="flex items-center gap-2.5">
                        <UserPlus className="h-4 w-4 text-[#00D9FF]" />
                        <h2 className="font-display text-lg font-bold text-[#F7F9FC]">
                          Provision Client Portal Account
                        </h2>
                      </div>
                      <p className="mt-1 text-xs text-[#C7D2DE]">
                        Generates a secure client credential for signing in at /portal.
                      </p>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          required
                          value={newClientName}
                          onChange={(e) => setNewClientName(e.target.value)}
                          placeholder="Contact Person Name"
                          className="pts-input-dark text-xs"
                        />
                        <input
                          type="text"
                          required
                          value={newClientCompany}
                          onChange={(e) => setNewClientCompany(e.target.value)}
                          placeholder="Company Name"
                          className="pts-input-dark text-xs"
                        />
                        <input
                          type="email"
                          required
                          value={newClientEmail}
                          onChange={(e) => setNewClientEmail(e.target.value)}
                          placeholder="Client Work Email"
                          className="pts-input-dark text-xs"
                        />
                        <input
                          type="text"
                          value={newClientPhone}
                          onChange={(e) => setNewClientPhone(e.target.value)}
                          placeholder="Phone (Optional)"
                          className="pts-input-dark text-xs"
                        />
                      </div>

                      {createdCredential && (
                        <div className="mt-4 rounded-xl border border-[#00D9FF]/50 bg-[#071525] p-4 text-xs">
                          <p className="font-semibold text-[#35E6FF]">
                            Client Portal Access Created (Save / Share Now):
                          </p>
                          <p className="mt-1 font-mono text-[#F7F9FC]">
                            Email: {createdCredential.email} · Access Code:{" "}
                            <strong className="text-[#00D9FF]">{createdCredential.accessCode}</strong>
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              void navigator.clipboard.writeText(
                                `PTS Portal Login - Email: ${createdCredential.email} | Code: ${createdCredential.accessCode}`
                              )
                            }
                            className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#35E6FF] hover:underline"
                          >
                            <ClipboardCopy className="h-3.5 w-3.5" />
                            <span>Copy Invite Details</span>
                          </button>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={creatingClient}
                        className="pts-btn-cyan mt-4 text-xs"
                      >
                        {creatingClient ? "Creating..." : "Create Client Access"}
                      </button>
                    </form>

                    {/* Assign Client Project */}
                    <form
                      onSubmit={handleCreateProject}
                      className="pts-glass-dark relative overflow-hidden p-6"
                    >
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                      <div className="flex items-center gap-2.5">
                        <FolderPlus className="h-4 w-4 text-[#35E6FF]" />
                        <h2 className="font-display text-lg font-bold text-[#F7F9FC]">
                          Create Client Project Workspace
                        </h2>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <select
                          required
                          value={projClientId}
                          onChange={(e) => setProjClientId(e.target.value)}
                          className="pts-input-dark text-xs"
                        >
                          {clients.length === 0 ? (
                            <option value="">Create a client account first</option>
                          ) : (
                            clients.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.company} ({c.email})
                              </option>
                            ))
                          )}
                        </select>
                        <input
                          type="text"
                          required
                          value={projTitle}
                          onChange={(e) => setProjTitle(e.target.value)}
                          placeholder="Project Title"
                          className="pts-input-dark text-xs"
                        />
                        <input
                          type="text"
                          required
                          value={projCategory}
                          onChange={(e) => setProjCategory(e.target.value)}
                          placeholder="Service Category"
                          className="pts-input-dark text-xs"
                        />
                        <input
                          type="text"
                          value={projLeadName}
                          onChange={(e) => setProjLeadName(e.target.value)}
                          placeholder="Delivery Lead"
                          className="pts-input-dark text-xs"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={projSummary}
                        onChange={(e) => setProjSummary(e.target.value)}
                        placeholder="Project scope summary..."
                        className="pts-input-dark mt-3 min-h-[76px] text-xs"
                      />

                      <button
                        type="submit"
                        disabled={creatingProject || clients.length === 0}
                        className="pts-btn-primary mt-4 text-xs disabled:opacity-50"
                      >
                        {creatingProject ? "Publishing..." : "Publish Project To Portal"}
                      </button>
                    </form>
                  </div>

                  {/* Active Projects & Support Tickets */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="pts-glass-dark p-6">
                      <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#F7F9FC]">
                        <Users className="h-4 w-4 text-[#00D9FF]" />
                        Client Projects ({projects.length})
                      </h3>
                      <div className="mt-4 space-y-3">
                        {projects.length === 0 ? (
                          <p className="text-xs text-[#94A3B8]">No projects published yet.</p>
                        ) : (
                          projects.map((p) => (
                            <div
                              key={p.id}
                              className="rounded-xl border border-[#14283D] bg-[#071525] p-4 text-xs"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <p className="font-bold text-[#F7F9FC]">{p.title}</p>
                                <span className="font-mono text-[#35E6FF] tabular-nums">
                                  {p.progress}%
                                </span>
                              </div>
                              <p className="mt-1 text-[#C7D2DE]">
                                {p.serviceCategory} · Status: {p.status}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {[25, 50, 75, 100].map((pct) => (
                                    <button
                                      key={pct}
                                      type="button"
                                      onClick={() => void handleBumpProgress(p, pct)}
                                      className="rounded border border-[#14283D] bg-[#0B1930] px-2.5 py-1.5 font-mono text-xs text-[#C7D2DE] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                                    >
                                      Set {pct}%
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                    <div className="pts-glass-dark p-6">
                      <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#F7F9FC]">
                        <MessageSquare className="h-4 w-4 text-[#35E6FF]" />
                        Client Support Tickets ({tickets.length})
                      </h3>
                      <div className="mt-4 space-y-3">
                        {tickets.length === 0 ? (
                          <p className="text-xs text-[#94A3B8]">No client support tickets yet.</p>
                        ) : (
                          tickets.map((t) => (
                            <div
                              key={t.id}
                              className="rounded-xl border border-[#14283D] bg-[#071525] p-4 text-xs"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-bold text-[#F7F9FC]">{t.subject}</p>
                                <span className="font-mono text-xs uppercase text-[#35E6FF]">
                                  {t.status}
                                </span>
                              </div>
                              <p className="mt-1 text-[#C7D2DE]">
                                {t.messages[t.messages.length - 1]?.message}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <input
                                  type="text"
                                  value={ticketReplyMap[t.id] || ""}
                                  onChange={(e) =>
                                    setTicketReplyMap((prev) => ({
                                      ...prev,
                                      [t.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Reply as PTS Support..."
                                  className="h-9 min-w-[160px] flex-1 rounded border border-[#14283D] bg-[#0B1930] px-2.5 text-xs text-[#F7F9FC]"
                                />
                                <button
                                  type="button"
                                  onClick={() => void handleReplyTicket(t.id, "in_progress")}
                                  className="min-h-[36px] rounded bg-[#00D9FF] px-3 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF]"
                                >
                                  Send
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleReplyTicket(t.id, "resolved")}
                                  className="inline-flex min-h-[36px] items-center gap-1 rounded border border-[#14283D] bg-[#0B1930] px-2.5 text-xs font-semibold text-[#35E6FF] hover:border-[#35E6FF]"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Resolve
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBSCRIBERS TAB */}
              {activeTab === "subscribers" && (
                <div className="pts-glass-dark p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#F7F9FC]">
                        Executive Dispatch Subscribers
                      </h2>
                      <p className="text-xs text-[#C7D2DE]">
                        Deduplicated newsletter subscribers stored via Footer dispatch signup.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void downloadProtectedCsv(
                          "/api/admin/newsletter/export",
                          token,
                          `pts-subscribers-${new Date().toISOString().slice(0, 10)}.csv`
                        )
                      }
                      className="pts-btn-secondary-dark text-xs"
                    >
                      <Download className="h-3.5 w-3.5 text-[#00D9FF]" />
                      <span>Export Subscribers CSV</span>
                    </button>
                  </div>

                  <div className="mt-5 divide-y divide-[#14283D]">
                    {subscribers.length === 0 ? (
                      <p className="py-8 text-center text-sm text-[#C7D2DE]">
                        No newsletter subscribers recorded yet.
                      </p>
                    ) : (
                      subscribers.map((sub) => (
                        <div
                          key={sub.id}
                          className="flex items-center justify-between gap-4 py-3 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-[#F7F9FC]">{sub.email}</p>
                            <p className="font-mono text-xs text-[#C7D2DE]">
                              Source: {sub.source} ·{" "}
                              {new Date(sub.subscribedAt).toLocaleString("en-IN")}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              void deleteAdminSubscriber(token, sub.id).then(() =>
                                setSubscribers((prev) =>
                                  prev.filter((item) => item.id !== sub.id)
                                )
                              )
                            }
                            className="min-h-[36px] rounded border border-[#14283D] bg-[#071525] px-3 py-1 text-xs text-[#C7D2DE] transition hover:border-red-500/40 hover:text-red-300"
                          >
                            Remove
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* AUDIT LOG TAB */}
              {activeTab === "audit" && (
                <div className="pts-glass-dark p-6">
                  <h2 className="font-display text-lg font-bold text-[#F7F9FC]">
                    System Audit Log
                  </h2>
                  <p className="mt-1 text-xs text-[#C7D2DE]">
                    Chronological ledger of inbound form submissions, CRM updates, CSV exports, and portal activity.
                  </p>
                  <div className="pts-table-wrap mt-5 divide-y divide-[#14283D]">
                    {auditLogs.length === 0 ? (
                      <p className="py-8 text-center text-sm text-[#C7D2DE]">
                        No audit events recorded yet.
                      </p>
                    ) : (
                      auditLogs.map((log) => (
                        <div
                          key={log.id}
                          className="flex flex-col gap-1 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div>
                            <span className="mr-2 font-mono text-xs font-semibold uppercase text-[#00D9FF]">
                              [{log.actorRole}]
                            </span>
                            <span className="font-semibold text-[#F7F9FC]">
                              {log.detail}
                            </span>
                            <span className="ml-2 font-mono text-xs text-[#94A3B8]">
                              ({log.action} · {log.actorLabel})
                            </span>
                          </div>
                          <span className="shrink-0 font-mono text-xs text-[#C7D2DE] tabular-nums">
                            {new Date(log.timestamp).toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
                </motion.div>
              </AnimatePresence>
            </RevealBlock>
          )}
        </div>
      </div>
    </Layout>
  );
}
