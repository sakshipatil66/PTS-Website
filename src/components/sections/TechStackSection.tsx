import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2,
  Server,
  Box,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Cpu,
  Cloud,
} from "lucide-react";
import CinematicVideoBackdrop from "@/components/common/CinematicVideoBackdrop";
import { HERO_VIDEO } from "@/data/mediaAssets";
import {
  ArchitecturalCorners,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";
import TechArchitecture3D, { TechArchMode } from "@/components/three/TechArchitecture3D";
import SectionErrorBoundary from "@/components/common/SectionErrorBoundary";
import ArchitectureVisualizer from "@/components/ArchitectureVisualizer";

type CategoryId = "frontend" | "backend" | "spatial" | "systems";

interface TechItem {
  name: string;
  role: string;
  spec: string;
}

interface TechCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  icon: typeof Code2;
  headline: string;
  description: string;
  route: string;
  routeLabel: string;
  items: TechItem[];
}

const CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend & UI",
    shortLabel: "Frontend",
    icon: Code2,
    headline: "Fast, accessible interfaces built for conversion and clarity.",
    description:
      "We engineer responsive web applications and corporate experiences with component architectures that stay maintainable as your business grows.",
    route: "/business/website-development",
    routeLabel: "Explore Web Engineering",
    items: [
      {
        name: "React",
        role: "Component Architecture",
        spec: "Modular, state-driven user interfaces",
      },
      {
        name: "TypeScript",
        role: "Type-Safe Codebases",
        spec: "Strict compile-time reliability across teams",
      },
      {
        name: "Tailwind CSS",
        role: "Design Systems",
        spec: "Consistent spacing, typography, and responsive grids",
      },
      {
        name: "Vite",
        role: "Build Performance",
        spec: "Optimized bundling and rapid asset delivery",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Cloud",
    shortLabel: "Backend",
    icon: Server,
    headline: "Reliable APIs, structured databases, and cloud deployments.",
    description:
      "From business CRMs to automated billing pipelines, our backend engineering prioritizes data integrity, uptime, and clean integration.",
    route: "/it/cloud",
    routeLabel: "Explore Cloud Services",
    items: [
      {
        name: "Node.js",
        role: "API & Business Logic",
        spec: "Scalable server services and integrations",
      },
      {
        name: "Firebase",
        role: "Real-Time Data & Auth",
        spec: "Instant sync, hosting, and authentication flows",
      },
      {
        name: "REST APIs",
        role: "System Connectivity",
        spec: "Structured endpoints linking web, ERP, and billing",
      },
      {
        name: "Cloud & DevOps",
        role: "CI/CD & Infrastructure",
        spec: "Automated deployments and reliable production uptime",
      },
    ],
  },
  {
    id: "spatial",
    label: "3D & Motion",
    shortLabel: "3D & Motion",
    icon: Box,
    headline: "Interactive visual storytelling that clarifies complex systems.",
    description:
      "Purposeful WebGL and motion engineering designed to run smoothly across desktop and mobile viewports with accessibility fallbacks.",
    route: "/business/software-development",
    routeLabel: "Explore Software Solutions",
    items: [
      {
        name: "Three.js",
        role: "Real-Time WebGL",
        spec: "Interactive 3D product & architecture visualization",
      },
      {
        name: "GSAP & Framer Motion",
        role: "Choreographed Motion",
        spec: "Scroll-triggered depth reveals and fluid micro-interactions",
      },
      {
        name: "SVG Architecture",
        role: "Vector Fallbacks",
        spec: "Crisp hardware-independent visual diagrams",
      },
      {
        name: "Responsive Motion",
        role: "Reduced-Motion Ready",
        spec: "Respects system accessibility preferences",
      },
    ],
  },
  {
    id: "systems",
    label: "Systems & Security",
    shortLabel: "Systems",
    icon: ShieldCheck,
    headline: "Operational software engineered for Indian and global businesses.",
    description:
      "Practical enterprise modules spanning billing compliance, workforce management, security hardening, and multi-department workflows.",
    route: "/it/cybersecurity",
    routeLabel: "Explore Security & DevOps",
    items: [
      {
        name: "CRM Architecture",
        role: "Pipeline & Lead Tracking",
        spec: "Structured customer lifecycle workflows",
      },
      {
        name: "ERP Workflows",
        role: "Inventory & Operations",
        spec: "Connected purchasing, HR, and finance modules",
      },
      {
        name: "Billing & POS",
        role: "GST-Ready Invoicing",
        spec: "Fast checkout, receipts, and tax summaries",
      },
      {
        name: "Security Practices",
        role: "Access & Data Protection",
        spec: "Role controls, validation, and transport security",
      },
    ],
  },
];

