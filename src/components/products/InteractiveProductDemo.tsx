import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  Package,
  Plus,
  Receipt,
  RotateCcw,
  Users,
} from "lucide-react";
import {
  AmbientCyanField,
  RevealBlock,
} from "@/components/common/MotionPrimitives";

type ProductDemoMode = "crm" | "erp" | "billing";

interface InteractiveProductDemoProps {
  mode: ProductDemoMode;
  onRequestDemo: () => void;
  onBookConsultation?: () => void;
}

type CrmStage = "New Inquiry" | "Site Visit / Demo" | "Proposal Sent" | "Closed Won";

interface CrmLeadItem {
  id: string;
  account: string;
  sector: string;
  channel: string;
  owner: string;
  stage: CrmStage;
}

const CRM_STAGES: CrmStage[] = [
  "New Inquiry",
  "Site Visit / Demo",
  "Proposal Sent",
  "Closed Won",
];

const INITIAL_CRM_LEADS: CrmLeadItem[] = [
  {
    id: "CRM-101",
    account: "Kothrud Residency Buyer Desk",
    sector: "Real Estate",
    channel: "Website Form",
    owner: "Sales Rep A",
    stage: "Site Visit / Demo",
  },
  {
    id: "CRM-102",
    account: "Chakan Precision Components",
    sector: "Manufacturing",
    channel: "Partner Referral",
    owner: "Enterprise Desk",
    stage: "Proposal Sent",
  },
  {
    id: "CRM-103",
    account: "Deccan Hospitality Group",
    sector: "Hospitality",
    channel: "WhatsApp",
    owner: "Sales Rep B",
    stage: "New Inquiry",
  },
  {
    id: "CRM-104",
    account: "Solapur Jewels Retail",
    sector: "Retail",
    channel: "Website Form",
    owner: "Account Lead",
    stage: "Closed Won",
  },
];

interface ErpInventoryItem {
  sku: string;
  item: string;
  branch: "Pune Camp" | "Mumbai Hub";
  stock: number;
  threshold: number;
  poRaised: boolean;
}

const INITIAL_ERP_INVENTORY: ErpInventoryItem[] = [
  {
    sku: "SKU-401",
    item: "Modular Enclosure Assembly",
    branch: "Pune Camp",
    stock: 18,
    threshold: 25,
    poRaised: false,
  },
  {
    sku: "SKU-402",
    item: "Barcode Thermal Rolls (Box)",
    branch: "Mumbai Hub",
    stock: 94,
    threshold: 30,
    poRaised: false,
  },
  {
    sku: "SKU-403",
    item: "Industrial Sensor Controller",
    branch: "Pune Camp",
    stock: 9,
    threshold: 15,
    poRaised: false,
  },
  {
    sku: "SKU-404",
    item: "Packaging Carton Bundle",
    branch: "Mumbai Hub",
    stock: 210,
    threshold: 60,
    poRaised: false,
  },
];

interface ErpPoBatch {
  id: string;
  vendor: string;
  branch: "Pune Camp" | "Mumbai Hub";
  amountLabel: string;
  approved: boolean;
}

const INITIAL_ERP_POS: ErpPoBatch[] = [
  {
    id: "PO-SAMPLE-409",
    vendor: "Sahyadri Electrical Supplies",
    branch: "Pune Camp",
    amountLabel: "₹84,500",
    approved: false,
  },
  {
    id: "PO-SAMPLE-410",
    vendor: "Konkan Packaging Corp",
    branch: "Mumbai Hub",
    amountLabel: "₹46,200",
    approved: true,
  },
];

