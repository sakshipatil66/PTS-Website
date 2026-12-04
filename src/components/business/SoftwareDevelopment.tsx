import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import {
  AmbientCyanField,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  Headphones,
  Settings2,
  Users,
  WalletCards,
} from "lucide-react";

const services = [
  {
    title: "CRM Platforms",
    category: "Sales & Growth",
    icon: Users,
    description:
      "Customer relationship platforms centralizing lead scoring, sales pipelines, WhatsApp/email logs, and forecast dashboards.",
    features: [
      "Lead tracking & qualification automation",
      "Customer segmentation & activity timelines",
      "Pipeline stage rules & follow-up alerts",
      "Real-time revenue analytics dashboards",
    ],
    image: MEDIA_PHOTOS.products.crmPreview,
  },
  {
    title: "ERP Systems",
    category: "Operations",
    icon: Database,
    description:
      "Unified enterprise resource planning connecting accounting, inventory, HR payroll, procurement, and plant scheduling.",
    features: [
      "Financial ledgers & approval workflows",
      "Multi-warehouse inventory control",
      "HR, attendance & payroll compliance",
      "Production & vendor scheduling",
    ],
    image: MEDIA_PHOTOS.products.erpPreview,
  },
  {
    title: "Billing & Invoicing Software",
    category: "Finance",
    icon: WalletCards,
    description:
      "GST-compliant invoicing and subscription billing software with automated reminders and payment reconciliation.",
    features: [
      "GST-ready tax calculation & e-invoices",
      "Recurring retainers & auto-reminders",
      "Payment gateway & UPI reconciliation",
      "Audit-ready exportable financial reports",
    ],
    image: MEDIA_PHOTOS.products.billingPreview,
  },
  {
    title: "Customization & API Integrations",
    category: "Custom Build",
    icon: Settings2,
    description:
      "Custom workflow modules, third-party payment/ERP bridges, and legacy software modernization tailored to your stack.",
    features: [
      "Bespoke feature & module engineering",
      "Secure REST/Webhook API middleware",
      "Legacy database & UI modernization",
      "Cross-system workflow automation",
    ],
    image: MEDIA_PHOTOS.services.softwareDev,
  },
  {
    title: "Training & Lifecycle Support",
    category: "Long-Term SLA",
    icon: Headphones,
    description:
      "Structured staff onboarding, role-based playbooks, proactive monitoring, and continuous post-launch enhancements.",
    features: [
      "Department-wise team onboarding",
      "Dedicated support desk & patching",
      "Routine security & dependency audits",
      "Clear SOP documentation & walkthroughs",
    ],
    image: MEDIA_PHOTOS.office.careersHub,
  },
  {
    title: "Technical Consultation & Strategy",
    category: "Advisory",
    icon: BarChart3,
    description:
      "Process mapping and build-vs-buy advisory to align software investments with real operational bottlenecks.",
    features: [
      "Workflow bottleneck diagnostics",
      "Architecture & vendor evaluation",
      "Phased rollout & migration roadmaps",
      "Total cost & ROI modeling",
    ],
    image: MEDIA_PHOTOS.services.consulting,
  },
];

const technologies = [
  { name: "React.js", category: "Frontend", symbol: "R" },
  { name: "Next.js", category: "Full-Stack", symbol: "N" },
  { name: "TypeScript", category: "Language", symbol: "TS" },
  { name: "Node.js", category: "Backend", symbol: "JS" },
  { name: "Python", category: "Backend", symbol: "Py" },
  { name: "PHP", category: "Backend", symbol: "PHP" },
  { name: "PostgreSQL", category: "Database", symbol: "PG" },
  { name: "MongoDB", category: "Database", symbol: "M" },
  { name: "AWS", category: "Cloud", symbol: "AWS" },
  { name: "Docker", category: "Containers", symbol: "DK" },
  { name: "Kubernetes", category: "Orchestration", symbol: "K8s" },
  { name: "GraphQL", category: "API Layer", symbol: "GQL" },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Workflow Audit",
    description:
      "Map internal bottlenecks, team roles, data sources, and compliance constraints before drafting specs.",
    image: MEDIA_PHOTOS.services.consulting,
    deliverables: ["Process Audit", "Technical Specs", "Delivery Timeline"],
  },
  {
    step: "02",
    title: "Solution Architecture",
    description:
      "Design database schemas, user permission tiers, integration endpoints, and cloud deployment topology.",
    image: MEDIA_PHOTOS.services.uiuxDesign,
    deliverables: ["Architecture Plan", "Schema Model", "Security Spec"],
  },
  {
    step: "03",
    title: "Iterative Engineering",
    description:
      "Ship tested functional sprints with automated checks, clean code reviews, and stakeholder demos.",
    image: MEDIA_PHOTOS.portfolio.banner,
    deliverables: ["Working Builds", "QA Reports", "Code Reviews"],
  },
  {
    step: "04",
    title: "Deployment & Data Migration",
    description:
      "Launch production environments, migrate legacy records cleanly, and run team training sessions.",
    image: MEDIA_PHOTOS.services.cloud,
    deliverables: ["Production Cutover", "Data Migration", "Staff Training"],
  },
  {
    step: "05",
    title: "Support & Optimization",
    description:
      "Ongoing performance telemetry, security patching, and feature iteration as your business expands.",
    image: MEDIA_PHOTOS.office.whyPtsWorkspace,
    deliverables: ["SLA Support", "Security Patches", "Uptime Telemetry"],
  },
];

