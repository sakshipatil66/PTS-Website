import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import EcosystemScene3D, { EcosystemNode } from "../three/EcosystemScene3D";
import SectionErrorBoundary from "../common/SectionErrorBoundary";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "../common/MotionPrimitives";

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "business-consulting",
    number: "01",
    title: "Business Consulting",
    shortLabel: "Business Consulting",
    subtitle: "Strategy, Operations & Expansion",
    description:
      "Executive business advisory, market entry planning, commercial workspace guidance, and operational architecture built for clear execution.",
    capabilities: [
      "Business Model & Go-To-Market Planning",
      "Digital Transformation & Process Advisory",
      "Real Estate & Commercial Setup Guidance",
      "Funding Readiness & Loan Facilitation",
    ],
    href: "/services",
    accentHex: 0x00d9ff,
    accentCss: "#00D9FF",
    angle: 0,
  },
  {
    id: "company-registration",
    number: "02",
    title: "Company Registration",
    shortLabel: "Registration",
    subtitle: "Incorporation & Statutory Setup",
    description:
      "Structured legal entity formation including Private Limited, LLP, and Proprietorship registration alongside essential statutory compliance filings.",
    capabilities: [
      "Private Limited & LLP Incorporation",
      "GST, MSME & Statutory Documentation",
      "MOA/AOA & Compliance Preparation",
      "Post-Registration Advisory Support",
    ],
    href: "/business/company-registration",
    accentHex: 0x3478f6,
    accentCss: "#3478F6",
    angle: Math.PI / 4,
  },
  {
    id: "branding-design",
    number: "03",
    title: "Branding & Design",
    shortLabel: "Branding & Design",
    subtitle: "Identity, UI/UX & Brand Systems",
    description:
      "Cohesive visual brand architecture covering logos, corporate profiles, typography systems, packaging collateral, and UI/UX design.",
    capabilities: [
      "Logo Architecture & Brand Guidelines",
      "UI/UX Design Systems & Wireframing",
      "Corporate Profiles & Pitch Collateral",
      "Consistent Digital & Print Identity",
    ],
    href: "/business/branding",
    accentHex: 0xc5d0dc,
    accentCss: "#C5D0DC",
    angle: Math.PI / 2,
  },
  {
    id: "website-development",
    number: "04",
    title: "Website Development",
    shortLabel: "Website Dev",
    subtitle: "Corporate Web, E-Commerce & Portals",
    description:
      "Fast, SEO-structured corporate websites, real estate portals, and e-commerce storefronts engineered to capture qualified enquiries.",
    capabilities: [
      "Custom React & Next.js Web Engineering",
      "E-Commerce Storefronts & Catalog Flows",
      "Mobile-First Responsive Optimization",
      "Technical SEO & Core Performance",
    ],
    href: "/business/website-development",
    accentHex: 0x35e6ff,
    accentCss: "#35E6FF",
    angle: (3 * Math.PI) / 4,
  },
  {
    id: "software-solutions",
    number: "05",
    title: "Software Solutions",
    shortLabel: "Software Solutions",
    subtitle: "CRM, ERP, Billing & Cloud Systems",
    description:
      "Proprietary CRM, ERP, Billing & Invoice (BIS), LMS platforms, and custom cloud software engineered around real departmental workflows.",
    capabilities: [
      "CRM Pipeline & Sales Automation Suite",
      "Enterprise Resource Planning (ERP)",
      "GST Billing & Invoice System (BIS)",
      "Cloud Infrastructure, DevOps & QA Security",
    ],
    href: "/business/software-development",
    accentHex: 0x3478f6,
    accentCss: "#3478F6",
    angle: Math.PI,
  },
  {
    id: "digital-marketing",
    number: "06",
    title: "Digital Marketing",
    shortLabel: "Digital Marketing",
    subtitle: "Search, Paid Media & Conversion",
    description:
      "Data-backed organic search, Google Ads, Meta campaigns, and multi-channel lead funnels structured to turn visibility into recurring pipeline.",
    capabilities: [
      "Technical & Local Search Engine Optimization",
      "Google Search & Meta Ad Campaigns",
      "Social Content & Authority Building",
      "Conversion Tracking & Attribution Reporting",
    ],
    href: "/business/digital-marketing",
    accentHex: 0x35e6ff,
    accentCss: "#35E6FF",
    angle: (5 * Math.PI) / 4,
  },
  {
    id: "recruitment-hiring",
    number: "07",
    title: "Recruitment & Hiring",
    shortLabel: "Hiring Support",
    subtitle: "Talent Sourcing & Team Scaling",
    description:
      "Dedicated recruitment support helping startups and mid-market enterprises source, screen, and onboard aligned technical and operational talent.",
    capabilities: [
      "Technical & Non-Technical Talent Sourcing",
      "Structured Candidate Screening",
      "Role Profiling & Interview Coordination",
      "Onboarding & Workforce Scaling Support",
    ],
    href: "/business/support-hiring",
    accentHex: 0x35e6ff,
    accentCss: "#35E6FF",
    angle: (3 * Math.PI) / 2,
  },
  {
    id: "business-growth",
    number: "08",
    title: "Business Growth",
    shortLabel: "Business Growth",
    subtitle: "MVP Launch, Lead Systems & Scale",
    description:
      "Long-term growth engineering uniting startup MVP delivery, conversion pipeline automation, retention analytics, and continuous care.",
    capabilities: [
      "Startup MVP Build & Launchpad",
      "Lead & Sales Pipeline Automation",
      "Cross-Channel Campaign Scaling",
      "Continuous Engineering & Release Support",
    ],
    href: "/growth-results",
    accentHex: 0x3478f6,
    accentCss: "#3478F6",
    angle: (7 * Math.PI) / 4,
  },
];

