import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { INDUSTRY_VERTICALS } from "@/data/industriesData";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { handleTablistKeyDown } from "@/lib/validation";
import { ArrowRight, Building2, CheckCircle2, Layers } from "lucide-react";

export default function Industries() {
  const [selectedId, setSelectedId] = useState<string>(
    INDUSTRY_VERTICALS[0].id
  );
  const [bookingOpen, setBookingOpen] = useState(false);

  const active =
    INDUSTRY_VERTICALS.find((item) => item.id === selectedId) ||
    INDUSTRY_VERTICALS[0];

  return (
    <Layout>
      <SeoHead
        title="Industries We Serve | Pawar Technology Services"
        description="Industry-tailored websites, custom software, CRM, ERP, billing automation, and business consulting across Real Estate, Retail, Healthcare, Manufacturing, Education, Finance & Hospitality."
        path="/industries"
      />

      <SubpageHero
        variant="split"
        tone="indigo"
        eyebrow="Industry Verticals"
        title="Domain-Engineered Solutions"
        accentTitle="For Growing Sectors."
        description="Every sector carries distinct operational bottlenecks, compliance steps, and buyer expectations. PTS adapts custom software, branding, and consulting to match your industry workflow."
        image={MEDIA_PHOTOS.generated.industrialMfg}
        imageAlt="Pawar Technology Services serving clients across multiple industries"
        imageCaption="8 Industry Verticals · Tailored PTS Stacks"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
        highlights={[
          { label: "Covered Verticals", value: "8 Core Sectors" },
          { label: "Product Suites", value: "CRM · ERP · BIS · LMS" },
          { label: "Delivery Hub", value: "Camp, Pune" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Discuss Your Industry Brief</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/case-studies" className="pts-btn-secondary-dark">
              View Case Studies
            </Link>
          </>
        }
        rightSlot={
          <div>
            <p className="pts-eyebrow text-[#00D9FF]">Focused Practice</p>
            <p className="mt-1 font-display text-lg font-bold text-[#F7F9FC]">
              8 Industry Verticals Under One Partner
            </p>
            <p className="mt-2 text-xs leading-6 text-[#C7D2DE]">
              Integrating legal incorporation, corporate identity, web &amp;
              mobile engineering, CRM/ERP workflows, and digital acquisition into
              a unified roadmap.
            </p>
          </div>
        }
      />

      {/* Interactive Sector Explorer — Ivory Editorial */}
      <section
        id="industry-explorer"
        className="bg-ivory-editorial pts-section scroll-mt-24 overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Interactive Sector Explorer"
            theme="light"
            rightLabel="8 Vertical Blueprints"
          />

          <SectionHeader
            theme="light"
            eyebrow="Sector Architecture"
            title="Select Your Industry"
            editorialAccent="Blueprint."
            description="Inspect common operational hurdles, how PTS solves them, and the technology & product stack we deploy."
          />

          {/* Industry Selector Buttons */}
          <RevealBlock delay={0.05}>
            <div
              role="tablist"
              aria-label="Industry sectors"
              onKeyDown={handleTablistKeyDown}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
            >
              {INDUSTRY_VERTICALS.map((ind) => {
                const isSelected = ind.id === active.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(ind.id)}
                    className={`relative flex min-h-[78px] flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                      isSelected
                        ? "border-[#00D9FF] text-[#35E6FF] shadow-[0_12px_28px_rgba(7,21,37,0.2)]"
                        : "border-[#D5DEE8] bg-white text-[#07111F] hover:border-[#0077B6]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="industriesBlueprintPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-[11px] bg-[#071525]"
                      />
                    )}
                    <Building2
                      className={`relative z-10 h-4 w-4 ${
                        isSelected ? "text-[#00D9FF]" : "text-[#0077B6]"
                      }`}
                    />
                    <span className="relative z-10 mt-3 text-xs font-bold leading-4">
                      {ind.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          {/* Active Sector Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26 }}
            >
              <SpotlightFrame
                theme="light"
                className="pts-surface-light mt-8 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="flex flex-col justify-between border-b border-[#D5DEE8] bg-[#040A13] lg:border-b-0 lg:border-r">
                    {active.image.startsWith("/media/") ? (
                      <ImageReveal
                        key={active.id}
                        src={active.image}
                        alt={`${active.name} — PTS Industry Architecture`}
                        fit="cover"
                        aspectClassName="aspect-[16/10] w-full flex-1"
                        objectPosition="center"
                        className="bg-[#040A13]"
                        kenBurns
                        overlayClassName="bg-gradient-to-t from-[#071525]/70 via-transparent to-transparent"
                      />
                    ) : (
                      <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-[#071525] via-[#0B1930] to-[#040A13] p-4 sm:p-5">
                        <div className="overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#040A13] shadow-2xl">
                          <div className="flex items-center justify-between border-b border-[#14283D] bg-[#0B1930] px-3.5 py-2">
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#35E6FF]">
                              PTS Live Client Showcase
                            </span>
                            <span className="font-mono text-[11px] text-[#94A3B8]">
                              {active.name}
                            </span>
                          </div>
                          <ImageReveal
                            key={active.id}
                            src={active.image}
                            alt={`${active.name} — PTS Client Deployment`}
                            fit="contain"
                            objectPosition="center"
                            aspectClassName="aspect-[16/9] w-full"
                            imgClassName="p-2"
                            className="bg-[#040A13]"
                            overlayClassName="hidden"
                          />
                        </div>
                      </div>
                    )}
                    <div className="border-t border-[#14283D] bg-[#071525] px-6 py-5 text-[#F7F9FC]">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
                        {active.tagline}
                      </p>
                      <h3 className="pts-subsection-title mt-1.5">
                        {active.name}
                      </h3>
                      {active.caseStudyClient && (
                        <p className="mt-2 text-xs text-[#C7D2DE]">
                          PTS Experience:{" "}
                          {active.caseStudyRoute ? (
                            <Link
                              to={active.caseStudyRoute}
                              className="inline-flex min-h-[44px] sm:min-h-0 items-center font-bold text-[#35E6FF] underline decoration-[#00D9FF]/60 underline-offset-4 hover:text-white"
                            >
                              {active.caseStudyClient}
                            </Link>
                          ) : (
                            <strong className="text-[#35E6FF]">
                              {active.caseStudyClient}
                            </strong>
                          )}
                        </p>
                      )}
                    </div>
                  </div>

                <div className="p-6 sm:p-8 lg:p-10">
                  <p className="text-sm leading-7 text-[#475569] sm:text-base">
                    {active.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-5">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Sector Challenges
                      </p>
                      <ul className="mt-3 space-y-2.5 text-xs leading-5 text-[#07111F] sm:text-sm">
                        {active.challenges.map((c) => (
                          <li key={c} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#0077B6]" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-[#0077B6]/35 bg-[#FAFBFD] p-5">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                        PTS Engineering &amp; Delivery
                      </p>
                      <ul className="mt-3 space-y-2.5 text-xs leading-5 text-[#07111F] sm:text-sm">
                        {active.solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-5">
                    <span className="mr-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                      <Layers className="h-3.5 w-3.5 text-[#0077B6]" />
                      Stack:
                    </span>
                    {active.ptsStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#D5DEE8] bg-[#FAFBFD] px-2.5 py-1 font-mono text-xs font-semibold text-[#07111F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to={active.primaryServiceRoute}
                      className="pts-btn-cyan !min-h-[44px] text-xs"
                    >
                      <span>{active.primaryServiceLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={active.secondaryRoute}
                      className="pts-btn-secondary-light !min-h-[44px] text-xs"
                    >
                      <span>{active.secondaryLabel}</span>
                    </Link>
                    {active.caseStudyRoute && (
                      <Link
                        to={active.caseStudyRoute}
                        className="pts-btn-secondary-light !min-h-[44px] text-xs"
                      >
                        <span>Inspect Related Case Study</span>
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => setBookingOpen(true)}
                      className="pts-btn-primary !min-h-[44px] text-xs"
                    >
                      Schedule Discovery Call
                    </button>
                  </div>
                </div>
              </div>
              </SpotlightFrame>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* All Industries Matrix Grid — Obsidian Cinema */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Complete Sector Directory"
            theme="dark"
            rightLabel="Click Any Sector to Load Blueprint"
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_VERTICALS.map((ind) => {
              const isSelected = ind.id === active.id;
              return (
                <StaggerItem key={ind.id} className="h-full">
                  <article
                    className={`pts-glass-dark group flex h-full flex-col justify-between overflow-hidden transition hover:-translate-y-1 ${
                      isSelected
                        ? "border-[#00D9FF] shadow-[0_18px_40px_-18px_rgba(0,217,255,0.35)]"
                        : "hover:border-[#00D9FF]/70"
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#14283D] bg-[#040A13]">
                        <img
                          src={ind.image}
                          alt={ind.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`pts-img-crisp h-full w-full ${
                            ind.image.startsWith("/media/")
                              ? "object-cover object-center"
                              : "object-contain object-center p-2"
                          } transition-transform duration-500 group-hover:scale-[1.04]`}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A13]/80 via-transparent to-transparent" />
                      </div>
                      <div className="p-6 pb-2">
                        <h3 className="pts-card-title text-[#F7F9FC]">{ind.name}</h3>
                        <p className="mt-1 font-mono text-xs font-medium text-[#00D9FF]">
                          {ind.tagline}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-[#C7D2DE]">
                          {ind.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 mb-5 mt-4 flex items-center justify-between border-t border-[#14283D] pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(ind.id);
                          document
                            .getElementById("industry-explorer")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#35E6FF] transition hover:text-[#00D9FF]"
                      >
                        {isSelected ? "Active Blueprint" : "Inspect Blueprint →"}
                      </button>
                      <Link
                        to={ind.primaryServiceRoute}
                        className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#C7D2DE] hover:text-white hover:underline"
                      >
                        Service Page
                      </Link>
                    </div>
                  </article>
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