export default function TechStackSection() {
  const [activeId, setActiveId] = useState<CategoryId>("frontend");
  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="tech-stack"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pts-container">
        <SectionIndexRail
          chapter="04B"
          label="Engineering Architecture & Stack"
          theme="light"
          rightLabel="6-Layer Modern Architecture"
        />

        <RevealBlock className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="pts-section-title text-[#07111F]">
              Built on Proven{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Modern Architecture.
              </span>
            </h2>
          </div>
          <p className="pts-lead max-w-xl text-[#475569]">
            Every PTS engagement selects dependable tools tailored to performance,
            maintainability, and long-term business operations.
          </p>
        </RevealBlock>

        {/* Obsidian Interactive 3D & Video Architecture Theater */}
        <RevealBlock delay={0.08} className="pts-stage-shell relative mb-9 text-[#F7F9FC]">
          <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden p-7 sm:p-9 lg:col-span-6">
              <CinematicVideoBackdrop
                desktopSrc={HERO_VIDEO.desktopSrc}
                mobileSrc={HERO_VIDEO.mobileSrc}
                poster={HERO_VIDEO.poster}
                posterAlt="Connected cloud and engineering technology architecture"
                overlayStyle="linear-gradient(125deg, rgba(4,10,19,0.92) 0%, rgba(4,10,19,0.78) 65%, rgba(11,25,43,0.72) 100%)"
              />
              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                    Interactive 3D System Blueprint · Drag to Orbit
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-[26px]">
                    Full-Stack Architecture Engineered for Reliability &amp; Speed
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C5D0DC]">
                    Inspect how PTS unites frontend experience layers, workflow APIs, transactional databases, and hardened cloud security into one resilient stack.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="w-fit rounded-lg border border-[#00D9FF]/40 bg-[#040A13]/85 px-4 py-2 font-mono text-xs font-semibold text-[#35E6FF] whitespace-nowrap">
                    Web · Cloud · 3D · Security
                  </span>
                  <Link
                    to="/tech-stack"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#35E6FF] hover:text-white"
                  >
                    <span>Explore Full Stack Matrix</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative min-h-[340px] border-t border-[#14283D] bg-[#040A13] sm:min-h-[380px] lg:col-span-6 lg:border-l lg:border-t-0">
              <SectionErrorBoundary
                name="TechArchitecture3D"
                fallback={
                  <div className="flex h-full min-h-[340px] items-center justify-center p-6 text-center">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D9FF]">
                        Full-Stack Blueprint
                      </p>
                      <p className="mt-2 font-display text-lg font-bold text-white">
                        {active.label} Architecture
                      </p>
                    </div>
                  </div>
                }
              >
                <TechArchitecture3D
                  compact
                  mode={
                    (({
                      frontend: "software",
                      backend: "cloud",
                      spatial: "enterprise",
                      systems: "security",
                    })[activeId] as TechArchMode) ?? "enterprise"
                  }
                />
              </SectionErrorBoundary>
              <ArchitecturalCorners theme="dark" />
            </div>
          </div>
        </RevealBlock>

        {/* Category Switcher */}
        <div
          role="tablist"
          aria-label="Technology capabilities"
          onKeyDown={(e) => {
            const idx = CATEGORIES.findIndex((c) => c.id === activeId);
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              setActiveId(CATEGORIES[(idx + 1) % CATEGORIES.length].id);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              setActiveId(
                CATEGORIES[(idx - 1 + CATEGORIES.length) % CATEGORIES.length].id
              );
            }
          }}
          className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(cat.id)}
                className={`group flex min-h-[56px] items-center gap-3 rounded-xl border px-4 py-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] ${
                  isSelected
                    ? "border-[#040A13] bg-[#040A13] text-[#F7F9FC] shadow-md"
                    : "border-[#D5DEE8] bg-[#FFFFFF] text-[#07111F] hover:border-[#0077B6] hover:bg-[#FAFBFD]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isSelected
                      ? "border-[#00D9FF]/45 bg-[#07111F] text-[#35E6FF]"
                      : "border-[#D5DEE8] bg-[#FAFBFD] text-[#3478F6]"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <span className="truncate font-display text-sm font-bold sm:text-base">
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl border border-[#D5DEE8] bg-[#FFFFFF] p-7 shadow-[0_18px_48px_rgba(7,17,31,0.06)] sm:p-9 lg:p-11"
          >
            <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12">
              <div className="flex h-full flex-col justify-between lg:col-span-5">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0077B6]">
                    <ActiveIcon className="h-4 w-4" />
                    <span>{active.label}</span>
                  </div>
                  <h3 className="pts-subsection-title mb-4 text-[#07111F]">
                    {active.headline}
                  </h3>
                  <p className="pts-lead mb-6 text-[#475569]">
                    {active.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-5">
                  <Link to={active.route} className="pts-btn-primary text-sm">
                    <span>{active.routeLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/it/devops"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07111F] transition-colors hover:text-[#3478F6] whitespace-nowrap"
                  >
                    <span>DevOps Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#3478F6]" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {active.items.map((item, idx) => (
                  <SpotlightFrame
                    key={item.name}
                    theme="light"
                    tilt
                    className="pts-surface-light rounded-xl p-5 transition-colors hover:border-[#0077B6]"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-editorial text-xl italic text-[#0077B6] tabular-nums">
                        0{idx + 1}
                      </span>
                      {idx % 2 === 0 ? (
                        <Layers className="h-4 w-4 text-[#3478F6]" />
                      ) : idx === 1 ? (
                        <Cpu className="h-4 w-4 text-[#3478F6]" />
                      ) : (
                        <Cloud className="h-4 w-4 text-[#3478F6]" />
                      )}
                    </div>
                    <h4 className="mb-1 font-display text-lg font-bold text-[#07111F]">
                      {item.name}
                    </h4>
                    <p className="mb-2 text-xs font-semibold text-[#3478F6]">
                      {item.role}
                    </p>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {item.spec}
                    </p>
                  </SpotlightFrame>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive 6-Layer Product Assembly & Architecture Visualizer */}
        <RevealBlock delay={0.12} className="mt-12">
          <SectionErrorBoundary
            name="ArchitectureVisualizer"
            fallback={null}
          >
            <ArchitectureVisualizer />
          </SectionErrorBoundary>
        </RevealBlock>
      </div>
    </section>
  );
}
