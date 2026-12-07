import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import RequestDemoModal from "@/components/RequestDemoModal";
import { PRODUCT_WALKTHROUGH_VIDEOS } from "@/data/mediaAssets";
import {
  ArchitecturalCorners,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";
import TechArchitecture3D, {
  TechArchMode,
} from "@/components/three/TechArchitecture3D";
import ProductConfigurator from "@/components/ProductConfigurator";
import { handleTablistKeyDown } from "@/lib/validation";

type SuiteTabId = "crm" | "erp" | "bs" | "builder";

const products = [
  {
    id: "crm" as const,
    title: "Customer Relationship Management (CRM)",
    shortTitle: "CRM",
    tabLabel: "CRM · Sales",
    description:
      "Smart CRM workspace to organize incoming leads, coordinate sales follow-ups, and track active pipelines with structured team accountability.",
    features: [
      "Lead & Pipeline Stage Tracking",
      "Follow-up Reminders & SLA Queue",
      "Unified Client Activity Timeline",
      "Email & Inquiry Synchronization",
    ],
    useCases: [
      "Real estate & brokerage buyer pipelines",
      "B2B sales teams handling repeat quotations",
      "Service agencies tracking discovery-to-close",
    ],
    benefits: [
      "Prevent dropped inquiries across sales reps",
      "Standardize follow-up cadence from day one",
      "Inspect stage-by-stage deal visibility anytime",
    ],
    walkthrough: [
      {
        step: "01",
        title: "Capture Inquiry",
        detail:
          "Ingest website, WhatsApp, and campaign leads automatically into tagged queues.",
      },
      {
        step: "02",
        title: "Assign & Qualify",
        detail:
          "Route leads by territory or service line with instant representative notifications.",
      },
      {
        step: "03",
        title: "Manage Follow-Ups",
        detail:
          "Log calls, proposals, and scheduled demos inside one unified client timeline.",
      },
      {
        step: "04",
        title: "Review Conversion",
        detail:
          "Compare pipeline velocity, stalled proposals, and closed-won deal volume.",
      },
    ],
    image: PRODUCT_WALKTHROUGH_VIDEOS.crm.poster,
    video: PRODUCT_WALKTHROUGH_VIDEOS.crm.src,
    tag: "Sales & Pipeline · Enterprise Suite",
    link: "",
    productPage: "/products/crm",
    details: {
      info: "Our CRM platform centralizes lead acquisition, follow-up reminders, deal stages, and team accountability inside a clear interface built for high-trust client relationships.",
    },
    previewStats: [
      { label: "Sample Pipeline Leads", value: "148" },
      { label: "Illustrative Cycle", value: "4.2d" },
      { label: "Sample SLA Target", value: "98%" },
    ],
    previewRows: [
      {
        col1: "Residential Buyer Lead",
        col2: "Site Visit Follow-Up",
        col3: "Qualified",
        col4: "Stage 02",
      },
      {
        col1: "Commercial Lease Desk",
        col2: "Proposal Review",
        col3: "Negotiation",
        col4: "Stage 03",
      },
      {
        col1: "Enterprise Web Retainer",
        col2: "Scope Confirmation",
        col3: "Approved",
        col4: "Stage 04",
      },
    ],
  },
  {
    id: "erp" as const,
    title: "Enterprise Resource Planning (ERP)",
    shortTitle: "ERP",
    tabLabel: "ERP · Operations",
    description:
      "Unified operations suite integrating multi-warehouse inventory, GST accounting, procurement orders, HR, and executive visibility.",
    features: [
      "Inventory & Warehouse Control",
      "GST-Ready Ledger Accounting",
      "Procurement & Vendor Tracking",
      "HR Attendance & Payroll",
    ],
    useCases: [
      "Manufacturing units tracking raw material BOMs",
      "Distributors managing multi-warehouse stock",
      "Growing companies unifying finance & HR",
    ],
    benefits: [
      "Eliminate manual spreadsheet reconciliation",
      "Track stock movement & open POs across branches",
      "Maintain role-scoped approvals and audit logs",
    ],
    walkthrough: [
      {
        step: "01",
        title: "Sync Stock & Masters",
        detail:
          "Consolidate SKUs, warehouse bins, vendor catalogs, and price lists cleanly.",
      },
      {
        step: "02",
        title: "Approve Procurement",
        detail:
          "Raise purchase orders with low-stock threshold alerts and approval chains.",
      },
      {
        step: "03",
        title: "Post Ledgers & Payroll",
        detail:
          "Link dispatch vouchers directly with GST ledgers and monthly payroll runs.",
      },
      {
        step: "04",
        title: "Inspect Unit Margins",
        detail:
          "Monitor branch inventory turnover, payables, and executive reports live.",
      },
    ],
    image: "/image/ERP.png",
    video: PRODUCT_WALKTHROUGH_VIDEOS.erp.src,
    tag: "Operations & Supply Chain · Enterprise Suite",
    link: "https://pts-erp-software.netlify.app/",
    productPage: "/products/erp",
    details: {
      info: "Comprehensive ERP system connecting core departments — from inventory and procurement to finance and resource planning — for clear organizational control.",
    },
    previewStats: [
      { label: "Sample SKUs Tracked", value: "1,420" },
      { label: "Sample Open POs", value: "34" },
      { label: "Connected Modules", value: "06" },
    ],
    previewRows: [
      {
        col1: "Warehouse · Pune Camp",
        col2: "SKU Replenishment",
        col3: "Synced",
        col4: "1,420 Units",
      },
      {
        col1: "Vendor Procurement",
        col2: "Purchase Batch #409",
        col3: "Approved",
        col4: "PO Verified",
      },
      {
        col1: "HR & Payroll Cycle",
        col2: "Attendance Reconciliation",
        col3: "Verified",
        col4: "42 Staff",
      },
    ],
  },
  {
    id: "bs" as const,
    title: "Billing & Invoice System (BIS)",
    shortTitle: "BIS",
    tabLabel: "Billing · BIS",
    description:
      "Automated invoicing, GST/tax calculation, multi-currency billing, and payment reconciliation built for modern finance teams.",
    features: [
      "Automated GST Invoicing",
      "Payment Gateway Link Sync",
      "Recurring Subscription Cycles",
      "Receivables & Tax Reports",
    ],
    useCases: [
      "Retail stores issuing high-volume GST bills",
      "Agencies managing monthly client retainers",
      "Service teams automating UPI & card payment links",
    ],
    benefits: [
      "Minimize manual invoice & GST calculation mistakes",
      "Speed up receivables with one-click payment links",
      "Export accountant-ready tax summaries anytime",
    ],
    walkthrough: [
      {
        step: "01",
        title: "Generate GST Invoice",
        detail:
          "Select customer, HSN/SAC line items, and auto-calculated CGST/SGST/IGST.",
      },
      {
        step: "02",
        title: "Send Payment Link",
        detail:
          "Dispatch branded invoice PDFs with direct UPI, card, or gateway links.",
      },
      {
        step: "03",
        title: "Track Settlement",
        detail:
          "Monitor paid, partial, and overdue statuses with scheduled reminders.",
      },
      {
        step: "04",
        title: "Reconcile Tax Ledger",
        detail:
          "Export clean monthly receivables aging and GST filing summaries.",
      },
    ],
    image: "/image/Billing.jpg",
    video: PRODUCT_WALKTHROUGH_VIDEOS.bs.src,
    tag: "Finance & Tax Automation · Enterprise Suite",
    link: "",
    productPage: "/products/billing",
    details: {
      info: "Built to remove manual billing friction, PTS BIS handles tax rules, recurring schedules, branded PDF invoices, and real-time settlement status.",
    },
    previewStats: [
      { label: "Sample Invoices", value: "842" },
      { label: "Illustrative Match", value: "Synced" },
      { label: "GST Slabs Supported", value: "All" },
    ],
    previewRows: [
      {
        col1: "INV-SAMPLE-0814",
        col2: "Retainer Invoice",
        col3: "GST Paid",
        col4: "Reconciled",
      },
      {
        col1: "INV-SAMPLE-0815",
        col2: "Milestone Billing",
        col3: "Settled",
        col4: "UPI Link",
      },
      {
        col1: "INV-SAMPLE-0816",
        col2: "Monthly Cycle",
        col3: "Scheduled",
        col4: "Auto-Send",
      },
    ],
  },
];

const ALL_TABS: Array<{
  id: SuiteTabId;
  tabLabel: string;
  shortTitle: string;
}> = [
  ...products.map((p) => ({
    id: p.id,
    tabLabel: p.tabLabel,
    shortTitle: p.shortTitle,
  })),
  {
    id: "builder",
    tabLabel: "Scope Builder",
    shortTitle: "Builder",
  },
];

const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState<SuiteTabId>("crm");
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const [selectedRowIdx, setSelectedRowIdx] = useState(0);
  const [previewMode, setPreviewMode] = useState<
    "video" | "interactive" | "3d" | "screen"
  >("video");
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [isRequestDemoOpen, setIsRequestDemoOpen] = useState(false);
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  const activeProduct =
    products.find((product) => product.id === activeTab) ?? products[0];
  const currentWalkthrough =
    activeProduct.walkthrough[walkthroughStep] ?? activeProduct.walkthrough[0];
  const currentSampleRow =
    activeProduct.previewRows[selectedRowIdx] ?? activeProduct.previewRows[0];
  const archMode: TechArchMode =
    activeTab === "erp"
      ? "enterprise"
      : activeTab === "bs"
      ? "analytics"
      : "software";

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#product-builder") {
        setActiveTab("builder");
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    setWalkthroughStep(0);
    setSelectedRowIdx(0);
  }, [activeTab]);

  useEffect(() => {
    const closeOnEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPreviewModalOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEsc);
    return () => window.removeEventListener("keydown", closeOnEsc);
  }, []);

  return (
    <section
      id="products"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="bg-ivory-grid pointer-events-none absolute inset-0" />
      <span id="product-builder" className="pointer-events-none scroll-mt-24" />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="05A"
          label="The Solutions · Software & Custom Builder"
          theme="light"
          rightLabel="Enterprise Platforms & Scope Planner"
        />

        {/* Header + Hardware-Grade Segmented Switcher (CRM, ERP, BIS, Scope Builder) */}
        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="pts-section-title text-[#07111F]">
              CRM, ERP &amp; Billing{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Built to Scale.
              </span>
            </h2>

            <p className="pts-lead mt-1.5 text-[#475569]">
              Customizable business software for sales pipelines, multi-department ERP, GST billing, or custom scope planning.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="PTS product platforms and scope builder"
            onKeyDown={handleTablistKeyDown}
            className="no-scrollbar flex max-w-full shrink-0 flex-nowrap gap-1 overflow-x-auto rounded-xl border border-[#D5DEE8] bg-[#FFFFFF] p-1 shadow-sm"
          >
            {ALL_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] sm:min-h-[40px] sm:min-w-0 sm:px-3.5 ${
                    isSelected
                      ? "text-[#35E6FF]"
                      : "text-[#475569] hover:text-[#07111F]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="productSuiteTabPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#071525] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.id === "builder" && <Layers className="h-3.5 w-3.5" />}
                    <span>{isMobile ? tab.shortTitle : tab.tabLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Active Suite View OR Integrated Custom Scope Builder */}
        <AnimatePresence mode="wait">
          {activeTab === "builder" ? (
            <motion.div
              key="builder-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <ProductConfigurator theme="light" />
            </motion.div>
          ) : (
            <motion.div
              key={`product-view-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
            >
              {/* Left Product Thesis & Specification Card */}
              <div className="pts-surface-light order-2 flex flex-col justify-between p-5 shadow-[0_18px_46px_rgba(7,17,31,0.08)] sm:p-6 lg:order-1 lg:col-span-5">
                <div>
                  <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    {activeProduct.tag}
                  </p>

                  <h3 className="pts-subsection-title mb-1.5 text-[#07111F]">
                    {activeProduct.title}
                  </h3>

                  <p className="mb-3 text-sm leading-relaxed text-[#475569]">
                    {activeProduct.details.info}
                  </p>

                  <div className="mb-3 border-t border-[#E2E8F0] pt-2.5">
                    <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07111F]">
                      Key Modules
                    </p>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {activeProduct.features.map((feature, idx) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: idx * 0.05 }}
                          className="flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-2.5 py-1.5"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3478F6]" />
                          <span className="text-xs font-medium text-[#07111F]">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3 grid grid-cols-1 gap-2.5 border-t border-[#E2E8F0] pt-2.5 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3478F6]">
                        Business Use Cases
                      </p>
                      <ul className="space-y-1 text-xs leading-snug text-[#475569]">
                        {activeProduct.useCases.map((uc) => (
                          <li key={uc} className="flex items-start gap-1.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#3478F6]" />
                            <span>{uc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                        Operational Benefits
                      </p>
                      <ul className="space-y-1 text-xs leading-snug text-[#475569]">
                        {activeProduct.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-1.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#0077B6]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-3">
                  <button
                    type="button"
                    onClick={() => setIsRequestDemoOpen(true)}
                    className="pts-btn-primary text-xs"
                  >
                    <span>Request a Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <Link
                    to={activeProduct.productPage}
                    className="pts-btn-secondary-light text-xs"
                  >
                    <span>Explore {activeProduct.shortTitle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#3478F6]" />
                  </Link>
                </div>
              </div>

              {/* Right Obsidian Hardware-Grade SaaS Stage */}
              <div className="pts-stage-shell relative order-1 flex flex-col overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_28px_72px_rgba(4,10,19,0.32)] lg:order-2 lg:col-span-7">
                <ArchitecturalCorners theme="dark" />
                <div className="pts-hairline-sweep h-[2px] w-full bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]" />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] bg-[#07111F] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rotate-45 bg-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#35E6FF]">
                      {previewMode === "video"
                        ? `PTS ${activeProduct.shortTitle} · Product Recording`
                        : previewMode === "3d"
                        ? `3D Architecture · PTS ${activeProduct.shortTitle}`
                        : `Interactive View · PTS ${activeProduct.shortTitle}`}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Product stage view mode"
                    onKeyDown={handleTablistKeyDown}
                    className="flex flex-wrap items-center gap-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={previewMode === "video"}
                      onClick={() => setPreviewMode("video")}
                      className={`min-h-[44px] sm:min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                        previewMode === "video"
                          ? "bg-[#00D9FF] text-[#071525]"
                          : "text-[#C5D0DC] hover:text-white"
                      }`}
                    >
                      Video
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={previewMode === "interactive"}
                      onClick={() => setPreviewMode("interactive")}
                      className={`min-h-[44px] sm:min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                        previewMode === "interactive"
                          ? "bg-[#00D9FF] text-[#071525]"
                          : "text-[#C5D0DC] hover:text-white"
                      }`}
                    >
                      Workflow
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={previewMode === "3d"}
                      onClick={() => setPreviewMode("3d")}
                      className={`min-h-[44px] sm:min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                        previewMode === "3d"
                          ? "bg-[#00D9FF] text-[#071525]"
                          : "text-[#C5D0DC] hover:text-white"
                      }`}
                    >
                      3D Core
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={previewMode === "screen"}
                      onClick={() => setPreviewMode("screen")}
                      className={`min-h-[44px] sm:min-h-[36px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF] ${
                        previewMode === "screen"
                          ? "bg-[#00D9FF] text-[#071525]"
                          : "text-[#C5D0DC] hover:text-white"
                      }`}
                    >
                      Visual
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPreviewModalOpen(true)}
                      aria-label="Expand product preview"
                      className="ml-1 inline-flex h-11 w-11 sm:h-[36px] sm:w-[36px] items-center justify-center rounded-md border border-[#1E3A5F] text-[#C5D0DC] transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeTab}-${previewMode}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-1 flex-col"
                  >
                    {previewMode === "video" ? (
                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#040B14]">
                          <video
                            key={activeProduct.video}
                            src={activeProduct.video}
                            poster={activeProduct.image}
                            autoPlay
                            muted
                            loop
                            controls
                            playsInline
                            preload="metadata"
                            className="h-full w-full bg-[#040B14] object-contain"
                          />
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#14283D] pt-2.5 text-xs text-[#C5D0DC]">
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                              PTS Software Screen Recording
                            </p>
                            <p className="text-xs text-[#E2E8F0]">
                              Live workflow walkthrough of PTS {activeProduct.shortTitle}.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            {activeProduct.link ? (
                              <a
                                href={activeProduct.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
                              >
                                <span>Open Demo Sandbox</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setIsRequestDemoOpen(true)}
                                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
                              >
                                <span>Book Guided Demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setIsPreviewModalOpen(true)}
                              className="inline-flex min-h-[44px] sm:min-h-0 items-center font-semibold text-[#35E6FF] hover:text-white whitespace-nowrap"
                            >
                              Fullscreen →
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : previewMode === "interactive" ? (
                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] pb-3">
                            <div>
                              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                                Illustrative Interactive Workspace
                              </p>
                              <h4 className="pts-card-title text-[#F7F9FC]">
                                {activeProduct.title}
                              </h4>
                            </div>
                            {activeProduct.link ? (
                              <a
                                href={activeProduct.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
                              >
                                <span>Open Demo Sandbox</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setIsRequestDemoOpen(true)}
                                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
                              >
                                <span>Book Guided Demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>

                          <div className="mt-3 rounded-xl border border-[#14283D] bg-[#07111F] p-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                                Product Walkthrough
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {activeProduct.walkthrough.map((step, idx) => (
                                  <button
                                    key={step.step}
                                    type="button"
                                    onClick={() => setWalkthroughStep(idx)}
                                    className={`min-h-[44px] sm:min-h-0 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                                      walkthroughStep === idx
                                        ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                                        : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#00D9FF]/60"
                                    }`}
                                  >
                                    Step {step.step}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={`${activeProduct.id}-${currentWalkthrough.step}`}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.18 }}
                                className="mt-2 border-t border-[#14283D] pt-2"
                              >
                                <p className="font-display text-xs font-bold text-[#F7F9FC] sm:text-sm">
                                  {currentWalkthrough.step} ·{" "}
                                  {currentWalkthrough.title}
                                </p>
                                <p className="mt-0.5 text-xs leading-snug text-[#C5D0DC]">
                                  {currentWalkthrough.detail}
                                </p>
                              </motion.div>
                            </AnimatePresence>
                          </div>

                          <div className="mt-3 grid grid-cols-3 gap-2.5">
                            {activeProduct.previewStats.map((stat) => (
                              <div
                                key={stat.label}
                                className="rounded-lg border border-[#14283D] bg-[#07111F] p-2.5"
                              >
                                <p className="font-mono text-sm font-bold text-[#35E6FF] tabular-nums sm:text-lg">
                                  {stat.value}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-[#C5D0DC]">
                                  {stat.label}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="pts-table-wrap mt-3 rounded-lg border border-[#14283D] bg-[#07111F]">
                            <div className="min-w-[440px]">
                              <div className="grid grid-cols-4 border-b border-[#14283D] bg-[#0B192B] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00D9FF]">
                                <span>Sample Record</span>
                                <span>Workflow Step</span>
                                <span>Status</span>
                                <span className="text-right">Scope</span>
                              </div>
                              <div className="divide-y divide-[#14283D]">
                                {activeProduct.previewRows.map((row, rIdx) => {
                                  const isSelectedRow =
                                    rIdx === selectedRowIdx;
                                  return (
                                    <button
                                      key={row.col1}
                                      type="button"
                                      onClick={() => {
                                        setSelectedRowIdx(rIdx);
                                        setWalkthroughStep(
                                          Math.min(
                                            rIdx + 1,
                                            activeProduct.walkthrough.length - 1
                                          )
                                        );
                                      }}
                                      className={`grid min-h-[44px] sm:min-h-0 w-full grid-cols-4 items-center gap-2 px-3 py-2 text-left text-xs text-[#F7F9FC]/90 transition-colors ${
                                        isSelectedRow
                                          ? "bg-[#0B192B] ring-1 ring-inset ring-[#00D9FF]/40"
                                          : "hover:bg-[#0B192B]/70"
                                      }`}
                                    >
                                      <span className="truncate font-semibold text-[#F7F9FC]">
                                        {row.col1}
                                      </span>
                                      <span className="truncate text-[#C5D0DC]">
                                        {row.col2}
                                      </span>
                                      <span className="font-mono text-xs text-[#35E6FF]">
                                        {row.col3}
                                      </span>
                                      <span className="text-right font-mono font-semibold text-[#35E6FF] tabular-nums">
                                        {row.col4}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#14283D] pt-2.5 text-xs text-[#94A3B8]">
                          <span>
                            Selected: {currentSampleRow.col1} ({currentSampleRow.col4})
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsPreviewModalOpen(true)}
                            className="inline-flex min-h-[44px] sm:min-h-0 items-center font-semibold text-[#35E6FF] hover:text-white"
                          >
                            Inspect Full Screen →
                          </button>
                        </div>
                      </div>
                    ) : previewMode === "3d" ? (
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <TechArchitecture3D mode={archMode} compact />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#14283D] pt-3 text-xs text-[#C5D0DC]">
                          <span>
                            Interactive WebGL architecture stack for PTS{" "}
                            {activeProduct.shortTitle}.
                          </span>
                          {activeProduct.link ? (
                            <a
                              href={activeProduct.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
                            >
                              <span>Open Demo Sandbox</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setIsRequestDemoOpen(true)}
                              className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
                            >
                              <span>Book Guided Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => setIsPreviewModalOpen(true)}
                        className="group relative flex flex-1 cursor-pointer flex-col justify-between overflow-hidden bg-[#040B14]"
                      >
                        <ImageReveal
                          key={`screen-${activeProduct.id}`}
                          src={activeProduct.image}
                          alt={activeProduct.title}
                          aspectClassName="aspect-[16/10] w-full max-h-[340px]"
                          className="bg-[#040B14]"
                          imgClassName="p-3"
                          fit="contain"
                          overlayClassName="hidden"
                          frameAccent
                        />
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#14283D] bg-[#040A13]/95 px-5 py-3">
                          <div>
                            <h4 className="pts-card-title text-[#F7F9FC]">
                              {activeProduct.title}
                            </h4>
                            <p className="mt-0.5 text-xs text-[#C5D0DC]">
                              {activeProduct.link
                                ? "Click to inspect modal or open live sandbox"
                                : "Click to inspect walkthrough modal or request guided demo"}
                            </p>
                          </div>
                          {activeProduct.link ? (
                            <a
                              href={activeProduct.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="pts-btn-cyan text-xs"
                            >
                              <span>Live Sandbox</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsRequestDemoOpen(true);
                              }}
                              className="pts-btn-cyan text-xs"
                            >
                              <span>Guided Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {isPreviewModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#040A13]/92 p-2 backdrop-blur-md sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProduct.title} preview`}
            onClick={() => setIsPreviewModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#1E3A5F] bg-[#07111F] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsPreviewModalOpen(false)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-white transition-colors hover:border-[#00D9FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center p-6 text-center sm:p-10">
                <video
                  key={`modal-${activeProduct.video}`}
                  src={activeProduct.video}
                  poster={activeProduct.image}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="mb-6 max-h-[55vh] w-full rounded-xl border border-[#1E3A5F] bg-[#040B14] object-contain"
                />
                <h3 className="pts-subsection-title mb-2 text-[#F7F9FC]">
                  {activeProduct.title}
                </h3>
                <p className="mb-6 max-w-2xl text-sm text-[#C5D0DC]">
                  {activeProduct.details.info}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {activeProduct.link && (
                    <a
                      href={activeProduct.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pts-btn-cyan text-xs"
                    >
                      <span>Launch Live Sandbox</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setIsPreviewModalOpen(false);
                      setIsRequestDemoOpen(true);
                    }}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    Request Guided Setup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <RequestDemoModal
        isOpen={isRequestDemoOpen}
        onClose={() => setIsRequestDemoOpen(false)}
        defaultProduct={activeProduct.shortTitle}
      />
    </section>
  );
};

export default ProductsSection;
