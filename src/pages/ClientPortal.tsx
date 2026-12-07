import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import { AmbientCyanField, RevealBlock } from "@/components/common/MotionPrimitives";
import {
  createClientSupportTicket,
  fetchPortalDashboard,
  loginClientPortal,
  logoutClientPortal,
  postClientProjectTimeline,
  replyClientSupportTicket,
  type PortalDashboardData,
} from "@/lib/portalApi";
import {
  Bell,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  FolderKanban,
  Lock,
  LogOut,
  MessageSquare,
  MessageSquarePlus,
  Send,
  ShieldCheck,
} from "lucide-react";
import { handleTablistKeyDown, isValidEmail } from "@/lib/validation";

export default function ClientPortal() {
  const prefersReduced = useReducedMotion();
  // Token kept strictly in React state memory — never persisted to Web Storage
  const [token, setToken] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<PortalDashboardData | null>(null);
  const [loading, setLoading] = useState(false);

  // Sign-in form
  const [email, setEmail] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Active portal tab
  const [activeTab, setActiveTab] = useState<"projects" | "tickets" | "notifications">(
    "projects"
  );

  // Support ticket creation state
  const [ticketProjectId, setTicketProjectId] = useState("");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketPriority, setTicketPriority] = useState<"normal" | "high" | "urgent">(
    "normal"
  );
  const [ticketMessage, setTicketMessage] = useState("");
  const [submittingTicket, setSubmittingTicket] = useState(false);
  const [ticketFeedback, setTicketFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Reply state per ticket
  const [replyTextMap, setReplyTextMap] = useState<Record<string, string>>({});
  const [replySendingId, setReplySendingId] = useState<string | null>(null);
  const [replyErrorMap, setReplyErrorMap] = useState<Record<string, string>>({});

  // Phase 2 filters & project timeline message state
  const [milestoneFilter, setMilestoneFilter] = useState<
    "all" | "completed" | "in_progress" | "planned"
  >("all");
  const [ticketStatusFilter, setTicketStatusFilter] = useState<
    "all" | "open" | "in_progress" | "resolved"
  >("all");
  const [timelineDrafts, setTimelineDrafts] = useState<Record<string, string>>({});
  const [timelinePostingId, setTimelinePostingId] = useState<string | null>(null);
  const [timelineErrorMap, setTimelineErrorMap] = useState<Record<string, string>>({});

  const loadDashboard = async (activeToken: string) => {
    setLoading(true);
    try {
      const data = await fetchPortalDashboard(activeToken);
      setDashboard(data);
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "Session expired. Please sign in again."
      );
      setToken(null);
      setDashboard(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      void loadDashboard(token);
    }
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signingIn) return;
    const trimmedEmail = email.trim();
    const trimmedCode = accessCode.trim();
    if (!isValidEmail(trimmedEmail)) {
      setLoginError("Please enter a valid work email address.");
      return;
    }
    if (trimmedCode.length < 4) {
      setLoginError("Please enter your portal access code (at least 4 characters).");
      return;
    }
    setSigningIn(true);
    setLoginError(null);
    try {
      const res = await loginClientPortal(trimmedEmail, trimmedCode);
      setToken(res.token);
      setAccessCode("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await logoutClientPortal(token);
    }
    setToken(null);
    setDashboard(null);
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || submittingTicket) return;
    const subject = ticketSubject.trim();
    const message = ticketMessage.trim();
    if (subject.length < 3) {
      setTicketFeedback({
        type: "error",
        text: "Please enter a clear subject (at least 3 characters).",
      });
      return;
    }
    if (message.length < 4) {
      setTicketFeedback({
        type: "error",
        text: "Please describe your request (at least 4 characters).",
      });
      return;
    }
    setSubmittingTicket(true);
    setTicketFeedback(null);
    try {
      await createClientSupportTicket(token, {
        projectId: ticketProjectId,
        subject,
        priority: ticketPriority,
        message,
      });
      setTicketSubject("");
      setTicketMessage("");
      setTicketFeedback({
        type: "success",
        text: "Support request created. Our Pune delivery team has been notified.",
      });
      await loadDashboard(token);
      setActiveTab("tickets");
    } catch (err) {
      setTicketFeedback({
        type: "error",
        text:
          err instanceof Error ? err.message : "Unable to submit support ticket.",
      });
    } finally {
      setSubmittingTicket(false);
    }
  };

  const handleTicketReply = async (ticketId: string) => {
    if (!token || replySendingId) return;
    const text = (replyTextMap[ticketId] || "").trim();
    if (text.length < 2) {
      setReplyErrorMap((prev) => ({
        ...prev,
        [ticketId]: "Please enter a reply (at least 2 characters).",
      }));
      return;
    }
    setReplySendingId(ticketId);
    setReplyErrorMap((prev) => {
      const next = { ...prev };
      delete next[ticketId];
      return next;
    });
    try {
      await replyClientSupportTicket(token, ticketId, text);
      setReplyTextMap((prev) => ({ ...prev, [ticketId]: "" }));
      await loadDashboard(token);
    } catch (err) {
      setReplyErrorMap((prev) => ({
        ...prev,
        [ticketId]:
          err instanceof Error
            ? err.message
            : "Unable to send reply right now. Please try again.",
      }));
    } finally {
      setReplySendingId(null);
    }
  };

  const handleTimelinePost = async (projectId: string) => {
    if (!token || timelinePostingId) return;
    const message = (timelineDrafts[projectId] || "").trim();
    if (message.length < 2) {
      setTimelineErrorMap((prev) => ({
        ...prev,
        [projectId]: "Please enter a timeline message (at least 2 characters).",
      }));
      return;
    }
    setTimelinePostingId(projectId);
    setTimelineErrorMap((prev) => {
      const next = { ...prev };
      delete next[projectId];
      return next;
    });
    try {
      const updatedProject = await postClientProjectTimeline(token, projectId, message);
      setTimelineDrafts((prev) => ({ ...prev, [projectId]: "" }));
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              projects: prev.projects.map((p) =>
                p.id === projectId ? updatedProject : p
              ),
            }
          : prev
      );
    } catch (err) {
      setTimelineErrorMap((prev) => ({
        ...prev,
        [projectId]:
          err instanceof Error ? err.message : "Unable to post timeline message.",
      }));
    } finally {
      setTimelinePostingId(null);
    }
  };

  return (
    <Layout>
      <SeoHead
        title="Client Portal | Pawar Technology Services"
        description="Authenticated PTS Client Workspace for tracking project milestones, shared deliverables, and support tickets."
        path="/portal"
        noIndex
      />

      <div className="bg-obsidian-cinema relative min-h-[82vh] overflow-x-clip pb-20 pt-28 text-[#F7F9FC] sm:pt-32">
        <AmbientCyanField />
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="pts-container relative z-10">
          {!token ? (
            <RevealBlock>
            <div className="pts-glass-dark relative mx-auto max-w-md overflow-hidden p-7 sm:p-9">
              <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px" />
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/45 bg-[#071525] text-[#00D9FF]">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <p className="pts-eyebrow text-[#00D9FF]">
                    Protected Workspace
                  </p>
                  <h1 className="pts-subsection-title text-[#F7F9FC]">
                    PTS Client{" "}
                    <span className="font-editorial font-normal italic text-[#35E6FF]">
                      Portal.
                    </span>
                  </h1>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-[#C7D2DE] sm:text-sm">
                Sign in with your registered organization email and access code issued by Pawar Technology Services to review active projects, deliverables, and support requests.
              </p>

              <form noValidate onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="portal-client-email"
                    className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C7D2DE]"
                  >
                    Work Email
                  </label>
                  <input
                    id="portal-client-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@company.com"
                    className="pts-input-dark mt-1.5"
                  />
                </div>

                <div>
                  <label
                    htmlFor="portal-access-code"
                    className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C7D2DE]"
                  >
                    Portal Access Code
                  </label>
                  <input
                    id="portal-access-code"
                    type="password"
                    required
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    placeholder="Enter access code"
                    className="pts-input-dark mt-1.5"
                  />
                </div>

                {loginError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                  >
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={signingIn}
                  className="pts-btn-cyan w-full disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{signingIn ? "Verifying..." : "Access Workspace"}</span>
                </button>
              </form>

              <div className="mt-6 border-t border-[#14283D] pt-5 text-xs leading-6 text-[#C7D2DE]">
                <p>
                  Need client onboarding credentials or a workspace invite?{" "}
                  <Link
                    to="/contact"
                    className="pts-link-underline inline-flex min-h-[44px] sm:min-h-0 items-center font-semibold text-[#35E6FF]"
                  >
                    Contact your PTS delivery coordinator
                  </Link>{" "}
                  or call{" "}
                  <a
                    href="tel:+919096649556"
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center font-mono text-[#F7F9FC] hover:text-[#00D9FF]"
                  >
                    +91 90966 49556
                  </a>
                  .
                </p>
              </div>
            </div>
            </RevealBlock>
          ) : (
            <div className="space-y-8">
              {/* Top Workspace Header */}
              <div className="pts-glass-dark relative flex flex-col gap-4 overflow-hidden p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px" />
                <div>
                  <p className="pts-eyebrow text-[#00D9FF]">
                    Client Workspace · {dashboard?.client.company || "Loading"}
                  </p>
                  <h1 className="pts-subsection-title mt-1 text-[#F7F9FC]">
                    Welcome,{" "}
                    <span className="font-editorial font-normal italic text-[#35E6FF]">
                      {dashboard?.client.name || "Partner"}
                    </span>
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void loadDashboard(token)}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    Refresh Workspace
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#14283D] bg-[#071525] px-4 text-xs font-semibold text-[#F7F9FC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                  >
                    <LogOut className="h-3.5 w-3.5 text-[#00D9FF]" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {/* KPI Summary Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="pts-glass-dark relative overflow-hidden p-5">
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                      Assigned Projects
                    </span>
                    <FolderKanban className="h-4 w-4 text-[#00D9FF]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#F7F9FC]">
                    {dashboard?.projects.length ?? 0}
                  </p>
                </div>

                <div className="pts-glass-dark relative overflow-hidden p-5">
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                      Open Support Requests
                    </span>
                    <MessageSquarePlus className="h-4 w-4 text-[#35E6FF]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#F7F9FC]">
                    {
                      (dashboard?.tickets || []).filter(
                        (t) => t.status !== "resolved"
                      ).length
                    }
                  </p>
                </div>

                <div className="pts-glass-dark relative overflow-hidden p-5">
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                      Notifications
                    </span>
                    <Bell className="h-4 w-4 text-[#35E6FF]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#F7F9FC]">
                    {dashboard?.notifications.length ?? 0}
                  </p>
                </div>
              </div>

              {/* Tab Switcher */}
              <div
                role="tablist"
                aria-label="Client portal sections"
                onKeyDown={handleTablistKeyDown}
                className="flex flex-wrap gap-2.5 border-b border-[#14283D] pb-4"
              >
                {[
                  { id: "projects" as const, label: "Projects & Milestones" },
                  { id: "tickets" as const, label: "Support Requests" },
                  { id: "notifications" as const, label: "Activity & Updates" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                      activeTab === tab.id
                        ? "bg-[#00D9FF] text-[#071525] shadow-[0_8px_22px_rgba(0,217,255,0.28)]"
                        : "border border-[#14283D] bg-[#0B1930] text-[#C7D2DE] hover:border-[#00D9FF]/60 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {loading && !dashboard ? (
                <div className="pts-glass-dark p-10 text-center text-sm text-[#C7D2DE]">
                  Loading your client workspace...
                </div>
              ) : null}

              <AnimatePresence mode="wait">
                {dashboard && (
                  <motion.div
                    key={activeTab}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  >
              {activeTab === "projects" && (
                <div className="space-y-6">
                  {dashboard.projects.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#14283D] bg-[#071525] px-4 py-3">
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                        Filter Milestones
                      </span>
                      <div
                        role="tablist"
                        aria-label="Filter milestones by status"
                        onKeyDown={handleTablistKeyDown}
                        className="flex flex-wrap gap-2"
                      >
                        {(
                          [
                            { id: "all", label: "All" },
                            { id: "completed", label: "Completed" },
                            { id: "in_progress", label: "In Progress" },
                            { id: "planned", label: "Planned" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            role="tab"
                            aria-selected={milestoneFilter === opt.id}
                            onClick={() => setMilestoneFilter(opt.id)}
                            className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                              milestoneFilter === opt.id
                                ? "bg-[#00D9FF] text-[#071525]"
                                : "border border-[#14283D] bg-[#0B1930] text-[#C7D2DE] hover:border-[#00D9FF]/50"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {dashboard.projects.length === 0 ? (
                    <div className="pts-glass-dark p-8 text-center">
                      <p className="text-sm text-[#C7D2DE]">
                        No projects have been attached to your client workspace yet. Open a support request or contact your PTS delivery lead to publish your roadmap.
                      </p>
                    </div>
                  ) : (
                    dashboard.projects.map((project) => {
                      const completedCount = project.milestones.filter(
                        (m) => m.status === "completed"
                      ).length;
                      const visibleMilestones =
                        milestoneFilter === "all"
                          ? project.milestones
                          : project.milestones.filter(
                              (m) => m.status === milestoneFilter
                            );
                      const timelineEntries = project.timeline || [];

                      return (
                        <article
                          key={project.id}
                          className="pts-glass-dark relative overflow-hidden p-6 sm:p-8"
                        >
                          <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rotate-45 bg-[#00D9FF]" />
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                  {project.serviceCategory} · Lead: {project.leadName}
                                </p>
                              </div>
                              <h2 className="pts-subsection-title mt-1.5 text-[#F7F9FC]">
                                {project.title}
                              </h2>
                              {project.summary && (
                                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#C7D2DE]">
                                  {project.summary}
                                </p>
                              )}
                              <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#9EB3CA]">
                                {project.startDate && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <CalendarClock className="h-3.5 w-3.5 text-[#00D9FF]" />
                                    Started: {project.startDate}
                                  </span>
                                )}
                                {project.targetDate && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock className="h-3.5 w-3.5 text-[#35E6FF]" />
                                    Target Delivery: {project.targetDate}
                                  </span>
                                )}
                                {project.milestones.length > 0 && (
                                  <span className="inline-flex items-center gap-1.5 text-[#35E6FF]">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    {completedCount} / {project.milestones.length} Milestones Done
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="shrink-0 rounded-xl border border-[#00D9FF]/30 bg-[#071525] px-4 py-3 text-right">
                              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                                Status: {project.status.replace("_", " ")}
                              </p>
                              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#35E6FF]">
                                {project.progress}%
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 h-2 w-full overflow-hidden rounded-sm bg-[#071525]">
                            <div
                              className="h-full rounded-sm bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#35E6FF]"
                              style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }}
                            />
                          </div>

                          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <div className="rounded-xl border border-[#14283D] bg-[#071525] p-5">
                              <div className="flex items-center justify-between gap-2">
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                  Delivery Milestones
                                </p>
                                <span className="font-mono text-[11px] text-[#94A3B8]">
                                  {visibleMilestones.length} shown
                                </span>
                              </div>
                              {visibleMilestones.length === 0 ? (
                                <p className="mt-3 text-xs text-[#94A3B8]">
                                  {project.milestones.length === 0
                                    ? "Milestones will appear here as sprints begin."
                                    : `No milestones in "${milestoneFilter.replace("_", " ")}" status.`}
                                </p>
                              ) : (
                                <div className="mt-3 space-y-2.5">
                                  {visibleMilestones.map((ms) => (
                                    <div
                                      key={ms.id}
                                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#14283D] bg-[#0B1930] px-3.5 py-2.5 text-xs sm:flex-nowrap"
                                    >
                                      <div className="flex min-w-0 items-center gap-2.5">
                                        {ms.status === "completed" ? (
                                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                        ) : (
                                          <Clock className="h-4 w-4 shrink-0 text-[#35E6FF]" />
                                        )}
                                        <span className="break-words font-medium text-[#F7F9FC] sm:truncate">
                                          {ms.title}
                                        </span>
                                      </div>
                                      <div className="flex shrink-0 items-center gap-2">
                                        {ms.dueDate && (
                                          <span className="font-mono text-[11px] text-[#9EB3CA]">
                                            {ms.dueDate}
                                          </span>
                                        )}
                                        <span
                                          className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                                            ms.status === "completed"
                                              ? "bg-emerald-500/15 text-emerald-300"
                                              : ms.status === "in_progress"
                                                ? "bg-[#00D9FF]/15 text-[#35E6FF]"
                                                : "bg-white/10 text-[#C7D2DE]"
                                          }`}
                                        >
                                          {ms.status.replace("_", " ")}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="rounded-xl border border-[#14283D] bg-[#071525] p-5">
                              <div className="flex items-center justify-between gap-2">
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                                  Project Documents &amp; Deliverables
                                </p>
                                <span className="font-mono text-[11px] text-[#94A3B8]">
                                  {project.documents.length} files
                                </span>
                              </div>
                              {project.documents.length === 0 ? (
                                <p className="mt-3 text-xs text-[#94A3B8]">
                                  Proposals, staging previews, architecture briefs, and invoices shared with your team appear here.
                                </p>
                              ) : (
                                <div className="mt-3 space-y-2.5">
                                  {project.documents.map((doc) => (
                                    <a
                                      key={doc.id}
                                      href={doc.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center justify-between gap-3 rounded-lg border border-[#14283D] bg-[#0B1930] px-3.5 py-2.5 text-xs transition hover:border-[#00D9FF]"
                                    >
                                      <div className="flex min-w-0 items-center gap-2.5">
                                        <FileText className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                                        <div className="min-w-0">
                                          <p className="truncate font-semibold text-[#F7F9FC]">
                                            {doc.title}
                                          </p>
                                          <p className="font-mono text-[11px] uppercase text-[#9EB3CA]">
                                            {doc.type} · Added{" "}
                                            {new Date(doc.addedAt).toLocaleDateString("en-IN")}
                                          </p>
                                        </div>
                                      </div>
                                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Project Communication Timeline */}
                          <div className="mt-6 rounded-xl border border-[#14283D] bg-[#071525] p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                              <div className="flex items-center gap-2">
                                <MessageSquare className="h-4 w-4 text-[#00D9FF]" />
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                  Project Communication Timeline
                                </p>
                              </div>
                              <span className="font-mono text-[11px] text-[#94A3B8]">
                                {timelineEntries.length} updates
                              </span>
                            </div>

                            {timelineErrorMap[project.id] && (
                              <p
                                role="alert"
                                className="mb-3 rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                              >
                                {timelineErrorMap[project.id]}
                              </p>
                            )}

                            <div className="flex flex-col sm:flex-row gap-2 mb-4">
                              <input
                                type="text"
                                value={timelineDrafts[project.id] || ""}
                                onChange={(e) => {
                                  const nextVal = e.target.value;
                                  setTimelineDrafts((prev) => ({
                                    ...prev,
                                    [project.id]: nextVal,
                                  }));
                                  if (timelineErrorMap[project.id]) {
                                    setTimelineErrorMap((prev) => {
                                      const next = { ...prev };
                                      delete next[project.id];
                                      return next;
                                    });
                                  }
                                }}
                                placeholder="Post a project note, approval, or question to your PTS team..."
                                className="pts-input-dark flex-1 text-xs"
                              />
                              <button
                                type="button"
                                disabled={timelinePostingId === project.id}
                                onClick={() => void handleTimelinePost(project.id)}
                                className="pts-btn-cyan text-xs disabled:opacity-60 shrink-0"
                              >
                                <Send className="h-3.5 w-3.5" />
                                <span>
                                  {timelinePostingId === project.id
                                    ? "Posting..."
                                    : "Post Update"}
                                </span>
                              </button>
                            </div>

                            {timelineEntries.length === 0 ? (
                              <p className="text-xs text-[#94A3B8]">
                                No timeline updates posted yet. Send a message above to start your delivery log.
                              </p>
                            ) : (
                              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                                {timelineEntries.map((item) => (
                                  <div
                                    key={item.id}
                                    className={`rounded-lg border p-3 text-xs ${
                                      item.authorRole === "pts_team"
                                        ? "border-[#00D9FF]/35 bg-[#0B1930]"
                                        : "border-[#14283D] bg-[#040A13]"
                                    }`}
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <span className="font-semibold text-[#F7F9FC]">
                                          {item.authorName}
                                        </span>
                                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] uppercase text-[#35E6FF]">
                                          {item.kind}
                                        </span>
                                      </div>
                                      <span className="font-mono text-[11px] text-[#9EB3CA]">
                                        {new Date(item.createdAt).toLocaleString("en-IN")}
                                      </span>
                                    </div>
                                    <p className="mt-1.5 leading-5 text-[#DDE6F0]">
                                      {item.message}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              )}

              {activeTab === "tickets" && dashboard && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                  {/* New Support Ticket Form */}
                  <form
                    noValidate
                    onSubmit={handleCreateTicket}
                    className="pts-glass-dark relative h-fit overflow-hidden p-6"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                    <h2 className="pts-card-title text-[#F7F9FC]">
                      Submit Support Request
                    </h2>
                    <p className="mt-1 text-xs text-[#C7D2DE]">
                      Raise a technical update, change request, or billing question directly to your PTS team.
                    </p>

                    <div className="mt-5 space-y-4">
                      {dashboard.projects.length > 0 && (
                        <div>
                          <label className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                            Related Project
                          </label>
                          <select
                            value={ticketProjectId}
                            onChange={(e) => setTicketProjectId(e.target.value)}
                            className="pts-input-dark mt-1.5 text-xs"
                          >
                            <option value="">General Account Support</option>
                            {dashboard.projects.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <div>
                        <label className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                          Subject
                        </label>
                        <input
                          type="text"
                          required
                          value={ticketSubject}
                          onChange={(e) => setTicketSubject(e.target.value)}
                          placeholder="e.g., Update staging homepage banner"
                          className="pts-input-dark mt-1.5 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                          Priority
                        </label>
                        <select
                          value={ticketPriority}
                          onChange={(e) =>
                            setTicketPriority(
                              e.target.value as "normal" | "high" | "urgent"
                            )
                          }
                          className="pts-input-dark mt-1.5 text-xs"
                        >
                          <option value="normal">Normal</option>
                          <option value="high">High</option>
                          <option value="urgent">Urgent</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                          Details
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={ticketMessage}
                          onChange={(e) => setTicketMessage(e.target.value)}
                          placeholder="Describe your request clearly..."
                          className="pts-input-dark mt-1.5 min-h-[104px] text-xs"
                        />
                      </div>

                      {ticketFeedback && (
                        <p
                          role={ticketFeedback.type === "error" ? "alert" : "status"}
                          className={`rounded-lg border px-3 py-2 text-xs ${
                            ticketFeedback.type === "error"
                              ? "border-red-500/40 bg-red-950/40 text-red-200"
                              : "border-[#00D9FF]/40 bg-[#071525] text-[#35E6FF]"
                          }`}
                        >
                          {ticketFeedback.text}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submittingTicket}
                        className="pts-btn-cyan w-full text-xs disabled:opacity-60"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{submittingTicket ? "Submitting..." : "Submit Ticket"}</span>
                      </button>
                    </div>
                  </form>

                  {/* Ticket List & Threads */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#14283D] bg-[#071525] px-4 py-3">
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                        Ticket Status
                      </span>
                      <div
                        role="tablist"
                        aria-label="Filter support tickets by status"
                        onKeyDown={handleTablistKeyDown}
                        className="flex flex-wrap gap-2"
                      >
                        {(
                          [
                            { id: "all", label: `All (${dashboard.tickets.length})` },
                            {
                              id: "open",
                              label: `Open (${
                                dashboard.tickets.filter((t) => t.status === "open").length
                              })`,
                            },
                            {
                              id: "in_progress",
                              label: `In Progress (${
                                dashboard.tickets.filter((t) => t.status === "in_progress").length
                              })`,
                            },
                            {
                              id: "resolved",
                              label: `Resolved (${
                                dashboard.tickets.filter((t) => t.status === "resolved").length
                              })`,
                            },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            role="tab"
                            aria-selected={ticketStatusFilter === opt.id}
                            onClick={() => setTicketStatusFilter(opt.id)}
                            className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                              ticketStatusFilter === opt.id
                                ? "bg-[#00D9FF] text-[#071525]"
                                : "border border-[#14283D] bg-[#0B1930] text-[#C7D2DE]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {dashboard.tickets.filter(
                      (t) =>
                        ticketStatusFilter === "all" || t.status === ticketStatusFilter
                    ).length === 0 ? (
                      <div className="pts-glass-dark p-8 text-center text-sm text-[#C7D2DE]">
                        No support tickets match the selected status filter.
                      </div>
                    ) : (
                      dashboard.tickets
                        .filter(
                          (t) =>
                            ticketStatusFilter === "all" ||
                            t.status === ticketStatusFilter
                        )
                        .map((ticket) => (
                        <article
                          key={ticket.id}
                          className="pts-glass-dark p-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h3 className="pts-card-title text-[#F7F9FC]">
                                {ticket.subject}
                              </h3>
                              <p className="mt-0.5 font-mono text-xs uppercase text-[#C7D2DE]">
                                Priority: {ticket.priority} · Updated{" "}
                                {new Date(ticket.updatedAt).toLocaleString("en-IN")}
                              </p>
                            </div>
                            <span className="rounded-md border border-[#00D9FF]/35 bg-[#071525] px-2.5 py-1 font-mono text-xs font-semibold uppercase text-[#35E6FF]">
                              {ticket.status.replace("_", " ")}
                            </span>
                          </div>

                          <div className="mt-4 space-y-2.5">
                            {ticket.messages.map((msg) => (
                              <div
                                key={msg.id}
                                className={`rounded-xl border p-3.5 text-xs ${
                                  msg.senderRole === "pts_team"
                                    ? "border-[#00D9FF]/45 bg-[#0B1930]"
                                    : "border-[#14283D] bg-[#071525]"
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#35E6FF]">
                                  <span>{msg.senderName}</span>
                                  <span className="text-[#C7D2DE]">
                                    {new Date(msg.createdAt).toLocaleString("en-IN")}
                                  </span>
                                </div>
                                <p className="mt-1.5 leading-5 text-[#F7F9FC]">
                                  {msg.message}
                                </p>
                              </div>
                            ))}
                          </div>

                          {replyErrorMap[ticket.id] && (
                            <p
                              role="alert"
                              className="mt-3 rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                            >
                              {replyErrorMap[ticket.id]}
                            </p>
                          )}

                          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                            <input
                              type="text"
                              value={replyTextMap[ticket.id] || ""}
                              onChange={(e) => {
                                const nextVal = e.target.value;
                                setReplyTextMap((prev) => ({
                                  ...prev,
                                  [ticket.id]: nextVal,
                                }));
                                if (replyErrorMap[ticket.id]) {
                                  setReplyErrorMap((prev) => {
                                    const next = { ...prev };
                                    delete next[ticket.id];
                                    return next;
                                  });
                                }
                              }}
                              placeholder="Write a follow-up reply..."
                              className="pts-input-dark flex-1 text-xs"
                            />
                            <button
                              type="button"
                              disabled={replySendingId === ticket.id}
                              onClick={() => void handleTicketReply(ticket.id)}
                              className="pts-btn-cyan text-xs disabled:opacity-60"
                            >
                              {replySendingId === ticket.id ? "Sending..." : "Reply"}
                            </button>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="pts-glass-dark p-6">
                  <h2 className="pts-card-title text-[#F7F9FC]">
                    Workspace Notifications
                  </h2>
                  {dashboard.notifications.length === 0 ? (
                    <p className="mt-3 text-sm text-[#C7D2DE]">
                      No notifications recorded yet.
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-[#14283D]">
                      {dashboard.notifications.map((note) => (
                        <div key={note.id} className="py-3.5">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-semibold text-[#F7F9FC]">
                              {note.title}
                            </p>
                            <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                              {new Date(note.createdAt).toLocaleString("en-IN")}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#C7D2DE]">{note.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
