import { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  Layers,
  Send,
} from "lucide-react";
import { submitLead } from "@/lib/submissions";
import {
  ArchitecturalCorners,
  RevealBlock,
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
  {
    id: "custom-mvp",
    label: "Full-Stack MVP Application",
    summary: "Tailored digital product built around your proprietary business logic.",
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
    if (!name.trim()) {
      setErrorMsg("Please enter your name to send this planned concept brief.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid work email address.");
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
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Configurator Controls */}
      <RevealBlock
        direction="left"
        className={`relative space-y-6 rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${
          isDark
            ? "border-[#14283D] bg-[#040A13] text-white"
            : "border-[#D5DEE8] bg-white text-[#07111F] shadow-sm"
        }`}
      >
        <ArchitecturalCorners theme={isDark ? "dark" : "light"} />

        {/* 1. Business Category */}
        <div>
          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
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
                  className={`min-h-[42px] rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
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

        {/* 2. Digital Product Type */}
        <div className="border-t border-[#14283D]/40 pt-5">
          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
            02 · Digital Product Type
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {PRODUCT_TYPES.map((prod) => {
              const active = productTypeId === prod.id;
              return (
                <button
                  key={prod.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProductTypeId(prod.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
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
                    className={`mt-1 block text-xs leading-relaxed ${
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

        {/* 3. Core Feature Modules */}
        <div className="border-t border-[#14283D]/40 pt-5">
          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
            03 · Core Functional Modules
          </p>
          <div className="flex flex-wrap gap-2">
            {CORE_MODULES.map((mod) => {
              const active = modules.includes(mod);
              return (
                <button
                  key={mod}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(mod, setModules, true)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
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

        {/* 4. Integrations & 5. Platforms */}
        <div className="grid grid-cols-1 gap-5 border-t border-[#14283D]/40 pt-5 sm:grid-cols-2">
          <div>
            <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
              04 · Connected Integrations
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
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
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
            <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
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
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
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
      </RevealBlock>

      {/* Right Live Planned Blueprint & Submission */}
      <RevealBlock direction="right" delay={0.08} className="lg:col-span-5">
        <SpotlightFrame
          theme="dark"
          className="relative space-y-5 rounded-2xl border border-[#14283D] bg-[#071525] p-6 text-white sm:p-7"
        >
          <ArchitecturalCorners theme="dark" />

          <div className="flex items-start justify-between gap-3 border-b border-[#14283D] pb-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#00D9FF]/40 bg-[#040A13] text-[#00D9FF]">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  Planned Concept Blueprint
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {selectedProduct.label}
                </h3>
              </div>
            </div>
          </div>

          {/* Transparent Planned-Scope Notice */}
          <p className="rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3.5 py-2.5 text-xs leading-relaxed text-[#C5D0DC]">
            <strong className="text-[#35E6FF]">Planning Preview Only:</strong>{" "}
            This interactive builder organizes your desired scope into a structured
            requirements brief for consultation—it is not a live deployed system.
          </p>

          <dl className="grid grid-cols-2 gap-3 rounded-xl border border-[#14283D] bg-[#040A13]/90 p-4 text-xs">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Domain
              </dt>
              <dd className="mt-0.5 font-semibold text-white">{category}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Release Tier
              </dt>
              <dd className="mt-0.5 font-semibold text-[#35E6FF]">
                {scopeComplexity}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Modules
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {modules.length} Core Capabilities
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Integrations
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {integrations.length} Selected
              </dd>
            </div>
          </dl>

          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
              Included Stack &amp; Surface Plan
            </p>
            <p className="text-xs leading-relaxed text-[#E2E8F0]">
              {modules.join(" · ")}
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-[#35E6FF]">
              Surfaces: {platforms.join(" · ")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="pts-btn-secondary-dark flex-1 text-xs"
            >
              {copied ? (
                <ClipboardCheck className="h-3.5 w-3.5 text-[#00D9FF]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#00D9FF]" />
              )}
              <span>{copied ? "Copied Brief" : "Copy Brief"}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBrief}
              className="pts-btn-secondary-dark flex-1 text-xs"
            >
              <Download className="h-3.5 w-3.5 text-[#00D9FF]" />
              <span>Download .txt</span>
            </button>
          </div>

          <div className="border-t border-[#14283D] pt-5">
            {submittedOk ? (
              <div className="rounded-xl border border-[#00D9FF]/50 bg-[#040A13] p-4 text-xs text-[#E2E8F0]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                  <div>
                    <p className="font-bold text-white">
                      Product Concept Brief Saved
                    </p>
                    <p className="mt-1 text-[#C5D0DC]">
                      Thank you, {name}. Our Pune architecture team received your{" "}
                      {selectedProduct.label} brief and will respond to {email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedOk(false)}
                      className="mt-2 font-mono text-xs font-semibold text-[#35E6FF] underline"
                    >
                      Configure another variation
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="font-display text-sm font-bold text-[#35E6FF]">
                  Send Concept Brief to PTS Engineers
                </p>
                {errorMsg && (
                  <p className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                    {errorMsg}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    aria-label="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="pts-input-dark"
                  />
                  <input
                    type="email"
                    placeholder="Work Email *"
                    aria-label="Your work email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pts-input-dark"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (Optional)"
                  aria-label="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pts-input-dark"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="pts-btn-cyan w-full text-xs disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitting
                      ? "Submitting Scope..."
                      : "Submit Concept Scope"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </SpotlightFrame>
      </RevealBlock>
    </div>
  );
}
