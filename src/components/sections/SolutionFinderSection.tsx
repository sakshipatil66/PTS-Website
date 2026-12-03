import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import BookingModal from "@/components/BookingModal";
import { submitLead } from "@/lib/submissions";
import { getWhatsAppUrl } from "@/components/WhatsAppButton";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

const BUSINESS_TYPES = [
  "Early-Stage Startup",
  "Growing SMB / D2C Brand",
  "Established Enterprise",
  "Real Estate / Hospitality / Service Practice",
];

const BUSINESS_STAGES = [
  "Idea & Structuring",
  "Launching Entity & Brand",
  "Modernizing Tech & Operations",
  "Scaling Revenue & Team",
];

const MAIN_CHALLENGES = [
  "Starting from scratch (Registration, Brand & Web)",
  "Replacing spreadsheets with CRM, ERP or Billing",
  "Increasing qualified customer enquiries & SEO",
  "Automating software portals & cloud reliability",
  "Hiring dependable tech or business talent",
];

const SERVICE_SELECTIONS = [
  "Company Registration",
  "Corporate Branding",
  "Website Development",
  "Custom Software / Portals",
  "PTS CRM / ERP / Billing",
  "Digital Marketing & SEO",
  "Recruitment & Hiring",
  "Cloud & Cybersecurity",
];

const MATURITY_LEVELS = [
  { label: "Manual / Spreadsheet Led", baseScore: 28 },
  { label: "Basic Website + Email", baseScore: 46 },
  { label: "Partial Tools (Siloed Apps)", baseScore: 62 },
  { label: "Structured Cloud Operations", baseScore: 78 },
];

const TIMELINE_OPTIONS = [
  "Flexible / Advisory First",
  "Immediate (2–4 Weeks)",
  "1–3 Months",
  "3–6 Months",
];

const BUDGET_RANGES = [
  "Prefer to discuss during consultation",
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹4,00,000",
  "₹4,00,000+",
];

interface RecommendedItem {
  title: string;
  category: "Service" | "Software Product";
  reason: string;
  href: string;
}

