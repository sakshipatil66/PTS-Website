import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import ArchitectureVisualizer from "@/components/ArchitectureVisualizer";
import SectionErrorBoundary from "@/components/common/SectionErrorBoundary";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  TECH_STACK_ITEMS,
  type TechCategory,
  type TechStackItem,
} from "@/data/techStackData";
import { handleTablistKeyDown } from "@/lib/validation";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Search,
  Server,
  ShieldCheck,
} from "lucide-react";

const CATEGORIES: Array<"All" | TechCategory> = [
  "All",
  "Programming Languages",
  "Frontend",
  "Backend & APIs",
  "Databases & Storage",
  "Cloud & DevOps",
  "AI & Automation",
  "Cybersecurity & QA",
];

const PRINCIPLES = [
  {
    icon: Code2,
    title: "Strict Type Safety",
    detail:
      "End-to-end TypeScript and Zod schema validation eliminating silent runtime contract mismatches between frontend UI and Express APIs.",
  },
  {
    icon: ShieldCheck,
    title: "Security By Default",
    detail:
      "Scrypt credential hashing, server-verified authorization boundaries, OWASP ZAP validation, and parameterized storage workflows.",
  },
  {
    icon: Server,
    title: "Predictable Cloud Operations",
    detail:
      "Clean build pipelines, zero-downtime release hygiene, HTTPS enforcement, and responsive mobile-first Core Web Vitals.",
  },
  {
    icon: Cpu,
    title: "Modular Reusability",
    detail:
      "Platforms engineered so CRM, ERP, billing, and custom business portals interoperate smoothly without vendor lock-in.",
  },
];

