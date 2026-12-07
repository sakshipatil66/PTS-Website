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
  downloadProtectedFile,
  fetchAdminAppointments,
  fetchAdminAudit,
  fetchAdminLeads,
  fetchAdminOverview,
  fetchAdminPortalWorkspace,
  fetchAdminSubscribers,
  getAdminBootstrapStatus,
  loginAdmin,
  logoutAdmin,
  postAdminProjectTimeline,
  replyPortalTicketAsAdmin,
  updateAdminAppointment,
  updateAdminLead,
  updatePortalProject,
  type AdminAppointmentRecord,
  type AdminClientRecord,
  type AdminLeadRecord,
  type AdminOverviewData,
  type AdminProjectRecord,
  type AdminSubscriberRecord,
  type AdminTicketRecord,
  type AppointmentStatus,
  type AuditRecord,
  type ConsultationType,
  type LeadNoteEntry,
  type LeadPriority,
  type LeadStatus,
} from "@/lib/adminApi";
import {
  handleTablistKeyDown,
  hasMinNameLength,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Briefcase,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ClipboardCopy,
  Download,
  ExternalLink,
  FileText,
  FolderPlus,
  Inbox,
  KeyRound,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "leads"
  | "appointments"
  | "clients"
  | "subscribers"
  | "audit";

const STATUS_OPTIONS: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
  "archived",
];

const PIPELINE_STAGES: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
];

const APPOINTMENT_SLOTS_IST = [
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
];

type NoticeState = {
  type: "success" | "error";
  text: string;
} | null;