export default function SoftwareDevelopment() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Enterprise Software Development | Pawar Technology Services"
        description="Custom CRM, ERP, GST billing software, API integrations, and enterprise software engineering by Pawar Technology Services in Pune."
        path="/business/software-development"
      />

      <SubpageHero
        variant="split"
        eyebrow="Enterprise Systems Engineering"
        title="Smarter Systems."
        accentTitle="Stronger Operations."
        description="CRM, ERP, billing automation, custom workflow modules, and API integrations architected around the exact way your organization operates."
        image={MEDIA_PHOTOS.services.softwareDev}
        imageAlt="Custom enterprise software development workstation"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Software Development" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Discuss Requirements</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/products"
              className="pts-btn-secondary-dark"
            >
              View Product Suites
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">CRM · ERP</p>
              <p className="text-xs text-[#C5D0DC]">Core Platforms</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">RBAC</p>
              <p className="text-xs text-[#35E6FF]">Role Security</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">5-Step</p>
              <p className="text-xs text-[#C5D0DC]">Production Rollout</p>
            </div>
          </div>
        }
      />

      {/* Core Solutions — Ivory Editorial */}
      <section
        id="software-services"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Systems Practice"
            theme="light"
            rightLabel="CRM · ERP · Billing"
          />

          <SectionHeader
            theme="light"
            eyebrow="Enterprise Capabilities"
            title="Business Software"
            editorialAccent="Solutions."
            description="Engineered for operational reliability, clean reporting, and multi-department adoption."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              const isUiPreview = service.image.startsWith("/image/");
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="group pts-surface-light relative flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                    <div
                      className={`aspect-[16/10] overflow-hidden border-b border-[#D5DEE8] ${
                        isUiPreview ? "bg-[#040A13]" : "bg-[#FAFBFD]"
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                          isUiPreview
                            ? "object-contain p-2 group-hover:scale-[1.02]"
                            : "object-cover object-center group-hover:scale-[1.03]"
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#040A13] text-[#35E6FF]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                          {service.category}
                        </span>
                      </div>
                      <h3 className="pts-card-title mt-4 text-[#07111F]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#475569]">
                        {service.description}
                      </p>
                      <div className="mt-5 flex-1 space-y-2 border-t border-[#D5DEE8] pt-4">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-5 text-[#07111F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077B6]" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-primary mt-6 min-h-[44px] w-full"
                      >
                        <span>Request Architecture Brief</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Technology Stack — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Core Platforms"
            theme="dark"
            rightLabel="Cloud & API Layer"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Technology Stack"
            title="Modern Architecture."
            editorialAccent="Long-Term Stability."
            description="Proven frameworks and databases selected for maintainability, security, and team velocity."
          />

          <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {technologies.map((tech) => (
              <StaggerItem key={tech.name}>
                <div className="pts-glass-dark relative h-full p-5 text-center transition hover:border-[#00D9FF]/50">
                  <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] font-mono text-xs font-bold text-[#35E6FF]">
                    {tech.symbol}
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-white">
                    {tech.name}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#00D9FF]">
                    {tech.category}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Five-Step Process — Ivory Editorial */}
      <section className="bg-ivory-editorial overflow-x-clip pts-section text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Execution Lifecycle"
            theme="light"
            rightLabel="Five-Stage Execution"
          />

          <SectionHeader
            theme="light"
            eyebrow="Delivery Methodology"
            title="Enterprise Software"
            editorialAccent="Process."
            description="Structured milestone execution keeping engineering, data integrity, and user adoption aligned."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <StaggerItem key={step.step}>
                <SpotlightFrame
                  theme="light"
                  className="group pts-surface-light relative h-full overflow-hidden p-0 transition hover:border-[#0077B6]"
                >
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#D5DEE8]">
                    <img
                      src={step.image}
                      alt={step.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6] tabular-nums">
                      STAGE {step.step}
                    </p>
                    <h3 className="pts-card-title mt-2 text-[#07111F]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">
                      {step.description}
                    </p>
                    <div className="mt-4 border-t border-[#D5DEE8] pt-4">
                      <div className="flex flex-wrap gap-2">
                        {step.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#D5DEE8] bg-[#FAFBFD] px-2.5 py-1 font-mono text-xs font-medium text-[#07111F]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom CTA — Obsidian Cinema */}
      <section className="relative bg-obsidian-cinema pts-section overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Next Step"
            theme="dark"
            rightLabel="Custom Architecture"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="pts-eyebrow text-[#00D9FF]">
                Custom Software Advisory
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#35E6FF] to-[#00D9FF]" />
            </div>
            <h2 className="pts-section-title mt-3 text-white">
              Ready for Software Built Around{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Your Workflows?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#C7D2DE]">
              Share where spreadsheets or disconnected tools are slowing down your teams—our engineers will propose a clean system architecture.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Start Software Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/projects"
                className="pts-btn-secondary-dark min-h-[44px]"
              >
                Explore Case Studies
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="light"
        chapter="05"
        railLabel="Software Ecosystem"
        title="Inspect Live"
        accentTitle="PTS Software Suites"
        items={[
          {
            eyebrow: "Sales & Pipeline",
            title: "PTS CRM Platform",
            description: "Explore our customizable CRM for enquiry capture, deal stages, and team follow-ups.",
            to: "/products/crm",
          },
          {
            eyebrow: "Operations & Inventory",
            title: "PTS Enterprise ERP",
            description: "Unify finance, inventory, procurement, and HR workflows on one ledger.",
            to: "/products/erp",
          },
          {
            eyebrow: "GST & Collections",
            title: "PTS Billing & Invoicing",
            description: "Automate GST tax calculation, recurring retainers, and ledger reconciliation.",
            to: "/products/billing",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}