export default function TechStack() {
  const [category, setCategory] = useState<"All" | TechCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<TechStackItem>(
    TECH_STACK_ITEMS[0]
  );
  const [bookingOpen, setBookingOpen] = useState(false);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TECH_STACK_ITEMS.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.usedFor.some((u) => u.toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery]);

  const activeInspector =
    visibleItems.find((item) => item.name === selectedTech.name) ||
    visibleItems[0] ||
    selectedTech;

  return (
    <Layout>
      <SeoHead
        title="Technology Stack & Architecture | Pawar Technology Services"
        description="Explore the engineering stack behind PTS products and client platforms: React, Next.js, TypeScript, Node.js, Python, PostgreSQL, Firebase, AWS, and OWASP security tooling."
        path="/tech-stack"
      />

      <SubpageHero
        variant="framed"
        eyebrow="Engineering Architecture"
        title="Production Technology"
        accentTitle="Stack."
        description="We choose proven, maintainable frameworks and security-audited infrastructure tailored to real commercial speed, stability, and long-term ownership."
        image={MEDIA_PHOTOS.products.suiteBanner}
        imageAlt="Modern full-stack engineering technology stack at Pawar Technology Services"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Technology Stack" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Consult Solution Architect</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/products" className="pts-btn-secondary-dark">
              Explore Software Suite
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-base font-bold text-[#35E6FF]">
                TypeScript
              </p>
              <p className="text-xs text-[#C7D2DE]">Full-Stack Typed</p>
            </div>
            <div>
              <p className="font-mono text-base font-bold text-white">OWASP</p>
              <p className="text-xs text-[#C7D2DE]">Hardened Releases</p>
            </div>
            <div>
              <p className="font-mono text-base font-bold text-[#35E6FF]">
                AWS / Cloud
              </p>
              <p className="text-xs text-[#C7D2DE]">Production Ready</p>
            </div>
          </div>
        }
      />

      {/* Interactive Filter, Inspector & Technology Catalog — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Engineering Matrix"
            theme="light"
            rightLabel={`${visibleItems.length} Technologies Shown`}
          />

          <SectionHeader
            theme="light"
            eyebrow="Interactive Architecture Explorer"
            title="Filter & Inspect By"
            editorialAccent="Engineering Layer."
            description="Search or select any framework, database, or security tool below to inspect how PTS deploys it across production client platforms."
          />

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter technologies by engineering layer"
              onKeyDown={handleTablistKeyDown}
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative min-h-[44px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                      active
                        ? "border-[#071525] text-[#35E6FF]"
                        : "border-[#D5DEE8] bg-white text-[#07111F] hover:border-[#0077B6]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="techStackCategoryPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-[11px] bg-[#071525]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search React, Zod, AWS..."
                aria-label="Search technology stack"
                className="pts-input-light w-full pl-10 text-sm"
              />
            </div>
          </div>

          {/* Interactive Selected Layer Spotlight */}
          {activeInspector && (
            <AnimatePresence mode="wait">
            <motion.div
              key={activeInspector.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-7 rounded-2xl border border-[#1E3A5F] bg-[#071525] p-6 text-white shadow-[0_18px_48px_rgba(7,21,37,0.12)] sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#00D9FF]/40 bg-[#040A13] font-mono text-sm font-bold text-[#35E6FF]">
                      {activeInspector.symbol}
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                        Selected Layer · {activeInspector.category}
                      </p>
                      <h3 className="pts-subsection-title text-white">
                        {activeInspector.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#C7D2DE]">
                    {activeInspector.purpose}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeInspector.usedFor.map((use) => (
                      <span
                        key={use}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3 py-1.5 font-mono text-xs text-[#F7F9FC]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#35E6FF]" />
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    to="/projects"
                    className="pts-btn-cyan !min-h-[44px] justify-center text-xs"
                  >
                    <Layers className="h-4 w-4" />
                    <span>View Live Projects</span>
                  </Link>
                  <Link
                    to="/contact#roi"
                    className="pts-btn-secondary-dark !min-h-[44px] justify-center text-xs"
                  >
                    <span>Estimate Project ROI</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
            </AnimatePresence>
          )}

          {visibleItems.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#D5DEE8] bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-[#07111F]">
                No matching technology found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setSearchQuery("");
                }}
                className="pts-btn-primary mt-4"
              >
                Clear Filter &amp; Search
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${category}-${searchQuery}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {visibleItems.map((tech) => {
                    const isSelected = activeInspector?.name === tech.name;
                    return (
                      <StaggerItem key={tech.name} className="h-full">
                        <button
                          type="button"
                          onClick={() => setSelectedTech(tech)}
                          className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                        >
                          <SpotlightFrame
                            theme="light"
                            className={`pts-surface-light flex h-full flex-col justify-between p-6 transition hover:-translate-y-1 ${
                              isSelected
                                ? "border-[#0077B6] ring-2 ring-[#00D9FF]/40"
                                : "hover:border-[#0077B6]"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <span
                                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl font-mono text-xs font-bold ${
                                      isSelected
                                        ? "bg-[#0077B6] text-white"
                                        : "bg-[#071525] text-[#35E6FF]"
                                    }`}
                                  >
                                    {tech.symbol}
                                  </span>
                                  <div>
                                    <span className="pts-card-title block text-[#07111F]">
                                      {tech.name}
                                    </span>
                                    <span className="block font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0077B6]">
                                      {tech.category}
                                    </span>
                                  </div>
                                </div>
                                {isSelected && (
                                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0077B6]">
                                    Inspecting
                                  </span>
                                )}
                              </div>

                              <span className="mt-4 block text-sm leading-6 text-[#475569]">
                                {tech.purpose}
                              </span>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4">
                              {tech.usedFor.map((use) => (
                                <span
                                  key={use}
                                  className="rounded-md border border-[#D5DEE8] bg-[#FAFBFD] px-2.5 py-1 font-mono text-xs font-medium text-[#07111F]"
                                >
                                  {use}
                                </span>
                              ))}
                            </div>
                          </SpotlightFrame>
                        </button>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Architecture Principles — Obsidian Cinema */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Architectural Principles"
            theme="dark"
          />

          <SectionHeader
            theme="dark"
            eyebrow="PTS Engineering Standards"
            title="Architecture Built For"
            editorialAccent="Longevity."
            description="Every codebase shipped by Pawar Technology Services adheres to clean structure, verifiable security checks, and full client ownership."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="pts-glass-dark h-full p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#00D9FF]/35 bg-[#071525] text-[#00D9FF]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="pts-card-title mt-4 text-[#F7F9FC]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-14">
            <SectionErrorBoundary name="TechStackArchitecture" fallback={null}>
              <ArchitectureVisualizer />
            </SectionErrorBoundary>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}
