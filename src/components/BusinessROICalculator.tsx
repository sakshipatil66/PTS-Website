import { useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Send,
  TrendingUp,
} from "lucide-react";
import { submitLead } from "../lib/submissions";
import { hasMinNameLength, isValidEmail, isValidPhone } from "../lib/validation";
import type { EstimatorPayload } from "./ProjectCostEstimator";

interface RoiProjectProfile {
  id: string;
  label: string;
  serviceMap: string;
  defaultInvestment: number;
  defaultHoursPerWeek: number;
  defaultHourlyCost: number;
  defaultEfficiencyPct: number;
  defaultMonthlyOpsSavings: number;
  summary: string;
}

const PROJECT_PROFILES: RoiProjectProfile[] = [
  {
    id: "crm",
    label: "CRM & Lead Automation",
    serviceMap: "CRM Solution",
    defaultInvestment: 95000,
    defaultHoursPerWeek: 18,
    defaultHourlyCost: 550,
    defaultEfficiencyPct: 45,
    defaultMonthlyOpsSavings: 8000,
    summary: "Automate follow-ups, pipeline stages, WhatsApp/email alerts, and lead attribution.",
  },
  {
    id: "erp",
    label: "ERP & Operations System",
    serviceMap: "ERP Solution",
    defaultInvestment: 185000,
    defaultHoursPerWeek: 28,
    defaultHourlyCost: 600,
    defaultEfficiencyPct: 50,
    defaultMonthlyOpsSavings: 15000,
    summary: "Unify inventory, multi-branch workflows, approvals, and live MIS reporting.",
  },
  {
    id: "billing",
    label: "GST Billing & Reconciliation",
    serviceMap: "Billing Software",
    defaultInvestment: 65000,
    defaultHoursPerWeek: 14,
    defaultHourlyCost: 500,
    defaultEfficiencyPct: 55,
    defaultMonthlyOpsSavings: 6000,
    summary: "Streamline GST invoicing, ledger sync, payment reminders, and audit exports.",
  },
  {
    id: "web",
    label: "Website / E-Commerce Platform",
    serviceMap: "Website Development",
    defaultInvestment: 75000,
    defaultHoursPerWeek: 12,
    defaultHourlyCost: 500,
    defaultEfficiencyPct: 40,
    defaultMonthlyOpsSavings: 10000,
    summary: "Replace manual order taking with self-serve catalog, checkout, and enquiry workflows.",
  },
  {
    id: "security",
    label: "Cybersecurity & Process Hardening",
    serviceMap: "Cybersecurity & QA",
    defaultInvestment: 85000,
    defaultHoursPerWeek: 10,
    defaultHourlyCost: 750,
    defaultEfficiencyPct: 45,
    defaultMonthlyOpsSavings: 12000,
    summary: "Eliminate manual compliance checks, downtime exposure, and incident response delays.",
  },
];

const BUSINESS_CHALLENGES = [
  "Manual spreadsheet entry & reconciliation",
  "Delayed lead follow-ups & lost enquiries",
  "Disconnected billing, CRM, and inventory tools",
  "Slow weekly MIS & management reporting",
  "Human errors in GST invoices or quotes",
  "Low digital conversion from web traffic",
];

const INVESTMENT_PRESETS = [60000, 95000, 150000, 250000, 400000];

interface BusinessROICalculatorProps {
  onApplyToEnquiry?: (payload: EstimatorPayload) => void;
}

function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  return `${sign}₹${Math.abs(rounded).toLocaleString("en-IN")}`;
}

function inferBudgetBucket(investment: number): string {
  if (investment < 50000) return "₹25,000 – ₹50,000";
  if (investment <= 100000) return "₹50,000 – ₹1,00,000";
  if (investment <= 250000) return "₹1,00,000 – ₹2,50,000";
  return "₹2,50,000+ Enterprise";
}

