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
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { TECH_STACK_ITEMS, type TechCategory } from "@/data/techStackData";
import { ArrowRight, Code2, Cpu, ShieldCheck, Server } from "lucide-react";

const CATEGORIES: Array<"All" | TechCategory> = [
  "All",
  "Frontend",
  "Backend & APIs",
  "Databases & Storage",
  "Cloud & DevOps",
  "Security & QA",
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
  const [bookingOpen, setBookingOpen] = useState(false);

  const visibleItems = useMemo(() => {
    if (category === "All") return TECH_STACK_ITEMS;
    return TECH_STACK_ITEMS.filter((item) => item.category === category);
  }, [category]);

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

      {/* Interactive Filter & Technology Catalog — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Engineering Matrix"
            theme="light"
            rightLabel="Full-Stack Blueprint"
          />

          <SectionHeader
            theme="light"
            eyebrow="Technology Matrix"
            title="Filter By Engineering"
            editorialAccent="Layer."
            description="Inspect the tools we use across frontend interfaces, backend APIs, persistent databases, cloud infrastructure, and automated QA."
          />

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-[#071525] bg-[#071525] text-[#35E6FF]"
                      : "border-[#D5DEE8] bg-white text-[#07111F] hover:border-[#0077B6]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
            >
              <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((tech) => (
                  <StaggerItem key={tech.name} className="h-full">
                    <SpotlightFrame
                      theme="light"
                      className="pts-surface-light flex h-full flex-col justify-between p-6 transition hover:-translate-y-1 hover:border-[#0077B6]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#071525] font-mono text-xs font-bold text-[#35E6FF]">
                              {tech.symbol}
                            </span>
                            <div>
                              <h3 className="pts-card-title text-[#07111F]">
                                {tech.name}
                              </h3>
                              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0077B6]">
                                {tech.category}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-6 text-[#475569]">
                          {tech.purpose}
                        </p>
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
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </motion.div>
          </AnimatePresence>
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
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}