export default function EcosystemShowcase() {
  const [selectedId, setSelectedId] = useState<string>("business-consulting");
  const [cameraFocusId, setCameraFocusId] = useState<string | null>(null);

  const selectedNode =
    ECOSYSTEM_NODES.find((node) => node.id === selectedId) ?? ECOSYSTEM_NODES[0];

  const handleSelectNode = (id: string | null) => {
    setCameraFocusId(id);
    if (id) {
      setSelectedId(id);
    }
  };

  return (
    <section
      id="ecosystem-3d"
      className="bg-midnight-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
      <AmbientCyanField />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="05B"
          label="Interactive 360° Business Ecosystem"
          theme="dark"
          rightLabel="Spatial WebGL Observatory"
        />

        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="pts-section-title text-[#F7F9FC]">
              Your 360° Ecosystem.{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Every Stage Connected.
              </span>
            </h2>
            <p className="pts-lead mt-1.5 text-[#C5D0DC]">
              Rotate, hover, and focus any of the eight connected pillars inside our interactive 3D architecture.
            </p>
          </div>

          <Link to="/appointment" className="pts-btn-secondary-dark text-xs">
            <span>Book Consultation</span>
            <ArrowUpRight className="h-4 w-4 text-[#35E6FF]" />
          </Link>
        </RevealBlock>

        <RevealBlock
          delay={0.06}
          className="pts-stage-shell relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13]/65 p-1 shadow-[0_24px_64px_rgba(4,10,19,0.7)]"
        >
          <ArchitecturalCorners theme="dark" />
          <SectionErrorBoundary
            name="EcosystemScene3D"
            fallback={
              <div className="grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-4">
                {ECOSYSTEM_NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelectNode(node.id)}
                    className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      selectedId === node.id
                        ? "border-[#00D9FF] bg-[#0B1930] text-white"
                        : "border-[#14283D] bg-[#071525] text-[#C5D0DC]"
                    }`}
                  >
                    <span className="block font-mono text-[#35E6FF]">
                      {node.number}
                    </span>
                    <span className="mt-0.5 block">{node.shortLabel}</span>
                  </button>
                ))}
              </div>
            }
          >
            <EcosystemScene3D
              nodes={ECOSYSTEM_NODES}
              activeId={cameraFocusId}
              onSelectNode={handleSelectNode}
            />
          </SectionErrorBoundary>
        </RevealBlock>

        {/* Selected Hub Inspector Dossier */}
        <div className="mt-3 min-h-[208px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightFrame
              theme="dark"
              className="pts-glass-dark relative grid grid-cols-1 gap-4 overflow-hidden p-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
            >
              <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />
              <ArchitecturalCorners theme="dark" />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#35E6FF]">
                  <span className="font-mono tabular-nums">
                    Stage {selectedNode.number}
                  </span>
                  <span className="text-[#35E6FF]">·</span>
                  <span>{selectedNode.subtitle}</span>
                </div>

                <h3 className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-[#F7F9FC] sm:text-xl">
                  {selectedNode.title}
                </h3>

                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#C5D0DC]">
                  {selectedNode.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <Link to={selectedNode.href} className="pts-btn-cyan text-xs">
                    <span>Open {selectedNode.shortLabel} Page</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <Link
                    to={`/contact?service=${encodeURIComponent(selectedNode.title)}`}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    <span>Request Scope &amp; Proposal</span>
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-[#1E3A5F] bg-[#040A13]/90 p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  Key Deliverables
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                  {selectedNode.capabilities.map((cap, idx) => (
                    <motion.li
                      key={cap}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.05 }}
                      className="flex items-start gap-2 text-xs text-[#F7F9FC]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35E6FF]" />
                      <span>{cap}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </SpotlightFrame>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
