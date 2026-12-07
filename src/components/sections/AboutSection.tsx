import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building,
  Code,
  Eye,
  Film,
  Images,
  Linkedin,
  Megaphone,
  Target,
  Users,
} from "lucide-react";
import { HERO_VIDEO, MEDIA_PHOTOS } from "@/data/mediaAssets";
import CinematicVideoBackdrop from "@/components/common/CinematicVideoBackdrop";
import {
  AnimatedCounterValue,
  ArchitecturalCorners,
  CinematicMask,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";
import BrandParticleStage3D, {
  ParticleFormation,
} from "@/components/three/BrandParticleStage3D";
import SectionErrorBoundary from "@/components/common/SectionErrorBoundary";

const capabilities = [
  {
    icon: Code,
    title: "Website Development",
    description: "Custom web platforms engineered for speed and clarity.",
  },
  {
    icon: Building,
    title: "Software Development",
    description: "Tailored CRM, ERP, and automated operational software suites.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Strategic search, paid media, and brand presence driving leads.",
  },
  {
    icon: Users,
    title: "Hiring Support",
    description: "Structured recruitment and workforce alignment for growing teams.",
  },
];

const AboutSection = () => {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const [storyMediaMode, setStoryMediaMode] = useState<
    "team" | "particles" | "video"
  >("team");
  const [rightPanelTab, setRightPanelTab] = useState<"practice" | "vision">(
    "practice"
  );
  const [particleFormation, setParticleFormation] =
    useState<ParticleFormation>("pts");

  const scrollToGallery = () => {
    const el = document.getElementById("pts-ecosystem-gallery");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/about");
    }
  };

  return (
    <section
      id="about"
      className="bg-charcoal-atelier pts-section relative overflow-x-clip border-t border-[#1C2F4A] text-[#F7F9FC]"
    >
      <div className="pts-container">
        <SectionIndexRail
          chapter="03A"
          label="The Vision · About PTS"
          theme="dark"
          rightLabel="Boulevard Towers · Camp, Pune"
        />

        {/* Studio Lookbook Banner: Un-cropped 12:5 Group Frame Beside Editorial Summary */}
        <RevealBlock className="relative mb-6 overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] text-[#F7F9FC] shadow-[0_24px_64px_rgba(4,10,19,0.28)]">
          <ArchitecturalCorners theme="dark" />
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
                  Studio Lookbook · Est. 2024 · Camp, Pune
                </p>
                <h2 className="pts-section-title mt-1.5 text-[#F7F9FC]">
                  We Don&apos;t Just Build Software.{" "}
                  <span className="font-editorial font-normal italic text-[#35E6FF]">
                    We Build Business.
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-3.5 rounded-xl border border-[#1E3A5F] bg-[#071525] px-3.5 py-1.5">
                  <div>
                    <span className="block font-mono text-base font-bold text-[#35E6FF]">
                      <AnimatedCounterValue value="50+" />
                    </span>
                    <span className="text-[11px] text-[#C5D0DC]">Projects</span>
                  </div>
                  <span className="h-5 w-px bg-[#1E3A5F]" />
                  <div>
                    <span className="block font-mono text-base font-bold text-white">
                      <AnimatedCounterValue value="30+" />
                    </span>
                    <span className="text-[11px] text-[#C5D0DC]">Brands</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/about")}
                  className="pts-btn-cyan text-xs"
                >
                  <span>Full Story</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="pts-btn-secondary-dark text-xs"
                >
                  <Images className="h-3.5 w-3.5 text-[#35E6FF]" />
                  <span>Gallery</span>
                </button>
              </div>
            </div>

            <div className="group relative aspect-[12/5] w-full self-center overflow-hidden border-t border-[#1E3A5F] bg-[#040A13] lg:col-span-7 lg:border-l lg:border-t-0">
              <img
                src={MEDIA_PHOTOS.about.ptsTeamGroup}
                alt="Pawar Technology Services Pune team together at company gathering"
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </RevealBlock>

        {/* Unified Single-Screen Executive Stage: Leadership Portrait + Studio Desk & Practice */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left: Rahul Pawar Portrait + Engineering Studio Media Switcher */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_24px_60px_rgba(4,10,19,0.28)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3A5F] bg-[#07111F] px-3.5 py-2.5">
                <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#00D9FF]">
                  {storyMediaMode === "team"
                    ? "Leadership & Engineering"
                    : storyMediaMode === "particles"
                    ? "3D Particle Crest"
                    : "Studio Environment Reel"}
                </span>

                <div
                  role="tablist"
                  aria-label="Studio media mode"
                  className="flex flex-wrap items-center gap-1"
                >
                  {[
                    { id: "team" as const, label: "Studio & MD", icon: Images },
                    { id: "particles" as const, label: "3D Crest", icon: Target },
                    { id: "video" as const, label: "Film", icon: Film },
                  ].map((modeTab) => {
                    const ModeIcon = modeTab.icon;
                    const active = storyMediaMode === modeTab.id;
                    return (
                      <button
                        key={modeTab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStoryMediaMode(modeTab.id)}
                        className={`relative inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? "text-[#071525]"
                            : "text-[#C5D0DC] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutMediaModePill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-md bg-[#00D9FF]"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1">
                          <ModeIcon className="h-3 w-3" />
                          <span>{modeTab.label}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {storyMediaMode === "team" ? (
                  <motion.div
                    key="team"
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-1 flex-col justify-between p-4"
                  >
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {/* Authentic Portrait of Founder & Managing Director Rahul Pawar */}
                      <div className="group flex flex-col overflow-hidden rounded-xl border border-[#00D9FF]/45 bg-[#071525]">
                        <CinematicMask
                          direction="up"
                          className="relative aspect-square w-full overflow-hidden bg-[#071525]"
                        >
                          <img
                            src={MEDIA_PHOTOS.about.rahulFounder}
                            alt="Rahul Pawar — Founder & Managing Director at Pawar Technology Services"
                            loading="eager"
                            decoding="sync"
                            referrerPolicy="no-referrer"
                            className="pts-img-crisp h-full w-full object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </CinematicMask>
                        <div className="flex items-center justify-between gap-2 border-t border-[#14283D] bg-[#040A13]/95 px-3.5 py-2.5">
                          <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                              Founder &amp; MD
                            </p>
                            <p className="font-display text-sm font-bold text-white">
                              Rahul Pawar
                            </p>
                          </div>
                          <a
                            href="https://www.linkedin.com/company/pawar-technology-services/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Rahul Pawar LinkedIn profile"
                            className="grid h-11 w-11 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-md border border-[#00D9FF]/50 bg-[#071525] text-[#35E6FF] transition hover:bg-[#00D9FF] hover:text-[#071525]"
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>
                        </div>
                      </div>

                      {/* PTS Pune Engineering Desk */}
                      <div className="group flex flex-col overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#071525]">
                        <CinematicMask
                          direction="up"
                          delay={0.08}
                          className="relative aspect-square w-full overflow-hidden bg-[#071525]"
                        >
                          <img
                            src={MEDIA_PHOTOS.about.ptsCultureOne}
                            alt="Pawar Technology Services software developer working on production codebase"
                            loading="eager"
                            decoding="sync"
                            referrerPolicy="no-referrer"
                            className="pts-img-crisp h-full w-full object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </CinematicMask>
                        <div className="border-t border-[#14283D] bg-[#040A13]/95 px-3.5 py-2.5">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                            Engineering Desk
                          </p>
                          <p className="font-display text-sm font-bold text-white">
                            Full-Stack Delivery
                          </p>
                        </div>
                      </div>
                    </div>

                    <blockquote className="mt-3.5 rounded-xl border border-[#14283D] bg-[#071525]/85 px-4 py-3">
                      <p className="font-editorial text-xs italic leading-relaxed text-[#E2E8F0] sm:text-sm">
                        &ldquo;At PTS, we partner with ambitious teams to turn bold ideas into structured systems, reliable software, and sustained momentum.&rdquo;
                      </p>
                    </blockquote>
                  </motion.div>
                ) : storyMediaMode === "particles" ? (
                  <motion.div
                    key="particles"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="relative flex flex-1 flex-col justify-between bg-[#040A13] p-4"
                  >
                    <SectionErrorBoundary
                      name="BrandParticleStage3D"
                      fallback={
                        <div className="flex min-h-[250px] items-center justify-center font-display text-4xl font-bold text-[#35E6FF]">
                          PTS
                        </div>
                      }
                    >
                      <BrandParticleStage3D
                        formation={particleFormation}
                        className="h-[270px]"
                      />
                    </SectionErrorBoundary>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#14283D] pt-3">
                      <span className="font-mono text-xs text-[#94A3B8]">
                        Formation:
                      </span>
                      <div className="flex gap-1.5">
                        {(["pts", "constellation", "wave"] as const).map(
                          (form) => (
                            <button
                              key={form}
                              type="button"
                              onClick={() => setParticleFormation(form)}
                              className={`min-h-[44px] sm:min-h-0 rounded-md border px-3 py-1 font-mono text-xs uppercase transition-colors ${
                                particleFormation === form
                                  ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525] font-bold"
                                  : "border-[#1E3A5F] text-[#C5D0DC] hover:text-white"
                              }`}
                            >
                              {form}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="video"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="relative min-h-[300px] flex-1 overflow-hidden bg-[#040A13]"
                  >
                    <CinematicVideoBackdrop
                      desktopSrc={HERO_VIDEO.collaborationSrc}
                      poster={HERO_VIDEO.collaborationPoster}
                      posterAlt="Collaborative corporate workspace environment"
                      overlayStyle="linear-gradient(to top, rgba(4,10,19,0.88) 0%, rgba(4,10,19,0.25) 60%, rgba(4,10,19,0.4) 100%)"
                      preload="metadata"
                    />
                    <div className="relative z-10 flex h-full flex-col justify-end p-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                        Collaborative Delivery Culture
                      </p>
                      <p className="mt-1 text-xs text-[#F7F9FC] sm:text-sm">
                        Discovery, strategy, UI design, and scalable full-stack engineering united under one roof.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Interactive Practice Capabilities & Mission/Vision Toggle */}
          <RevealBlock
            direction="right"
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="pts-subsection-title text-[#F7F9FC]">
                  One Partner Across{" "}
                  <span className="font-editorial font-normal italic text-[#35E6FF]">
                    Strategy, Code &amp; Growth.
                  </span>
                </h3>

                <div
                  role="tablist"
                  aria-label="Core practice or mission and vision"
                  className="flex items-center gap-1 rounded-xl border border-[#1E3A5F] bg-[#040A13] p-1"
                >
                  {[
                    { id: "practice" as const, label: "Core Practice" },
                    { id: "vision" as const, label: "Mission & Vision" },
                  ].map((tab) => {
                    const active = rightPanelTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRightPanelTab(tab.id)}
                        className={`relative min-h-[44px] sm:min-h-[40px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? "text-[#071525]"
                            : "text-[#C5D0DC] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutRightTabPill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-lg bg-[#00D9FF]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#C5D0DC]">
                Headquartered at{" "}
                <strong className="font-semibold text-white">
                  Boulevard Towers, Camp, Pune
                </strong>
                , PTS unites incorporation, branding, custom software, CRM/ERP platforms, digital marketing, and hiring advisory under Rahul Pawar&apos;s leadership.
              </p>

              <AnimatePresence mode="wait">
                {rightPanelTab === "practice" ? (
                  <motion.div
                    key="practice"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 overflow-hidden rounded-xl border border-[#1E3A5F]"
                  >
                    <div className="grid grid-cols-1 gap-px bg-[#1E3A5F] sm:grid-cols-2">
                      {capabilities.map((cap, idx) => {
                        const Icon = cap.icon;
                        return (
                          <motion.button
                            key={cap.title}
                            type="button"
                            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: idx * 0.05 }}
                            onClick={() => navigate("/about")}
                            className="group flex min-h-[44px] w-full items-start gap-3 bg-[#091220] p-3 text-left transition-colors hover:bg-[#0D1A2E]"
                          >
                            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF] transition-colors group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF] group-hover:text-[#071525]">
                              <Icon className="h-4 w-4" strokeWidth={1.8} />
                            </div>
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold text-[#F7F9FC] transition-colors group-hover:text-[#35E6FF]">
                                {cap.title}
                              </p>
                              <p className="mt-0.5 text-xs leading-snug text-[#C5D0DC]">
                                {cap.description}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="vision"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 grid gap-3.5 sm:grid-cols-2"
                  >
                    <SpotlightFrame
                      theme="dark"
                      tilt
                      className="bg-obsidian-cinema relative overflow-hidden rounded-xl border border-[#1E3A5F] p-5 text-[#F7F9FC]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                          <Target className="h-4 w-4" />
                          <span>Our Mission</span>
                        </span>
                        <span className="font-editorial text-xl italic text-[#00D9FF]">
                          01
                        </span>
                      </div>
                      <h4 className="pts-card-title mt-3 leading-snug text-white">
                        To deliver innovative digital-first solutions that empower businesses and support long-term growth.
                      </h4>
                    </SpotlightFrame>

                    <SpotlightFrame
                      theme="dark"
                      tilt
                      className="pts-surface-charcoal relative overflow-hidden rounded-xl p-5 text-[#F7F9FC]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                          <Eye className="h-4 w-4" />
                          <span>Our Vision</span>
                        </span>
                        <span className="font-editorial text-xl italic text-[#35E6FF]">
                          02
                        </span>
                      </div>
                      <h4 className="pts-card-title mt-3 leading-snug text-white">
                        To become a trusted partner for 360° business transformation.
                      </h4>
                    </SpotlightFrame>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pts-surface-charcoal mt-4 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
              <p className="font-editorial text-sm italic text-[#E2E8F0]">
                &ldquo;Every line of code aligns with measurable strategic objectives.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/team")}
                  className="pts-link-underline inline-flex min-h-[44px] sm:min-h-0 items-center text-xs font-semibold text-[#35E6FF]"
                >
                  Meet Leadership →
                </button>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
