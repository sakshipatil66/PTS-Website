import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  CinematicMask,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS, PRODUCT_WALKTHROUGH_VIDEOS } from "@/data/mediaAssets";
import InteractiveProductDemo from "@/components/products/InteractiveProductDemo";
import ProductSuiteSwitcher from "@/components/products/ProductSuiteSwitcher";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import RequestDemoModal from "@/components/RequestDemoModal";
import BookingModal from "@/components/BookingModal";
import {
  ArrowRight,
  BarChart,
  Briefcase,
  CheckCircle2,
  DollarSign,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Package,
  Play,
  Settings,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";

const ERP = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const modules = [
    {
      icon: Package,
      title: "01. Inventory & Warehouse",
      description:
        "Real-time SKU tracking across warehouses, reorder threshold alerts, and batch serialization.",
    },
    {
      icon: DollarSign,
      title: "02. Finance & GST Accounting",
      description:
        "General ledger, GST-ready invoicing, vendor payables, and multi-currency reconciliation.",
    },
    {
      icon: Users,
      title: "03. HR & Payroll Suite",
      description:
        "Attendance records, automated salary slips, statutory deductions, and leave approvals.",
    },
    {
      icon: BarChart,
      title: "04. Business Intelligence",
      description:
        "Executive profitability dashboards, margin reporting, and scheduled automated exports.",
    },
    {
      icon: Settings,
      title: "05. Production & BOM",
      description:
        "Bill of materials scheduling, quality check gates, and shop-floor capacity utilization.",
    },
    {
      icon: Globe,
      title: "06. Multi-Company Control",
      description:
        "Unify subsidiaries, retail outlets, and regional branches inside a single role-based workspace.",
    },
  ];

  const benefits = [
    "Unify sales, inventory, and finance into one ledger",
    "Real-time stock visibility across branches and warehouses",
    "Automate GST accounting, procurement approvals, and HR payroll",
    "Replace fragmented spreadsheets with structured role permissions",
    "Maintain complete approval trails and financial audit logs",
    "Cloud-hosted reliability with mobile browser access",
  ];

  const industries = [
    { name: "Manufacturing", icon: Factory, description: "BOM & shop-floor production schedules" },
    { name: "Retail & Distribution", icon: ShoppingBag, description: "Multi-store SKU & POS syncing" },
    { name: "Healthcare", icon: HeartPulse, description: "Pharmacy inventory & procurement control" },
    { name: "Education", icon: GraduationCap, description: "Campus finance, stores & payroll" },
    { name: "Logistics", icon: Truck, description: "Dispatch tracking & fleet expenses" },
    { name: "Professional Services", icon: Briefcase, description: "Project costing & resource utilization" },
  ];

  const timeline = [
    { step: "01", title: "Discovery & Process Mapping", duration: "2–4 weeks" },
    { step: "02", title: "Core Module Configuration", duration: "4–8 weeks" },
    { step: "03", title: "Data Migration & UAT", duration: "2–4 weeks" },
    { step: "04", title: "Staff Training & Go-Live", duration: "1–2 weeks" },
  ];

  return (
    <Layout>
      <SeoHead
        title="Enterprise Resource Planning (ERP) Suite | Pawar Technology Services (PTS)"
        description="Unified PTS ERP software synchronizing multi-branch inventory, GST accounting, procurement batches, and payroll."
        path="/products/erp"
      />
      <SubpageHero
        variant="split"
        tone="electric"
        eyebrow="Enterprise Resource Planning"
        title="Unified Business Operations on"
        accentTitle="One Ledger"
        description="Complete ERP software built to synchronize inventory, GST finance, procurement, and HR across Indian mid-market enterprises."
        image={MEDIA_PHOTOS.products.erpPreview}
        imageAlt="PTS Enterprise Resource Planning software interface"
        imageFit="contain"
        imageCaption="PTS ERP Workspace · Inventory, GST Finance & HR"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "ERP" },
        ]}
        actions={
          <>
            <MagneticButton>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="pts-btn-cyan"
              >
                <span>Request ERP Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-secondary-dark"
            >
              Schedule Consultation
            </button>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF]">Multi-Branch</p>
              <p className="text-xs text-[#C7D2DE]">Warehouse Sync</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white">GST-Ready</p>
              <p className="text-xs text-[#C7D2DE]">Accounting Ledgers</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white">HR &amp; Payroll</p>
              <p className="text-xs text-[#C7D2DE]">Staff Attendance</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF]">Modular</p>
              <p className="text-xs text-[#C7D2DE]">Phased Rollout</p>
            </div>
          </div>
        }
      />

      <ProductSuiteSwitcher current="erp" />

      {/* Chapter 01: Official PTS ERP Walkthrough Video Showcase — Charcoal Atelier */}
      <section className="pts-section-tight bg-charcoal-atelier relative overflow-x-clip border-b border-[#1E3A5F]/60 text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Official Product Recording"
            theme="dark"
            rightLabel="Multi-Branch ERP Ledger"
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow flex items-center gap-2 text-[#00D9FF]">
                  <Play className="h-3.5 w-3.5" />
                  <span>Official PTS Product Walkthrough</span>
                </p>
              </div>
              <h2 className="pts-subsection-title mt-4 text-white">
                Explore the PTS ERP{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Platform
                </span>
              </h2>
              <p className="pts-lead mt-3 text-[#C7D2DE]">
                Preview actual inventory, warehouse, finance, and multi-branch control views recorded straight inside the PTS Enterprise Resource Planning interface.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Book Live ERP Walkthrough</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <div className="lg:col-span-7">
              <CinematicMask className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_28px_72px_rgba(2,6,14,0.75)]">
                <div className="pts-hairline-cyan h-[2px] w-full" />
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] bg-[#0B1930] px-4 py-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                    {PRODUCT_WALKTHROUGH_VIDEOS.erp.label}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                    Actual Software Recording
                  </span>
                </div>
                <video
                  src={PRODUCT_WALKTHROUGH_VIDEOS.erp.src}
                  poster={PRODUCT_WALKTHROUGH_VIDEOS.erp.poster}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-[#040A13] object-contain"
                />
              </CinematicMask>
            </div>
          </div>
        </div>
      </section>

      <InteractiveProductDemo
        mode="erp"
        onRequestDemo={() => setDemoOpen(true)}
        onBookConsultation={() => setBookingOpen(true)}
      />

      {/* Chapter 02: Core Modules — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Department Suites"
            theme="light"
            rightLabel="6 Operational Suites"
          />

          <SectionHeader
            theme="light"
            eyebrow="Modular Architecture"
            title="Coordinate Every"
            editorialAccent="Department"
            description="Deploy individual operational modules first or roll out the complete ERP suite simultaneously."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <StaggerItem key={module.title}>
                  <SpotlightFrame
                    theme="light"
                    className="h-full rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_14px_36px_rgba(4,10,19,0.05)] transition-all hover:border-[#0077B6]/60"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {module.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {module.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Chapter 03: Industries & Timeline — Obsidian Cinema */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Sector Fit & Rollout"
            theme="dark"
            rightLabel="6 Vertical Templates"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Sector Fit"
            title="Tailored to Industry"
            editorialAccent="Workflows"
            description="Pre-configured templates accelerate onboarding across manufacturing, retail, distribution, and services."
          />

          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <StaggerItem key={industry.name}>
                  <div className="pts-glass-dark h-full rounded-xl p-6 transition-all hover:border-[#00D9FF]/60">
                    <Icon className="h-6 w-6 text-[#00D9FF]" />
                    <h3 className="pts-card-title mt-4 text-white">
                      {industry.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#C7D2DE]/85">
                      {industry.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <RevealBlock direction="left">
              <p className="pts-eyebrow text-[#00D9FF]">Operational Impact</p>
              <h3 className="pts-subsection-title mt-3 text-white">
                Proven Outcomes Across{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Departments
                </span>
              </h3>
              <div className="mt-6 space-y-3.5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <span className="text-sm leading-6 text-[#C7D2DE]/90">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="pts-glass-dark overflow-hidden rounded-2xl">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="p-7 sm:p-8">
                <h3 className="pts-subsection-title text-white">
                  Rollout &amp; Implementation Cadence
                </h3>
                <div className="mt-6 space-y-5">
                  {timeline.map((phase) => (
                    <div
                      key={phase.step}
                      className="flex items-center justify-between border-b border-[#14283D] pb-4 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-mono text-sm font-bold text-[#00D9FF] tabular-nums">
                          {phase.step}
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {phase.title}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#35E6FF] tabular-nums">
                        {phase.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Chapter 04: Pricing Tiers — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial overflow-x-clip">
        <div className="pts-container">
          <SectionIndexRail
            chapter="04"
            label="Licensing & Investment"
            theme="light"
            rightLabel="Flexible Deployment Tiers"
          />

          <SectionHeader
            theme="light"
            align="center"
            eyebrow="Licensing Tiers"
            title="Transparent"
            editorialAccent="Investment"
            description="Structured ERP deployment bundles tailored to user count and module complexity."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                name: "Small Business",
                price: "₹5,00,000",
                subtitle: "Up to 25 users · core operational modules",
                items: [
                  "Inventory & Stock Control",
                  "GST Financial Accounting",
                  "Core Management Reports",
                ],
                featured: false,
              },
              {
                name: "Medium Business",
                price: "₹12,00,000",
                subtitle: "Up to 100 users · complete integrated suite",
                items: [
                  "All Core Operations Modules",
                  "Executive BI Dashboards",
                  "Mobile Browser Access",
                  "Priority Engineering Support",
                ],
                featured: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                subtitle: "Unlimited users · multi-entity architecture",
                items: [
                  "Custom Workflow Development",
                  "Multi-Company Consolidation",
                  "Private Cloud or On-Premise Option",
                  "Dedicated 24/7 SLA Team",
                ],
                featured: false,
              },
            ].map((tier) => (
              <StaggerItem key={tier.name}>
                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-8 ${
                    tier.featured
                      ? "bg-obsidian-cinema border-[#00D9FF]/70 text-white shadow-[0_24px_64px_rgba(7,21,37,0.34)]"
                      : "border-[#D5DEE8] bg-white text-[#07111F] shadow-[0_12px_32px_rgba(4,10,19,0.04)]"
                  }`}
                >
                {tier.featured && (
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-[2px]" />
                )}
                <div>
                  {tier.featured && (
                    <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#35E6FF]">
                      Recommended · Most Popular
                    </p>
                  )}
                  <h3 className="font-display text-2xl font-bold">{tier.name}</h3>
                  <p
                    className={`mt-2 text-sm ${
                      tier.featured ? "text-[#C7D2DE]/85" : "text-[#475569]"
                    }`}
                  >
                    {tier.subtitle}
                  </p>
                  <div className="mt-5 font-mono text-4xl font-extrabold tabular-nums">
                    {tier.price}
                  </div>
                  <ul className="mt-7 space-y-3 border-t border-current/10 pt-6">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? "text-[#00D9FF]" : "text-[#0077B6]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {tier.price === "Custom" ? (
                  <Link
                    to="/contact?product=Enterprise%20ERP"
                    className="pts-btn-primary mt-8 min-h-[44px] w-full bg-[#071525] hover:bg-[#0077B6] hover:text-white"
                  >
                    Contact Sales
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className={`mt-8 min-h-[44px] w-full ${
                      tier.featured
                        ? "pts-btn-cyan"
                        : "pts-btn-primary bg-[#071525] text-white hover:bg-[#0077B6]"
                    }`}
                  >
                    Request ERP Quote
                  </button>
                )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <RelatedSolutionsBand
        chapter="05"
        railLabel="Integrated Suite"
        title="Connect Your ERP With"
        accentTitle="Sales & Billing."
        description="Unify customer pipelines, GST invoicing, and hardened infrastructure alongside your ERP rollout."
        theme="dark"
        items={[
          {
            eyebrow: "Sales Pipeline",
            title: "PTS CRM Suite",
            description: "Route website and enterprise RFQ inquiries directly into your ERP order workflow.",
            to: "/products/crm",
            ctaLabel: "Explore CRM Suite",
          },
          {
            eyebrow: "Receivables & Tax",
            title: "Billing & Invoice System (BIS)",
            description: "Automate GST tax rules, recurring retainers, and one-click UPI payment links.",
            to: "/products/billing",
            ctaLabel: "Explore Billing System",
          },
          {
            eyebrow: "Hardened Hosting",
            title: "Cybersecurity & Cloud",
            description: "Protect financial ledgers and employee portals with OWASP audits and private VPCs.",
            to: "/it/cybersecurity",
            ctaLabel: "Explore Security Practice",
          },
        ]}
      />

      <RequestDemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        defaultProduct="Enterprise Resource Planning (ERP)"
      />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService="Enterprise ERP Implementation"
      />
    </Layout>
  );
};

export default ERP;