const TYPE_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "contact", label: "Contact" },
  { value: "demo", label: "Product Demo" },
  { value: "booking", label: "Booking" },
  { value: "appointment", label: "Appointment" },
  { value: "solution_finder", label: "Solution Finder" },
  { value: "roi_calculator", label: "ROI Calculator" },
  { value: "product_configurator", label: "Product Builder" },
  { value: "readiness_assessment", label: "Digital Readiness" },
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
  const [appointments, setAppointments] = useState<AdminAppointmentRecord[]>([]);
  const [subscribers, setSubscribers] = useState<AdminSubscriberRecord[]>([]);
  const [clients, setClients] = useState<AdminClientRecord[]>([]);
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [tickets, setTickets] = useState<AdminTicketRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditRecord[]>([]);

  // Overview analytics date filters
  const [analyticsRange, setAnalyticsRange] = useState<"7d" | "30d" | "90d" | "all">("30d");
  const [analyticsFrom, setAnalyticsFrom] = useState("");
  const [analyticsTo, setAnalyticsTo] = useState("");

  // Leads filters & selection
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dueFollowUpOnly, setDueFollowUpOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  // Selected lead editable fields
  const [noteChannel, setNoteChannel] = useState<LeadNoteEntry["channel"]>("note");
  const [noteContent, setNoteContent] = useState("");
  const [internalNotesDraft, setInternalNotesDraft] = useState("");
  const [savingLead, setSavingLead] = useState(false);
  const [analyzingAi, setAnalyzingAi] = useState(false);
  const [downloadingResume, setDownloadingResume] = useState(false);
  const [crmNotice, setCrmNotice] = useState<NoticeState>(null);
  const [globalNotice, setGlobalNotice] = useState<NoticeState>(null);

  // Appointments filters & management
  const [apptStatusFilter, setApptStatusFilter] = useState("all");
  const [apptSearch, setApptSearch] = useState("");
  const [selectedApptId, setSelectedApptId] = useState<string | null>(null);
  const [apptRescheduleDate, setApptRescheduleDate] = useState("");
  const [apptRescheduleSlot, setApptRescheduleSlot] = useState("");
  const [apptAssigneeDraft, setApptAssigneeDraft] = useState("");
  const [apptNotesDraft, setApptNotesDraft] = useState("");
  const [savingAppt, setSavingAppt] = useState(false);
  const [apptNotice, setApptNotice] = useState<string | null>(null);

  // Client & Project creation / workspace inspector states
  const [newClientName, setNewClientName] = useState("");
  const [newClientCompany, setNewClientCompany] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [createdCredential, setCreatedCredential] = useState<{
    email: string;
    accessCode: string;
  } | null>(null);
  const [creatingClient, setCreatingClient] = useState(false);
  const [clientNotice, setClientNotice] = useState<NoticeState>(null);

  const [projClientId, setProjClientId] = useState("");
  const [projTitle, setProjTitle] = useState("");
  const [projCategory, setProjCategory] = useState("Website & App Development");
  const [projLeadName, setProjLeadName] = useState("Rahul Pawar");
  const [projSummary, setProjSummary] = useState("");
  const [creatingProject, setCreatingProject] = useState(false);
  const [projectCreateNotice, setProjectCreateNotice] = useState<NoticeState>(null);

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [msTitleDraft, setMsTitleDraft] = useState("");
  const [msDueDraft, setMsDueDraft] = useState("");
  const [docTitleDraft, setDocTitleDraft] = useState("");
  const [docTypeDraft, setDocTypeDraft] = useState<
    "proposal" | "architecture" | "invoice" | "deliverable"
  >("deliverable");
  const [docUrlDraft, setDocUrlDraft] = useState("");
  const [projTimelineDraft, setProjTimelineDraft] = useState("");
  const [savingProject, setSavingProject] = useState(false);
  const [projectNotice, setProjectNotice] = useState<NoticeState>(null);

  const [ticketReplyMap, setTicketReplyMap] = useState<Record<string, string>>({});
  const [replyingTicketId, setReplyingTicketId] = useState<string | null>(null);
  const [ticketReplyNoticeMap, setTicketReplyNoticeMap] = useState<
    Record<string, { type: "success" | "error"; text: string }>
  >({});

  const [deletingSubscriberId, setDeletingSubscriberId] = useState<string | null>(null);
  const [subscriberNotice, setSubscriberNotice] = useState<NoticeState>(null);
  const [copiedFallbackLeadId, setCopiedFallbackLeadId] = useState<string | null>(null);
  const [auditFilter, setAuditFilter] = useState<"all" | "email">("all");

  useEffect(() => {
    void getAdminBootstrapStatus()
      .then((status) => setBootstrap(status))
      .catch(() =>
        setBootstrap({ envConfigured: false, claimed: false, requiresSetup: false })
      );
  }, []);

  const refreshOverviewOnly = useCallback(
    async (
      activeToken: string,
      opts?: { range?: string; from?: string; to?: string }
    ) => {
      const ov = await fetchAdminOverview(activeToken, {
        range: opts?.range ?? analyticsRange,
        from: opts?.from ?? analyticsFrom,
        to: opts?.to ?? analyticsTo,
      });
      setOverview(ov);
    },
    [analyticsRange, analyticsFrom, analyticsTo]
  );

  const refreshWorkspace = useCallback(
    async (activeToken: string) => {
      setLoadingData(true);
      try {
        const [ov, ld, appts, sub, portalData, logs] = await Promise.all([
          fetchAdminOverview(activeToken, {
            range: analyticsRange,
            from: analyticsFrom,
            to: analyticsTo,
          }),
          fetchAdminLeads(activeToken),
          fetchAdminAppointments(activeToken),
          fetchAdminSubscribers(activeToken),
          fetchAdminPortalWorkspace(activeToken),
          fetchAdminAudit(activeToken),
        ]);
        setOverview(ov);
        setLeads(ld);
        setAppointments(appts);
        setSubscribers(sub);
        setClients(portalData.clients);
        setProjects(portalData.projects);
        setTickets(portalData.tickets);
        setAuditLogs(logs);
        if (portalData.clients.length > 0 && !projClientId) {
          setProjClientId(portalData.clients[0].id);
        }
        if (portalData.projects.length > 0 && !selectedProjectId) {
          setSelectedProjectId(portalData.projects[0].id);
        }
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : "Session expired.");
        setToken(null);
      } finally {
        setLoadingData(false);
      }
    },
    [analyticsRange, analyticsFrom, analyticsTo, projClientId, selectedProjectId]
  );

  useEffect(() => {
    if (token) {
      void refreshWorkspace(token);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;
    setAuthError(null);

    if (passcodeInput.trim().length < 8) {
      setAuthError("Admin passcode must be at least 8 characters.");
      return;
    }

    if (bootstrap?.requiresSetup) {
      if (passcodeInput !== confirmPasscode) {
        setAuthError("Passcodes do not match.");
        return;
      }
      setAuthSubmitting(true);
      try {
        const res = await claimAdminWorkspace(passcodeInput.trim());
        setBootstrap((prev) =>
          prev
            ? { ...prev, claimed: true, requiresSetup: false }
            : { envConfigured: false, claimed: true, requiresSetup: false }
        );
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
    void getAdminBootstrapStatus()
      .then((status) => setBootstrap(status))
      .catch(() => {});
  };

  const todayIso = useMemo(() => {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  }, []);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (typeFilter !== "all" && l.type !== typeFilter) return false;
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (dueFollowUpOnly) {
        if (
          !l.followUpDate ||
          l.followUpDate > todayIso ||
          l.status === "won" ||
          l.status === "lost" ||
          l.status === "archived"
        ) {
          return false;
        }
      }
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.service.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q)
      );
    });
  }, [leads, typeFilter, statusFilter, dueFollowUpOnly, todayIso, searchQuery]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  useEffect(() => {
    setInternalNotesDraft(selectedLead?.internalNotes || "");
  }, [selectedLead]);

  const filteredAppointments = useMemo(() => {
    const q = apptSearch.trim().toLowerCase();
    return appointments.filter((a) => {
      if (apptStatusFilter !== "all" && a.status !== apptStatusFilter) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.bookingRef.toLowerCase().includes(q) ||
        a.service.toLowerCase().includes(q) ||
        a.company.toLowerCase().includes(q)
      );
    });
  }, [appointments, apptStatusFilter, apptSearch]);

  const selectedAppointment = useMemo(
    () => appointments.find((a) => a.id === selectedApptId) || null,
    [appointments, selectedApptId]
  );

  useEffect(() => {
    if (!selectedAppointment) return;
    setApptRescheduleDate(selectedAppointment.date);
    setApptRescheduleSlot(selectedAppointment.timeSlot);
    setApptAssigneeDraft(selectedAppointment.assignee || "");
    setApptNotesDraft(selectedAppointment.meetingNotes || "");
    setApptNotice(null);
  }, [selectedAppointment]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || projects[0] || null,
    [projects, selectedProjectId]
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
      setCrmNotice({ type: "success", text: "Lead record saved." });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setCrmNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Update failed.",
      });
    } finally {
      setSavingLead(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedLead || savingLead) return;
    const trimmed = noteContent.trim();
    if (trimmed.length < 2) {
      setCrmNotice({
        type: "error",
        text: "Please enter a communication note (at least 2 characters).",
      });
      return;
    }
    setSavingLead(true);
    setCrmNotice(null);
    try {
      const updated = await addAdminLeadNote(
        token,
        selectedLead.id,
        noteChannel,
        trimmed
      );
      setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? updated : l)));
      setNoteContent("");
      setCrmNotice({ type: "success", text: "Communication note logged." });
    } catch (err) {
      setCrmNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to add note.",
      });
    } finally {
      setSavingLead(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!token || savingLead) return;
    setSavingLead(true);
    setCrmNotice(null);
    try {
      await deleteAdminLead(token, leadId);
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      if (selectedLeadId === leadId) setSelectedLeadId(null);
      setCrmNotice({ type: "success", text: "Lead record deleted." });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setCrmNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to delete lead record.",
      });
    } finally {
      setSavingLead(false);
    }
  };

  const handleAiAnalyzeLead = async (leadId: string) => {
    if (!token || analyzingAi) return;
    if (!overview?.aiConfigured || overview?.aiAvailable !== true) {
      setCrmNotice({
        type: "error",
        text: "Live Gemini AI is currently unavailable. Use the Guided Triage Fallback below.",
      });
      return;
    }
    setAnalyzingAi(true);
    setCrmNotice(null);
    try {
      const res = await analyzeLeadWithAi(token, leadId);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? res.lead : l)));
      setCrmNotice({ type: "success", text: "AI lead triage brief updated." });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "AI analysis unavailable.";
      setCrmNotice({ type: "error", text: msg });
      setOverview((prev) => (prev ? { ...prev, aiAvailable: false } : prev));
      void refreshOverviewOnly(token).catch(() => {});
    } finally {
      setAnalyzingAi(false);
    }
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || creatingClient) return;
    setClientNotice(null);
    const trimmedName = newClientName.trim();
    const trimmedCompany = newClientCompany.trim();
    const trimmedEmail = newClientEmail.trim();
    const trimmedPhone = newClientPhone.trim();

    if (!hasMinNameLength(trimmedName, 2)) {
      setClientNotice({
        type: "error",
        text: "Please enter the contact person's name (at least 2 characters).",
      });
      return;
    }
    if (!hasMinNameLength(trimmedCompany, 2)) {
      setClientNotice({
        type: "error",
        text: "Please enter the company name (at least 2 characters).",
      });
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setClientNotice({
        type: "error",
        text: "Please enter a valid client work email address.",
      });
      return;
    }
    if (trimmedPhone && !isValidPhone(trimmedPhone, 6)) {
      setClientNotice({
        type: "error",
        text: "Please enter a valid phone number (6 to 15 digits).",
      });
      return;
    }

    setCreatingClient(true);
    setCreatedCredential(null);
    try {
      const res = await createPortalClient(token, {
        name: trimmedName,
        company: trimmedCompany,
        email: trimmedEmail,
        phone: trimmedPhone,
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
      setClientNotice({
        type: "success",
        text: `Portal account created for ${res.client.company}.`,
      });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setClientNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to create client.",
      });
    } finally {
      setCreatingClient(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || creatingProject) return;
    setProjectCreateNotice(null);
    const trimmedTitle = projTitle.trim();
    const trimmedCategory = projCategory.trim();

    if (!projClientId) {
      setProjectCreateNotice({
        type: "error",
        text: "Please select or create a client account first.",
      });
      return;
    }
    if (trimmedTitle.length < 2) {
      setProjectCreateNotice({
        type: "error",
        text: "Please enter a project title (at least 2 characters).",
      });
      return;
    }
    if (trimmedCategory.length < 2) {
      setProjectCreateNotice({
        type: "error",
        text: "Please enter a service category (at least 2 characters).",
      });
      return;
    }

    setCreatingProject(true);
    try {
      const project = await createPortalProject(token, {
        clientId: projClientId,
        title: trimmedTitle,
        serviceCategory: trimmedCategory,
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
      setSelectedProjectId(project.id);
      setProjTitle("");
      setProjSummary("");
      setProjectCreateNotice({
        type: "success",
        text: `Published "${project.title}" to Client Portal.`,
      });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setProjectCreateNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to create project.",
      });
    } finally {
      setCreatingProject(false);
    }
  };

  const handleAppointmentUpdate = async (
    appointmentId: string,
    patch: Partial<{
      status: AppointmentStatus;
      date: string;
      timeSlot: string;
      consultationType: ConsultationType;
      assignee: string;
      meetingNotes: string;
    }>
  ) => {
    if (!token) return;
    setSavingAppt(true);
    setApptNotice(null);
    try {
      const updated = await updateAdminAppointment(token, appointmentId, patch);
      setAppointments((prev) =>
        prev.map((a) => (a.id === appointmentId ? updated : a))
      );
      setApptNotice("Appointment record updated.");
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setApptNotice(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSavingAppt(false);
    }
  };

  const handleBumpProgress = async (
    proj: AdminProjectRecord,
    nextProgress: number,
    nextStatus?: AdminProjectRecord["status"]
  ) => {
    if (!token || savingProject) return;
    setSavingProject(true);
    setProjectNotice(null);
    try {
      const status =
        nextStatus ?? (nextProgress >= 100 ? "completed" : proj.status === "onboarding" && nextProgress > 0 ? "in_progress" : proj.status);
      const updated = await updatePortalProject(token, proj.id, {
        progress: nextProgress,
        status,
      });
      setProjects((prev) => prev.map((p) => (p.id === proj.id ? updated : p)));
      setProjectNotice({ type: "success", text: "Project progress updated." });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setProjectNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to update project progress.",
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handleToggleMilestone = async (
    proj: AdminProjectRecord,
    milestoneId: string,
    nextMilestoneStatus: "planned" | "in_progress" | "completed"
  ) => {
    if (!token || savingProject) return;
    setSavingProject(true);
    setProjectNotice(null);
    try {
      const updated = await updatePortalProject(token, proj.id, {
        toggleMilestoneId: milestoneId,
        nextMilestoneStatus,
      });
      setProjects((prev) => prev.map((p) => (p.id === proj.id ? updated : p)));
      setProjectNotice({ type: "success", text: "Milestone status updated." });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setProjectNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to update milestone status.",
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handleAddProjectMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedProject || savingProject) return;
    const trimmedTitle = msTitleDraft.trim();
    if (trimmedTitle.length < 2) {
      setProjectNotice({
        type: "error",
        text: "Please enter a milestone title (at least 2 characters).",
      });
      return;
    }
    setSavingProject(true);
    setProjectNotice(null);
    try {
      const updated = await updatePortalProject(token, selectedProject.id, {
        milestoneTitle: trimmedTitle,
        milestoneDueDate: msDueDraft,
        milestoneStatus: "planned",
      });
      setProjects((prev) =>
        prev.map((p) => (p.id === selectedProject.id ? updated : p))
      );
      setMsTitleDraft("");
      setMsDueDraft("");
      setProjectNotice({
        type: "success",
        text: "Milestone added to client roadmap.",
      });
    } catch (err) {
      setProjectNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to add milestone.",
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handleAddProjectDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedProject || savingProject) return;
    const trimmedTitle = docTitleDraft.trim();
    const trimmedUrl = docUrlDraft.trim();
    if (trimmedTitle.length < 2) {
      setProjectNotice({
        type: "error",
        text: "Please enter a document title (at least 2 characters).",
      });
      return;
    }
    if (
      !trimmedUrl ||
      (!trimmedUrl.startsWith("https://") &&
        !trimmedUrl.startsWith("http://") &&
        !trimmedUrl.startsWith("/"))
    ) {
      setProjectNotice({
        type: "error",
        text: "Document URL must start with https://, http://, or /.",
      });
      return;
    }
    setSavingProject(true);
    setProjectNotice(null);
    try {
      const updated = await updatePortalProject(token, selectedProject.id, {
        documentTitle: trimmedTitle,
        documentType: docTypeDraft,
        documentUrl: trimmedUrl,
      });
      setProjects((prev) =>
        prev.map((p) => (p.id === selectedProject.id ? updated : p))
      );
      setDocTitleDraft("");
      setDocUrlDraft("");
      setProjectNotice({
        type: "success",
        text: "Document shared with client portal.",
      });
    } catch (err) {
      setProjectNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to share document.",
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handleRemoveProjectDocument = async (
    proj: AdminProjectRecord,
    docId: string
  ) => {
    if (!token || savingProject) return;
    setSavingProject(true);
    setProjectNotice(null);
    try {
      const updated = await updatePortalProject(token, proj.id, {
        removeDocumentId: docId,
      });
      setProjects((prev) => prev.map((p) => (p.id === proj.id ? updated : p)));
      setProjectNotice({ type: "success", text: "Document removed." });
    } catch (err) {
      setProjectNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to remove document.",
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handlePostAdminTimeline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedProject || savingProject) return;
    const trimmed = projTimelineDraft.trim();
    if (trimmed.length < 2) {
      setProjectNotice({
        type: "error",
        text: "Please enter a timeline update (at least 2 characters).",
      });
      return;
    }
    setSavingProject(true);
    setProjectNotice(null);
    try {
      const updated = await postAdminProjectTimeline(
        token,
        selectedProject.id,
        trimmed,
        "update"
      );
      setProjects((prev) =>
        prev.map((p) => (p.id === selectedProject.id ? updated : p))
      );
      setProjTimelineDraft("");
      setProjectNotice({
        type: "success",
        text: "Timeline update published to client portal.",
      });
    } catch (err) {
      setProjectNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to post timeline update.",
      });
    } finally {
      setSavingProject(false);
    }
  };

  const handleReplyTicket = async (
    ticketId: string,
    status: AdminTicketRecord["status"]
  ) => {
    if (!token || replyingTicketId) return;
    const msg = (ticketReplyMap[ticketId] || "").trim();
    if (msg.length < 2) {
      setTicketReplyNoticeMap((prev) => ({
        ...prev,
        [ticketId]: {
          type: "error",
          text: "Please enter a reply (at least 2 characters).",
        },
      }));
      return;
    }
    setReplyingTicketId(ticketId);
    setTicketReplyNoticeMap((prev) => {
      const next = { ...prev };
      delete next[ticketId];
      return next;
    });
    try {
      const updated = await replyPortalTicketAsAdmin(token, ticketId, msg, status);
      setTickets((prev) => prev.map((t) => (t.id === ticketId ? updated : t)));
      setTicketReplyMap((prev) => ({ ...prev, [ticketId]: "" }));
      setTicketReplyNoticeMap((prev) => ({
        ...prev,
        [ticketId]: {
          type: "success",
          text:
            status === "resolved"
              ? "Reply sent and ticket marked resolved."
              : "Reply sent to client portal.",
        },
      }));
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setTicketReplyNoticeMap((prev) => ({
        ...prev,
        [ticketId]: {
          type: "error",
          text:
            err instanceof Error
              ? err.message
              : "Unable to send ticket reply right now.",
        },
      }));
    } finally {
      setReplyingTicketId(null);
    }
  };

  const handleDeleteSubscriber = async (subscriberId: string) => {
    if (!token || deletingSubscriberId) return;
    setDeletingSubscriberId(subscriberId);
    setSubscriberNotice(null);
    try {
      await deleteAdminSubscriber(token, subscriberId);
      setSubscribers((prev) => prev.filter((item) => item.id !== subscriberId));
      setSubscriberNotice({ type: "success", text: "Subscriber removed." });
      void refreshOverviewOnly(token).catch(() => {});
    } catch (err) {
      setSubscriberNotice({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Unable to remove subscriber right now.",
      });
    } finally {
      setDeletingSubscriberId(null);
    }
  };

  const handleExportCsv = async (
    url: string,
    filename: string,
    onError?: (notice: NoticeState) => void
  ) => {
    if (!token) return;
    setGlobalNotice(null);
    try {
      await downloadProtectedCsv(url, token, filename);
    } catch (err) {
      const notice: NoticeState = {
        type: "error",
        text: err instanceof Error ? err.message : "Unable to export CSV right now.",
      };
      if (onError) onError(notice);
      else setGlobalNotice(notice);
    }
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

              <form noValidate onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C7D2DE]"
                  >
                    {bootstrap?.requiresSetup ? "New Admin Passcode" : "Admin Passcode"}
                  </label>
                  <input
                    id="admin-passcode"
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
                    <label
                      htmlFor="admin-confirm-passcode"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C7D2DE]"
                    >
                      Confirm Passcode
                    </label>
                    <input
                      id="admin-confirm-passcode"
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
                      void handleExportCsv(
                        "/api/admin/leads/export",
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

              {globalNotice && (
                <p
                  role={globalNotice.type === "error" ? "alert" : "status"}
                  className={`rounded-lg border px-4 py-2.5 text-xs ${
                    globalNotice.type === "error"
                      ? "border-red-500/40 bg-red-950/40 text-red-200"
                      : "border-[#00D9FF]/40 bg-[#071525] text-[#35E6FF]"
                  }`}
                >
                  {globalNotice.text}
                </p>
              )}

              {/* Navigation Tabs */}
              <div
                role="tablist"
                aria-label="Admin dashboard sections"
                onKeyDown={handleTablistKeyDown}
                className="flex flex-wrap gap-2.5 border-b border-[#14283D] pb-4"
              >
                {[
                  { id: "overview" as const, label: "Overview & Analytics", icon: Activity },
                  {
                    id: "leads" as const,
                    label: `Lead CRM (${leads.length})`,
                    icon: Inbox,
                  },
                  {
                    id: "appointments" as const,
                    label: `Appointments (${appointments.length})`,
                    icon: CalendarDays,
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
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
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
              {/* OVERVIEW & ADVANCED ANALYTICS TAB */}
              {activeTab === "overview" && overview && (
                <div className="space-y-6">
                  {/* Date Filter & Export Bar */}
                  <div className="pts-glass-dark flex flex-wrap items-center justify-between gap-3 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {(["7d", "30d", "90d", "all"] as const).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setAnalyticsRange(preset);
                            setAnalyticsFrom("");
                            setAnalyticsTo("");
                            void refreshOverviewOnly(token, {
                              range: preset,
                              from: "",
                              to: "",
                            });
                          }}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            analyticsRange === preset && !analyticsFrom && !analyticsTo
                              ? "bg-[#00D9FF] text-[#071525]"
                              : "border border-[#14283D] bg-[#071525] text-[#C7D2DE] hover:border-[#00D9FF]/50"
                          }`}
                        >
                          {preset === "all" ? "All Time" : `Last ${preset}`}
                        </button>
                      ))}
                      <div className="flex flex-wrap items-center gap-1.5 pl-1">
                        <input
                          type="date"
                          aria-label="Analytics start date"
                          value={analyticsFrom}
                          onChange={(e) => setAnalyticsFrom(e.target.value)}
                          className="h-8 rounded border border-[#14283D] bg-[#071525] px-2 text-xs text-[#F7F9FC]"
                        />
                        <span className="text-xs text-[#94A3B8]">to</span>
                        <input
                          type="date"
                          aria-label="Analytics end date"
                          value={analyticsTo}
                          onChange={(e) => setAnalyticsTo(e.target.value)}
                          className="h-8 rounded border border-[#14283D] bg-[#071525] px-2 text-xs text-[#F7F9FC]"
                        />
                        {(analyticsFrom || analyticsTo) && (
                          <button
                            type="button"
                            onClick={() =>
                              void refreshOverviewOnly(token, {
                                range: analyticsRange,
                                from: analyticsFrom,
                                to: analyticsTo,
                              })
                            }
                            className="h-8 rounded bg-[#00D9FF] px-3 text-xs font-bold text-[#071525]"
                          >
                            Apply
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        void handleExportCsv(
                          "/api/admin/analytics/export",
                          `pts-analytics-${new Date().toISOString().slice(0, 10)}.csv`
                        )
                      }
                      className="pts-btn-secondary-dark text-xs"
                    >
                      <Download className="h-3.5 w-3.5 text-[#35E6FF]" />
                      <span>Export Analytics CSV</span>
                    </button>
                  </div>

                  {/* Top KPIs */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        label: "Leads & Win Rate",
                        value: `${overview.metrics.totalLeads}`,
                        sub: `${overview.metrics.conversionRate}% win rate (${overview.metrics.wonDeals} won · ${overview.metrics.lostDeals} lost)`,
                      },
                      {
                        label: "Active Pipeline & Reminders",
                        value: `${overview.metrics.activePipeline}`,
                        sub: `${overview.metrics.overdueFollowUps} overdue · ${overview.metrics.upcomingFollowUps} scheduled follow-ups`,
                      },
                      {
                        label: "Appointments & Consultations",
                        value: `${overview.metrics.totalAppointments}`,
                        sub: `${overview.metrics.confirmedAppointments} confirmed · ${overview.metrics.upcomingAppointments} upcoming`,
                      },
                      {
                        label: "Portal Projects & Tickets",
                        value: `${overview.metrics.activeProjects} Active`,
                        sub: `${overview.metrics.avgProjectProgress}% avg progress · ${overview.metrics.openTickets} open tickets`,
                      },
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

                  {/* Email Notification & Delivery Health Card */}
                  {(() => {
                    const emailStatus = overview.emailStatus;
                    const emailAuditEvents = auditLogs.filter((l) =>
                      l.action.startsWith("email_notification_")
                    );
                    const auditSent =
                      emailStatus?.auditSummary?.sent ??
                      emailAuditEvents.filter((e) => e.action === "email_notification_sent")
                        .length;
                    const auditFailed =
                      emailStatus?.auditSummary?.failed ??
                      emailAuditEvents.filter((e) => e.action === "email_notification_failed")
                        .length;
                    const auditSkipped =
                      emailStatus?.auditSummary?.skipped ??
                      emailAuditEvents.filter((e) => e.action === "email_notification_skipped")
                        .length;
                    const customerSent =
                      emailStatus?.auditSummary?.customerSent ??
                      auditLogs.filter(
                        (e) => e.action === "email_customer_confirmation_sent"
                      ).length;
                    const configured = Boolean(emailStatus?.configured);
                    const senderMode = emailStatus?.senderMode ?? "unconfigured";

                    return (
                      <div
                        data-testid="admin-email-status-card"
                        className="pts-glass-dark relative overflow-hidden p-5"
                      >
                        <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-70" />
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                                <Mail className="h-3.5 w-3.5 text-[#35E6FF]" />
                                Email Notification Engine
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase ${
                                  !configured
                                    ? "border-amber-400/50 bg-amber-950/50 text-amber-200"
                                    : senderMode === "resend_sandbox"
                                    ? "border-[#00D9FF]/50 bg-[#071525] text-[#35E6FF]"
                                    : "border-emerald-400/50 bg-emerald-950/50 text-emerald-200"
                                }`}
                              >
                                {!configured
                                  ? "Not Configured"
                                  : senderMode === "resend_sandbox"
                                  ? "Sandbox Sender (resend.dev)"
                                  : "Verified Domain Ready"}
                              </span>
                            </div>
                            <p className="text-xs text-[#C7D2DE]">
                              {!configured
                                ? "RESEND_API_KEY is not set on the server. Submissions still save to the CRM, but automated email alerts are skipped."
                                : senderMode === "resend_sandbox"
                                ? "Using onboarding@resend.dev fallback. Set PTS_NOTIFICATION_FROM_EMAIL to a verified @pawartechnologyservices.com address to activate customer confirmations."
                                : "Resend SDK with custom domain sender is active for business alerts and customer confirmations."}
                              {emailStatus?.lastReason
                                ? ` Last status: ${emailStatus.lastOutcome} (${emailStatus.lastReason}).`
                                : ""}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs">
                            <div className="rounded-lg border border-[#14283D] bg-[#071525] px-3 py-2">
                              <span className="text-[#94A3B8]">Sent: </span>
                              <span className="font-mono font-bold text-emerald-300 tabular-nums">
                                {auditSent}
                              </span>
                            </div>
                            <div className="rounded-lg border border-[#14283D] bg-[#071525] px-3 py-2">
                              <span className="text-[#94A3B8]">Confirmations: </span>
                              <span className="font-mono font-bold text-[#35E6FF] tabular-nums">
                                {customerSent}
                              </span>
                            </div>
                            <div className="rounded-lg border border-[#14283D] bg-[#071525] px-3 py-2">
                              <span className="text-[#94A3B8]">Skipped: </span>
                              <span className="font-mono font-bold text-amber-300 tabular-nums">
                                {auditSkipped}
                              </span>
                            </div>
                            <div className="rounded-lg border border-[#14283D] bg-[#071525] px-3 py-2">
                              <span className="text-[#94A3B8]">Failed: </span>
                              <span className="font-mono font-bold text-red-300 tabular-nums">
                                {auditFailed}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setAuditFilter("email");
                                setActiveTab("audit");
                              }}
                              className="rounded-lg border border-[#1E3A5F] bg-[#0B1930] px-3 py-2 font-mono text-[11px] font-semibold text-[#35E6FF] transition hover:border-[#00D9FF]"
                            >
                              View Email Logs
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Charts Row: Daily Volume + Monthly Enquiry Trends */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="pts-glass-dark relative overflow-hidden p-6">
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-60" />
                      <h2 className="pts-card-title text-[#F7F9FC]">
                        Recent Daily Activity
                      </h2>
                      <p className="mt-1 text-xs text-[#C7D2DE]">
                        Inbound leads, booked consultations, and subscribers per day.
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
                            <Legend wrapperStyle={{ fontSize: "11px" }} />
                            <Bar
                              dataKey="leads"
                              name="Leads"
                              fill="#00D9FF"
                              radius={[4, 4, 0, 0]}
                            />
                            <Bar
                              dataKey="appointments"
                              name="Appointments"
                              fill="#3478F6"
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
                      <h2 className="pts-card-title text-[#F7F9FC]">
                        6-Month Enquiry &amp; Conversion Trends
                      </h2>
                      <p className="mt-1 text-xs text-[#C7D2DE]">
                        Monthly total leads vs. won engagements and booked consultations.
                      </p>
                      <div className="mt-5 h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={overview.monthlyTrend || []}>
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
                            <Legend wrapperStyle={{ fontSize: "11px" }} />
                            <Bar
                              dataKey="leads"
                              name="Total Enquiries"
                              fill="#00D9FF"
                              radius={[4, 4, 0, 0]}
                            />
                            <Bar
                              dataKey="won"
                              name="Won Deals"
                              fill="#10B981"
                              radius={[4, 4, 0, 0]}
                            />
                            <Bar
                              dataKey="appointments"
                              name="Appointments"
                              fill="#3478F6"
                              radius={[4, 4, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Operational Breakdown Row */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Lead Pipeline Funnel */}
                    <div className="pts-glass-dark p-6">
                      <h3 className="pts-card-title text-[#F7F9FC]">
                        Lead Conversion Pipeline
                      </h3>
                      <div className="mt-4 space-y-2">
                        {STATUS_OPTIONS.map((st) => (
                          <div
                            key={st}
                            className="flex items-center justify-between rounded-lg border border-[#14283D] bg-[#071525] px-3.5 py-2 text-xs"
                          >
                            <span className="font-mono uppercase text-[#C7D2DE]">{st}</span>
                            <span className="font-mono font-bold tabular-nums text-[#35E6FF]">
                              {overview.statusCounts[st] || 0}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Appointment Analytics */}
                    <div className="pts-glass-dark p-6 space-y-4">
                      <h3 className="pts-card-title text-[#F7F9FC]">
                        Appointment Analytics
                      </h3>
                      <div className="space-y-2">
                        {Object.entries(
                          overview.appointmentAnalytics?.byConsultationType || {}
                        ).map(([mode, count]) => (
                          <div
                            key={mode}
                            className="flex items-center justify-between rounded-lg border border-[#14283D] bg-[#071525] px-3.5 py-2 text-xs"
                          >
                            <span className="font-mono uppercase text-[#C7D2DE]">
                              {mode.replace("_", " ")} Mode
                            </span>
                            <span className="font-mono font-bold text-[#35E6FF] tabular-nums">
                              {count}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D9FF] mb-2">
                          By Status
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {Object.entries(overview.appointmentAnalytics?.byStatus || {}).map(
                            ([st, cnt]) => (
                              <div
                                key={st}
                                className="flex justify-between rounded border border-[#14283D] bg-[#071525] px-2.5 py-1.5"
                              >
                                <span className="uppercase text-[#C7D2DE]">{st}</span>
                                <span className="font-bold text-white tabular-nums">{cnt}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Project & Support Ticket Analytics */}
                    <div className="pts-glass-dark p-6 space-y-4">
                      <h3 className="pts-card-title text-[#F7F9FC]">
                        Projects &amp; Support SLA
                      </h3>
                      <div className="rounded-lg border border-[#14283D] bg-[#071525] p-3.5 text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-[#C7D2DE]">Milestones Completed</span>
                          <span className="font-bold text-[#35E6FF] tabular-nums">
                            {overview.projectAnalytics?.completedMilestones ?? 0} /{" "}
                            {overview.projectAnalytics?.totalMilestones ?? 0}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#C7D2DE]">Average Progress</span>
                          <span className="font-bold text-white tabular-nums">
                            {overview.projectAnalytics?.averageProgress ?? 0}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D9FF] mb-2">
                          Support Tickets
                        </p>
                        <div className="space-y-2 text-xs">
                          {Object.entries(overview.ticketAnalytics?.byStatus || {}).map(
                            ([st, cnt]) => (
                              <div
                                key={st}
                                className="flex justify-between rounded border border-[#14283D] bg-[#071525] px-3 py-1.5"
                              >
                                <span className="uppercase text-[#C7D2DE]">
                                  {st.replace("_", " ")}
                                </span>
                                <span className="font-bold text-[#35E6FF] tabular-nums">
                                  {cnt}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* LEAD CRM TAB */}
              {activeTab === "leads" && (
                <div className="space-y-5">
                  {/* Pipeline Conversion Strip */}
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                    {PIPELINE_STAGES.map((stage) => {
                      const count = leads.filter((l) => l.status === stage).length;
                      const active = statusFilter === stage;
                      return (
                        <button
                          key={stage}
                          type="button"
                          onClick={() =>
                            setStatusFilter((prev) => (prev === stage ? "all" : stage))
                          }
                          className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                            active
                              ? "border-[#00D9FF] bg-[#0B1930]"
                              : "border-[#14283D] bg-[#071525] hover:border-[#00D9FF]/50"
                          }`}
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9EB3CA]">
                            {stage}
                          </p>
                          <p className="mt-1 font-display text-xl font-bold text-[#F7F9FC] tabular-nums">
                            {count}
                          </p>
                        </button>
                      );
                    })}
                  </div>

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

                    <button
                      type="button"
                      onClick={() => setDueFollowUpOnly((v) => !v)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                        dueFollowUpOnly
                          ? "border-amber-400 bg-amber-500/20 text-amber-200"
                          : "border-[#14283D] bg-[#071525] text-[#C7D2DE] hover:border-[#00D9FF]/50"
                      }`}
                    >
                      <CalendarClock className="h-3.5 w-3.5" />
                      <span>Due Follow-Ups</span>
                    </button>
                  </div>

                  {crmNotice && (
                    <p
                      role={crmNotice.type === "error" ? "alert" : "status"}
                      className={`rounded-lg border px-4 py-2.5 text-xs ${
                        crmNotice.type === "error"
                          ? "border-red-500/40 bg-red-950/40 text-red-200"
                          : "border-[#00D9FF]/40 bg-[#071525] text-[#35E6FF]"
                      }`}
                    >
                      {crmNotice.text}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                    {/* Leads Table */}
                    <div className="pts-glass-dark overflow-hidden">
                      {filteredLeads.length === 0 ? (
                        <div className="p-10 text-center text-sm text-[#C5D0DC]">
                          No matching leads found yet. Inbound submissions from Contact, Demos, Bookings, Solution Finder, ROI Calculator, and Careers appear here automatically.
                        </div>
                      ) : (
                        <div className="divide-y divide-[#14283D]">
                          {filteredLeads.map((lead) => {
                            const selected = lead.id === selectedLeadId;
                            const isOpenLead =
                              lead.status !== "won" &&
                              lead.status !== "lost" &&
                              lead.status !== "archived";
                            const followBadge =
                              isOpenLead && lead.followUpDate
                                ? lead.followUpDate < todayIso
                                  ? { label: "OVERDUE", cls: "border-red-500/50 bg-red-950/60 text-red-200" }
                                  : lead.followUpDate === todayIso
                                    ? { label: "TODAY", cls: "border-amber-400/50 bg-amber-950/60 text-amber-200" }
                                    : { label: `F/U ${lead.followUpDate}`, cls: "border-[#00D9FF]/30 bg-[#071525] text-[#9EB3CA]" }
                                : null;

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
                                    {followBadge && (
                                      <span
                                        className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase ${followBadge.cls}`}
                                      >
                                        {followBadge.label}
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
                          Select any lead on the left to inspect its full details, assign ownership, update stage, save internal notes, or log communications.
                        </div>
                      ) : (
                        <div className="space-y-5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#00D9FF]">
                                {selectedLead.type.replace("_", " ")} · {selectedLead.source}
                              </p>
                              <h2 className="pts-subsection-title mt-1 text-[#F7F9FC]">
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
                            <p className="mt-2 whitespace-pre-line border-t border-[#14283D] pt-2 text-[#F7F9FC]">
                              {selectedLead.message || "No enquiry message provided."}
                            </p>
                          </div>

                          {selectedLead.meta && Object.keys(selectedLead.meta).length > 0 && (() => {
                            const meta = selectedLead.meta;
                            const resumeUrl =
                              typeof meta.resumeUrl === "string" &&
                              meta.resumeUrl.startsWith("/api/admin/uploads/")
                                ? meta.resumeUrl
                                : "";
                            const resumeFileName =
                              typeof meta.resumeFileName === "string"
                                ? meta.resumeFileName
                                : "";
                            const resumeSizeKb =
                              typeof meta.resumeSizeBytes === "number"
                                ? `${Math.max(1, Math.round(meta.resumeSizeBytes / 1024))} KB`
                                : null;
                            const safeHttpUrl = (val: unknown) => {
                              if (typeof val !== "string") return null;
                              const trimmed = val.trim();
                              return /^https?:\/\//i.test(trimmed) ? trimmed : null;
                            };
                            const linkedinLink = safeHttpUrl(meta.linkedin);
                            const portfolioLink = safeHttpUrl(meta.portfolio);
                            const websiteLink = safeHttpUrl(meta.websiteUrl);
                            const excludedKeys = new Set([
                              "resumeUrl",
                              "resumeFileName",
                              "resumeSizeBytes",
                              "resumeMimeType",
                              "linkedin",
                              "portfolio",
                              "websiteUrl",
                            ]);
                            const formatMetaLabel = (key: string) =>
                              key
                                .replace(/([a-z])([A-Z])/g, "$1 $2")
                                .replace(/[_-]+/g, " ")
                                .replace(/\b\w/g, (c) => c.toUpperCase());
                            const remainingEntries = Object.entries(meta).filter(
                              ([key, val]) =>
                                !excludedKeys.has(key) &&
                                val !== "" &&
                                val !== null &&
                                val !== undefined
                            );

                            return (
                              <div className="rounded-xl border border-[#00D9FF]/30 bg-[#071525] p-4 text-xs text-[#C7D2DE] space-y-3">
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                  Structured Enquiry Metadata
                                </p>

                                {(selectedLead.type === "career" || resumeUrl || resumeFileName) && (
                                  <div className="rounded-lg border border-[#14283D] bg-[#0B1930] p-3 space-y-2">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <div className="flex items-center gap-2 text-[#F7F9FC]">
                                        <FileText className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                                        <span className="font-semibold">
                                          {resumeFileName || "Applicant Resume"}
                                        </span>
                                        {resumeSizeKb && (
                                          <span className="font-mono text-[11px] text-[#94A3B8]">
                                            ({resumeSizeKb})
                                          </span>
                                        )}
                                      </div>

                                      {resumeUrl ? (
                                        <button
                                          type="button"
                                          disabled={downloadingResume}
                                          onClick={async () => {
                                            if (!token) return;
                                            setDownloadingResume(true);
                                            setCrmNotice(null);
                                            try {
                                              await downloadProtectedFile(
                                                resumeUrl,
                                                token,
                                                resumeFileName || "applicant-resume.pdf"
                                              );
                                            } catch (err) {
                                              setCrmNotice({
                                                type: "error",
                                                text:
                                                  err instanceof Error
                                                    ? err.message
                                                    : "Unable to download resume.",
                                              });
                                            } finally {
                                              setDownloadingResume(false);
                                            }
                                          }}
                                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#00D9FF] px-3 py-1.5 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                                        >
                                          <Download className="h-3.5 w-3.5" />
                                          <span>
                                            {downloadingResume
                                              ? "Downloading..."
                                              : "Download Resume"}
                                          </span>
                                        </button>
                                      ) : (
                                        <span className="font-mono text-[11px] text-amber-300">
                                          Legacy filename only (no uploaded file stored)
                                        </span>
                                      )}
                                    </div>

                                    {(linkedinLink || portfolioLink) && (
                                      <div className="flex flex-wrap gap-3 pt-1">
                                        {linkedinLink && (
                                          <a
                                            href={linkedinLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#35E6FF] hover:underline"
                                          >
                                            <span>LinkedIn Profile</span>
                                            <ExternalLink className="h-3 w-3" />
                                          </a>
                                        )}
                                        {portfolioLink && (
                                          <a
                                            href={portfolioLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#35E6FF] hover:underline"
                                          >
                                            <span>Portfolio / GitHub</span>
                                            <ExternalLink className="h-3 w-3" />
                                          </a>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                )}

                                {websiteLink && (
                                  <div className="flex items-center gap-2 rounded-lg border border-[#14283D] bg-[#0B1930] px-3 py-2">
                                    <span className="font-mono text-[11px] uppercase text-[#94A3B8]">
                                      Website:
                                    </span>
                                    <a
                                      href={websiteLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 truncate font-medium text-[#35E6FF] hover:underline"
                                    >
                                      <span className="truncate">{websiteLink}</span>
                                      <ExternalLink className="h-3 w-3 shrink-0" />
                                    </a>
                                  </div>
                                )}

                                {remainingEntries.length > 0 && (
                                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {remainingEntries.map(([key, val]) => (
                                      <div
                                        key={key}
                                        className="rounded-lg border border-[#14283D] bg-[#0B1930] px-3 py-2"
                                      >
                                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#94A3B8]">
                                          {formatMetaLabel(key)}
                                        </p>
                                        <p className="mt-0.5 break-words font-medium text-[#F7F9FC]">
                                          {typeof val === "boolean"
                                            ? val
                                              ? "Yes"
                                              : "No"
                                            : String(val)}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })()}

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

                          {/* Internal Notes */}
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                Internal CRM Notes
                              </label>
                              <button
                                type="button"
                                disabled={savingLead}
                                onClick={() =>
                                  void handleLeadUpdate(selectedLead.id, {
                                    internalNotes: internalNotesDraft,
                                  })
                                }
                                className="text-xs font-semibold text-[#35E6FF] hover:underline cursor-pointer"
                              >
                                Save Notes
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={internalNotesDraft}
                              onChange={(e) => setInternalNotesDraft(e.target.value)}
                              placeholder="Internal deal summary, budget caveats, or handoff notes..."
                              className="pts-input-dark mt-1.5 text-xs"
                            />
                          </div>

                          {/* Optional Server-Side Gemini AI Triage with Guided Fallback */}
                          {(() => {
                            const aiLiveAvailable = Boolean(
                              overview?.aiConfigured && overview?.aiAvailable === true
                            );
                            const guidedReply = `Hello ${selectedLead.name}, thank you for contacting Pawar Technology Services regarding ${
                              selectedLead.service || "your business requirement"
                            }. Our Pune engineering & consulting desk would be glad to review your goals${
                              selectedLead.preferredDate
                                ? ` around ${selectedLead.preferredDate}`
                                : ""
                            }—feel free to share a convenient 20-minute slot or call +91 90966 49556.`;
                            return (
                              <div className="rounded-xl border border-[#00D9FF]/40 bg-[#071525] p-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                                    <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
                                    AI Lead Triage
                                  </span>
                                  <button
                                    type="button"
                                    disabled={analyzingAi || !aiLiveAvailable}
                                    onClick={() => void handleAiAnalyzeLead(selectedLead.id)}
                                    className="min-h-[36px] rounded-lg bg-[#00D9FF] px-3 py-1.5 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF] disabled:cursor-not-allowed disabled:opacity-50"
                                  >
                                    {analyzingAi
                                      ? "Analyzing..."
                                      : !aiLiveAvailable
                                        ? "AI Triage Offline"
                                        : "Analyze & Draft Reply"}
                                  </button>
                                </div>

                                {!aiLiveAvailable && (
                                  <div className="mt-2.5 space-y-2 text-xs leading-5 text-[#9EB3CA]">
                                    <p>
                                      {!overview?.aiConfigured
                                        ? "Gemini API key is not configured on the server. Using Guided Triage Fallback:"
                                        : "Live Gemini AI is currently unreachable. Using Guided Triage Fallback:"}
                                    </p>
                                    <div className="rounded-lg border border-[#14283D] bg-[#0B1930] p-2.5 text-[#C7D2DE]">
                                      <p className="text-[#F7F9FC]">
                                        <strong className="text-[#35E6FF]">Guided Summary:</strong>{" "}
                                        {selectedLead.type.replace("_", " ")} enquiry
                                        {selectedLead.service ? ` for ${selectedLead.service}` : ""}
                                        {selectedLead.budgetRange ? ` (${selectedLead.budgetRange})` : ""} · Suggested priority:{" "}
                                        <span className="uppercase text-white">{selectedLead.priority}</span>.
                                      </p>
                                      <p className="mt-1.5">
                                        <strong className="text-[#35E6FF]">Guided Reply Template:</strong>{" "}
                                        {guidedReply}
                                      </p>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          void navigator.clipboard
                                            ?.writeText(guidedReply)
                                            .then(() => {
                                              setCopiedFallbackLeadId(selectedLead.id);
                                              window.setTimeout(
                                                () => setCopiedFallbackLeadId(null),
                                                2000
                                              );
                                            })
                                            .catch(() => {});
                                        }}
                                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#35E6FF] hover:underline cursor-pointer"
                                      >
                                        <ClipboardCopy className="h-3 w-3" />
                                        <span>
                                          {copiedFallbackLeadId === selectedLead.id
                                            ? "Copied Guided Reply"
                                            : "Copy Guided Reply"}
                                        </span>
                                      </button>
                                    </div>
                                  </div>
                                )}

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
                            );
                          })()}

                          {/* Communication Log */}
                          <div className="border-t border-[#14283D] pt-4">
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                              Communication Log
                            </p>

                            <form noValidate onSubmit={handleAddNote} className="mt-2.5 flex flex-wrap gap-2">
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
                                onChange={(e) => {
                                  setNoteContent(e.target.value);
                                  if (crmNotice?.type === "error") setCrmNotice(null);
                                }}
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
                              <p
                                role={crmNotice.type === "error" ? "alert" : "status"}
                                className={`mt-2 text-xs ${
                                  crmNotice.type === "error"
                                    ? "text-red-300"
                                    : "text-[#35E6FF]"
                                }`}
                              >
                                {crmNotice.text}
                              </p>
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

              {/* APPOINTMENTS TAB */}
              {activeTab === "appointments" && (
                <div className="space-y-5">
                  <div className="pts-glass-dark flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00D9FF]" />
                      <input
                        type="text"
                        value={apptSearch}
                        onChange={(e) => setApptSearch(e.target.value)}
                        placeholder="Search booking ref, name, service, email..."
                        className="pts-input-dark pl-9 text-xs"
                      />
                    </div>
                    <select
                      aria-label="Filter appointments by status"
                      value={apptStatusFilter}
                      onChange={(e) => setApptStatusFilter(e.target.value)}
                      className="pts-input-dark text-xs sm:w-auto"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">PENDING</option>
                      <option value="confirmed">CONFIRMED</option>
                      <option value="rescheduled">RESCHEDULED</option>
                      <option value="completed">COMPLETED</option>
                      <option value="cancelled">CANCELLED</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        void handleExportCsv(
                          "/api/admin/appointments/export",
                          `pts-appointments-${new Date().toISOString().slice(0, 10)}.csv`,
                          (n) => setApptNotice(n?.text || null)
                        )
                      }
                      className="pts-btn-secondary-dark text-xs"
                    >
                      <Download className="h-3.5 w-3.5 text-[#35E6FF]" />
                      <span>Export Appointments CSV</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="pts-glass-dark overflow-hidden">
                      {filteredAppointments.length === 0 ? (
                        <div className="p-10 text-center text-sm text-[#C7D2DE]">
                          No appointments match your current filter. Live consultations booked via /appointment or Booking Modal appear here.
                        </div>
                      ) : (
                        <div className="divide-y divide-[#14283D]">
                          {filteredAppointments.map((appt) => {
                            const selected = appt.id === selectedApptId;
                            return (
                              <button
                                key={appt.id}
                                type="button"
                                onClick={() => setSelectedApptId(appt.id)}
                                className={`flex w-full items-start justify-between gap-4 p-4 text-left transition cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1930] ring-1 ring-inset ring-[#00D9FF]/55"
                                    : "hover:bg-[#071525]/70"
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-xs font-bold text-[#35E6FF]">
                                      {appt.bookingRef}
                                    </span>
                                    <span className="font-display text-sm font-bold text-[#F7F9FC]">
                                      {appt.name}
                                    </span>
                                    <span className="rounded border border-[#14283D] bg-[#071525] px-2 py-0.5 font-mono text-[10px] uppercase text-[#C7D2DE]">
                                      {appt.consultationType.replace("_", " ")}
                                    </span>
                                  </div>
                                  <p className="mt-1 truncate text-xs text-[#C7D2DE]">
                                    {appt.service} · {appt.email}
                                  </p>
                                  <p className="mt-1 text-xs text-[#94A3B8]">
                                    {appt.date} · {appt.timeSlot} IST ({appt.visitorTimezone})
                                  </p>
                                </div>
                                <span
                                  className={`shrink-0 rounded border px-2 py-1 font-mono text-xs font-semibold uppercase ${
                                    appt.status === "confirmed"
                                      ? "border-emerald-500/40 bg-emerald-950/50 text-emerald-300"
                                      : appt.status === "cancelled"
                                        ? "border-red-500/40 bg-red-950/50 text-red-300"
                                        : "border-[#14283D] bg-[#071525] text-[#35E6FF]"
                                  }`}
                                >
                                  {appt.status}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="pts-glass-dark relative h-fit overflow-hidden p-6">
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                      {!selectedAppointment ? (
                        <div className="py-10 text-center text-sm text-[#C7D2DE]">
                          Select an appointment to confirm, reschedule, assign owner, or save consultation notes.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#00D9FF]">
                              {selectedAppointment.bookingRef} ·{" "}
                              {selectedAppointment.consultationType.replace("_", " ")}
                            </p>
                            <h2 className="pts-subsection-title mt-1 text-[#F7F9FC]">
                              {selectedAppointment.name}
                            </h2>
                            <p className="text-xs text-[#C7D2DE]">
                              {selectedAppointment.email} · {selectedAppointment.phone}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#14283D] bg-[#071525] p-4 text-xs leading-6 text-[#C7D2DE]">
                            <p>
                              <strong className="text-white">Service:</strong>{" "}
                              {selectedAppointment.service}
                            </p>
                            <p>
                              <strong className="text-white">Department:</strong>{" "}
                              {selectedAppointment.department}
                            </p>
                            <p>
                              <strong className="text-white">Scheduled:</strong>{" "}
                              {selectedAppointment.date} at {selectedAppointment.timeSlot} IST
                            </p>
                            <p>
                              <strong className="text-white">Visitor TZ:</strong>{" "}
                              {selectedAppointment.visitorTimezone}
                            </p>
                            {selectedAppointment.message && (
                              <p className="mt-2 border-t border-[#14283D] pt-2 text-[#F7F9FC]">
                                {selectedAppointment.message}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {(
                              ["confirmed", "completed", "cancelled"] as const
                            ).map((st) => (
                              <button
                                key={st}
                                type="button"
                                disabled={savingAppt}
                                onClick={() =>
                                  void handleAppointmentUpdate(selectedAppointment.id, {
                                    status: st,
                                  })
                                }
                                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                                  selectedAppointment.status === st
                                    ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                                    : "border-[#14283D] bg-[#071525] text-[#C7D2DE] hover:border-[#00D9FF]"
                                }`}
                              >
                                Mark {st}
                              </button>
                            ))}
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2 border-t border-[#14283D]">
                            <div>
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                Reschedule Date
                              </label>
                              <input
                                type="date"
                                value={apptRescheduleDate}
                                onChange={(e) => setApptRescheduleDate(e.target.value)}
                                className="mt-1 h-9 w-full rounded-lg border border-[#14283D] bg-[#071525] px-2.5 text-xs text-[#F7F9FC]"
                              />
                            </div>
                            <div>
                              <label className="block font-mono text-xs uppercase text-[#C7D2DE]">
                                IST Time Slot
                              </label>
                              <select
                                value={apptRescheduleSlot}
                                onChange={(e) => setApptRescheduleSlot(e.target.value)}
                                className="mt-1 h-9 w-full rounded-lg border border-[#14283D] bg-[#071525] px-2.5 text-xs text-[#F7F9FC]"
                              >
                                {APPOINTMENT_SLOTS_IST.map((slot) => (
                                  <option key={slot} value={slot}>
                                    {slot}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={savingAppt}
                            onClick={() =>
                              void handleAppointmentUpdate(selectedAppointment.id, {
                                date: apptRescheduleDate,
                                timeSlot: apptRescheduleSlot,
                                status: "rescheduled",
                              })
                            }
                            className="pts-btn-secondary-dark w-full justify-center text-xs"
                          >
                            Apply Reschedule (Checks Slot Availability)
                          </button>

                          <div className="space-y-2.5 pt-2 border-t border-[#14283D]">
                            <input
                              type="text"
                              value={apptAssigneeDraft}
                              onChange={(e) => setApptAssigneeDraft(e.target.value)}
                              placeholder="Assigned PTS Specialist (e.g. Rahul Pawar)"
                              className="pts-input-dark text-xs"
                            />
                            <textarea
                              rows={2}
                              value={apptNotesDraft}
                              onChange={(e) => setApptNotesDraft(e.target.value)}
                              placeholder="Meeting agenda, call link, or post-session summary..."
                              className="pts-input-dark text-xs"
                            />
                            <button
                              type="button"
                              disabled={savingAppt}
                              onClick={() =>
                                void handleAppointmentUpdate(selectedAppointment.id, {
                                  assignee: apptAssigneeDraft,
                                  meetingNotes: apptNotesDraft,
                                })
                              }
                              className="pts-btn-cyan w-full justify-center text-xs"
                            >
                              Save Assignee &amp; Meeting Notes
                            </button>
                            {apptNotice && (
                              <p className="text-xs text-[#35E6FF]">{apptNotice}</p>
                            )}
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
                      noValidate
                      onSubmit={handleCreateClient}
                      className="pts-glass-dark relative overflow-hidden p-6"
                    >
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                      <div className="flex items-center gap-2.5">
                        <UserPlus className="h-4 w-4 text-[#00D9FF]" />
                        <h2 className="pts-card-title text-[#F7F9FC]">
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
                          type="tel"
                          value={newClientPhone}
                          onChange={(e) => setNewClientPhone(e.target.value)}
                          placeholder="Phone (Optional)"
                          className="pts-input-dark text-xs"
                        />
                      </div>

                      {clientNotice && (
                        <p
                          role={clientNotice.type === "error" ? "alert" : "status"}
                          className={`mt-4 rounded-lg border px-3 py-2 text-xs ${
                            clientNotice.type === "error"
                              ? "border-red-500/40 bg-red-950/40 text-red-200"
                              : "border-[#00D9FF]/40 bg-[#071525] text-[#35E6FF]"
                          }`}
                        >
                          {clientNotice.text}
                        </p>
                      )}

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
                            className="mt-2 inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#35E6FF] hover:underline"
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
                      noValidate
                      onSubmit={handleCreateProject}
                      className="pts-glass-dark relative overflow-hidden p-6"
                    >
                      <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                      <div className="flex items-center gap-2.5">
                        <FolderPlus className="h-4 w-4 text-[#35E6FF]" />
                        <h2 className="pts-card-title text-[#F7F9FC]">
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

                      {projectCreateNotice && (
                        <p
                          role={projectCreateNotice.type === "error" ? "alert" : "status"}
                          className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
                            projectCreateNotice.type === "error"
                              ? "border-red-500/40 bg-red-950/40 text-red-200"
                              : "border-[#00D9FF]/40 bg-[#071525] text-[#35E6FF]"
                          }`}
                        >
                          {projectCreateNotice.text}
                        </p>
                      )}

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
                    <div className="pts-glass-dark p-6 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="pts-card-title flex items-center gap-2 text-[#F7F9FC]">
                          <Users className="h-4 w-4 text-[#00D9FF]" />
                          Client Projects ({projects.length})
                        </h3>
                        {projectNotice && (
                          <span
                            role={projectNotice.type === "error" ? "alert" : "status"}
                            className={`text-xs ${
                              projectNotice.type === "error"
                                ? "text-red-300"
                                : "text-[#35E6FF]"
                            }`}
                          >
                            {projectNotice.text}
                          </span>
                        )}
                      </div>

                      {projects.length === 0 ? (
                        <p className="text-xs text-[#94A3B8]">No projects published yet.</p>
                      ) : (
                        <>
                          {/* Project Selector Pills */}
                          <div className="flex flex-wrap gap-2">
                            {projects.map((p) => {
                              const active = selectedProject?.id === p.id;
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => setSelectedProjectId(p.id)}
                                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                                    active
                                      ? "border-[#00D9FF] bg-[#0B1930] text-[#35E6FF]"
                                      : "border-[#14283D] bg-[#071525] text-[#C7D2DE] hover:border-[#00D9FF]/40"
                                  }`}
                                >
                                  {p.title} ({p.progress}%)
                                </button>
                              );
                            })}
                          </div>

                          {selectedProject && (
                            <div className="rounded-xl border border-[#14283D] bg-[#071525] p-4 text-xs space-y-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <p className="font-bold text-sm text-[#F7F9FC]">
                                    {selectedProject.title}
                                  </p>
                                  <p className="text-[#C7D2DE]">
                                    {selectedProject.serviceCategory} · Lead:{" "}
                                    {selectedProject.leadName}
                                  </p>
                                </div>
                                <select
                                  value={selectedProject.status}
                                  disabled={savingProject}
                                  onChange={(e) =>
                                    void handleBumpProgress(
                                      selectedProject,
                                      selectedProject.progress,
                                      e.target.value as AdminProjectRecord["status"]
                                    )
                                  }
                                  className="h-8 rounded border border-[#14283D] bg-[#0B1930] px-2 text-xs text-[#35E6FF]"
                                >
                                  <option value="onboarding">ONBOARDING</option>
                                  <option value="in_progress">IN PROGRESS</option>
                                  <option value="review">REVIEW</option>
                                  <option value="completed">COMPLETED</option>
                                </select>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {[20, 40, 60, 80, 100].map((pct) => (
                                  <button
                                    key={pct}
                                    type="button"
                                    disabled={savingProject}
                                    onClick={() => void handleBumpProgress(selectedProject, pct)}
                                    className={`rounded border px-2.5 py-1 font-mono text-xs transition cursor-pointer ${
                                      selectedProject.progress === pct
                                        ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525] font-bold"
                                        : "border-[#14283D] bg-[#0B1930] text-[#C7D2DE] hover:border-[#00D9FF]"
                                    }`}
                                  >
                                    {pct}%
                                  </button>
                                ))}
                              </div>

                              {/* Milestones Control */}
                              <div className="border-t border-[#14283D] pt-3 space-y-2">
                                <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D9FF]">
                                  Milestones ({selectedProject.milestones.length})
                                </p>
                                {selectedProject.milestones.map((ms) => (
                                  <div
                                    key={ms.id}
                                    className="flex flex-wrap items-center justify-between gap-2 rounded bg-[#0B1930] px-2.5 py-2"
                                  >
                                    <span className="font-medium text-[#F7F9FC]">{ms.title}</span>
                                    <select
                                      value={ms.status}
                                      disabled={savingProject}
                                      onChange={(e) =>
                                        void handleToggleMilestone(
                                          selectedProject,
                                          ms.id,
                                          e.target.value as
                                            | "planned"
                                            | "in_progress"
                                            | "completed"
                                        )
                                      }
                                      className="h-7 rounded border border-[#14283D] bg-[#071525] px-2 font-mono text-[11px] text-[#35E6FF]"
                                    >
                                      <option value="planned">PLANNED</option>
                                      <option value="in_progress">IN PROGRESS</option>
                                      <option value="completed">COMPLETED</option>
                                    </select>
                                  </div>
                                ))}
                                <form noValidate onSubmit={handleAddProjectMilestone} className="flex flex-wrap gap-2 pt-1">
                                  <input
                                    type="text"
                                    value={msTitleDraft}
                                    onChange={(e) => setMsTitleDraft(e.target.value)}
                                    placeholder="New milestone title..."
                                    className="h-8 flex-1 min-w-[140px] rounded border border-[#14283D] bg-[#0B1930] px-2.5 text-xs text-white"
                                  />
                                  <input
                                    type="date"
                                    value={msDueDraft}
                                    onChange={(e) => setMsDueDraft(e.target.value)}
                                    className="h-8 rounded border border-[#14283D] bg-[#0B1930] px-2 text-xs text-white"
                                  />
                                  <button
                                    type="submit"
                                    disabled={savingProject}
                                    className="inline-flex h-8 items-center gap-1 rounded bg-[#00D9FF] px-2.5 text-xs font-bold text-[#071525]"
                                  >
                                    <Plus className="h-3.5 w-3.5" /> Add
                                  </button>
                                </form>
                              </div>

                              {/* Shared Documents Control */}
                              <div className="border-t border-[#14283D] pt-3 space-y-2">
                                <p className="font-mono text-[11px] uppercase tracking-wider text-[#35E6FF]">
                                  Shared Project Documents ({selectedProject.documents.length})
                                </p>
                                {selectedProject.documents.map((doc) => (
                                  <div
                                    key={doc.id}
                                    className="flex items-center justify-between gap-2 rounded bg-[#0B1930] px-2.5 py-2"
                                  >
                                    <a
                                      href={doc.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 text-[#F7F9FC] hover:text-[#35E6FF] truncate"
                                    >
                                      <FileText className="h-3.5 w-3.5 text-[#00D9FF] shrink-0" />
                                      <span className="truncate">{doc.title}</span>
                                      <span className="font-mono text-[10px] uppercase text-[#94A3B8]">
                                        ({doc.type})
                                      </span>
                                      <ExternalLink className="h-3 w-3 shrink-0" />
                                    </a>
                                    <button
                                      type="button"
                                      disabled={savingProject}
                                      onClick={() =>
                                        void handleRemoveProjectDocument(selectedProject, doc.id)
                                      }
                                      aria-label={`Remove ${doc.title}`}
                                      className="text-[#94A3B8] hover:text-red-300 cursor-pointer"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                ))}
                                <form noValidate onSubmit={handleAddProjectDocument} className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
                                  <input
                                    type="text"
                                    value={docTitleDraft}
                                    onChange={(e) => setDocTitleDraft(e.target.value)}
                                    placeholder="Document title..."
                                    className="h-8 rounded border border-[#14283D] bg-[#0B1930] px-2 text-xs text-white"
                                  />
                                  <select
                                    value={docTypeDraft}
                                    onChange={(e) =>
                                      setDocTypeDraft(
                                        e.target.value as
                                          | "proposal"
                                          | "architecture"
                                          | "invoice"
                                          | "deliverable"
                                      )
                                    }
                                    className="h-8 rounded border border-[#14283D] bg-[#0B1930] px-2 text-xs text-white"
                                  >
                                    <option value="deliverable">Deliverable</option>
                                    <option value="proposal">Proposal</option>
                                    <option value="architecture">Architecture</option>
                                    <option value="invoice">Invoice</option>
                                  </select>
                                  <input
                                    type="text"
                                    value={docUrlDraft}
                                    onChange={(e) => setDocUrlDraft(e.target.value)}
                                    placeholder="https://... or /..."
                                    className="h-8 rounded border border-[#14283D] bg-[#0B1930] px-2 text-xs text-white"
                                  />
                                  <button
                                    type="submit"
                                    disabled={savingProject}
                                    className="h-8 rounded bg-[#00D9FF] px-3 text-xs font-bold text-[#071525]"
                                  >
                                    Share Doc
                                  </button>
                                </form>
                              </div>

                              {/* Admin Timeline Publisher */}
                              <div className="border-t border-[#14283D] pt-3 space-y-2">
                                <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D9FF]">
                                  Project Communication Timeline ({(selectedProject.timeline || []).length})
                                </p>
                                <form noValidate onSubmit={handlePostAdminTimeline} className="flex flex-col gap-2 sm:flex-row">
                                  <input
                                    type="text"
                                    value={projTimelineDraft}
                                    onChange={(e) => {
                                      setProjTimelineDraft(e.target.value);
                                      if (projectNotice?.type === "error") {
                                        setProjectNotice(null);
                                      }
                                    }}
                                    placeholder="Publish sprint update to client timeline..."
                                    className="h-10 min-w-0 flex-1 rounded border border-[#14283D] bg-[#0B1930] px-2.5 text-xs text-white"
                                  />
                                  <button
                                    type="submit"
                                    disabled={savingProject}
                                    className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded bg-[#00D9FF] px-3 text-xs font-bold text-[#071525]"
                                  >
                                    <Send className="h-3 w-3" /> Post
                                  </button>
                                </form>
                                {(selectedProject.timeline || []).slice(0, 4).map((entry) => (
                                  <div
                                    key={entry.id}
                                    className="rounded bg-[#0B1930] px-2.5 py-1.5 text-[11px] text-[#C7D2DE]"
                                  >
                                    <span className="font-semibold text-[#35E6FF]">
                                      {entry.authorName}
                                    </span>{" "}
                                    · {entry.message}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div className="pts-glass-dark p-6">
                      <h3 className="pts-card-title flex items-center gap-2 text-[#F7F9FC]">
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
                                  onChange={(e) => {
                                    const nextVal = e.target.value;
                                    setTicketReplyMap((prev) => ({
                                      ...prev,
                                      [t.id]: nextVal,
                                    }));
                                    if (ticketReplyNoticeMap[t.id]) {
                                      setTicketReplyNoticeMap((prev) => {
                                        const next = { ...prev };
                                        delete next[t.id];
                                        return next;
                                      });
                                    }
                                  }}
                                  placeholder="Reply as PTS Support..."
                                  className="h-9 min-w-[160px] flex-1 rounded border border-[#14283D] bg-[#0B1930] px-2.5 text-xs text-[#F7F9FC]"
                                />
                                <button
                                  type="button"
                                  disabled={replyingTicketId === t.id}
                                  onClick={() => void handleReplyTicket(t.id, "in_progress")}
                                  className="min-h-[44px] sm:min-h-[36px] rounded bg-[#00D9FF] px-3 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF] disabled:opacity-50"
                                >
                                  {replyingTicketId === t.id ? "Sending..." : "Send"}
                                </button>
                                <button
                                  type="button"
                                  disabled={replyingTicketId === t.id}
                                  onClick={() => void handleReplyTicket(t.id, "resolved")}
                                  className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1 rounded border border-[#14283D] bg-[#0B1930] px-2.5 text-xs font-semibold text-[#35E6FF] hover:border-[#35E6FF] disabled:opacity-50"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Resolve
                                </button>
                              </div>
                              {ticketReplyNoticeMap[t.id] && (
                                <p
                                  role={
                                    ticketReplyNoticeMap[t.id].type === "error"
                                      ? "alert"
                                      : "status"
                                  }
                                  className={`mt-2 text-xs ${
                                    ticketReplyNoticeMap[t.id].type === "error"
                                      ? "text-red-300"
                                      : "text-[#35E6FF]"
                                  }`}
                                >
                                  {ticketReplyNoticeMap[t.id].text}
                                </p>
                              )}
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
                      <h2 className="pts-card-title text-[#F7F9FC]">
                        Executive Dispatch Subscribers
                      </h2>
                      <p className="text-xs text-[#C7D2DE]">
                        Deduplicated newsletter subscribers stored via Footer dispatch signup.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void handleExportCsv(
                          "/api/admin/newsletter/export",
                          `pts-subscribers-${new Date().toISOString().slice(0, 10)}.csv`,
                          setSubscriberNotice
                        )
                      }
                      className="pts-btn-secondary-dark text-xs"
                    >
                      <Download className="h-3.5 w-3.5 text-[#00D9FF]" />
                      <span>Export Subscribers CSV</span>
                    </button>
                  </div>

                  {subscriberNotice && (
                    <p
                      role={subscriberNotice.type === "error" ? "alert" : "status"}
                      className={`mt-4 rounded-lg border px-3 py-2 text-xs ${
                        subscriberNotice.type === "error"
                          ? "border-red-500/40 bg-red-950/40 text-red-200"
                          : "border-[#00D9FF]/40 bg-[#071525] text-[#35E6FF]"
                      }`}
                    >
                      {subscriberNotice.text}
                    </p>
                  )}

                  <div className="mt-5 divide-y divide-[#14283D]">
                    {subscribers.length === 0 ? (
                      <p className="py-8 text-center text-sm text-[#C7D2DE]">
                        No newsletter subscribers recorded yet.
                      </p>
                    ) : (
                      subscribers.map((sub) => (
                        <div
                          key={sub.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#F7F9FC]">{sub.email}</p>
                            <p className="font-mono text-xs text-[#C7D2DE]">
                              Source: {sub.source} ·{" "}
                              {new Date(sub.subscribedAt).toLocaleString("en-IN")}
                            </p>
                          </div>
                          <button
                            type="button"
                            disabled={deletingSubscriberId === sub.id}
                            onClick={() => void handleDeleteSubscriber(sub.id)}
                            className="min-h-[44px] sm:min-h-[36px] rounded border border-[#14283D] bg-[#071525] px-3 py-1 text-xs text-[#C7D2DE] transition hover:border-red-500/40 hover:text-red-300 disabled:opacity-50"
                          >
                            {deletingSubscriberId === sub.id ? "Removing..." : "Remove"}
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
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="pts-card-title text-[#F7F9FC]">
                        System Audit Log
                      </h2>
                      <p className="mt-1 text-xs text-[#C7D2DE]">
                        Chronological ledger of inbound form submissions, email delivery outcomes, CRM updates, CSV exports, and portal activity.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {(
                        [
                          { id: "all", label: `All Events (${auditLogs.length})` },
                          {
                            id: "email",
                            label: `Email Delivery (${
                              auditLogs.filter(
                                (l) =>
                                  l.action.startsWith("email_notification_") ||
                                  l.action.startsWith("email_customer_confirmation_")
                              ).length
                            })`,
                          },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAuditFilter(opt.id)}
                          className={`min-h-[44px] sm:min-h-0 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition cursor-pointer ${
                            auditFilter === opt.id
                              ? "bg-[#00D9FF] text-[#071525]"
                              : "border border-[#14283D] bg-[#071525] text-[#C7D2DE] hover:border-[#00D9FF]/50"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pts-table-wrap mt-5 divide-y divide-[#14283D]">
                    {(() => {
                      const visibleLogs =
                        auditFilter === "email"
                          ? auditLogs.filter(
                              (l) =>
                                l.action.startsWith("email_notification_") ||
                                l.action.startsWith("email_customer_confirmation_")
                            )
                          : auditLogs;
                      if (visibleLogs.length === 0) {
                        return (
                          <p className="py-8 text-center text-sm text-[#C7D2DE]">
                            {auditFilter === "email"
                              ? "No email delivery events recorded yet."
                              : "No audit events recorded yet."}
                          </p>
                        );
                      }
                      return visibleLogs.map((log) => {
                        const isEmailFailed =
                          log.action === "email_notification_failed" ||
                          log.action === "email_customer_confirmation_failed";
                        const isEmailSent =
                          log.action === "email_notification_sent" ||
                          log.action === "email_customer_confirmation_sent";
                        const isEmailSkipped =
                          log.action === "email_notification_skipped" ||
                          log.action === "email_customer_confirmation_skipped";
                        return (
                          <div
                            key={log.id}
                            className="flex flex-col gap-1 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div>
                              <span
                                className={`mr-2 font-mono text-xs font-semibold uppercase ${
                                  isEmailFailed
                                    ? "text-red-300"
                                    : isEmailSent
                                    ? "text-emerald-300"
                                    : isEmailSkipped
                                    ? "text-amber-300"
                                    : "text-[#00D9FF]"
                                }`}
                              >
                                [{log.targetType === "email" ? "EMAIL" : log.actorRole}]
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
                        );
                      });
                    })()}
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
