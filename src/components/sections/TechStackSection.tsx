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
import {
  AnimatedSignalConduit,
  ArchitecturalCorners,
  ArchitectureNodeDiagram,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";
import TechArchitecture3D, {
  TechArchMode,
} from "@/components/three/TechArchitecture3D";
import SectionErrorBoundary from "@/components/common/SectionErrorBoundary";
import ArchitectureVisualizer from "@/components/ArchitectureVisualizer";

type CategoryId = "frontend" | "backend" | "spatial" | "systems";
type TechViewMode = "stack" | "layers";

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
    headline: "Fast, accessible interfaces engineered for clarity.",
    description:
      "Modular responsive applications designed with strict typography, maintainable state architectures, and high conversion clarity.",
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
        spec: "Consistent spacing, tokens, and responsive grids",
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
    headline: "Reliable APIs, structured databases, and cloud pipelines.",
    description:
      "From business CRMs to automated billing APIs, backend services prioritize transactional data integrity and continuous uptime.",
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
        spec: "Automated deployments and production monitoring",
      },
    ],
  },
  {
    id: "spatial",
    label: "3D & Motion",
    shortLabel: "3D & Motion",
    icon: Box,
    headline: "Interactive storytelling that clarifies complex systems.",
    description:
      "GPU-accelerated WebGL scenes and choreographed motion designed smoothly for desktop and mobile with reduced-motion support.",
    route: "/business/software-development",
    routeLabel: "Explore Software Solutions",
    items: [
      {
        name: "Three.js",
        role: "Real-Time WebGL",
        spec: "Interactive 3D product & architecture views",
      },
      {
        name: "GSAP & Framer",
        role: "Choreographed Motion",
        spec: "Scroll depth reveals and fluid micro-interactions",
      },
      {
        name: "SVG Architecture",
        role: "Vector Fallbacks",
        spec: "Crisp hardware-independent visual diagrams",
      },
      {
        name: "Reduced Motion",
        role: "Accessible Timing",
        spec: "Respects system accessibility preferences",
      },
    ],
  },
  {
    id: "systems",
    label: "Systems & Security",
    shortLabel: "Systems",
    icon: ShieldCheck,
    headline: "Operational software built for scale and governance.",
    description:
      "Practical enterprise modules spanning GST billing compliance, role-scoped permissions, and security hardening.",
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
        role: "RBAC & Data Protection",
        spec: "Role controls, validation, and transport security",
      },
    ],
  },
];

