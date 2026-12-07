import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import RequestDemoModal from "@/components/RequestDemoModal";
import BookingModal from "@/components/BookingModal";
import ProductConfigurator from "@/components/ProductConfigurator";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileText,
  GraduationCap,
  LineChart,
  Megaphone,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  Users,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";
import { handleTablistKeyDown } from "@/lib/validation";

const PRODUCT_FILTERS = [
  "All Platforms",
  "Sales & Pipeline",
  "Operations & ERP",
  "Billing & Finance",
  "EdTech & Training",
] as const;

type ProductFilter = (typeof PRODUCT_FILTERS)[number];

const Products = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("All Platforms");

  const openDemo = (productName: string) => {
    setDemoProduct(productName);
    setDemoModalOpen(true);
  };

  const products = [
    {
      title: "Customer Relationship Management (CRM)",
      shortName: "CRM",
      category: "Sales & Pipeline Automation",
      description:
        "Centralized sales pipeline and client management platform built to eliminate missed leads, track representative follow-ups, and connect website enquiries straight to revenue.",
      features: [
        "Unified Lead & Account Hub",
        "Custom Deal Pipeline Stages",
        "Automated Follow-up Reminders",
        "Representative Task Routing",
        "Client Call & Email Timeline",
        "Territory & Role Permissions",
        "Quotation Follow-up Tracking",
        "Billing & ERP Sync Ready",
      ],
      benefits: [
        "Centralize web, WhatsApp & campaign leads",
        "Eliminate scattered customer spreadsheets",
        "Improve follow-up consistency across teams",
        "Connect sales wins straight to invoicing",
      ],
      useCases: "Real Estate · Agencies · B2B Sales · Education Admissions",
      pricing: "Custom Deployment & Setup",
      href: "/products/crm",
      image: MEDIA_PHOTOS.products.crmPreview,
      imageAlt: "PTS CRM platform dashboard showcase",
      icon: Users,
    },
    {
      title: "Enterprise Resource Planning (ERP)",
      shortName: "ERP",
      category: "Unified Business Operations",
      description:
        "Modular business operations software uniting inventory, finance, payroll, procurement, and reporting into a single auditable ledger built for growing enterprises.",
      features: [
        "Multi-Warehouse Inventory Control",
        "GST-Ready Accounting & Ledgers",
        "CRM & Sales Pipeline Sync",
        "HR, Attendance & Payroll",
        "Vendor & Supply Chain Tracking",
        "Project Costing & Milestones",
        "Executive BI Dashboards",
        "Multi-Entity Branch Support",
      ],
      benefits: [
        "Coordinate inventory, procurement & finance",
        "Real-time cash flow and stock visibility",
        "Eliminate manual spreadsheet reconciliation",
        "Role-based approvals and audit logs",
      ],
      useCases: "Manufacturing · Distribution · Retail Chains · B2B Operations",
      pricing: "Starting from ₹5,00,000",
      href: "/products/erp",
      image: MEDIA_PHOTOS.products.erpPreview,
      imageAlt: "PTS Enterprise Resource Planning operations interface",
      icon: Building2,
    },
    {
      title: "Billing & Invoice System (BIS)",
      shortName: "BIS",
      category: "Finance & Payment Automation",
      description:
        "Automated invoicing and collection platform supporting multi-currency ledgers, GST calculations, payment gateway links, and recurring subscriptions.",
      features: [
        "Automated Invoice Generation",
        "Razorpay, Stripe & UPI Links",
        "Multi-Currency Settlements",
        "Automated GST & Tax Rules",
        "Recurring Subscription Billing",
        "Self-Serve Customer Portal",
        "Receivables Aging Reports",
        "REST API & Webhook Sync",
      ],
      benefits: [
        "Cut manual invoice & GST calculation friction",
        "Share one-click UPI & gateway checkout links",
        "Automate tax reconciliation & filing prep",
        "Full audit trail on every transaction",
      ],
      useCases: "Retail Commerce · Agencies · Retainer Practices · Wholesale",
      pricing: "Starting from ₹1,50,000",
      href: "/products/billing",
      image: MEDIA_PHOTOS.products.billingPreview,
      imageAlt: "PTS Billing and Invoice System product overview",
      icon: CreditCard,
    },
    {
      title: "Learning Management System (LMS)",
      shortName: "LMS",
      category: "EdTech & Corporate Training",
      description:
        "An online learning platform for universities, coaching academies, and corporate training teams — combining structured video delivery, assessments, and cohort tracking.",
      features: [
        "Course Creation & Curriculum Builder",
        "Adaptive HD Video Streaming",
        "Real-Time Learner Progress Tracking",
        "Automated Quiz & Assessment Engine",
        "Instant Certificate Generation",
        "Mobile Responsive Portal",
        "Multi-Language Support",
        "Cohort Analytics & Exports",
      ],
      benefits: [
        "Streamline institutional training delivery",
        "Provide structured quizzes & certificates",
        "Monitor batches and instructor metrics live",
        "Deploy under your custom institutional brand",
      ],
      useCases: "Academies · Universities · Corporate Onboarding",
      pricing: "Starting from ₹2,00,000",
      href: "/products/lms",
      image: MEDIA_PHOTOS.products.lmsPreview,
      imageAlt: "PTS Learning Management System interface and module workspace",
      icon: GraduationCap,
    },
  ];

  const startupSolutions = [
    {
      title: "Business Plan Development",
      description: "Financial modeling, go-to-market roadmaps, and operational structure.",
      href: "/products/startup/business-planning",
      icon: ClipboardList,
    },
    {
      title: "MVP Development",
      description: "Production-ready web and mobile MVPs built for fast market validation.",
      href: "/products/startup/mvp-development",
      icon: Rocket,
    },
    {
      title: "Market Research",
      description: "Primary sizing, competitor benchmarking, and buyer persona analysis.",
      href: "/products/startup/market-research",
      icon: Search,
    },
    {
      title: "Pitch & Resume Studio",
      description: "Founder decks, executive profiles, and hiring-ready documentation.",
      href: "/products/startup/resume-services",
      icon: BarChart3,
    },
    {
      title: "Startup Digital Marketing",
      description: "Full-funnel SEO, PPC, and social acquisition structured for early growth.",
      href: "/products/startup/digital-marketing",
      icon: Megaphone,
    },
  ];

  const growthSolutions = [
    {
      title: "SEO Optimization",
      description: "Technical SEO, schema architecture, and compounding organic traffic.",
      href: "/products/growth/seo-services",
      icon: LineChart,
    },
    {
      title: "Social Media Growth",
      description: "Brand editorial systems across LinkedIn, Instagram, and YouTube.",
      href: "/products/growth/social-media",
      icon: Share2,
    },
    {
      title: "Content Strategy",
      description: "High-authority technical articles, case studies, and conversion copy.",
      href: "/products/growth/content-strategy",
      icon: FileText,
    },
    {
      title: "Lead Generation",
      description: "Multi-channel acquisition funnels integrated directly with your CRM.",
      href: "/products/growth/lead-generation",
      icon: Megaphone,
    },
  ];

  const filterMap: Record<string, ProductFilter> = {
    CRM: "Sales & Pipeline",
    ERP: "Operations & ERP",
    BIS: "Billing & Finance",
    LMS: "EdTech & Training",
  };

  const visibleProducts =
    activeFilter === "All Platforms"
      ? products
      : products.filter((product) => filterMap[product.shortName] === activeFilter);

  return (
    <Layout>
      <SeoHead
        title="Software Products (CRM, ERP, Billing, LMS) | Pawar Technology Services (PTS)"
        description="Explore PTS customizable business platforms: CRM, Enterprise Resource Planning (ERP), Billing & Invoice System (BIS), LMS, and Startup Launchpad programs."
        path="/products"
      />

      <SubpageHero
        variant="split"
        tone="electric"
        eyebrow="PTS Software Suite"
        title="CRM, ERP & Billing Systems Built to"
        accentTitle="Scale Operations"
        description="Customizable CRM, ERP, Billing & Invoice (BIS), and LMS software engineered by our Pune product team to replace fragmented spreadsheets with measurable control."
        image={MEDIA_PHOTOS.products.suiteBanner}
        imageAlt="Pawar Technology Services software engineering environment"
        imageCaption="Custom Software Platforms · Built in Pune"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Products" }]}
        actions={
          <>
            <MagneticButton>
              <button
                type="button"
                onClick={() => openDemo("Enterprise Software Suite")}
                className="pts-btn-cyan"
              >
                <span>Request Product Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-secondary-dark"
            >
              Book Consultation
            </button>
          </>
        }
        rightSlot={
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#C7D2DE]">
            <span className="inline-flex items-center gap-2 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#00D9FF]" />
              Dedicated customization &amp; onboarding included
            </span>
            <span className="font-mono text-[#35E6FF] tabular-nums">
              4 Core Suites · 8 Growth Tracks
            </span>
          </div>
        }
      />

      {/* Chapter 01: Core Enterprise Products — Atmospheric Ivory Editorial Surface */}
      <section className="pts-section bg-ivory-editorial relative border-b border-[#D5DEE8]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Proprietary Software Platforms"
            theme="light"
            rightLabel="CRM · ERP · BIS · LMS"
          />

          <SectionHeader
            theme="light"
            eyebrow="Core Platforms"
            title="Modular Business"
            editorialAccent="Systems"
            description="Each suite deploys independently or integrates cleanly with your website lead forms, accounting, and cloud infrastructure."
            rightSlot={
              <div
                role="tablist"
                aria-label="Filter PTS software platforms"
                onKeyDown={handleTablistKeyDown}
                className="flex flex-wrap gap-2"
              >
                {PRODUCT_FILTERS.map((cat) => {
                  const active = activeFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(cat)}
                      className={`relative min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                        active
                          ? "border-[#00D9FF] text-[#35E6FF] shadow-sm"
                          : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="productsPageFilterPill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-[11px] bg-[#071525]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            }
          />

          <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-10"
          >
            {visibleProducts.map((product, index) => {
              const Icon = product.icon;
              return (
                <RevealBlock key={product.shortName} delay={Math.min(index * 0.05, 0.18)}>
                <SpotlightFrame
                  theme="light"
                  className="rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_18px_48px_rgba(4,10,19,0.06)] transition-all hover:border-[#0077B6]/60"
                >
                  <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <article className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12 ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                            <Icon className="h-4 w-4 text-[#3478F6]" />
                            <span>{product.category}</span>
                          </div>
                          <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#64748B] tabular-nums">
                            0{index + 1} / {product.shortName}
                          </span>
                        </div>

                        <h3 className="pts-subsection-title mt-4 text-[#07111F]">
                          {product.title}
                        </h3>

                        <p className="mt-3.5 text-sm leading-7 text-[#475569] sm:text-base">
                          {product.description}
                        </p>

                        <p className="mt-4 border-y border-[#E6ECF3] py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#14283D]">
                          Ideal For:{" "}
                          <span className="text-[#3478F6]">{product.useCases}</span>
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {product.benefits.map((benefit) => (
                            <div
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-[#475569]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECF3] pt-6">
                        <div>
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                            Deployment Tier
                          </p>
                          <p className="mt-0.5 font-mono text-lg font-bold text-[#07111F] tabular-nums sm:text-xl">
                            {product.pricing}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          <Link
                            to={product.href}
                            className="pts-btn-primary bg-[#071525] text-sm text-white hover:bg-[#0077B6]"
                          >
                            <span>Explore {product.shortName}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openDemo(product.title)}
                            className="pts-btn-secondary-light text-sm"
                          >
                            Request Demo
                          </button>
                          <Link
                            to={`/contact?product=${encodeURIComponent(product.title)}`}
                            className="pts-btn-secondary-light text-sm"
                          >
                            Enquire
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`flex flex-col justify-between border-t border-[#E6ECF3] bg-[#F7F9FC]/85 p-6 sm:p-8 lg:col-span-6 lg:border-t-0 ${
                        index % 2 === 1
                          ? "lg:order-1 lg:border-r"
                          : "lg:border-l"
                      }`}
                    >
                      <ImageReveal
                        src={product.image}
                        alt={product.imageAlt}
                        fit={product.image.startsWith("/media/") ? "cover" : "contain"}
                        aspectClassName="aspect-[16/9]"
                        className="rounded-xl border border-[#D5DEE8] bg-[#040A13]"
                        imgClassName={product.image.startsWith("/media/") ? "" : "p-2.5"}
                        overlayClassName={
                          product.image.startsWith("/media/")
                            ? "bg-gradient-to-t from-[#071525]/45 via-transparent to-transparent"
                            : "hidden"
                        }
                      />

                      <div className="mt-6">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                          Included Capabilities
                        </p>
                        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {product.features.map((feature, idx) => (
                            <div
                              key={feature}
                              className="flex items-center gap-2.5 text-sm text-[#07111F]"
                            >
                              <span className="font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </SpotlightFrame>
                </RevealBlock>
              );
            })}
          </motion.div>
          </AnimatePresence>

          {/* Responsive Suite Comparison Matrix */}
          <div
            id="suite-matrix"
            className="mt-14 scroll-mt-28 overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_38px_rgba(4,10,19,0.05)]"
          >
            <div className="pts-hairline-cyan h-[2px] w-full" />
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6ECF3] px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                  Platform Comparison Matrix
                </p>
                <h3 className="pts-subsection-title mt-1 text-[#07111F]">
                  Match Each Suite to Your Operational Need
                </h3>
              </div>
              <Link to="/contact?tab=estimator" className="pts-btn-secondary-light text-xs">
                Estimate Custom Scope
              </Link>
            </div>

            <div className="pts-table-wrap overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-[#D5DEE8] bg-[#FAFBFD] font-mono text-xs uppercase tracking-[0.1em] text-[#0077B6]">
                  <tr>
                    <th className="px-6 py-3.5">Platform</th>
                    <th className="px-6 py-3.5">Primary Focus</th>
                    <th className="px-6 py-3.5">Target Teams</th>
                    <th className="px-6 py-3.5">Starting Investment</th>
                    <th className="px-6 py-3.5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6ECF3] text-[#475569]">
                  {products.map((p) => (
                    <tr key={`row-${p.shortName}`} className="transition-colors hover:bg-[#FAFBFD]">
                      <td className="px-6 py-4 font-display font-bold text-[#07111F]">
                        {p.shortName} · <span className="font-sans text-xs font-medium text-[#475569]">{p.category}</span>
                      </td>
                      <td className="px-6 py-4 text-xs leading-relaxed">
                        {p.benefits[0]} &amp; {p.benefits[1].toLowerCase()}
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-[#07111F]">
                        {p.useCases}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs font-bold text-[#0077B6] tabular-nums">
                        {p.pricing}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={p.href}
                          className="inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1 font-mono text-xs font-bold text-[#07111F] hover:text-[#0077B6]"
                        >
                          <span>Inspect {p.shortName}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 02: Startup & Growth Enablement — Obsidian Cinema Surface */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45" />
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Venture Launchpad & Digital Growth"
            theme="dark"
            rightLabel="9 Specialized Practice Tracks"
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.18fr_0.82fr]">
            <div>
              <p className="pts-eyebrow text-[#00D9FF]">
                Startup &amp; Growth Practice
              </p>
              <h2 className="pts-section-title mt-3 text-white">
                Advisory Programs{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Beyond Software
                </span>
              </h2>
              <p className="pts-lead mt-3.5 text-[#C7D2DE]">
                Navigate each dedicated startup blueprint and growth track directly—from MVP product scoping to compounding inbound revenue.
              </p>
            </div>
            <ImageReveal
              src={MEDIA_PHOTOS.products.startupStudio}
              alt="Collaborative workspace at Pawar Technology Services"
              aspectClassName="aspect-[16/9]"
              className="rounded-xl border border-[#1E3A5F]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <p className="pts-eyebrow mb-4 text-[#35E6FF]">
                01. Startup Launch Tracks
              </p>
              <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {startupSolutions.map((solution) => {
                  const Icon = solution.icon;
                  return (
                    <StaggerItem key={solution.title}>
                    <Link
                      to={solution.href}
                      className="pts-glass-dark group flex h-full flex-col justify-between rounded-xl p-5 transition-all hover:border-[#00D9FF]/60"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <Icon className="h-5 w-5 text-[#00D9FF]" />
                          <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-colors group-hover:text-[#35E6FF]" />
                        </div>
                        <h3 className="pts-card-title mt-4 text-white transition-colors group-hover:text-[#35E6FF]">
                          {solution.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#C7D2DE]">
                          {solution.description}
                        </p>
                      </div>
                    </Link>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>

            <div>
              <p className="pts-eyebrow mb-4 text-[#35E6FF]">
                02. Digital Growth Programs
              </p>
              <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {growthSolutions.map((solution) => {
                  const Icon = solution.icon;
                  return (
                    <StaggerItem key={solution.title}>
                    <Link
                      to={solution.href}
                      className="pts-glass-dark group flex h-full flex-col justify-between rounded-xl p-5 transition-all hover:border-[#00D9FF]/60"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <Icon className="h-5 w-5 text-[#35E6FF]" />
                          <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-colors group-hover:text-[#35E6FF]" />
                        </div>
                        <h3 className="pts-card-title mt-4 text-white transition-colors group-hover:text-[#35E6FF]">
                          {solution.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#C7D2DE]">
                          {solution.description}
                        </p>
                      </div>
                    </Link>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 03: Build Your Own Digital Product Configurator */}
      <section className="pts-section bg-[#FAFBFD] border-b border-[#D5DEE8] text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Custom Scope Planner"
            theme="light"
            rightLabel="Build Your Own Digital Product"
          />
          <SectionHeader
            theme="light"
            eyebrow="Build Your Own Digital Product"
            title="Configure a Custom"
            editorialAccent="Product Scope"
            description="Select your domain, desired digital product type, core feature modules, and integrations to generate a structured concept scope brief for PTS architects."
          />
          <ProductConfigurator theme="light" />
        </div>
      </section>

      {/* Bottom CTA — Crisp Ivory Editorial Banner */}
      <section className="pts-section-tight bg-ivory-editorial">
        <RevealBlock className="pts-container text-center">
          <p className="pts-eyebrow text-[#0077B6]">
            Guided Product Walkthrough
          </p>
          <h2 className="pts-section-title mt-3 text-[#07111F]">
            Deploy the Right System for{" "}
            <span className="font-editorial italic font-normal text-[#0077B6]">
              Your Workflow
            </span>
          </h2>
          <p className="pts-lead mx-auto mt-4 text-[#475569]">
            Book a personalized live session with our Pune engineering architects to review customization, data migration, and rollout timelines.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <MagneticButton>
              <button
                type="button"
                onClick={() => openDemo("Custom Product Suite")}
                className="pts-btn-cyan"
              >
                <span>Schedule Product Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
            <Link to="/contact" className="pts-btn-secondary-light">
              Request Custom Proposal
            </Link>
          </div>
        </RevealBlock>
      </section>

      <RequestDemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        defaultProduct={demoProduct}
      />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default Products;