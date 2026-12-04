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
  CheckCircle2,
  Database,
  Globe,
  MonitorSmartphone,
} from "lucide-react";

const services = [
  {
    title: "Website Development",
    description:
      "High-velocity corporate websites engineered for Core Web Vitals, technical SEO, accessibility, and effortless content scaling.",
    icon: Globe,
    features: [
      "Responsive cross-device architecture",
      "Technical SEO and semantic schema",
      "Hardened SSL & OWASP practices",
      "Modern editorial UI/UX execution",
    ],
    image: MEDIA_PHOTOS.services.websiteDev,
  },
  {
    title: "Custom Web Applications",
    description:
      "Full-stack web portals tailored around customer bookings, multi-role dashboards, payment flows, and real-time analytics.",
    icon: Database,
    features: [
      "Role-based access and authentication",
      "REST & real-time API integrations",
      "Automated notifications and workflows",
      "Scalable cloud database modeling",
    ],
    image: MEDIA_PHOTOS.services.softwareDev,
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform iOS and Android applications built for fluid gesture UX, offline resilience, and secure backend telemetry.",
    icon: MonitorSmartphone,
    features: [
      "Unified Android & iOS codebases",
      "Push notifications & live sync",
      "Payment gateway & KYC integration",
      "Store deployment & lifecycle maintenance",
    ],
    image: MEDIA_PHOTOS.products.mobilePlatform,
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
  { name: "Firebase", category: "Realtime", symbol: "FB" },
  { name: "WordPress", category: "CMS", symbol: "WP" },
  { name: "Shopify", category: "Commerce", symbol: "SH" },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "Map business goals, user journeys, integration boundaries, and technical specifications before coding.",
    image: MEDIA_PHOTOS.services.consulting,
    deliverables: ["Project Brief", "Tech Architecture", "Sprint Plan"],
  },
  {
    step: "02",
    title: "UI/UX & Design System",
    description:
      "Craft crisp wireframes, typographic hierarchy, and interactive prototypes aligned to your brand identity.",
    image: MEDIA_PHOTOS.services.uiuxDesign,
    deliverables: ["Wireframes", "Component Kit", "Interactive Prototype"],
  },
  {
    step: "03",
    title: "Full-Stack Engineering",
    description:
      "Clean, strongly typed frontend and backend implementation built in transparent milestone sprints.",
    image: MEDIA_PHOTOS.products.suiteBanner,
    deliverables: ["Frontend Modules", "API Endpoints", "Database Schema"],
  },
  {
    step: "04",
    title: "QA & Security Hardening",
    description:
      "Cross-browser validation, Core Web Vitals optimization, and vulnerability screening before launch.",
    image: MEDIA_PHOTOS.portfolio.engineerTesting,
    deliverables: ["QA Matrix", "Speed Audit", "Security Checks"],
  },
  {
    step: "05",
    title: "Cloud Deployment",
    description:
      "Production rollout with custom DNS, SSL certificates, CDN caching, and zero-downtime release scripts.",
    image: MEDIA_PHOTOS.services.cloud,
    deliverables: ["Live Release", "SSL & DNS", "Analytics Hooks"],
  },
  {
    step: "06",
    title: "Lifecycle Support",
    description:
      "Proactive uptime monitoring, dependency patching, and iterative feature upgrades post-launch.",
    image: MEDIA_PHOTOS.office.whyPtsWorkspace,
    deliverables: ["SLA Support", "Security Patches", "Feature Updates"],
  },
];

export default function WebsiteDevelopment() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Website & App Development | Pawar Technology Services"
        description="Custom websites, full-stack web portals, and mobile app development built for speed, security, and conversion by Pawar Technology Services."
        path="/business/website-development"
      />

      <SubpageHero
        variant="split"
        tone="cyan"
        eyebrow="Web & Mobile Engineering"
        title="Website & App"
        accentTitle="Development."
        description="From high-converting corporate websites to scalable full-stack portals and mobile applications, we engineer digital products built to grow with your business."
        image={MEDIA_PHOTOS.services.websiteDev}
        imageAlt="Full-stack web and mobile application engineering"
        imageCaption="React · Next.js · Node.js · Mobile Web"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Website Development" },
        ]}
        highlights={[
          { label: "Core Stack", value: "React · TypeScript" },
          { label: "Architecture", value: "SEO & OWASP Hardened" },
          { label: "Delivery", value: "Sprint Milestones" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/projects"
              className="pts-btn-secondary-dark"
            >
              View Live Portfolio
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">95+</p>
              <p className="text-xs text-[#C5D0DC]">Lighthouse Speed</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">12+</p>
              <p className="text-xs text-[#35E6FF]">Core Frameworks</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">6-Step</p>
              <p className="text-xs text-[#C5D0DC]">QA Lifecycle</p>
            </div>
          </div>
        }
      />

      {/* Core Build Pillars — Ivory Editorial */}
      <section
        id="development-services"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Web Architecture"
            theme="light"
            rightLabel="Web · Portals · Mobile"
          />

          <SectionHeader
            theme="light"
            eyebrow="What We Engineer"
            title="Core Digital"
            editorialAccent="Capabilities."
            description="Clean codebases and responsive interfaces built around measurable commercial outcomes."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="group pts-surface-light relative flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#D5DEE8]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#040A13] text-[#35E6FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="pts-card-title mt-4 text-[#07111F]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                        {service.description}
                      </p>
                      <div className="mt-5 flex-1 space-y-2.5 border-t border-[#D5DEE8] pt-4">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-[#07111F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-primary mt-6 min-h-[44px] w-full"
                      >
                        <span>Scope This Build</span>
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
            label="Core Frameworks"
            theme="dark"
            rightLabel="Production Frameworks"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Technology Stack"
            title="Modern Architecture."
            editorialAccent="Reliable Scale."
            description="Every stack decision prioritizes maintainability, security, and low-latency performance."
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

      {/* Six-Stage Process — Ivory Editorial */}
      <section className="bg-ivory-editorial overflow-x-clip pts-section text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="QA & Rollout"
            theme="light"
            rightLabel="Six-Stage Execution"
          />

          <SectionHeader
            theme="light"
            eyebrow="Delivery Lifecycle"
            title="Six-Stage Engineering"
            editorialAccent="Execution."
            description="Transparent weekly milestones from initial wireframes to production release and ongoing support."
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
                      PHASE {step.step}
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
            rightLabel="Engineering Brief"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="pts-eyebrow text-[#00D9FF]">
                Engineering Brief
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#35E6FF] to-[#00D9FF]" />
            </div>
            <h2 className="pts-section-title mt-3 text-white">
              Ready to Launch a Faster{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Digital Product?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#C7D2DE]">
              Book a technical discovery session with our Pune engineering desk to map timeline, architecture, and deliverables.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Book Technical Discovery</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-dark min-h-[44px]"
              >
                Contact Engineering Team
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="light"
        chapter="05"
        railLabel="Connected Engineering"
        title="Pair Your Platform With"
        accentTitle="PTS Practices"
        items={[
          {
            eyebrow: "Business Software",
            title: "Custom CRM, ERP & APIs",
            description: "Connect public websites directly to internal lead pipelines, billing, and customer portals.",
            to: "/business/software-development",
          },
          {
            eyebrow: "Identity & UI",
            title: "Corporate Branding Practice",
            description: "Establish unified brand kits, company profiles, and visual design systems.",
            to: "/business/branding",
          },
          {
            eyebrow: "Managed Hosting",
            title: "Cloud Infrastructure & Security",
            description: "Deploy on high-availability AWS/GCP setups with automated SSL, backups, and QA audits.",
            to: "/it/cloud",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}