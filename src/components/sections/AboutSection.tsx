import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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
  ArchitecturalCorners,
  ImageReveal,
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
    description:
      "Custom websites and web applications engineered for speed and clarity.",
  },
  {
    icon: Building,
    title: "Software Development",
    description: "Tailored CRM, ERP, and automated operational software suites.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Strategic search, paid media, and brand presence that drives leads.",
  },
  {
    icon: Users,
    title: "Hiring Support",
    description:
      "Structured recruitment and workforce alignment for growing teams.",
  },
];

const AboutSection = () => {
  const navigate = useNavigate();
  const [storyMediaMode, setStoryMediaMode] = useState<
    "team" | "particles" | "video"
  >("team");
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

        {/* 1. Flagship Editorial Lookbook Banner — Real PTS Team Group Photograph */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="group relative mb-10 overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] text-[#F7F9FC] shadow-[0_32px_90px_rgba(4,10,19,0.28)] lg:mb-12"
        >
          <div className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[450px]">
            <img
              src={MEDIA_PHOTOS.about.ptsTeamGroup}
              alt="Pawar Technology Services Pune team together at company gathering"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pts-img-crisp pts-ken-burns absolute inset-0 h-full w-full object-cover object-[center_22%] transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(96deg, rgba(4,10,19,0.93) 0%, rgba(4,10,19,0.74) 48%, rgba(4,10,19,0.22) 100%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(4,10,19,0.92) 0%, transparent 45%, rgba(4,10,19,0.42) 100%)",
              }}
            />
            <ArchitecturalCorners theme="dark" />

            <div className="relative z-10 flex min-h-[380px] flex-col justify-between p-6 sm:min-h-[430px] sm:p-10 lg:min-h-[450px] lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#00D9FF]" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
                    Studio Lookbook · Pune Engineering Hub
                  </p>
                </div>

                <span className="rounded-lg border border-[#00D9FF]/35 bg-[#040A13]/85 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                  Original PTS Team · Est. 2024
                </span>
              </div>

              <div className="mt-12 max-w-2xl">
                <h2 className="pts-editorial-display text-[#F7F9FC]">
                  We Don&apos;t Just Build Software.{" "}
                  <span className="mt-1.5 block font-editorial font-normal italic text-[#35E6FF]">
                    We Build Business.
                  </span>
                </h2>

                <p className="pts-lead mt-4 text-[#D8E1EC]">
                  At Pawar Technology Services, we transform ideas into scalable
                  businesses through engineering craftsmanship, clear commercial
                  strategy, and full-cycle operational support.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigate("/about")}
                    className="pts-btn-cyan group/btn"
                  >
                    <span>Discover Full PTS Story</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={scrollToGallery}
                    className="pts-btn-secondary-dark"
                  >
                    <Images className="h-3.5 w-3.5 text-[#35E6FF]" />
                    <span>Explore Culture Gallery</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. Asymmetric Monograph Split: Studio Desk / Film Switcher & Practice Thesis */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_28px_72px_rgba(4,10,19,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3A5F] bg-[#07111F] px-4 py-3">
                <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#00D9FF]">
                  {storyMediaMode === "team"
                    ? "Authentic PTS Studio Engineers"
                    : storyMediaMode === "particles"
                    ? "3D PTS Particle Identity"
                    : "Illustrative Studio Environment Film"}
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setStoryMediaMode("team")}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      storyMediaMode === "team"
                        ? "bg-[#00D9FF] text-[#071525]"
                        : "text-[#C5D0DC] hover:text-white"
                    }`}
                  >
                    <Images className="h-3.5 w-3.5" />
                    <span>Team Desk</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryMediaMode("particles")}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      storyMediaMode === "particles"
                        ? "bg-[#00D9FF] text-[#071525]"
                        : "text-[#C5D0DC] hover:text-white"
                    }`}
                  >
                    <Target className="h-3.5 w-3.5" />
                    <span>3D Crest</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryMediaMode("video")}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      storyMediaMode === "video"
                        ? "bg-[#00D9FF] text-[#071525]"
                        : "text-[#C5D0DC] hover:text-white"
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    <span>Studio Film</span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {storyMediaMode === "team" ? (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 gap-2 bg-[#040A13] p-2 sm:grid-cols-2"
                  >
                    <div className="group relative overflow-hidden rounded-xl border border-[#1E3A5F]">
                      <ImageReveal
                        src={MEDIA_PHOTOS.about.ptsCultureOne}
                        alt="Pawar Technology Services software developer working on production codebase"
                        aspectClassName="aspect-[4/5]"
                        objectPosition="portrait"
                        overlayClassName="bg-gradient-to-t from-[#040A13]/92 via-[#040A13]/45 to-transparent"
                      >
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3.5">
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00D9FF]">
                            Engineering Desk
                          </p>
                          <p className="text-xs font-medium text-white">
                            Application &amp; CRM Delivery
                          </p>
                        </div>
                      </ImageReveal>
                    </div>

                    <div className="group relative overflow-hidden rounded-xl border border-[#1E3A5F]">
                      <ImageReveal
                        src={MEDIA_PHOTOS.about.ptsCultureTwo}
                        alt="Pawar Technology Services engineer reviewing product release"
                        aspectClassName="aspect-[4/5]"
                        objectPosition="portrait"
                        overlayClassName="bg-gradient-to-t from-[#040A13]/92 via-[#040A13]/45 to-transparent"
                      >
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3.5">
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#35E6FF]">
                            Product QA &amp; Web
                          </p>
                          <p className="text-xs font-medium text-white">
                            Full-Stack Sprint Execution
                          </p>
                        </div>
                      </ImageReveal>
                    </div>
                  </motion.div>
                ) : storyMediaMode === "particles" ? (
                  <motion.div
                    key="particles"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="relative flex flex-col justify-between bg-[#040A13] p-4"
                  >
                    <SectionErrorBoundary
                      name="BrandParticleStage3D"
                      fallback={
                        <div className="flex min-h-[280px] items-center justify-center font-display text-4xl font-bold text-[#35E6FF]">
                          PTS
                        </div>
                      }
                    >
                      <BrandParticleStage3D
                        formation={particleFormation}
                        className="h-[300px]"
                      />
                    </SectionErrorBoundary>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#14283D] pt-3">
                      <span className="font-mono text-xs text-[#94A3B8]">
                        Morph Particle Field:
                      </span>
                      <div className="flex gap-1.5">
                        {(["pts", "constellation", "wave"] as const).map(
                          (form) => (
                            <button
                              key={form}
                              type="button"
                              onClick={() => setParticleFormation(form)}
                              className={`rounded-md border px-2.5 py-1 font-mono text-xs uppercase transition-colors ${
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
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#040A13]"
                  >
                    <CinematicVideoBackdrop
                      desktopSrc={HERO_VIDEO.collaborationSrc}
                      poster={HERO_VIDEO.collaborationPoster}
                      posterAlt="Illustrative corporate workspace collaboration environment"
                      overlayStyle="linear-gradient(to top, rgba(4,10,19,0.86) 0%, rgba(4,10,19,0.22) 55%, rgba(4,10,19,0.35) 100%)"
                      preload="auto"
                    />
                    <div className="relative z-10 flex h-full flex-col justify-end p-6">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                        Illustrative Visual · Collaborative Delivery Culture
                      </p>
                      <p className="mt-1.5 max-w-md text-sm font-medium text-[#F7F9FC]">
                        Structured discovery, strategy alignment, UI design, and
                        scalable full-stack engineering united under one team.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between gap-4 border-t border-[#1E3A5F] bg-[#07111F] px-4 py-3 text-xs text-[#C5D0DC]">
                <span>Boulevard Towers · Camp, Pune 411001</span>
                <span className="font-mono text-xs font-semibold text-[#00D9FF]">
                  EST. 2024
                </span>
              </div>
            </div>
          </motion.div>

          <RevealBlock direction="right" className="lg:col-span-6">
            <h3 className="pts-subsection-title text-[#F7F9FC]">
              One Accountable Partner Across{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Strategy, Code &amp; Growth.
              </span>
            </h3>

            <p className="pts-lead mt-4 text-[#C5D0DC]">
              Headquartered at{" "}
              <strong className="font-semibold text-[#FFFFFF]">
                Boulevard Towers in Camp, Pune
              </strong>
              , Pawar Technology Services unites company incorporation,
              corporate branding, responsive web engineering, custom CRM/ERP
              platforms, digital marketing, and hiring advisory into one cohesive
              operating partner.
            </p>

            <div className="mt-7 overflow-hidden rounded-xl border border-[#1E3A5F]">
              <div className="grid grid-cols-1 gap-px bg-[#1E3A5F] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {capabilities.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <button
                      key={cap.title}
                      type="button"
                      onClick={() => navigate("/about")}
                      className="group flex min-h-[44px] w-full items-start gap-3.5 bg-[#091220] p-5 text-left transition-colors hover:bg-[#0D1A2E]"
                    >
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF] transition-colors group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF] group-hover:text-[#071525]">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#F7F9FC] transition-colors group-hover:text-[#35E6FF]">
                          {cap.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#C5D0DC]">
                          {cap.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="pts-surface-charcoal mt-7 px-7 py-6">
              <div className="mb-3 h-[2px] w-14 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="font-editorial text-lg italic leading-relaxed text-[#F7F9FC] sm:text-xl">
                &ldquo;Every line of code we write is aligned with your strategic
                objectives, ensuring technology accelerates—not complicates—your
                growth journey.&rdquo;
              </p>
            </blockquote>
          </RevealBlock>
        </div>

        {/* 3. Leadership Spotlight — Authentic Portrait of Founder & Managing Director Rahul Pawar */}
        <RevealBlock delay={0.05} className="mt-10 lg:mt-12">
          <SpotlightFrame
            theme="dark"
            className="pts-surface-charcoal relative overflow-hidden rounded-2xl border border-[#1E3A5F] p-6 sm:p-8 lg:p-10"
          >
            <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />
            <ArchitecturalCorners theme="dark" />

            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
                <div className="relative overflow-hidden rounded-2xl border border-[#00D9FF]/35 bg-[#040A13] shadow-[0_20px_50px_rgba(2,6,14,0.75)]">
                  <ImageReveal
                    src={MEDIA_PHOTOS.about.rahulFounder}
                    alt="Rahul Pawar — Founder & Managing Director at Pawar Technology Services"
                    aspectClassName="aspect-[4/5]"
                    imgClassName="pts-img-crisp object-cover object-[50%_15%]"
                    overlayClassName="bg-gradient-to-t from-[#040A13]/92 via-[#040A13]/20 to-transparent"
                  >
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#35E6FF]">
                        Founder &amp; Managing Director
                      </p>
                      <p className="mt-0.5 font-display text-lg font-bold text-[#F7F9FC]">
                        Rahul Pawar
                      </p>
                    </div>
                  </ImageReveal>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                    <span className="pts-eyebrow text-[#00D9FF]">
                      Executive Leadership · Camp, Pune
                    </span>
                  </div>
                  <a
                    href="https://www.linkedin.com/company/pawar-technology-services/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Rahul Pawar LinkedIn profile"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3 py-1.5 font-mono text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#071525]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>Connect</span>
                  </a>
                </div>

                <h3 className="pts-subsection-title mt-3.5 text-[#F7F9FC]">
                  Rahul Pawar{" "}
                  <span className="font-editorial font-normal italic text-[#35E6FF]">
                    — Founder &amp; Managing Director
                  </span>
                </h3>

                <p className="pts-lead mt-3 text-[#C5D0DC]">
                  Leads business architecture, strategic consulting, and client
                  delivery oversight across custom software, responsive web
                  engineering, and 360° business transformation from Boulevard
                  Towers, Camp, Pune.
                </p>

                <blockquote className="mt-5 rounded-xl border border-[#1E3A5F] bg-[#040A13]/85 px-5 py-4">
                  <p className="font-editorial text-base italic leading-relaxed text-[#F7F9FC] sm:text-lg">
                    &ldquo;At PTS, we partner with ambitious teams to turn bold
                    ideas into structured systems, reliable software, and
                    sustained market momentum.&rdquo;
                  </p>
                </blockquote>

                <div className="mt-5 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigate("/about")}
                    className="pts-btn-cyan text-xs"
                  >
                    <span>Read Our Narrative</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/team")}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    <span>Meet Full Leadership Team</span>
                  </button>
                </div>
              </div>
            </div>
          </SpotlightFrame>
        </RevealBlock>

        {/* 4. Contrast Mission & Vision Dyad */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightFrame
              theme="dark"
              tilt
              className="bg-obsidian-cinema relative h-full overflow-hidden rounded-2xl border border-[#1E3A5F] p-8 text-[#F7F9FC] shadow-[0_24px_65px_rgba(4,10,19,0.45)] sm:p-10"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan" />
              <ArchitecturalCorners theme="dark" />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                  <Target className="h-4 w-4" />
                  <span>Our Mission</span>
                </span>
                <span className="font-editorial text-2xl italic text-[#00D9FF] tabular-nums">
                  01
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-[#F7F9FC] sm:text-[26px]">
                To deliver innovative digital-first solutions that empower
                businesses and support long-term growth.
              </h3>
              <div className="mt-7 h-px w-24 bg-gradient-to-r from-[#00D9FF] to-transparent" />
            </SpotlightFrame>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <SpotlightFrame
              theme="dark"
              tilt
              className="pts-surface-charcoal relative h-full overflow-hidden p-8 text-[#F7F9FC] sm:p-10"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-75" />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#35E6FF]">
                  <Eye className="h-4 w-4" />
                  <span>Our Vision</span>
                </span>
                <span className="font-editorial text-2xl italic text-[#35E6FF] tabular-nums">
                  02
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-[#F7F9FC] sm:text-[26px]">
                To become a trusted partner for 360° business transformation.
              </h3>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E3A5F] pt-5">
                <button
                  type="button"
                  onClick={() => navigate("/team")}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold text-[#F7F9FC] transition-colors hover:text-[#35E6FF]"
                >
                  <span>Meet Our Leadership Team</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#35E6FF]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/about")}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#35E6FF] hover:text-white"
                >
                  <span>Full Company Profile →</span>
                </button>
              </div>
            </SpotlightFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;