export default function BusinessROICalculator({
  onApplyToEnquiry,
}: BusinessROICalculatorProps) {
  const [profileId, setProfileId] = useState<string>("crm");
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([
    BUSINESS_CHALLENGES[0],
    BUSINESS_CHALLENGES[1],
  ]);
  const [investment, setInvestment] = useState<number>(95000);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(18);
  const [hourlyCost, setHourlyCost] = useState<number>(550);
  const [efficiencyPct, setEfficiencyPct] = useState<number>(45);
  const [monthlyOpsSavings, setMonthlyOpsSavings] = useState<number>(8000);

  // Enquiry submission state
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadNotes, setLeadNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeProfile =
    PROJECT_PROFILES.find((p) => p.id === profileId) ?? PROJECT_PROFILES[0];

  const handleSelectProfile = (id: string) => {
    setProfileId(id);
    const next = PROJECT_PROFILES.find((p) => p.id === id);
    if (next) {
      setInvestment(next.defaultInvestment);
      setHoursPerWeek(next.defaultHoursPerWeek);
      setHourlyCost(next.defaultHourlyCost);
      setEfficiencyPct(next.defaultEfficiencyPct);
      setMonthlyOpsSavings(next.defaultMonthlyOpsSavings);
    }
  };

  const toggleChallenge = (item: string) => {
    setSelectedChallenges((prev) =>
      prev.includes(item) ? prev.filter((c) => c !== item) : [...prev, item]
    );
  };

  const calculation = useMemo(() => {
    const safeInvestment = Math.max(10000, Number.isFinite(investment) ? investment : 10000);
    const safeHours = Math.max(0, Number.isFinite(hoursPerWeek) ? hoursPerWeek : 0);
    const safeRate = Math.max(0, Number.isFinite(hourlyCost) ? hourlyCost : 0);
    const safeEff = Math.min(80, Math.max(5, Number.isFinite(efficiencyPct) ? efficiencyPct : 5));
    const safeOps = Math.max(0, Number.isFinite(monthlyOpsSavings) ? monthlyOpsSavings : 0);

    const effectiveHoursSavedPerWeek = safeHours * (safeEff / 100);
    const monthlyHoursSaved = effectiveHoursSavedPerWeek * 4.33;
    const monthlyLaborSavings = monthlyHoursSaved * safeRate;
    const totalMonthlySavings = monthlyLaborSavings + safeOps;
    const annualBenefit = totalMonthlySavings * 12;
    const netYearOneGain = annualBenefit - safeInvestment;
    const roiPercent =
      safeInvestment > 0 ? Math.round((netYearOneGain / safeInvestment) * 100) : 0;
    const paybackMonths =
      totalMonthlySavings > 0
        ? Number((safeInvestment / totalMonthlySavings).toFixed(1))
        : null;
    const threeYearValue = annualBenefit * 3 - safeInvestment;

    return {
      safeInvestment,
      effectiveHoursSavedPerWeek: Number(effectiveHoursSavedPerWeek.toFixed(1)),
      monthlyHoursSaved: Math.round(monthlyHoursSaved),
      monthlyLaborSavings: Math.round(monthlyLaborSavings),
      safeOps,
      totalMonthlySavings: Math.round(totalMonthlySavings),
      annualBenefit: Math.round(annualBenefit),
      netYearOneGain: Math.round(netYearOneGain),
      roiPercent,
      paybackMonths,
      threeYearValue: Math.round(threeYearValue),
    };
  }, [investment, hoursPerWeek, hourlyCost, efficiencyPct, monthlyOpsSavings]);

  const roiSummaryText = useMemo(() => {
    return [
      `Business ROI Estimate — ${activeProfile.label}`,
      `Challenges: ${
        selectedChallenges.length > 0 ? selectedChallenges.join("; ") : "General workflow automation"
      }`,
      `Estimated Investment: ${formatINR(calculation.safeInvestment)}`,
      `Assumptions: ${hoursPerWeek} hrs/week manual work @ ₹${hourlyCost}/hr with ${efficiencyPct}% efficiency gain + ${formatINR(
        calculation.safeOps
      )}/mo operational cost recovery`,
      `Indicative Results: ${calculation.monthlyHoursSaved} hrs/mo saved · ${formatINR(
        calculation.totalMonthlySavings
      )}/mo benefit · ${formatINR(calculation.annualBenefit)} Year-1 gross benefit · Payback ${
        calculation.paybackMonths ? `${calculation.paybackMonths} months` : "N/A"
      } · Indicative Year-1 ROI ${calculation.roiPercent}%`,
    ].join("\n");
  }, [
    activeProfile.label,
    calculation,
    efficiencyPct,
    hourlyCost,
    hoursPerWeek,
    selectedChallenges,
  ]);

  const handleApplyScope = () => {
    if (!onApplyToEnquiry) return;
    onApplyToEnquiry({
      service: activeProfile.serviceMap,
      budgetRange: inferBudgetBucket(calculation.safeInvestment),
      summary: `${roiSummaryText}\n\nNote: Indicative estimate pending discovery audit.`,
    });
  };

  const handleSubmitEnquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = leadName.trim();
    const trimmedEmail = leadEmail.trim();
    const trimmedPhone = leadPhone.trim();

    if (!hasMinNameLength(trimmedName, 2)) {
      setSubmitError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setSubmitError("Please enter a valid work email address.");
      return;
    }
    if (trimmedPhone && !isValidPhone(trimmedPhone, 6)) {
      setSubmitError("Please enter a valid phone number (6 to 15 digits).");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitLead({
        type: "roi_calculator",
        name: leadName.trim(),
        email: leadEmail.trim(),
        phone: leadPhone.trim(),
        company: leadCompany.trim(),
        service: activeProfile.serviceMap,
        budgetRange: inferBudgetBucket(calculation.safeInvestment),
        message: `${roiSummaryText}${leadNotes.trim() ? `\n\nClient Notes: ${leadNotes.trim()}` : ""}`,
        source: "business_roi_calculator",
        meta: {
          projectProfile: activeProfile.label,
          challenges: selectedChallenges.join(", "),
          investmentInr: calculation.safeInvestment,
          hoursPerWeek,
          hourlyCostInr: hourlyCost,
          efficiencyPct,
          monthlyOpsSavingsInr: calculation.safeOps,
          indicativeMonthlyBenefitInr: calculation.totalMonthlySavings,
          indicativeAnnualBenefitInr: calculation.annualBenefit,
          indicativeNetYearOneInr: calculation.netYearOneGain,
          indicativeRoiPct: calculation.roiPercent,
          ...(calculation.paybackMonths !== null
            ? { paybackMonths: calculation.paybackMonths }
            : {}),
        },
      });
      if (!result.saved) {
        setSubmitError(
          result.error || "Unable to submit ROI enquiry right now. Please try again."
        );
        return;
      }
      setSubmittedRef(result.id || "SAVED");
      setShowEnquiryForm(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to submit ROI enquiry right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pts-surface-light border border-[#DCE5F0] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-6 sm:px-8 border-b border-[#E3EAF3] bg-[#F4F7FC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#0A1424] text-[#00D9FF] flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#0082B3]">
              Interactive Business ROI Calculator
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#07111F] mt-0.5">
              Model time & operational savings before committing build budget
            </h3>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 bg-white border border-[#DCE5F0] text-[#3B526B] shrink-0">
          <Info className="w-3.5 h-3.5 text-[#0082B3]" />
          Indicative Scenario Model
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Assumptions & Challenges */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-7">
          {/* 1. Solution Profile */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D] mb-2.5">
              1. Select Project / Business Solution Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROJECT_PROFILES.map((profile) => {
                const active = profile.id === profileId;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => handleSelectProfile(profile.id)}
                    className={`p-3.5 text-left border transition-all cursor-pointer ${
                      active
                        ? "bg-[#0A1424] border-[#0A1424] text-white"
                        : "bg-white border-[#DCE5F0] text-[#07111F] hover:border-[#0082B3]/40"
                    }`}
                  >
                    <p className="text-[13px] font-semibold">{profile.label}</p>
                    <p
                      className={`text-[11px] mt-1 leading-relaxed ${
                        active ? "text-[#9EB3CA]" : "text-[#52657D]"
                      }`}
                    >
                      {profile.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Challenges */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D] mb-2.5">
              2. Current Operational Bottlenecks
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BUSINESS_CHALLENGES.map((challenge) => {
                const picked = selectedChallenges.includes(challenge);
                return (
                  <button
                    key={challenge}
                    type="button"
                    onClick={() => toggleChallenge(challenge)}
                    className={`px-3 py-2.5 border text-left text-[12px] font-medium flex items-center gap-2.5 transition-all cursor-pointer ${
                      picked
                        ? "bg-[#EAF9FF] border-[#0082B3] text-[#07111F]"
                        : "bg-white border-[#DCE5F0] text-[#52657D] hover:border-[#0082B3]/40"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 shrink-0 flex items-center justify-center border ${
                        picked
                          ? "bg-[#0082B3] border-[#0082B3] text-white"
                          : "border-[#C2D0E0] bg-white"
                      }`}
                    >
                      {picked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="leading-snug">{challenge}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Financial & Time Inputs */}
          <div className="space-y-5 pt-2 border-t border-[#E6EDF6]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="roi-investment"
                  className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D]"
                >
                  3. Estimated Project Investment (INR)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {INVESTMENT_PRESETS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setInvestment(amt)}
                      className={`min-h-[44px] sm:min-h-0 px-2.5 py-0.5 text-[11px] font-semibold border transition-colors cursor-pointer ${
                        investment === amt
                          ? "bg-[#0A1424] text-[#00D9FF] border-[#0A1424]"
                          : "bg-white text-[#52657D] border-[#DCE5F0] hover:border-[#0082B3]"
                      }`}
                    >
                      {formatINR(amt)}
                    </button>
                  ))}
                </div>
              </div>
              <input
                id="roi-investment"
                type="number"
                min={10000}
                max={10000000}
                step={5000}
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value) || 0)}
                className="pts-input-light font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="roi-hours-week"
                  className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D] mb-1.5"
                >
                  Manual Team Hours / Week
                </label>
                <input
                  id="roi-hours-week"
                  type="number"
                  min={1}
                  max={250}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value) || 0)}
                  className="pts-input-light"
                />
                <p className="text-[11px] text-[#6B7D92] mt-1">
                  Combined weekly hours spent across team on these tasks
                </p>
              </div>
              <div>
                <label
                  htmlFor="roi-hourly-cost"
                  className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D] mb-1.5"
                >
                  Blended Hourly Cost (₹ / hr)
                </label>
                <input
                  id="roi-hourly-cost"
                  type="number"
                  min={100}
                  max={10000}
                  step={50}
                  value={hourlyCost}
                  onChange={(e) => setHourlyCost(Number(e.target.value) || 0)}
                  className="pts-input-light"
                />
                <p className="text-[11px] text-[#6B7D92] mt-1">
                  Average payroll + overhead cost per operational hour
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="roi-efficiency"
                    className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D]"
                  >
                    Expected Workflow Gain
                  </label>
                  <span className="text-[12px] font-bold text-[#0082B3] tabular-nums">
                    {efficiencyPct}%
                  </span>
                </div>
                <input
                  id="roi-efficiency"
                  type="range"
                  min={10}
                  max={75}
                  step={5}
                  value={efficiencyPct}
                  onChange={(e) => setEfficiencyPct(Number(e.target.value))}
                  className="w-full accent-[#0082B3] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#6B7D92] mt-1">
                  <span>Conservative (10%)</span>
                  <span>Balanced (40–50%)</span>
                  <span>High (75%)</span>
                </div>
              </div>
              <div>
                <label
                  htmlFor="roi-ops-savings"
                  className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#52657D] mb-1.5"
                >
                  Other Monthly Cost Recovery (₹)
                </label>
                <input
                  id="roi-ops-savings"
                  type="number"
                  min={0}
                  max={1000000}
                  step={1000}
                  value={monthlyOpsSavings}
                  onChange={(e) => setMonthlyOpsSavings(Number(e.target.value) || 0)}
                  className="pts-input-light"
                />
                <p className="text-[11px] text-[#6B7D92] mt-1">
                  Replaced SaaS licenses, billing leakage, or rework
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Transparent Results & Enquiry */}
        <div className="lg:col-span-5 bg-[#0A1424] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#35E6FF] mb-1">
                Indicative Return Model
              </p>
              <div className="flex items-baseline gap-3 flex-wrap">
                <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {calculation.roiPercent > 0 ? `+${calculation.roiPercent}%` : `${calculation.roiPercent}%`}
                </p>
                <span className="text-[12px] text-[#9EB3CA] font-medium">
                  Estimated Year-1 ROI
                </span>
              </div>
              <p className="text-[12px] text-[#B7C7DB] mt-1.5">
                Estimated Payback:{" "}
                <strong className="text-white">
                  {calculation.paybackMonths !== null
                    ? `${calculation.paybackMonths} months`
                    : "Increase inputs to compute"}
                </strong>
              </p>
            </div>

            {/* Key KPI Strip */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#8CA3BE]">
                  <Clock className="w-3.5 h-3.5 text-[#35E6FF]" />
                  Time Reclaimed
                </div>
                <p className="text-lg font-bold text-white mt-1 tabular-nums">
                  {calculation.monthlyHoursSaved} hrs / mo
                </p>
                <p className="text-[11px] text-[#7E96B2]">
                  {calculation.effectiveHoursSavedPerWeek} hrs / wk
                </p>
              </div>
              <div className="p-3.5 bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#8CA3BE]">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  Annual Gross Value
                </div>
                <p className="text-lg font-bold text-white mt-1 tabular-nums">
                  {formatINR(calculation.annualBenefit)}
                </p>
                <p className="text-[11px] text-[#7E96B2]">
                  {formatINR(calculation.totalMonthlySavings)} / mo
                </p>
              </div>
            </div>

            {/* Transparent Formula Breakdown */}
            <div className="p-4 bg-[#07111F] border border-white/10 space-y-2 text-[12px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#35E6FF] mb-2">
                Transparent Calculation Formula
              </p>
              <div className="flex items-center justify-between text-[#B7C7DB] gap-2">
                <span>
                  {hoursPerWeek} hrs × {efficiencyPct}% × 4.33 wks × ₹{hourlyCost}
                </span>
                <span className="font-semibold text-white tabular-nums shrink-0">
                  {formatINR(calculation.monthlyLaborSavings)}/mo
                </span>
              </div>
              <div className="flex items-center justify-between text-[#B7C7DB] gap-2">
                <span>Operational cost recovery</span>
                <span className="font-semibold text-white tabular-nums shrink-0">
                  + {formatINR(calculation.safeOps)}/mo
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-white font-semibold">
                <span>12-Month Benefit − Investment</span>
                <span
                  className={`tabular-nums ${
                    calculation.netYearOneGain >= 0 ? "text-emerald-400" : "text-amber-300"
                  }`}
                >
                  {formatINR(calculation.netYearOneGain)} Net
                </span>
              </div>
            </div>

            {/* Indicative Disclaimer */}
            <div className="p-3.5 bg-[#00D9FF]/[0.07] border border-[#00D9FF]/25 text-[11px] text-[#C8DAED] leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#35E6FF] shrink-0 mt-0.5" />
              <p>
                <strong className="text-white">Indicative Estimate Disclaimer:</strong>{" "}
                Projected savings and payback figures are illustrative scenarios calculated
                solely from the assumptions above. Final investment and efficiency outcomes
                depend on your technical discovery audit and operational adoption.
              </p>
            </div>
          </div>

          {/* Enquiry Action / Inline Submission */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            {submittedRef && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-400/30 text-[12px] text-emerald-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    ROI Assessment Saved ({submittedRef.slice(0, 8)})
                  </p>
                  <p className="mt-0.5 text-emerald-200/80">
                    Our Pune engineering team received your ROI model and will review scope
                    options with you within 1 business day.
                  </p>
                </div>
              </div>
            )}

            {showEnquiryForm ? (
              <form noValidate onSubmit={handleSubmitEnquiry} className="space-y-3">
                <p className="text-[12px] font-semibold text-white">
                  Submit ROI Model for Engineering Review
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="pts-input-dark text-[12px]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email *"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    className="pts-input-dark text-[12px]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    className="pts-input-dark text-[12px]"
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={leadCompany}
                    onChange={(e) => setLeadCompany(e.target.value)}
                    className="pts-input-dark text-[12px]"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Optional workflow context..."
                  value={leadNotes}
                  onChange={(e) => setLeadNotes(e.target.value)}
                  className="pts-input-dark text-[12px]"
                />
                {submitError && (
                  <p
                    role="alert"
                    className="text-[11px] text-red-300 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {submitError}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="pts-btn-cyan text-[12px] flex-1 justify-center disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" /> Submit ROI Enquiry
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEnquiryForm(false)}
                    className="px-3.5 py-2 border border-white/15 text-[12px] text-[#9EB3CA] hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setShowEnquiryForm(true);
                  }}
                  className="pts-btn-cyan w-full justify-center text-[13px]"
                >
                  Request Custom ROI Audit <ArrowRight className="w-4 h-4" />
                </button>
                {onApplyToEnquiry && (
                  <button
                    type="button"
                    onClick={handleApplyScope}
                    className="px-4 py-2.5 border border-white/20 text-white hover:border-[#35E6FF] hover:text-[#35E6FF] text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Pre-fill Enquiry Form
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