export default function TechStackSection() {
  const [viewMode, setViewMode] = useState<TechViewMode>("stack");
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
          rightLabel="Interactive 3D Core & 6-Layer Explorer"
        />

        {/* Header + Unified Stack vs 6-Layer Mode Switcher */}
        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="pts-section-title text-[#07111F]">
              Built on Proven{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Modern Architecture.
              </span>
            </h2>
            <p className="pts-lead mt-2 max-w-2xl text-[#475569]">
              Inspect our interactive 3D technology stack or switch to the 6-layer system assembly breakdown.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Architecture view switcher"
            className="flex w-fit shrink-0 items-center gap-1 rounded-xl border border-[#D5DEE8] bg-white p-1 shadow-sm"
          >
            {[
              { id: "stack" as const, label: "Stack & 3D Core" },
              { id: "layers" as const, label: "6-Layer Explorer" },
            ].map((tab) => {
              const selected = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setViewMode(tab.id)}
                  className={`relative min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? "text-[#35E6FF]"
                      : "text-[#475569] hover:text-[#07111F]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="techModePill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#071525] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        <AnimatePresence mode="wait">
          {viewMode === "layers" ? (
            <motion.div
              key="layers-explorer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <SectionErrorBoundary name="ArchitectureVisualizer" fallback={null}>
                <ArchitectureVisualizer />
              </SectionErrorBoundary>
            </motion.div>
          ) : (
            <motion.div
              key="stack-3d-core"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="space-y-4"
            >
              {/* Category Tab Row */}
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
                className="grid grid-cols-2 gap-2.5 lg:grid-cols-4"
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
                      className={`group relative flex min-h-[48px] items-center gap-2.5 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] ${
                        isSelected
                          ? "border-[#040A13] bg-[#040A13] text-[#F7F9FC] shadow-md"
                          : "border-[#D5DEE8] bg-[#FFFFFF] text-[#07111F] hover:border-[#0077B6] hover:bg-[#FAFBFD]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="techCategoryPill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          aria-hidden="true"
                          className="pts-hairline-cyan absolute inset-x-0 top-0 h-[2px]"
                        />
                      )}
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isSelected
                            ? "border-[#00D9FF]/45 bg-[#07111F] text-[#35E6FF]"
                            : "border-[#D5DEE8] bg-[#FAFBFD] text-[#3478F6]"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.7} />
                      </span>
                      <span className="truncate font-display text-xs font-bold sm:text-sm">
                        <span className="hidden sm:inline">{cat.label}</span>
                        <span className="sm:hidden">{cat.shortLabel}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Unified Split Stage: Left Stack Matrix + Signal Conduit | Right Interactive 3D Theater */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
                {/* Left Details + 2x2 Cards */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#D5DEE8] bg-white p-4 shadow-[0_14px_38px_rgba(7,17,31,0.06)] sm:p-5 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0077B6]">
                        <ActiveIcon className="h-4 w-4" />
                        <span>{active.label}</span>
                      </div>
                      <Link
                        to="/tech-stack"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#3478F6] hover:underline"
                      >
                        <span>Full Matrix</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        <h3 className="mt-1.5 font-display text-lg font-bold text-[#07111F]">
                          {active.headline}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                          {active.description}
                        </p>

                        {/* Animated Architecture Signal Flow */}
                        <AnimatedSignalConduit
                          labels={["UI Client", "Domain API", "Data Ledger", "Cloud Guard"]}
                          theme="light"
                          className="my-2.5"
                        />

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {active.items.map((item, idx) => (
                            <motion.div
                              key={item.name}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.24, delay: idx * 0.055 }}
                            >
                              <SpotlightFrame
                                theme="light"
                                tilt
                                className="pts-surface-light h-full rounded-xl p-3 transition-colors hover:border-[#0077B6]"
                              >
                                <div className="mb-1 flex items-center justify-between">
                                  <span className="font-editorial text-base italic text-[#0077B6] tabular-nums">
                                    0{idx + 1}
                                  </span>
                                  {idx % 2 === 0 ? (
                                    <Layers className="h-3.5 w-3.5 text-[#3478F6]" />
                                  ) : idx === 1 ? (
                                    <Cpu className="h-3.5 w-3.5 text-[#3478F6]" />
                                  ) : (
                                    <Cloud className="h-3.5 w-3.5 text-[#3478F6]" />
                                  )}
                                </div>
                                <h4 className="font-display text-sm font-bold text-[#07111F]">
                                  {item.name}
                                </h4>
                                <p className="text-[11px] font-semibold text-[#3478F6]">
                                  {item.role}
                                </p>
                                <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                                  {item.spec}
                                </p>
                              </SpotlightFrame>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E2E8F0] pt-3">
                    <Link to={active.route} className="pts-btn-primary text-xs">
                      <span>{active.routeLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/it/devops"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07111F] transition-colors hover:text-[#3478F6] whitespace-nowrap"
                    >
                      <span>DevOps Architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#3478F6]" />
                    </Link>
                  </div>
                </div>

                {/* Right Obsidian 3D System Blueprint + Live SVG Mesh */}
                <div className="pts-stage-shell relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-[#14283D] bg-[#040A13] text-[#F7F9FC] lg:col-span-5">
                  <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />
                  <ArchitecturalCorners theme="dark" />
                  <div className="border-b border-[#14283D] bg-[#07111F]/90 px-4 py-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                      Interactive 3D Core · Drag to Orbit
                    </p>
                    <p className="mt-0.5 text-xs text-[#C5D0DC]">
                      Synced live with {active.label} module topology
                    </p>
                  </div>
                  <div className="relative h-[205px] overflow-hidden sm:h-[225px]">
                    <SectionErrorBoundary
                      name="TechArchitecture3D"
                      fallback={
                        <div className="flex h-full items-center justify-center p-6 text-center">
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
                  </div>
                  <div className="px-3 pb-2.5">
                    <ArchitectureNodeDiagram
                      nodes={[
                        { id: "frontend", label: "Frontend", metric: "React + TS" },
                        { id: "backend", label: "Cloud APIs", metric: "Node + TLS" },
                        { id: "spatial", label: "3D & Motion", metric: "WebGL + GSAP" },
                        { id: "systems", label: "Enterprise", metric: "RBAC + GST" },
                      ]}
                      activeId={activeId}
                      onSelect={(id) => setActiveId(id as CategoryId)}
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#14283D] bg-[#07111F] px-4 py-2 text-xs">
                    <span className="font-mono text-[#35E6FF]">
                      Web · Cloud · 3D · Security
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewMode("layers")}
                      className="font-semibold text-[#00D9FF] hover:text-white"
                    >
                      Inspect 6 Layers →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