export default function InteractiveProductDemo({
  mode,
  onRequestDemo,
  onBookConsultation,
}: InteractiveProductDemoProps) {
  // CRM state
  const [crmLeads, setCrmLeads] = useState<CrmLeadItem[]>(INITIAL_CRM_LEADS);
  const [crmFilter, setCrmFilter] = useState<"All" | CrmStage>("All");
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadSector, setNewLeadSector] = useState("Retail");
  const [sampleLeadError, setSampleLeadError] = useState<string | null>(null);

  // ERP state
  const [erpDept, setErpDept] = useState<"inventory" | "procurement" | "finance">(
    "inventory"
  );
  const [erpBranch, setErpBranch] = useState<"All" | "Pune Camp" | "Mumbai Hub">(
    "All"
  );
  const [erpInventory, setErpInventory] = useState<ErpInventoryItem[]>(
    INITIAL_ERP_INVENTORY
  );
  const [erpPos, setErpPos] = useState<ErpPoBatch[]>(INITIAL_ERP_POS);
  const [payrollVerified, setPayrollVerified] = useState(false);

  // Billing state
  const [taxRegion, setTaxRegion] = useState<"intra" | "inter">("intra");
  const [gstRate, setGstRate] = useState<5 | 12 | 18>(18);
  const [clientName, setClientName] = useState("Sample Retail Partner");
  const [serviceLine, setServiceLine] = useState("Annual Software Maintenance");
  const [qty, setQty] = useState(2);
  const [unitPrice, setUnitPrice] = useState(12500);
  const [invoiceSettled, setInvoiceSettled] = useState(false);

  const productMeta = {
    crm: {
      eyebrow: "Interactive Product Preview · Sample Data",
      title: "Try the PTS CRM Pipeline Controls",
      subtitle:
        "Filter pipeline stages, advance lead status live, or simulate adding a new inbound enquiry.",
      contactParam: "CRM",
      ctaLabel: "Request Custom CRM Demo",
    },
    erp: {
      eyebrow: "Interactive Product Preview · Sample Data",
      title: "Explore Multi-Department ERP Workflows",
      subtitle:
        "Switch between Inventory, Procurement, and GST & Payroll views across branches using sample records.",
      contactParam: "ERP",
      ctaLabel: "Request Custom ERP Demo",
    },
    billing: {
      eyebrow: "Interactive Product Preview · Sample Data",
      title: "Interactive GST Invoice & Collection Preview",
      subtitle:
        "Adjust quantity, rate, GST slab, and Intra-State vs Inter-State tax rules to preview live BIS invoice math.",
      contactParam: "Billing",
      ctaLabel: "Request Custom BIS Demo",
    },
  }[mode];

  const handleReset = () => {
    setCrmLeads(INITIAL_CRM_LEADS);
    setCrmFilter("All");
    setShowAddLead(false);
    setNewLeadName("");
    setSampleLeadError(null);
    setErpDept("inventory");
    setErpBranch("All");
    setErpInventory(INITIAL_ERP_INVENTORY);
    setErpPos(INITIAL_ERP_POS);
    setPayrollVerified(false);
    setTaxRegion("intra");
    setGstRate(18);
    setClientName("Sample Retail Partner");
    setServiceLine("Annual Software Maintenance");
    setQty(2);
    setUnitPrice(12500);
    setInvoiceSettled(false);
  };

  const advanceLeadStage = (id: string) => {
    setCrmLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== id) return lead;
        const idx = CRM_STAGES.indexOf(lead.stage);
        const nextStage = CRM_STAGES[(idx + 1) % CRM_STAGES.length];
        return { ...lead, stage: nextStage };
      })
    );
  };

  const handleAddSampleLead = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLeadName.trim();
    if (trimmed.length < 2) {
      setSampleLeadError("Please enter a sample company or buyer name (at least 2 characters).");
      return;
    }
    setSampleLeadError(null);
    const nextItem: CrmLeadItem = {
      id: `CRM-${105 + crmLeads.length}`,
      account: trimmed,
      sector: newLeadSector,
      channel: "Website Form",
      owner: "Sales Rep A",
      stage: "New Inquiry",
    };
    setCrmLeads((prev) => [nextItem, ...prev]);
    setNewLeadName("");
    setShowAddLead(false);
  };

  const filteredCrmLeads =
    crmFilter === "All"
      ? crmLeads
      : crmLeads.filter((item) => item.stage === crmFilter);

  const filteredInventory =
    erpBranch === "All"
      ? erpInventory
      : erpInventory.filter((item) => item.branch === erpBranch);

  const filteredPos =
    erpBranch === "All"
      ? erpPos
      : erpPos.filter((po) => po.branch === erpBranch);

  const invoiceTotals = useMemo(() => {
    const safeQty = Math.max(1, Math.min(999, Number.isFinite(qty) ? qty : 1));
    const safeRate = Math.max(
      100,
      Math.min(10000000, Number.isFinite(unitPrice) ? unitPrice : 100)
    );
    const subtotal = safeQty * safeRate;
    const taxAmount = Math.round((subtotal * gstRate) / 100);
    const cgst = taxRegion === "intra" ? Math.round(taxAmount / 2) : 0;
    const sgst = taxRegion === "intra" ? taxAmount - cgst : 0;
    const igst = taxRegion === "inter" ? taxAmount : 0;
    const grandTotal = subtotal + taxAmount;
    return { safeQty, safeRate, subtotal, taxAmount, cgst, sgst, igst, grandTotal };
  }, [qty, unitPrice, gstRate, taxRegion]);

  return (
    <section
      id="interactive-sandbox"
      className="pts-section-tight bg-midnight-atelier relative scroll-mt-24 overflow-x-clip border-b border-[#14283D] text-white"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
      <AmbientCyanField />
      <div className="pts-container relative z-10">
        {/* Header Bar */}
        <RevealBlock className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="pts-eyebrow text-[#00D9FF]">{productMeta.eyebrow}</p>
            </div>
            <h2 className="pts-subsection-title mt-3 text-white">
              {productMeta.title}
            </h2>
            <p className="pts-lead mt-2 text-[#C5D0DC]">
              {productMeta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="pts-btn-secondary-dark text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Simulation</span>
            </button>
            <button
              type="button"
              onClick={onRequestDemo}
              className="pts-btn-cyan text-xs"
            >
              <span>{productMeta.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </RevealBlock>

        {/* Interactive Console Container */}
        <RevealBlock delay={0.08} className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_28px_72px_rgba(2,6,14,0.75)]">
          <div className="pts-hairline-sweep h-[2px] w-full bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]" />

          {/* Top Status Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#14283D] bg-[#07111F] px-5 py-3">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rotate-45 bg-[#00D9FF]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C5D0DC]">
                Interactive Simulation · Sample Data Only
              </span>
            </div>
            <Link
              to={`/contact?product=${encodeURIComponent(productMeta.contactParam)}`}
              className="inline-flex min-h-[44px] sm:min-h-0 items-center font-mono text-xs font-semibold text-[#35E6FF] transition-colors hover:text-[#00D9FF]"
            >
              Discuss Custom Deployment →
            </Link>
          </div>

          {/* CRM Interactive Workspace */}
          {mode === "crm" && (
            <div className="p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#14283D] bg-[#081322] p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9FB0C3]">
                    Sample Leads in View
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                    {crmLeads.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#14283D] bg-[#081322] p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9FB0C3]">
                    Proposal / Site Visit Active
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#35E6FF] tabular-nums">
                    {
                      crmLeads.filter(
                        (l) =>
                          l.stage === "Site Visit / Demo" ||
                          l.stage === "Proposal Sent"
                      ).length
                    }
                  </p>
                </div>
                <div className="rounded-xl border border-[#14283D] bg-[#081322] p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9FB0C3]">
                    Closed Won (Sample)
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-emerald-400 tabular-nums">
                    {crmLeads.filter((l) => l.stage === "Closed Won").length}
                  </p>
                </div>
              </div>

              {/* Filter + Add Sample Lead Controls */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {(["All", ...CRM_STAGES] as const).map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setCrmFilter(stage)}
                      className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        crmFilter === stage
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                          : "border-[#14283D] bg-[#081322] text-[#C5D0DC] hover:border-[#00D9FF]/60"
                      }`}
                    >
                      {stage}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddLead((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#00D9FF]/50 bg-[#0B1930] px-4 py-2 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#00D9FF]"
                >
                  <Plus className="h-3.5 w-3.5 text-[#00D9FF]" />
                  <span>Add Sample Lead</span>
                </button>
              </div>

              {showAddLead && (
                <form
                  noValidate
                  onSubmit={handleAddSampleLead}
                  className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#1E3A5F] bg-[#081322] p-4 sm:grid-cols-[1fr_180px_auto]"
                >
                  <input
                    type="text"
                    required
                    aria-label="Sample company or buyer name"
                    value={newLeadName}
                    onChange={(e) => {
                      setNewLeadName(e.target.value);
                      if (sampleLeadError) setSampleLeadError(null);
                    }}
                    placeholder="Enter sample company or buyer name..."
                    className="pts-input-dark text-xs"
                  />
                  <select
                    aria-label="Sample lead sector"
                    value={newLeadSector}
                    onChange={(e) => setNewLeadSector(e.target.value)}
                    className="pts-input-dark text-xs"
                  >
                    <option value="Retail">Retail</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Hospitality">Hospitality</option>
                  </select>
                  <button type="submit" className="pts-btn-cyan text-xs">
                    Insert Into Pipeline
                  </button>
                  {sampleLeadError && (
                    <p
                      role="alert"
                      className="sm:col-span-3 text-xs text-red-300"
                    >
                      {sampleLeadError}
                    </p>
                  )}
                </form>
              )}

              {/* CRM Table */}
              <div className="pts-table-wrap mt-5 rounded-xl border border-[#14283D] bg-[#081322]">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead className="border-b border-[#14283D] bg-[#0E1E32] font-mono text-xs uppercase tracking-wider text-[#35E6FF]">
                    <tr>
                      <th className="px-4 py-3">Account</th>
                      <th className="px-4 py-3">Sector</th>
                      <th className="px-4 py-3">Source</th>
                      <th className="px-4 py-3">Stage</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#14283D]">
                    {filteredCrmLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-[#14283D]/40">
                        <td className="px-4 py-3.5 font-semibold text-white">
                          <div>{lead.account}</div>
                          <div className="font-mono text-xs font-normal text-[#9FB0C3]">
                            {lead.id} · Owner: {lead.owner}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-[#C5D0DC]">{lead.sector}</td>
                        <td className="px-4 py-3.5 text-[#C5D0DC]">{lead.channel}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                              lead.stage === "Closed Won"
                                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                                : "border-[#00D9FF]/35 bg-[#040A13] text-[#35E6FF]"
                            }`}
                          >
                            {lead.stage}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => advanceLeadStage(lead.id)}
                            className="inline-flex min-h-[44px] sm:min-h-0 items-center rounded-md border border-[#1E3A5F] bg-[#040A13] px-3 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                          >
                            Advance Stage →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ERP Interactive Workspace */}
          {mode === "erp" && (
            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14283D] pb-5">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "inventory" as const, label: "Inventory & Stock", icon: Package },
                    { id: "procurement" as const, label: "Procurement Batches", icon: Building2 },
                    { id: "finance" as const, label: "GST & Payroll Check", icon: Users },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setErpDept(tab.id)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                          erpDept === tab.id
                            ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                            : "border-[#14283D] bg-[#081322] text-[#C5D0DC] hover:border-[#00D9FF]/60"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {erpDept !== "finance" && (
                  <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#14283D] bg-[#081322] p-1">
                    {(["All", "Pune Camp", "Mumbai Hub"] as const).map((branch) => (
                      <button
                        key={branch}
                        type="button"
                        onClick={() => setErpBranch(branch)}
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-[38px] sm:min-w-0 ${
                          erpBranch === branch
                            ? "bg-[#14283D] text-[#35E6FF]"
                            : "text-[#9FB0C3] hover:text-white"
                        }`}
                      >
                        {branch}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <AnimatePresence mode="wait">
                {erpDept === "inventory" && (
                  <motion.div
                    key="erp-inventory"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="pts-table-wrap mt-5 rounded-xl border border-[#14283D] bg-[#081322]"
                  >
                    <table className="w-full min-w-[600px] text-left text-xs">
                      <thead className="border-b border-[#14283D] bg-[#0E1E32] font-mono text-xs uppercase tracking-wider text-[#35E6FF]">
                        <tr>
                          <th className="px-4 py-3">SKU &amp; Item</th>
                          <th className="px-4 py-3">Branch</th>
                          <th className="px-4 py-3">On Hand / Min</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Replenishment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#14283D]">
                        {filteredInventory.map((item) => {
                          const isLow = item.stock < item.threshold;
                          return (
                            <tr key={item.sku} className="hover:bg-[#14283D]/40">
                              <td className="px-4 py-3.5 font-semibold text-white">
                                <div>{item.item}</div>
                                <div className="font-mono text-xs font-normal text-[#9FB0C3]">
                                  {item.sku}
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-[#C5D0DC]">{item.branch}</td>
                              <td className="px-4 py-3.5 font-mono text-white tabular-nums">
                                {item.stock} / {item.threshold}
                              </td>
                              <td className="px-4 py-3.5">
                                {item.poRaised ? (
                                  <span className="inline-flex rounded-md border border-[#00D9FF]/45 bg-[#00D9FF]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#35E6FF]">
                                    PO Drafted
                                  </span>
                                ) : isLow ? (
                                  <span className="inline-flex rounded-md border border-amber-400/40 bg-amber-400/15 px-2.5 py-1 font-mono text-xs font-semibold text-amber-300">
                                    Below Threshold
                                  </span>
                                ) : (
                                  <span className="inline-flex rounded-md border border-emerald-400/40 bg-emerald-400/15 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                                    Healthy Stock
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setErpInventory((prev) =>
                                      prev.map((row) =>
                                        row.sku === item.sku
                                          ? { ...row, poRaised: !row.poRaised }
                                          : row
                                      )
                                    )
                                  }
                                  className="inline-flex min-h-[44px] sm:min-h-0 items-center rounded-md border border-[#1E3A5F] bg-[#040A13] px-3 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                                >
                                  {item.poRaised ? "Clear PO Flag" : "Raise Reorder PO"}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </motion.div>
                )}

                {erpDept === "procurement" && (
                  <motion.div
                    key="erp-procurement"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {filteredPos.map((po) => (
                      <div
                        key={po.id}
                        className="flex flex-col justify-between rounded-xl border border-[#14283D] bg-[#081322] p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-[#35E6FF]">
                              {po.id}
                            </span>
                            <span className="font-mono text-xs text-[#9FB0C3]">
                              {po.branch}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-base font-bold text-white">
                            {po.vendor}
                          </h3>
                          <p className="mt-1 font-mono text-lg font-bold text-white tabular-nums">
                            {po.amountLabel}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-[#14283D] pt-4">
                          <span
                            className={`font-mono text-xs font-semibold ${
                              po.approved ? "text-emerald-400" : "text-amber-300"
                            }`}
                          >
                            {po.approved ? "Approved for Dispatch" : "Awaiting Sign-Off"}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setErpPos((prev) =>
                                prev.map((entry) =>
                                  entry.id === po.id
                                    ? { ...entry, approved: !entry.approved }
                                    : entry
                                )
                              )
                            }
                            className="inline-flex min-h-[44px] sm:min-h-0 items-center rounded-lg bg-[#00D9FF] px-3.5 py-1.5 text-xs font-semibold text-[#071525] transition-colors hover:bg-[#35E6FF]"
                          >
                            {po.approved ? "Revert Status" : "Approve Batch"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {erpDept === "finance" && (
                  <motion.div
                    key="erp-finance"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2"
                  >
                    <div className="rounded-xl border border-[#14283D] bg-[#081322] p-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                        Sample GST Reconciliation
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold text-white">
                        Monthly Ledger Checkpoints
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-xs text-[#C5D0DC]">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span>Purchase vouchers matched against branch GRN logs</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span>HSN summary prepared for GSTR-1 / GSTR-3B export</span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl border border-[#14283D] bg-[#081322] p-5">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                          Sample Payroll Run
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-white">
                          Attendance &amp; Statutory Approval
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#C5D0DC]">
                          Toggle payroll verification below to simulate department sign-off before payslip release.
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#14283D] pt-4">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            payrollVerified ? "text-emerald-400" : "text-amber-300"
                          }`}
                        >
                          {payrollVerified ? "Cycle Approved" : "Pending Sign-Off"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPayrollVerified((v) => !v)}
                          className="inline-flex min-h-[44px] sm:min-h-0 items-center rounded-lg bg-[#00D9FF] px-4 py-1.5 text-xs font-semibold text-[#071525] transition-colors hover:bg-[#35E6FF]"
                        >
                          {payrollVerified ? "Undo Approval" : "Verify Payroll Run"}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Billing (BIS) Interactive GST Calculator & Invoice Preview */}
          {mode === "billing" && (
            <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
              {/* Controls */}
              <div className="space-y-4 rounded-xl border border-[#14283D] bg-[#081322] p-5 lg:col-span-6">
                <div className="flex items-center gap-2 border-b border-[#14283D] pb-3">
                  <Receipt className="h-4 w-4 text-[#00D9FF]" />
                  <h3 className="font-display text-base font-bold text-white">
                    Configure Sample Invoice Parameters
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pts-demo-bill-client"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-[#C5D0DC]"
                    >
                      Sample Customer Name
                    </label>
                    <input
                      id="pts-demo-bill-client"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="pts-input-dark text-xs"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pts-demo-bill-item"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-[#C5D0DC]"
                    >
                      Line Item Label
                    </label>
                    <input
                      id="pts-demo-bill-item"
                      type="text"
                      value={serviceLine}
                      onChange={(e) => setServiceLine(e.target.value)}
                      className="pts-input-dark text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pts-demo-bill-qty"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-[#C5D0DC]"
                    >
                      Quantity / Units
                    </label>
                    <input
                      id="pts-demo-bill-qty"
                      type="number"
                      min={1}
                      max={999}
                      value={qty}
                      onChange={(e) => setQty(Number(e.target.value) || 1)}
                      className="pts-input-dark font-mono text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pts-demo-bill-rate"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-[#C5D0DC]"
                    >
                      Unit Rate (INR ₹)
                    </label>
                    <input
                      id="pts-demo-bill-rate"
                      type="number"
                      min={100}
                      step={500}
                      value={unitPrice}
                      onChange={(e) => setUnitPrice(Number(e.target.value) || 100)}
                      className="pts-input-dark font-mono text-xs tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-[#C5D0DC]">
                    GST Tax Rule
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setTaxRegion("intra")}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        taxRegion === "intra"
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                          : "border-[#14283D] bg-[#040A13] text-[#C5D0DC]"
                      }`}
                    >
                      Intra-State (CGST + SGST)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTaxRegion("inter")}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        taxRegion === "inter"
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                          : "border-[#14283D] bg-[#040A13] text-[#C5D0DC]"
                      }`}
                    >
                      Inter-State (IGST)
                    </button>
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-[#C5D0DC]">
                    GST Slab Rate
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {([5, 12, 18] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setGstRate(rate)}
                        className={`min-h-[44px] flex-1 rounded-lg border px-3 py-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                          gstRate === rate
                            ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                            : "border-[#14283D] bg-[#040A13] text-[#C5D0DC]"
                        }`}
                      >
                        {rate}% GST
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Rendered Invoice Preview */}
              <div className="flex flex-col justify-between rounded-xl border border-[#1E3A5F] bg-[#081322] p-6 lg:col-span-6">
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-[#14283D] pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#35E6FF]">
                        <FileText className="h-3.5 w-3.5" />
                        Sample GST Invoice Preview
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-white">
                        {clientName || "Sample Customer"}
                      </h4>
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold uppercase ${
                        invoiceSettled
                          ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                          : "border-amber-400/40 bg-amber-400/15 text-amber-300"
                      }`}
                    >
                      {invoiceSettled ? "Settled (Sample)" : "Pending Link"}
                    </span>
                  </div>

                  <div className="mt-4 rounded-lg border border-[#14283D] bg-[#040A13] p-4 text-xs">
                    <div className="flex items-center justify-between text-[#C5D0DC]">
                      <span className="font-semibold text-white">
                        {serviceLine || "Software Service"}
                      </span>
                      <span className="font-mono tabular-nums">
                        {invoiceTotals.safeQty} × ₹
                        {invoiceTotals.safeRate.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-[#14283D] pt-3 font-mono">
                      <div className="flex justify-between text-[#C5D0DC]">
                        <span>Taxable Subtotal</span>
                        <span className="tabular-nums">
                          ₹{invoiceTotals.subtotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                      {taxRegion === "intra" ? (
                        <>
                          <div className="flex justify-between text-[#9FB0C3]">
                            <span>CGST ({gstRate / 2}%)</span>
                            <span className="tabular-nums">
                              ₹{invoiceTotals.cgst.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#9FB0C3]">
                            <span>SGST ({gstRate / 2}%)</span>
                            <span className="tabular-nums">
                              ₹{invoiceTotals.sgst.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex justify-between text-[#9FB0C3]">
                          <span>IGST ({gstRate}%)</span>
                          <span className="tabular-nums">
                            ₹{invoiceTotals.igst.toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-[#14283D] pt-2 text-sm font-bold text-white">
                        <span>Total Payable</span>
                        <span className="text-[#35E6FF] tabular-nums">
                          ₹{invoiceTotals.grandTotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#14283D] pt-4">
                  <button
                    type="button"
                    onClick={() => setInvoiceSettled((s) => !s)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#00D9FF]/50 bg-[#0B1930] px-4 py-2 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#00D9FF]"
                  >
                    <CreditCard className="h-3.5 w-3.5 text-[#00D9FF]" />
                    <span>
                      {invoiceSettled
                        ? "Reset Sample Status"
                        : "Simulate Payment Settlement"}
                    </span>
                  </button>

                  {onBookConsultation && (
                    <button
                      type="button"
                      onClick={onBookConsultation}
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center text-xs font-semibold text-[#35E6FF] hover:text-white"
                    >
                      Book BIS Implementation →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </RevealBlock>
      </div>
    </section>
  );
}