export default function SolutionFinderSection() {
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [stage, setStage] = useState(BUSINESS_STAGES[0]);
  const [maturityIndex, setMaturityIndex] = useState(1);
  const [challenge, setChallenge] = useState(MAIN_CHALLENGES[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website Development",
  ]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[0]);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "saved" | "fallback">(
    "idle"
  );
  const [bookingOpen, setBookingOpen] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((item) => item !== service)
          : prev
        : [...prev, service]
    );
  };

  const readinessSummary = useMemo(() => {
    const maturity = MATURITY_LEVELS[maturityIndex] || MATURITY_LEVELS[0];
    const stageBonus =
      stage === BUSINESS_STAGES[3]
        ? 10
        : stage === BUSINESS_STAGES[2]
        ? 6
        : stage === BUSINESS_STAGES[1]
        ? 3
        : 0;
    const score = Math.min(92, maturity.baseScore + stageBonus);
    const tier =
      score >= 75
        ? "Optimization & Scale Ready"
        : score >= 52
        ? "Systems Integration Phase"
        : "Foundation & Core Digitization";
    return { score, tier, currentLevel: maturity.label };
  }, [maturityIndex, stage]);

  const recommendations = useMemo<RecommendedItem[]>(() => {
    const map = new Map<string, RecommendedItem>();

    const addRec = (item: RecommendedItem) => {
      if (!map.has(item.href)) {
        map.set(item.href, item);
      }
    };

    if (
      selectedServices.includes("Company Registration") ||
      stage === BUSINESS_STAGES[0] ||
      challenge.includes("Starting from scratch")
    ) {
      addRec({
        title: "Company Registration & Compliance",
        category: "Service",
        reason: "Establish your legal structure cleanly before scaling.",
        href: "/business/company-registration",
      });
    }

    if (
      selectedServices.includes("Corporate Branding") ||
      stage === BUSINESS_STAGES[1] ||
      challenge.includes("Starting from scratch")
    ) {
      addRec({
        title: "Corporate Branding & Identity",
        category: "Service",
        reason: "Unified logos, pitch collateral, and visual guidelines.",
        href: "/business/branding",
      });
    }

    if (
      selectedServices.includes("Website Development") ||
      businessType.includes("Real Estate")
    ) {
      addRec({
        title: "Website & Portal Engineering",
        category: "Service",
        reason: "High-trust responsive websites built to convert enquiries.",
        href: "/business/website-development",
      });
    }

    if (
      selectedServices.includes("PTS CRM / ERP / Billing") ||
      challenge.includes("CRM, ERP or Billing")
    ) {
      addRec({
        title: "Customer Relationship Management (CRM)",
        category: "Software Product",
        reason: "Centralize incoming leads and sales team follow-ups.",
        href: "/products/crm",
      });
      if (
        businessType.includes("Enterprise") ||
        businessType.includes("SMB")
      ) {
        addRec({
          title: "Enterprise Resource Planning (ERP)",
          category: "Software Product",
          reason: "Connect warehouse inventory, procurement, and ledgers.",
          href: "/products/erp",
        });
      }
      addRec({
        title: "Billing & Invoice System (BIS)",
        category: "Software Product",
        reason: "Automate GST invoicing and online payment reconciliation.",
        href: "/products/billing",
      });
    }

    if (
      selectedServices.includes("Custom Software / Portals") ||
      challenge.includes("Automating software portals")
    ) {
      addRec({
        title: "Custom Software Engineering",
        category: "Service",
        reason: "Modular web applications and custom workflow portals.",
        href: "/business/software-development",
      });
    }

    if (
      selectedServices.includes("Digital Marketing & SEO") ||
      stage === BUSINESS_STAGES[3] ||
      challenge.includes("Increasing qualified")
    ) {
      addRec({
        title: "Digital Marketing & SEO Growth",
        category: "Service",
        reason: "Search optimization and conversion-tracked ad campaigns.",
        href: "/business/digital-marketing",
      });
    }

    if (
      selectedServices.includes("Recruitment & Hiring") ||
      challenge.includes("Hiring dependable")
    ) {
      addRec({
        title: "Recruitment & Hiring Support",
        category: "Service",
        reason: "Structured sourcing and screening for growing teams.",
        href: "/business/support-hiring",
      });
    }

    if (selectedServices.includes("Cloud & Cybersecurity")) {
      addRec({
        title: "Cloud Infrastructure & Security Audit",
        category: "Service",
        reason: "Resilient cloud deployment and OWASP QA validation.",
        href: "/it/cloud",
      });
    }

    if (map.size === 0) {
      addRec({
        title: "360° Business & Technology Consultation",
        category: "Service",
        reason: "Custom discovery workshop with PTS Pune architects.",
        href: "/services",
      });
    }

    return Array.from(map.values()).slice(0, 4);
  }, [businessType, stage, challenge, selectedServices]);

  const handleReset = () => {
    setBusinessType(BUSINESS_TYPES[0]);
    setStage(BUSINESS_STAGES[0]);
    setMaturityIndex(1);
    setChallenge(MAIN_CHALLENGES[0]);
    setSelectedServices(["Website Development"]);
    setTimeline(TIMELINE_OPTIONS[0]);
    setBudget(BUDGET_RANGES[0]);
    setSubmitState("idle");
    setErrorMsg(null);
  };

  const primaryService =
    selectedServices[0] || recommendations[0]?.title || "Website Development";

  const summaryText = `Business Type: ${businessType}\nStage: ${stage}\nCurrent Digital Maturity: ${readinessSummary.currentLevel} (Indicative Readiness Index: ${readinessSummary.score}/100 - ${readinessSummary.tier})\nChallenge: ${challenge}\nExpected Timeline: ${timeline}\nServices: ${selectedServices.join(
    ", "
  )}\nIndicative Budget: ${budget}\nRecommended Tracks: ${recommendations
    .map((r) => r.title)
    .join(", ")}`;

  const handleSubmitPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter your name to send this readiness report.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid work email address.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      const result = await submitLead({
        type: "readiness_assessment",
        name: trimmedName,
        email: trimmedEmail,
        phone: contactPhone.trim(),
        service: selectedServices.join(", "),
        budgetRange: budget,
        message: summaryText,
        source: "digital_readiness_experience",
        meta: {
          businessType,
          stage,
          maturityLevel: readinessSummary.currentLevel,
          indicativeScore: readinessSummary.score,
          readinessTier: readinessSummary.tier,
          challenge,
          timeline,
          recommendedTitles: recommendations.map((r) => r.title).join(" | "),
        },
      });

      if (result.saved) {
        setSubmitState("saved");
      } else {
        setSubmitState("fallback");
      }
    } catch {
      setSubmitState("fallback");
    } finally {
      setSubmitting(false);
    }
  };

  const directMailto = `mailto:Pawartechnologyservices@gmail.com?subject=${encodeURIComponent(
    `[PTS Digital Readiness Assessment] ${businessType}`
  )}&body=${encodeURIComponent(
    `Name: ${contactName}\nEmail: ${contactEmail}\nPhone: ${contactPhone}\n\n${summaryText}`
  )}`;

  return (
    <section
      id="solution-finder"
      className="bg-charcoal-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25" />
      <AmbientCyanField />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="05C"
          label="Digital Readiness Experience"
          theme="dark"
          rightLabel="Interactive Assessment & Solution Finder"
        />

        <SectionHeader
          eyebrow="Digital Readiness & Solution Finder"
          title="Assess Readiness & Map Your"
          editorialAccent="PTS Roadmap."
          description="Evaluate your current operational maturity and identify tailored PTS consulting services and software systems in seconds."
          theme="dark"
          rightSlot={
            <button
              type="button"
              onClick={handleReset}
              className="pts-btn-secondary-dark text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#00D9FF]" />
              <span>Reset Assessment</span>
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Assessment & Solution Controls */}
          <RevealBlock
            direction="left"
            className="pts-glass-dark relative space-y-6 overflow-hidden p-6 sm:p-8 lg:col-span-7"
          >
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-px opacity-75" />
            <ArchitecturalCorners theme="dark" />

            {/* 1. Business Type */}
            <div>
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                01 · Business Profile
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BUSINESS_TYPES.map((item) => {
                  const active = businessType === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBusinessType(item)}
                      className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "border-[#00D9FF]/80 bg-[#0B1930] text-[#35E6FF] shadow-[0_8px_24px_rgba(4,10,19,0.5)]"
                          : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Current Stage & Maturity */}
            <div className="grid grid-cols-1 gap-5 border-t border-[#14283D] pt-6 sm:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  02 · Growth Stage
                </p>
                <div className="space-y-2">
                  {BUSINESS_STAGES.map((item) => {
                    const active = stage === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStage(item)}
                        className={`flex min-h-[42px] w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? "border-[#00D9FF]/80 bg-[#0B1930] text-[#35E6FF]"
                            : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                        }`}
                      >
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  03 · Current Digital Maturity
                </p>
                <div className="space-y-2">
                  {MATURITY_LEVELS.map((m, idx) => {
                    const active = maturityIndex === idx;
                    return (
                      <button
                        key={m.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMaturityIndex(idx)}
                        className={`flex min-h-[42px] w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? "border-[#00D9FF]/80 bg-[#0B1930] text-[#35E6FF]"
                            : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                        }`}
                      >
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Main Challenge */}
            <div className="border-t border-[#14283D] pt-6">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                04 · Primary Operational Bottleneck
              </p>
              <div className="space-y-2">
                {MAIN_CHALLENGES.map((item) => {
                  const active = challenge === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setChallenge(item)}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? "border-[#00D9FF]/80 bg-[#0B1930] text-white"
                          : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                      }`}
                    >
                      <span>{item}</span>
                      {active && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Required Services (Multi-Select) */}
            <div className="border-t border-[#14283D] pt-6">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                05 · Priority Capabilities (Multi-Select)
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICE_SELECTIONS.map((srv) => {
                  const active = selectedServices.includes(srv);
                  return (
                    <button
                      key={srv}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(srv)}
                      className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                          : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#00D9FF]/60"
                      }`}
                    >
                      {srv}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Expected Timeline + Indicative Budget Range */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#14283D] pt-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="finder-timeline"
                  className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]"
                >
                  06 · Expected Timeline
                </label>
                <select
                  id="finder-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="pts-input-dark"
                >
                  {TIMELINE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="finder-budget"
                  className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]"
                >
                  07 · Investment Range (Optional)
                </label>
                <select
                  id="finder-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="pts-input-dark"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </RevealBlock>

          {/* Right: Indicative Readiness Index + Recommendations + Lead Submission */}
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-5">
            <SpotlightFrame
              theme="dark"
              className="pts-glass-dark relative flex flex-col justify-between space-y-6 overflow-hidden p-6 sm:p-8"
            >
              <ArchitecturalCorners theme="dark" />
              <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#14283D] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#00D9FF]/40 bg-[#040A13] text-[#00D9FF]">
                      <Compass className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        Indicative Readiness Profile
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">
                        {readinessSummary.tier}
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-2xl font-extrabold text-[#35E6FF] tabular-nums">
                      {readinessSummary.score}
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      /100
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#040A13]">
                    <div
                      style={{ width: `${readinessSummary.score}%` }}
                      className="h-full bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF] transition-all duration-500"
                    />
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-[#94A3B8]">
                    Indicative planning score based on self-selected stage &amp;
                    digital maturity — not a certified technical audit.
                  </p>
                </div>

                {/* Recommended Solutions */}
                <div className="mt-5 space-y-3">
                  {recommendations.map((rec) => (
                    <Link
                      key={rec.href}
                      to={rec.href}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-[#14283D] bg-[#040A13]/90 p-3.5 transition-colors hover:border-[#00D9FF]"
                    >
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                          {rec.category}
                        </span>
                        <h4 className="mt-0.5 font-display text-sm font-bold text-white group-hover:text-[#35E6FF]">
                          {rec.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#C5D0DC]">
                          {rec.reason}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#00D9FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Submit Readiness Report Form */}
              <div className="border-t border-[#14283D] pt-6">
                {submitState !== "idle" ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[#00D9FF]/45 bg-[#040A13] p-4 text-white">
                      <div className="flex items-start gap-2.5">
                        {submitState === "saved" ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C5D0DC]" />
                        )}
                        <div>
                          <p className="text-sm font-bold">
                            {submitState === "saved"
                              ? "Readiness Brief Recorded"
                              : "Send Directly to Our Team"}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#C5D0DC]">
                            {submitState === "saved"
                              ? `Thank you, ${contactName}. Our Pune advisory team received your Digital Readiness profile and will reach out to ${contactEmail}.`
                              : "Send your readiness summary instantly via Email or WhatsApp below."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {submitState === "fallback" && (
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <a
                          href={directMailto}
                          className="pts-btn-primary text-xs"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Send via Email</span>
                        </a>
                        <a
                          href={getWhatsAppUrl(
                            `Hello PTS Team, here is my Digital Readiness summary:\n${summaryText}\nName: ${contactName} (${contactEmail})`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pts-btn-secondary-dark text-xs"
                        >
                          <MessageCircle className="h-4 w-4 text-[#00D9FF]" />
                          <span>WhatsApp Brief</span>
                        </a>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSubmitState("idle")}
                      className="w-full rounded-lg border border-[#1E3A5F] bg-[#040A13] py-2.5 text-xs font-semibold text-[#C5D0DC] hover:border-[#00D9FF] hover:text-white"
                    >
                      Modify or Submit Again
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitPlan} className="space-y-3.5">
                    <p className="font-display text-sm font-bold text-[#35E6FF]">
                      Request Advisory Review for This Profile
                    </p>

                    {errorMsg && (
                      <p className="rounded-lg border border-red-500/40 bg-red-950/35 px-3 py-2 text-xs text-red-200">
                        {errorMsg}
                      </p>
                    )}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        aria-label="Your Name"
                        placeholder="Full Name *"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                        className="pts-input-dark"
                      />
                      <input
                        type="email"
                        aria-label="Work Email"
                        placeholder="Work Email *"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                        className="pts-input-dark"
                      />
                    </div>

                    <input
                      type="tel"
                      aria-label="Phone or WhatsApp Number"
                      placeholder="Phone / WhatsApp (Optional)"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="pts-input-dark"
                    />

                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="pts-btn-cyan flex-1 text-xs disabled:opacity-50"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>
                          {submitting ? "Sending..." : "Save Readiness Report"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-secondary-dark text-xs"
                      >
                        <CalendarCheck className="h-3.5 w-3.5 text-[#00D9FF]" />
                        <span>Schedule Call</span>
                      </button>
                      <Link
                        to={`/contact?service=${encodeURIComponent(
                          primaryService
                        )}&budget=${encodeURIComponent(
                          budget
                        )}&timeline=${encodeURIComponent(timeline)}`}
                        className="pts-btn-secondary-dark text-xs"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#00D9FF]" />
                      </Link>
                    </div>
                  </form>
                )}
              </div>
            </SpotlightFrame>
          </RevealBlock>
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService={primaryService}
        defaultBudget={budget}
        defaultMessage={summaryText}
      />
    </section>
  );
}

