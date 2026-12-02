import { useMemo, useState } from "react";
import { ArrowRight, Calculator, Check, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "./WhatsAppButton";

interface ScopeOption {
  id: string;
  label: string;
  serviceMap: string;
  baseInr: number;
  maxInr: number;
  weeks: string;
  summary: string;
  modules: { id: string; label: string; addMin: number; addMax: number }[];
}

const SCOPE_CATEGORIES: ScopeOption[] = [
  {
    id: "website",
    label: "Website / E-Commerce",
    serviceMap: "Website Development",
    baseInr: 25000,
    maxInr: 45000,
    weeks: "2–4 weeks",
    summary: "Responsive custom corporate web platform or storefront.",
    modules: [
      { id: "uiux", label: "Custom UI/UX Design System", addMin: 10000, addMax: 18000 },
      { id: "ecom", label: "Catalog & Online Payment Gateway", addMin: 18000, addMax: 32000 },
      { id: "seo", label: "Technical SEO & Schema Setup", addMin: 8000, addMax: 15000 },
      { id: "cms", label: "Admin Content / Blog Manager", addMin: 10000, addMax: 18000 },
    ],
  },
  {
    id: "software",
    label: "Custom Software / CRM / ERP",
    serviceMap: "Software Development",
    baseInr: 65000,
    maxInr: 120000,
    weeks: "4–8 weeks",
    summary: "Tailored business automation, portals, CRM, ERP, or billing.",
    modules: [
      { id: "roles", label: "Multi-Role Dashboards & Access Control", addMin: 15000, addMax: 25000 },
      { id: "billing", label: "GST Invoicing & Payment Reconciliation", addMin: 18000, addMax: 30000 },
      { id: "api", label: "Third-Party API & WhatsApp Alerts", addMin: 12000, addMax: 22000 },
      { id: "cloud", label: "Cloud Hosting & Automated Backups", addMin: 10000, addMax: 18000 },
    ],
  },
  {
    id: "branding",
    label: "Brand Identity & Assets",
    serviceMap: "Branding Solutions",
    baseInr: 18000,
    maxInr: 35000,
    weeks: "1–3 weeks",
    summary: "Cohesive logo suite, visual language, and print/digital collateral.",
    modules: [
      { id: "logo", label: "Logo System & Brand Guidelines", addMin: 8000, addMax: 15000 },
      { id: "profile", label: "Corporate Profile & Pitch Deck", addMin: 10000, addMax: 18000 },
      { id: "stationery", label: "Letterheads, IDs & Invoice Kit", addMin: 6000, addMax: 10000 },
      { id: "social", label: "Social Media Launch Templates", addMin: 7000, addMax: 12000 },
    ],
  },
  {
    id: "marketing",
    label: "Digital Growth Retainer",
    serviceMap: "Digital Marketing",
    baseInr: 20000,
    maxInr: 40000,
    weeks: "Monthly cycle",
    summary: "Search optimization, paid acquisition campaigns, and reporting.",
    modules: [
      { id: "gads", label: "Google Search & Lead Ads", addMin: 8000, addMax: 15000 },
      { id: "meta", label: "Meta Ads & Creative Testing", addMin: 8000, addMax: 14000 },
      { id: "local", label: "Local SEO & Google Business Profile", addMin: 6000, addMax: 10000 },
      { id: "analytics", label: "Lead Attribution & Reporting", addMin: 5000, addMax: 9000 },
    ],
  },
  {
    id: "startup",
    label: "Startup Incorporation & Launch",
    serviceMap: "Company Registration",
    baseInr: 15000,
    maxInr: 30000,
    weeks: "2–4 weeks",
    summary: "Company registration combined with foundational web & brand setup.",
    modules: [
      { id: "inc", label: "Pvt Ltd / LLP Statutory Filing", addMin: 8000, addMax: 15000 },
      { id: "webstarter", label: "Launch Website & Official Email", addMin: 15000, addMax: 25000 },
      { id: "brandkit", label: "Founder Brand Identity Kit", addMin: 10000, addMax: 16000 },
      { id: "hiring", label: "Initial Hiring & Role Support", addMin: 8000, addMax: 15000 },
    ],
  },
];

const TIMELINES = [
  { id: "standard", label: "Standard Pace", multiplier: 1 },
  { id: "accelerated", label: "Priority Delivery", multiplier: 1.18 },
];

export interface EstimatorPayload {
  service: string;
  budgetRange: string;
  summary: string;
}

interface ProjectCostEstimatorProps {
  onApplyToEnquiry?: (payload: EstimatorPayload) => void;
  variant?: "light" | "dark";
}

function formatINR(amount: number) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export default function ProjectCostEstimator({
  onApplyToEnquiry,
  variant = "light",
}: ProjectCostEstimatorProps) {
  const [categoryId, setCategoryId] = useState<string>("website");
  const [selectedModules, setSelectedModules] = useState<string[]>(["uiux", "seo"]);
  const [timelineId, setTimelineId] = useState<string>("standard");

  const activeCategory =
    SCOPE_CATEGORIES.find((c) => c.id === categoryId) ?? SCOPE_CATEGORIES[0];

  const handleCategoryChange = (id: string) => {
    setCategoryId(id);
    const nextCat = SCOPE_CATEGORIES.find((c) => c.id === id);
    setSelectedModules(nextCat ? [nextCat.modules[0].id] : []);
  };

  const toggleModule = (modId: string) => {
    setSelectedModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const estimate = useMemo(() => {
    const timeline = TIMELINES.find((t) => t.id === timelineId) ?? TIMELINES[0];
    let min = activeCategory.baseInr;
    let max = activeCategory.maxInr;
    const pickedLabels: string[] = [];

    for (const mod of activeCategory.modules) {
      if (selectedModules.includes(mod.id)) {
        min += mod.addMin;
        max += mod.addMax;
        pickedLabels.push(mod.label);
      }
    }

    min *= timeline.multiplier;
    max *= timeline.multiplier;

    return {
      min,
      max,
      rangeLabel: `${formatINR(min)} – ${formatINR(max)}`,
      timelineLabel: timeline.label,
      pickedLabels,
    };
  }, [activeCategory, selectedModules, timelineId]);

  const isDark = variant === "dark";

  const handleApply = () => {
    if (!onApplyToEnquiry) return;
    const modText =
      estimate.pickedLabels.length > 0
        ? estimate.pickedLabels.join(", ")
        : "Core baseline scope";
    onApplyToEnquiry({
      service: activeCategory.serviceMap,
      budgetRange: estimate.rangeLabel,
      summary: `Scope Estimate (${activeCategory.label} · ${estimate.timelineLabel}):\nIncluded modules: ${modText}\nIndicative range: ${estimate.rangeLabel}`,
    });
  };

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isDark
          ? "border-[#1E3A5F] bg-[#040A13] text-[#F7F9FC]"
          : "border-[#D5DEE8] bg-white text-[#07111F]"
      }`}
    >
      <div className="pts-hairline-cyan h-[2px] w-full" />
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-4">
          <div className="flex items-center gap-3">
            <span
              className={`grid h-10 w-10 place-items-center rounded-lg border ${
                isDark
                  ? "border-[#1E3A5F] bg-[#071525] text-[#35E6FF]"
                  : "border-[#1E3A5F] bg-[#071525] text-[#35E6FF]"
              }`}
            >
              <Calculator className="h-5 w-5" />
            </span>
            <div>
              <p
                className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${
                  isDark ? "text-[#00D9FF]" : "text-[#0077B6]"
                }`}
              >
                Interactive Scope Planner
              </p>
              <h3 className="font-display text-lg font-bold">
                Indicative Project Estimate
              </h3>
            </div>
          </div>
          <span
            className={`font-mono text-xs ${
              isDark ? "text-[#C7D2DE]" : "text-[#475569]"
            }`}
          >
            Est. {activeCategory.weeks}
          </span>
        </div>

        {/* Category Selection */}
        <div className="mb-5">
          <p
            className={`mb-2.5 text-xs font-semibold ${
              isDark ? "text-[#C7D2DE]" : "text-[#07111F]"
            }`}
          >
            1. Select Primary Practice
          </p>
          <div className="flex flex-wrap gap-2">
            {SCOPE_CATEGORIES.map((cat) => {
              const active = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? isDark
                        ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                        : "border-[#071525] bg-[#071525] text-[#35E6FF]"
                      : isDark
                      ? "border-[#14283D] bg-[#0B1930] text-[#C7D2DE] hover:border-[#00D9FF]/60"
                      : "border-[#D5DEE8] bg-[#FAFBFD] text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modules */}
        <div className="mb-5">
          <p
            className={`mb-2.5 text-xs font-semibold ${
              isDark ? "text-[#C7D2DE]" : "text-[#07111F]"
            }`}
          >
            2. Add Modules &amp; Deliverables
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {activeCategory.modules.map((mod) => {
              const checked = selectedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className={`flex items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    checked
                      ? isDark
                        ? "border-[#00D9FF]/75 bg-[#14283D] text-[#FFFFFF]"
                        : "border-[#0077B6] bg-[#FAFBFD] text-[#07111F]"
                      : isDark
                      ? "border-[#14283D] bg-[#0B1930] text-[#C7D2DE] hover:border-[#00D9FF]/45"
                      : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6]"
                  }`}
                >
                  <span className="font-medium">{mod.label}</span>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded border ${
                      checked
                        ? isDark
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                          : "border-[#0077B6] bg-[#0077B6] text-white"
                        : isDark
                        ? "border-[#1E3A5F] bg-[#071525]"
                        : "border-[#D5DEE8] bg-[#FAFBFD]"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Delivery Pace */}
        <div className="mb-6">
          <p
            className={`mb-2.5 text-xs font-semibold ${
              isDark ? "text-[#C7D2DE]" : "text-[#07111F]"
            }`}
          >
            3. Delivery Window
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {TIMELINES.map((tl) => {
              const active = tl.id === timelineId;
              return (
                <button
                  key={tl.id}
                  type="button"
                  onClick={() => setTimelineId(tl.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? isDark
                        ? "border-[#00D9FF] bg-[#14283D] text-[#35E6FF]"
                        : "border-[#071525] bg-[#071525] text-[#35E6FF]"
                      : isDark
                      ? "border-[#14283D] bg-[#0B1930] text-[#C7D2DE]"
                      : "border-[#D5DEE8] bg-[#FAFBFD] text-[#475569]"
                  }`}
                >
                  {tl.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Indicative Result Box — Deep Navy Dossier */}
        <div className="rounded-xl border border-[#1E3A5F] bg-[#071525] p-5 text-white">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                Indicative Investment Range
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                {estimate.rangeLabel}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {onApplyToEnquiry && (
                <button
                  type="button"
                  onClick={handleApply}
                  className="pts-btn-cyan !min-h-[40px] !px-4 !text-xs"
                >
                  <span>Prefill Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <a
                href={getWhatsAppUrl(
                  `Hello PTS, I used your Scope Estimator for ${activeCategory.label} (${estimate.rangeLabel}). Included: ${
                    estimate.pickedLabels.join(", ") || "Baseline"
                  }. I'd like to discuss a detailed proposal.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="pts-btn-secondary-dark !min-h-[40px] !px-4 !text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#35E6FF]" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          <p className="mt-3 border-t border-[#14283D] pt-3 text-xs leading-relaxed text-[#C5D0DC]">
            Indicative estimate only for initial budgeting; confirmed fixed-price
            proposals follow a technical discovery session. GST extra where applicable.
          </p>
        </div>
      </div>
    </div>
  );
}
