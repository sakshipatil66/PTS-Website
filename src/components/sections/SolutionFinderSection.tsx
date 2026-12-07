import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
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
import {
  handleTablistKeyDown,
  hasMinNameLength,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";
import { getWhatsAppUrl } from "@/components/WhatsAppButton";
import {
  AmbientCyanField,
  AnimatedCounterValue,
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
  const [wizardStep, setWizardStep] = useState<1 | 2>(1);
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

    return Array.from(map.values()).slice(0, 3);
  }, [businessType, stage, challenge, selectedServices]);

  const handleReset = () => {
    setWizardStep(1);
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
    const trimmedPhone = contactPhone.trim();
    if (!hasMinNameLength(trimmedName, 2)) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setErrorMsg("Please enter a valid work email address.");
      return;
    }
    if (trimmedPhone && !isValidPhone(trimmedPhone, 6)) {
      setErrorMsg("Please enter a valid phone number (6 to 15 digits).");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      const result = await submitLead({
        type: "readiness_assessment",
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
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
      } else if (
        result.statusCode &&
        result.statusCode >= 400 &&
        result.statusCode < 500
      ) {
        setErrorMsg(
          result.error || "Please check your contact details and try again."
        );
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
      className="bg-charcoal-atelier pts-section-tight relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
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
          description="Evaluate your operational maturity and map tailored PTS consulting services and software systems in two quick steps."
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

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 2-Step Guided Assessment Wizard */}
          <RevealBlock
            direction="left"
            className="pts-glass-dark relative flex flex-col justify-between overflow-hidden p-3.5 sm:p-4 lg:col-span-7"
          >
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-px opacity-75" />
            <ArchitecturalCorners theme="dark" />

            <div>
              {/* Wizard Step Toggle Header */}
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] pb-2">
                <div
                  role="tablist"
                  aria-label="Assessment steps"
                  onKeyDown={handleTablistKeyDown}
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-[#14283D] bg-[#040A13] p-1"
                >
                  {[
                    { id: 1 as const, label: "Step 1 · Profile & Bottleneck" },
                    { id: 2 as const, label: "Step 2 · Capabilities & Timeline" },
                  ].map((tab) => {
                    const active = wizardStep === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setWizardStep(tab.id)}
                        className={`relative min-h-[44px] sm:min-h-[34px] rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                          active
                            ? "text-[#071525]"
                            : "text-[#C5D0DC] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="finderWizardPill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-lg bg-[#00D9FF]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[11px] text-[#35E6FF]">
                  {wizardStep} / 2
                </span>
              </div>

              <AnimatePresence mode="wait">
                {wizardStep === 1 ? (
                  <motion.div
                    key="finder-step-1"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2"
                  >
                    {/* 01 Business Type */}
                    <div>
                      <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        01 · Business Profile
                      </p>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {BUSINESS_TYPES.map((item) => {
                          const active = businessType === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setBusinessType(item)}
                              className={`min-h-[44px] sm:min-h-[34px] rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                                active
                                  ? "border-[#00D9FF]/80 bg-[#0B1930] text-[#35E6FF]"
                                  : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 02 Stage & 03 Maturity */}
                    <div className="grid grid-cols-1 gap-2 border-t border-[#14283D] pt-2 sm:grid-cols-2">
                      <div>
                        <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                          02 · Growth Stage
                        </p>
                        <div className="space-y-1">
                          {BUSINESS_STAGES.map((item) => {
                            const active = stage === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setStage(item)}
                                className={`flex min-h-[44px] sm:min-h-[32px] w-full items-center justify-between rounded-lg border px-2.5 py-1 text-left text-xs font-semibold transition-colors ${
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
                        <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                          03 · Digital Maturity
                        </p>
                        <div className="space-y-1">
                          {MATURITY_LEVELS.map((m, idx) => {
                            const active = maturityIndex === idx;
                            return (
                              <button
                                key={m.label}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setMaturityIndex(idx)}
                                className={`flex min-h-[44px] sm:min-h-[32px] w-full items-center justify-between rounded-lg border px-2.5 py-1 text-left text-xs font-semibold transition-colors ${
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

                    {/* 04 Main Challenge */}
                    <div className="border-t border-[#14283D] pt-2">
                      <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        04 · Primary Bottleneck
                      </p>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {MAIN_CHALLENGES.map((item, idx) => {
                          const active = challenge === item;
                          const isLast = idx === MAIN_CHALLENGES.length - 1;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setChallenge(item)}
                              className={`flex min-h-[44px] sm:min-h-[32px] w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1 text-left text-xs font-medium transition-colors ${
                                isLast ? "sm:col-span-2" : ""
                              } ${
                                active
                                  ? "border-[#00D9FF]/80 bg-[#0B1930] text-white"
                                  : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                              }`}
                            >
                              <span className="line-clamp-1">{item}</span>
                              {active && (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="finder-step-2"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    {/* 05 Required Services */}
                    <div>
                      <p className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        05 · Priority Capabilities (Multi-Select)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SERVICE_SELECTIONS.map((srv) => {
                          const active = selectedServices.includes(srv);
                          return (
                            <button
                              key={srv}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleService(srv)}
                              className={`min-h-[44px] sm:min-h-[32px] rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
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

                    {/* 06 Timeline + 07 Budget */}
                    <div className="grid grid-cols-1 gap-2.5 border-t border-[#14283D] pt-2.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="finder-timeline"
                          className="mb-1 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]"
                        >
                          06 · Expected Timeline
                        </label>
                        <select
                          id="finder-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="pts-input-dark py-2"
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
                          className="mb-1 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]"
                        >
                          07 · Investment Range
                        </label>
                        <select
                          id="finder-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="pts-input-dark py-2"
                        >
                          {BUDGET_RANGES.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#14283D] bg-[#040A13]/80 p-2.5 text-xs leading-relaxed text-[#C5D0DC]">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                        Selected Summary
                      </p>
                      <p className="mt-0.5">
                        {businessType} · {stage} · Readiness Index{" "}
                        <span className="font-semibold text-white">
                          {readinessSummary.score}/100
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Prev/Next Step Bar */}
            <div className="mt-2.5 flex items-center justify-between border-t border-[#14283D] pt-2.5">
              {wizardStep === 2 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep(1)}
                  className="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3 py-1 text-xs font-semibold text-[#C5D0DC] hover:border-[#00D9FF] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Profile</span>
                </button>
              ) : (
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Next: Choose priority capabilities &amp; target timeline
                </span>
              )}

              {wizardStep === 1 && (
                <button
                  type="button"
                  onClick={() => setWizardStep(2)}
                  className="pts-btn-cyan min-h-[44px] sm:min-h-[34px] px-3.5 py-1 text-xs"
                >
                  <span>Capabilities &amp; Timeline</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </RevealBlock>

          {/* Right: Indicative Readiness Index + Recommendations + Lead Submission */}
          <RevealBlock direction="right" delay={0.08} className="lg:col-span-5">
            <SpotlightFrame
              theme="dark"
              className="pts-glass-dark relative flex h-full flex-col justify-between space-y-2 overflow-hidden p-3.5"
            >
              <ArchitecturalCorners theme="dark" />
              <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#14283D] pb-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className="grid h-7 w-7 place-items-center rounded-lg border border-[#00D9FF]/40 bg-[#040A13] text-[#00D9FF]">
                      <Compass className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                        Indicative Readiness Profile
                      </p>
                      <motion.h3
                        key={readinessSummary.tier}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pts-card-title text-white"
                      >
                        {readinessSummary.tier}
                      </motion.h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-xl font-extrabold text-[#35E6FF] tabular-nums">
                      <AnimatedCounterValue
                        value={String(readinessSummary.score)}
                      />
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      /100
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-1.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#040A13]">
                    <motion.div
                      initial={false}
                      animate={{ width: `${readinessSummary.score}%` }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
                    />
                  </div>
                </div>

                {/* Recommended Solutions (Top 3 compact cards) */}
                <div className="mt-2 space-y-1">
                  {recommendations.map((rec, idx) => (
                    <motion.div
                      key={rec.href}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.05 }}
                    >
                      <Link
                        to={rec.href}
                        className="group flex items-start justify-between gap-2 rounded-lg border border-[#14283D] bg-[#040A13]/90 px-2.5 py-1 transition-colors hover:border-[#00D9FF]"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                            {rec.category}
                          </span>
                          <p className="truncate font-display text-xs font-bold text-white group-hover:text-[#35E6FF] sm:text-sm">
                            {rec.title}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Submit Readiness Report Form */}
              <div className="border-t border-[#14283D] pt-2">
                {submitState !== "idle" ? (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#00D9FF]/45 bg-[#040A13] p-3.5 text-white">
                      <div className="flex items-start gap-2.5">
                        {submitState === "saved" ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C5D0DC]" />
                        )}
                        <div>
                          <p className="text-xs font-bold sm:text-sm">
                            {submitState === "saved"
                              ? "Readiness Brief Recorded"
                              : "Send Directly to Our Team"}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#C5D0DC]">
                            {submitState === "saved"
                              ? `Thank you, ${contactName}. Our Pune advisory team will reach out to ${contactEmail}.`
                              : "Send your readiness summary instantly via Email or WhatsApp below."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {submitState === "fallback" && (
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={directMailto}
                          className="pts-btn-primary text-xs"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Email</span>
                        </a>
                        <a
                          href={getWhatsAppUrl(
                            `Hello PTS Team, here is my Digital Readiness summary:\n${summaryText}\nName: ${contactName} (${contactEmail})`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pts-btn-secondary-dark text-xs"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#00D9FF]" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSubmitState("idle")}
                      className="w-full rounded-lg border border-[#1E3A5F] bg-[#040A13] py-2 text-xs font-semibold text-[#C5D0DC] hover:border-[#00D9FF] hover:text-white"
                    >
                      Modify or Submit Again
                    </button>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleSubmitPlan} className="space-y-1.5">
                    <p className="font-display text-[11px] font-bold uppercase tracking-wider text-[#35E6FF]">
                      Request Advisory Review
                    </p>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="rounded-lg border border-red-500/40 bg-red-950/35 px-3 py-1.5 text-xs text-red-200"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      <input
                        type="text"
                        aria-label="Your Name"
                        placeholder="Full Name *"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                        className="pts-input-dark py-1.5 text-xs"
                      />
                      <input
                        type="email"
                        aria-label="Work Email"
                        placeholder="Work Email *"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                        className="pts-input-dark py-1.5 text-xs"
                      />
                    </div>

                    <input
                      type="tel"
                      aria-label="Phone or WhatsApp Number"
                      placeholder="Phone / WhatsApp (Optional)"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="pts-input-dark py-1.5 text-xs"
                    />

                    <div className="flex flex-wrap gap-2 pt-0.5">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="pts-btn-cyan min-h-[44px] sm:min-h-[36px] flex-1 py-1.5 text-xs disabled:opacity-50"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>
                          {submitting ? "Sending..." : "Save Report"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-secondary-dark min-h-[44px] sm:min-h-[36px] py-1.5 text-xs"
                      >
                        <CalendarCheck className="h-3.5 w-3.5 text-[#00D9FF]" />
                        <span>Schedule Call</span>
                      </button>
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
