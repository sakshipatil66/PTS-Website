import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  Layers,
  Send,
} from "lucide-react";
import { submitLead } from "@/lib/submissions";
import { hasMinNameLength, isValidEmail, isValidPhone } from "@/lib/validation";
import {
  ArchitecturalCorners,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

const BUSINESS_CATEGORIES = [
  "Real Estate & Construction",
  "Manufacturing & B2B",
  "Commerce & Retail",
  "Education & Training",
  "Healthcare & Clinics",
  "Startup / SaaS Venture",
];

const PRODUCT_TYPES = [
  {
    id: "web-platform",
    label: "Custom Web Platform & Portal",
    summary: "Public brand storefront coupled with gated client workflows.",
  },
  {
    id: "crm-erp",
    label: "Enterprise CRM / ERP Workspace",
    summary: "Lead pipelines, vendor coordination, and operational dashboards.",
  },
  {
    id: "billing-suite",
    label: "GST Billing & Inventory Suite",
    summary: "Tax-ready invoicing, ledgers, stock sync, and financial exports.",
  },
  {
    id: "lms-academy",
    label: "LMS & Assessment Portal",
    summary: "Structured courses, cohorts, digital content, and progress tracking.",
  },
];

const CORE_MODULES = [
  "Role-Based Auth & Client Portal",
  "Lead Pipeline & Follow-Up Reminders",
  "GST Invoicing & Payment Ledger",
  "Smart Appointment Slot Booking",
  "Analytics Dashboard & CSV Exports",
  "Document Upload & Milestone Vault",
];

const INTEGRATIONS = [
  "UPI / Razorpay Gateway",
  "WhatsApp Business Alerts",
  "Transactional SMTP / Email",
  "Gemini AI Lead Triage",
  "Google Workspace / Calendar",
];

const PLATFORM_TARGETS = [
  "Responsive Web App",
  "Admin Operations Console",
  "Mobile-First Browser PWA",
  "Documented REST API",
];

export default function ProductConfigurator({
  theme = "dark",
}: {
  theme?: "dark" | "light";
}) {
  const isDark = theme === "dark";
  const [wizardStep, setWizardStep] = useState<1 | 2>(1);
  const [category, setCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [productTypeId, setProductTypeId] = useState(PRODUCT_TYPES[0].id);
  const [modules, setModules] = useState<string[]>([
    "Role-Based Auth & Client Portal",
    "Lead Pipeline & Follow-Up Reminders",
  ]);
  const [integrations, setIntegrations] = useState<string[]>([
    "WhatsApp Business Alerts",
    "Transactional SMTP / Email",
  ]);
  const [platforms, setPlatforms] = useState<string[]>([
    "Responsive Web App",
    "Admin Operations Console",
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedProduct =
    PRODUCT_TYPES.find((p) => p.id === productTypeId) || PRODUCT_TYPES[0];

  const toggleItem = (
    item: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    minOne = true
  ) => {
    setter((prev) => {
      if (prev.includes(item)) {
        if (minOne && prev.length <= 1) return prev;
        return prev.filter((x) => x !== item);
      }
      return [...prev, item];
    });
  };

  const scopeComplexity = useMemo(() => {
    const score =
      modules.length * 2 + integrations.length + platforms.length * 2;
    if (score >= 16) return "Multi-Phase Enterprise Release";
    if (score >= 10) return "Core Growth Platform Release";
    return "Focused Phase-1 Launch Scope";
  }, [modules.length, integrations.length, platforms.length]);

  const blueprintText = useMemo(() => {
    return [
      "PAWAR TECHNOLOGY SERVICES (PTS) — PLANNED PRODUCT SCOPE BRIEF",
      "Notice: Indicative planning blueprint (not a deployed production system or formal quote).",
      "------------------------------------------------------------------",
      `Business Domain: ${category}`,
      `Product Architecture: ${selectedProduct.label}`,
      `Release Tier: ${scopeComplexity}`,
      `Core Feature Modules (${modules.length}): ${modules.join(", ")}`,
      `Planned Integrations (${integrations.length}): ${
        integrations.length > 0 ? integrations.join(", ") : "Standard Web Stack"
      }`,
      `Target Platforms (${platforms.length}): ${platforms.join(", ")}`,
    ].join("\n");
  }, [
    category,
    selectedProduct.label,
    scopeComplexity,
    modules,
    integrations,
    platforms,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(blueprintText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadBrief = () => {
    const blob = new Blob([blueprintText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pts-planned-product-scope.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!hasMinNameLength(name, 2)) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid work email address.");
      return;
    }
    if (phone.trim() && !isValidPhone(phone, 6)) {
      setErrorMsg("Please enter a valid phone number (6 to 15 digits).");
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await submitLead({
        type: "product_configurator",
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: category,
        service: selectedProduct.label,
        message: blueprintText,
        source: "product_configurator",
        meta: {
          businessCategory: category,
          productType: selectedProduct.label,
          modulesCount: modules.length,
          integrationsCount: integrations.length,
          platforms: platforms.join(" | "),
          releaseTier: scopeComplexity,
        },
      });
      if (res.saved) {
        setSubmittedOk(true);
      } else {
        setErrorMsg(
          res.error || "Unable to save right now. You can download the brief above."
        );
      }
    } catch {
      setErrorMsg("Connection issue while submitting. Download your brief above anytime.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left Interactive Configurator Controls (Compact 2-Step Wizard) */}
      <div
        className={`relative flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-7 ${
          isDark
            ? "border-[#14283D] bg-[#040A13] text-white"
            : "border-[#D5DEE8] bg-white text-[#07111F] shadow-sm"
        }`}
      >
        <ArchitecturalCorners theme={isDark ? "dark" : "light"} />

        {/* Step Toggle Bar */}
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D]/20 pb-3.5">
            <div className="flex items-center gap-1.5 rounded-xl border border-[#14283D]/25 bg-[#071525]/5 p-1">
              {[
                { id: 1 as const, label: "Step 1 · Domain & Architecture" },
                { id: 2 as const, label: "Step 2 · Modules & Targets" },
              ].map((step) => {
                const active = wizardStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setWizardStep(step.id)}
                    className={`relative min-h-[44px] sm:min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      active
                        ? "text-[#35E6FF]"
                        : isDark
                        ? "text-[#94A3B8] hover:text-white"
                        : "text-[#475569] hover:text-[#07111F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="configWizardPill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#071525]"
                      />
                    )}
                    <span className="relative z-10">{step.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[#0077B6]">
              {wizardStep} / 2
            </span>
          </div>

          <AnimatePresence mode="wait">
            {wizardStep === 1 ? (
              <motion.div
                key="cfg-step-1"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* 01 Business Category */}
                <div>
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    01 · Business Domain
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {BUSINESS_CATEGORIES.map((item) => {
                      const active = category === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCategory(item)}
                          className={`min-h-[44px] sm:min-h-[40px] rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#00D9FF] bg-[#0B1930] text-[#35E6FF]"
                              : isDark
                              ? "border-[#14283D] bg-[#071525] text-[#C5D0DC] hover:border-[#3478F6]"
                              : "border-[#D5DEE8] bg-[#FAFBFD] text-[#334155] hover:border-[#0077B6]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02 Digital Product Type */}
                <div className="border-t border-[#14283D]/15 pt-4">
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    02 · Digital Product Type
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PRODUCT_TYPES.map((prod) => {
                      const active = productTypeId === prod.id;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setProductTypeId(prod.id)}
                          className={`rounded-xl border p-3 text-left transition-colors ${
                            active
                              ? "border-[#00D9FF] bg-[#0B1930] text-white"
                              : isDark
                              ? "border-[#14283D] bg-[#071525] text-[#C5D0DC] hover:border-[#3478F6]"
                              : "border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F] hover:border-[#0077B6]"
                          }`}
                        >
                          <span
                            className={`block text-xs font-bold ${
                              active
                                ? "text-[#35E6FF]"
                                : isDark
                                ? "text-white"
                                : "text-[#07111F]"
                            }`}
                          >
                            {prod.label}
                          </span>
                          <span
                            className={`mt-1 block text-xs leading-snug ${
                              active || isDark ? "text-[#94A3B8]" : "text-[#475569]"
                            }`}
                          >
                            {prod.summary}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="cfg-step-2"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* 03 Core Feature Modules */}
                <div>
                  <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    03 · Core Functional Modules
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {CORE_MODULES.map((mod) => {
                      const active = modules.includes(mod);
                      return (
                        <button
                          key={mod}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleItem(mod, setModules, true)}
                          className={`inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                              : isDark
                              ? "border-[#14283D] bg-[#071525] text-[#C5D0DC] hover:border-[#00D9FF]/60"
                              : "border-[#D5DEE8] bg-[#FAFBFD] text-[#334155] hover:border-[#0077B6]"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          <span>{mod}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 04 Integrations & 05 Platforms */}
                <div className="grid grid-cols-1 gap-4 border-t border-[#14283D]/15 pt-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                      04 · Integrations
                    </p>
                    <div className="space-y-1.5">
                      {INTEGRATIONS.map((intg) => {
                        const active = integrations.includes(intg);
                        return (
                          <button
                            key={intg}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleItem(intg, setIntegrations, false)}
                            className={`flex min-h-[44px] sm:min-h-0 w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                              active
                                ? "border-[#00D9FF] bg-[#0B1930] text-[#35E6FF]"
                                : isDark
                                ? "border-[#14283D] bg-[#071525] text-[#C5D0DC]"
                                : "border-[#D5DEE8] bg-[#FAFBFD] text-[#334155]"
                            }`}
                          >
                            <span>{intg}</span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                      05 · Delivery Surfaces
                    </p>
                    <div className="space-y-1.5">
                      {PLATFORM_TARGETS.map((plat) => {
                        const active = platforms.includes(plat);
                        return (
                          <button
                            key={plat}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleItem(plat, setPlatforms, true)}
                            className={`flex min-h-[44px] sm:min-h-0 w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                              active
                                ? "border-[#00D9FF] bg-[#0B1930] text-[#35E6FF]"
                                : isDark
                                ? "border-[#14283D] bg-[#071525] text-[#C5D0DC]"
                                : "border-[#D5DEE8] bg-[#FAFBFD] text-[#334155]"
                            }`}
                          >
                            <span>{plat}</span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Next / Back Controls */}
        <div className="mt-5 flex items-center justify-between border-t border-[#14283D]/15 pt-4">
          {wizardStep === 2 ? (
            <button
              type="button"
              onClick={() => setWizardStep(1)}
              className={`inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isDark
                  ? "border-[#1E3A5F] text-[#C5D0DC] hover:border-[#00D9FF]"
                  : "border-[#D5DEE8] text-[#07111F] hover:border-[#0077B6]"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Domain &amp; Type</span>
            </button>
          ) : (
            <span className="font-mono text-[11px] text-[#64748B]">
              Select domain &amp; architecture, then customize modules
            </span>
          )}

          {wizardStep === 1 && (
            <button
              type="button"
              onClick={() => setWizardStep(2)}
              className="pts-btn-primary min-h-[44px] sm:min-h-[38px] px-4 py-1.5 text-xs"
            >
              <span>Modules &amp; Targets</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Live Planned Blueprint & Submission */}
      <div className="lg:col-span-5">
        <SpotlightFrame
          theme="dark"
          className="relative space-y-4 rounded-2xl border border-[#14283D] bg-[#071525] p-5 text-white sm:p-6"
        >
          <ArchitecturalCorners theme="dark" />

          <div className="flex items-start justify-between gap-3 border-b border-[#14283D] pb-3.5">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg border border-[#00D9FF]/40 bg-[#040A13] text-[#00D9FF]">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  Planned Concept Blueprint
                </p>
                <h3 className="font-display text-base font-bold text-white sm:text-lg">
                  {selectedProduct.label}
                </h3>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#14283D] bg-[#040A13]/90 p-3.5 text-xs">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Domain
              </dt>
              <dd className="mt-0.5 truncate font-semibold text-white">{category}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Release Tier
              </dt>
              <dd className="mt-0.5 truncate font-semibold text-[#35E6FF]">
                {scopeComplexity}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Modules
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {modules.length} Core Capabilities
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Integrations
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {integrations.length} Selected
              </dd>
            </div>
          </dl>

          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
              Stack &amp; Surfaces ({platforms.length})
            </p>
            <p className="line-clamp-2 text-xs leading-relaxed text-[#E2E8F0]">
              {modules.join(" · ")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="pts-btn-secondary-dark min-h-[44px] sm:min-h-[38px] flex-1 py-1.5 text-xs"
            >
              {copied ? (
                <ClipboardCheck className="h-3.5 w-3.5 text-[#00D9FF]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#00D9FF]" />
              )}
              <span>{copied ? "Copied" : "Copy Brief"}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBrief}
              className="pts-btn-secondary-dark min-h-[44px] sm:min-h-[38px] flex-1 py-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5 text-[#00D9FF]" />
              <span>Download .txt</span>
            </button>
          </div>

          <div className="border-t border-[#14283D] pt-4">
            {submittedOk ? (
              <div className="rounded-xl border border-[#00D9FF]/50 bg-[#040A13] p-3.5 text-xs text-[#E2E8F0]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <div>
                    <p className="font-bold text-white">
                      Product Concept Brief Saved
                    </p>
                    <p className="mt-0.5 text-[#C5D0DC]">
                      Thank you, {name}. Our Pune team received your brief and will respond to {email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedOk(false)}
                      className="mt-1.5 font-mono text-xs font-semibold text-[#35E6FF] underline"
                    >
                      Configure another variation
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-2.5">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#35E6FF]">
                  Send Concept Brief to PTS Engineers
                </p>
                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-1.5 text-xs text-red-200"
                  >
                    {errorMsg}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    aria-label="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="pts-input-dark py-2 text-xs"
                  />
                  <input
                    type="email"
                    placeholder="Work Email *"
                    aria-label="Your work email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pts-input-dark py-2 text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    aria-label="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pts-input-dark py-2 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="pts-btn-cyan w-full py-2 text-xs disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {submitting ? "Submitting..." : "Submit Scope"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </SpotlightFrame>
      </div>
    </div>
  );
}
