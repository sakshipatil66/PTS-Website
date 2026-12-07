import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import BookingModal from "../BookingModal";
import { MagneticButton, RevealBlock } from "../common/MotionPrimitives";
import HeroVideoStage, { HeroVideoSlideMedia } from "./HeroVideoStage";
import HeroShowcase3D from "../three/HeroShowcase3D";
import SectionErrorBoundary from "../common/SectionErrorBoundary";
import { HERO_VIDEO, MEDIA_PHOTOS } from "@/data/mediaAssets";
import { isIntroActive, shouldPlayInitialIntro } from "@/lib/introState";
import { handleTablistKeyDown } from "@/lib/validation";
import corporateHqDesktopImg from "@/assets/images/pts_corporate_hq_desktop_1796199302200.jpg";
import corporateHqMobileImg from "@/assets/images/pts_corporate_hq_mobile_1796199302626.jpg";

const AUTOPLAY_INTERVAL_MS = 2800;
const EASE_PTS: [number, number, number, number] = [0.16, 1, 0.3, 1];
let hasPlayedFacadeSweep = false;

interface HeroSlide {
  id: string;
  eyebrow: string;
  titleMain: string;
  titleAccent: string;
  description: string;
  primaryCta: {
    label: string;
    action: "scroll" | "link" | "booking";
    target: string;
  };
  secondaryCta: {
    label: string;
    action: "scroll" | "link" | "booking";
    target: string;
  };
  videoDesktopSrc: string;
  videoMobileSrc: string;
  poster: string;
  mobilePoster?: string;
  posterAlt: string;
  objectPositionClass?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "pts-building-reveal",
    eyebrow: "Your 360° Business & Technology Partner · Pune",
    titleMain: "Building Tomorrow.",
    titleAccent: "Transforming Business Today.",
    description:
      "Uniting business consulting, incorporation, corporate branding, web & software engineering, and digital growth inside one accountable partner.",
    primaryCta: {
      label: "Find Your Solution",
      action: "scroll",
      target: "solution-finder",
    },
    secondaryCta: {
      label: "Book a Discovery Call",
      action: "booking",
      target: "booking",
    },
    videoDesktopSrc: "",
    videoMobileSrc: "",
    poster: corporateHqDesktopImg,
    mobilePoster: corporateHqMobileImg,
    posterAlt:
      "Pawar Technology Services modern glass and aluminum corporate headquarters building",
    objectPositionClass:
      "object-[center_45%] md:object-[center_35%] lg:object-top xl:object-top",
  },
  {
    id: "enterprise-software",
    eyebrow: "Custom Software, CRM, ERP & Billing Systems",
    titleMain: "Intelligent Software.",
    titleAccent: "Built Around Operations.",
    description:
      "Deploy customizable CRM pipelines, multi-department ERP suites, GST-ready billing systems, and learning platforms engineered for reliable control.",
    primaryCta: {
      label: "Explore Software Suite",
      action: "link",
      target: "/products",
    },
    secondaryCta: {
      label: "Schedule Live Demo",
      action: "booking",
      target: "booking",
    },
    videoDesktopSrc: HERO_VIDEO.desktopSrc,
    videoMobileSrc: HERO_VIDEO.mobileSrc,
    poster: HERO_VIDEO.poster,
    posterAlt: "Software engineering team collaborating at Pawar Technology Services",
  },
  {
    id: "cloud-ai-ecosystem",
    eyebrow: "Cloud Infrastructure, AI & Connected Ecosystems",
    titleMain: "Connected Systems.",
    titleAccent: "Engineered to Scale.",
    description:
      "Architect resilient cloud infrastructure, automated business workflows, and connected enterprise platforms built for measurable speed and reliability.",
    primaryCta: {
      label: "Explore Cloud & DevOps",
      action: "link",
      target: "/it/cloud",
    },
    secondaryCta: {
      label: "Technology Solutions",
      action: "link",
      target: "/business/software-development",
    },
    videoDesktopSrc: HERO_VIDEO.cloudDesktopSrc,
    videoMobileSrc: HERO_VIDEO.cloudMobileSrc,
    poster: MEDIA_PHOTOS.services.devops,
    posterAlt: "Cloud computing and connected technology engineering at PTS",
  },
  {
    id: "digital-growth",
    eyebrow: "Incorporation, Branding & Digital Growth",
    titleMain: "Launch Ready.",
    titleAccent: "Authority From Day One.",
    description:
      "Private Limited & LLP incorporation paired with corporate identity, responsive web engineering, technical SEO, and performance acquisition campaigns.",
    primaryCta: {
      label: "Explore Growth Services",
      action: "link",
      target: "/business/digital-marketing",
    },
    secondaryCta: {
      label: "View Case Studies",
      action: "link",
      target: "/case-studies",
    },
    videoDesktopSrc: HERO_VIDEO.infrastructureDesktopSrc,
    videoMobileSrc: HERO_VIDEO.infrastructureMobileSrc,
    poster: MEDIA_PHOTOS.services.cybersecurity,
    posterAlt: "Digital platforms, telemetry and corporate growth services at PTS",
  },
];

const HERO_VIDEO_MEDIA: HeroVideoSlideMedia[] = HERO_SLIDES.map((slide) => ({
  id: slide.id,
  desktopSrc: slide.videoDesktopSrc,
  mobileSrc: slide.videoMobileSrc,
  poster: slide.poster,
  mobilePoster: slide.mobilePoster,
  posterAlt: slide.posterAlt,
  playbackRate: 0.92,
  objectPositionClass: slide.objectPositionClass,
}));

const TRUSTED_CLIENT_BRANDS = [
  {
    src: "/image/brand/1.png",
    name: "Jewelskart India",
    bgClass: "bg-[#42011D]",
  },
  {
    src: "/image/brand/2.png",
    name: "Tiksha's Wedding Attire & Rentals",
    bgClass: "bg-black",
  },
  {
    src: "/image/brand/3.png",
    name: "Swami Vivekananda School",
    bgClass: "bg-[#FBF8EF]",
  },
  {
    src: "/image/brand/4.png",
    name: "Risepac LLP",
    bgClass: "bg-black",
  },
  {
    src: "/image/brand/5.jpg",
    name: "Pawar Wealth Solutions",
    bgClass: "bg-black",
  },
  {
    src: "/image/brand/6.jpg",
    name: "Celeb Fashion",
    bgClass: "bg-black",
  },
  {
    src: "/image/brand/7.jpg",
    name: "Pawar Realty & Infrastructure",
    bgClass: "bg-black",
  },
  {
    src: "/image/brand/8.jpg",
    name: "Edera",
    bgClass: "bg-black",
  },
  {
    src: "/image/brand/12_removebg.png",
    name: "Dharma",
    bgClass: "bg-[#040A13]",
  },
  {
    src: "/image/brand/17_removebg.png",
    name: "Shree Omkar Infocom Pvt Ltd",
    bgClass: "bg-[#040A13]",
  },
  {
    src: "/image/brand/21_removebg.png",
    name: "Security 360 Plus",
    bgClass: "bg-[#040A13]",
  },
  {
    src: "/image/brand/kalcon_logo_removebg.png",
    name: "Kalcon Fiber",
    bgClass: "bg-[#040A13]",
  },
];

const HERO_METRICS = [
  { end: 50, suffix: "+", label: "Projects Delivered", icon: TrendingUp },
  { end: 30, suffix: "+", label: "Client Brands", icon: Users },
  { end: 100, suffix: "%", label: "Quality & Support", icon: ShieldCheck },
  { end: 2024, suffix: "", label: "Founded in Pune", icon: Code2 },
];

const getInitialReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

const HeroSection = () => {
  const [showBooking, setShowBooking] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    getInitialReducedMotion
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentSlide = HERO_SLIDES[activeSlide];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePrefs = () => {
      setPrefersReducedMotion(mqMotion.matches);
    };
    updatePrefs();

    mqMotion.addEventListener("change", updatePrefs);
    return () => {
      mqMotion.removeEventListener("change", updatePrefs);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    HERO_SLIDES.forEach((slide) => {
      const img = new window.Image();
      img.referrerPolicy = "no-referrer";
      img.src = slide.poster;
    });
  }, []);

  const [introWaiting, setIntroWaiting] = useState<boolean>(
    () => isIntroActive() || shouldPlayInitialIntro()
  );
  const [facadeSweepDone, setFacadeSweepDone] = useState<boolean>(
    hasPlayedFacadeSweep
  );
  const [techStageMounted, setTechStageMounted] = useState(false);

  // Sync with replay button from Footer
  useEffect(() => {
    const onReplay = () => {
      if (getInitialReducedMotion()) return;
      hasPlayedFacadeSweep = false;
      setFacadeSweepDone(false);
      setActiveSlide(0);
      setIntroWaiting(true);
    };
    window.addEventListener("pts-replay-intro", onReplay);
    return () => window.removeEventListener("pts-replay-intro", onReplay);
  }, []);

  // Hold Slide 0 cleanly while EntranceSplash plays, then start 2.8s cadence
  useEffect(() => {
    if (!introWaiting) return;
    const release = () => {
      setActiveSlide(0);
      setIntroWaiting(false);
      setInteractionTick((t) => t + 1);
    };
    window.addEventListener("pts-intro-done", release);

    let safetyTimer: number | null = null;
    let raf1: number | null = null;
    let raf2: number | null = null;
    const scheduleSafetyCheck = (delayMs: number) => {
      safetyTimer = window.setTimeout(() => {
        if (isIntroActive()) {
          scheduleSafetyCheck(600);
          return;
        }
        release();
      }, delayMs);
    };

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        scheduleSafetyCheck(5500);
      });
    });

    return () => {
      window.removeEventListener("pts-intro-done", release);
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      if (safetyTimer !== null) window.clearTimeout(safetyTimer);
    };
  }, [introWaiting]);

  // Defer HeroShowcase3D WebGL initialization until Slides 2-4 become active
  useEffect(() => {
    if (!introWaiting && activeSlide > 0 && !techStageMounted) {
      setTechStageMounted(true);
    }
  }, [introWaiting, activeSlide, techStageMounted]);

  // Run the single left-to-right facade light sweep ONCE after EntranceSplash finishes
  useEffect(() => {
    if (introWaiting || activeSlide !== 0 || facadeSweepDone || prefersReducedMotion) {
      return;
    }
    const guardTimer = window.setTimeout(() => {
      hasPlayedFacadeSweep = true;
      setFacadeSweepDone(true);
    }, 2100);
    return () => window.clearTimeout(guardTimer);
  }, [introWaiting, activeSlide, facadeSweepDone, prefersReducedMotion]);

  // Continuous automatic 2.8-second slide rotation
  useEffect(() => {
    if (introWaiting) return;
    const timerId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [interactionTick, introWaiting]);

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setInteractionTick((t) => t + 1);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
    setInteractionTick((t) => t + 1);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setActiveSlide(index);
    setInteractionTick((t) => t + 1);
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const scrollToSection = (id: string, fallbackOpenBooking = false) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (fallbackOpenBooking) {
      setShowBooking(true);
    }
  };

  const renderCta = (
    cta: HeroSlide["primaryCta"],
    variant: "primary" | "secondary"
  ) => {
    const className =
      variant === "primary"
        ? "pts-btn-cyan group min-h-[44px] px-5 sm:min-h-[46px] sm:px-7"
        : "pts-btn-secondary-dark min-h-[44px] px-5 sm:min-h-[46px] sm:px-7";

    const content = (
      <>
        <span>{cta.label}</span>
        {variant === "primary" && (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </>
    );

    if (cta.action === "link") {
      return (
        <MagneticButton>
          <Link to={cta.target} className={className}>
            {content}
          </Link>
        </MagneticButton>
      );
    }

    if (cta.action === "booking") {
      return (
        <MagneticButton>
          <button
            type="button"
            onClick={() => setShowBooking(true)}
            className={className}
          >
            {content}
          </button>
        </MagneticButton>
      );
    }

    return (
      <MagneticButton>
        <button
          type="button"
          onClick={() => scrollToSection(cta.target, true)}
          className={className}
        >
          {content}
        </button>
      </MagneticButton>
    );
  };

  return (
    <>
      <section
        id="hero"
        aria-roledescription="carousel"
        aria-label="Pawar Technology Services highlights"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (e.defaultPrevented) return;
          const target = e.target as HTMLElement | null;
          if (
            target?.closest('[role="tablist"]') ||
            target?.tagName === "INPUT" ||
            target?.tagName === "TEXTAREA" ||
            target?.tagName === "SELECT"
          ) {
            return;
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goToPrev();
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            goToNext();
          }
        }}
        className="relative flex min-h-[540px] flex-col justify-between overflow-x-clip bg-[#040A13] text-[#F7F9FC] sm:min-h-[600px] lg:h-[min(100svh,800px)] lg:min-h-[640px]"
      >
        {/* Full-Bleed Multi-Slide Stage + Subtle Architectural Texture */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <HeroVideoStage
            slides={HERO_VIDEO_MEDIA}
            activeSlide={activeSlide}
            prefersReducedMotion={prefersReducedMotion}
            introWaiting={introWaiting}
          />

          <div
            className={`bg-architectural-grid absolute inset-0 z-[4] ${
              activeSlide === 0 ? "opacity-10" : "opacity-20"
            }`}
          />
          {activeSlide > 0 && (
            <div
              className="absolute inset-0 z-[4]"
              style={{
                background:
                  "radial-gradient(ellipse 46% 52% at 76% 42%, rgba(0,217,255,0.12), transparent 68%)",
              }}
            />
          )}
        </div>

        {/* Main Hero Content Container: Left Copy + Right 3D Architectural / Tech Stage */}
        <div className="pts-container relative z-10 flex flex-1 flex-col justify-between pb-4 pt-[80px] sm:pb-5 sm:pt-[88px] lg:pb-5 lg:pt-[84px]">
          <div className="grid flex-1 grid-cols-1 items-center gap-4 py-1 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-6 lg:py-2">
            {/* LEFT COLUMN: Headline, Description, CTAs & Synchronized Slide Progress Tabs */}
            <div className="flex flex-col justify-center lg:min-h-[360px] xl:min-h-[395px]">
              <motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: EASE_PTS }}
                className="max-w-[600px]"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, ease: EASE_PTS }}
                  className="flex items-center gap-3"
                >
                  <span className="h-px w-8 shrink-0 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#35E6FF] [text-shadow:0_1px_12px_rgba(4,10,19,0.9)]">
                    {currentSlide.eyebrow}
                  </p>
                </motion.div>

                <h1 className="pts-hero-title mt-2.5 text-[#F7F9FC] [text-shadow:0_2px_20px_rgba(4,10,19,0.85)] sm:mt-3">
                  <motion.span
                    key={`${currentSlide.id}-main`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE_PTS }}
                    className="block"
                  >
                    {currentSlide.titleMain}
                  </motion.span>
                  <motion.span
                    key={`${currentSlide.id}-accent`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.05, ease: EASE_PTS }}
                    className="mt-1 block font-editorial font-normal italic text-[#35E6FF]"
                  >
                    {currentSlide.titleAccent}
                  </motion.span>
                </h1>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.08, ease: EASE_PTS }}
                  className="pts-lead mt-2 text-[#E2E8F0] [text-shadow:0_1px_16px_rgba(4,10,19,0.85)] sm:mt-2.5"
                >
                  {currentSlide.description}
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.12, ease: EASE_PTS }}
                  className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:mt-4 sm:gap-3"
                >
                  {renderCta(currentSlide.primaryCta, "primary")}
                  {renderCta(currentSlide.secondaryCta, "secondary")}
                </motion.div>
              </motion.div>

              {/* Synchronized 2.8s Slide Progress Indicators + Visible Arrow Controls */}
              <div className="mt-2 flex flex-wrap items-center gap-3 sm:mt-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous slide"
                    className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525]/85 text-[#C7D2DE] transition hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next slide"
                    className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525]/85 text-[#35E6FF] transition hover:border-[#00D9FF] hover:bg-[#0B1930] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Hero slide indicators"
                  onKeyDown={handleTablistKeyDown}
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${idx + 1}: ${slide.titleMain}`}
                        onClick={() => goToSlide(idx)}
                        className="flex min-h-[44px] min-w-[44px] sm:min-w-0 items-center justify-center rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                      >
                        <span
                          className={`relative block h-1.5 overflow-hidden rounded-sm transition-all duration-300 ${
                            isActive
                              ? "w-14 bg-white/25"
                              : "w-3 bg-white/35 hover:bg-white/65"
                          }`}
                        >
                          {isActive && (
                            <span
                              key={`${activeSlide}-${interactionTick}`}
                              className={`absolute inset-0 rounded-sm bg-gradient-to-r from-[#35E6FF] to-[#00D9FF] ${
                                prefersReducedMotion || introWaiting ? "" : "pts-hero-progress"
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <span
                  aria-live="polite"
                  className="font-mono text-[11px] font-semibold text-[#94A3B8] tabular-nums"
                >
                  {String(activeSlide + 1).padStart(2, "0")} /{" "}
                  {String(HERO_SLIDES.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN: Corporate HQ Facade Signage on Slide 1; 3D Tech Scenes Exclusively on Slides 2-4 */}
            <div className="relative h-[160px] w-full sm:h-[225px] lg:h-[345px] xl:h-[365px]">
              {activeSlide === 0 && (
                <div
                  className="pointer-events-none absolute inset-0 flex items-end justify-center pb-2 sm:items-center sm:pb-0 lg:justify-end lg:-mt-3 lg:pr-4 xl:pr-7"
                  aria-label="PAWAR TECHNOLOGY SERVICES"
                >
                  <div className="pts-facade-perspective relative select-none text-center">
                    {/* Layer 1: Architectural 3D Steel Extrusion Depth */}
                    <div
                      aria-hidden="true"
                      className="pts-facade-sign-extrusion font-display uppercase"
                    >
                      <span className="block text-[32px] font-black leading-none tracking-[0.16em] sm:text-[38px] lg:text-[42px] xl:text-[48px]">
                        PAWAR
                      </span>
                      <span className="mt-1.5 block whitespace-nowrap text-[11px] font-bold leading-none tracking-[0.22em] sm:text-[13px] lg:text-[14px] xl:text-[16px]">
                        TECHNOLOGY SERVICES
                      </span>
                    </div>

                    {/* Layer 2: Brushed Silver Metallic Face */}
                    <div className="pts-facade-sign-face absolute inset-0 font-display uppercase">
                      <span className="block text-[32px] font-black leading-none tracking-[0.16em] sm:text-[38px] lg:text-[42px] xl:text-[48px]">
                        PAWAR
                      </span>
                      <span className="mt-1.5 block whitespace-nowrap text-[11px] font-bold leading-none tracking-[0.22em] sm:text-[13px] lg:text-[14px] xl:text-[16px]">
                        TECHNOLOGY SERVICES
                      </span>
                    </div>

                    {/* Layer 3: Single Left-to-Right Light Sweep (Once per session after intro) */}
                    {!prefersReducedMotion && !introWaiting && !facadeSweepDone && (
                      <div
                        aria-hidden="true"
                        onAnimationEnd={() => {
                          hasPlayedFacadeSweep = true;
                          setFacadeSweepDone(true);
                        }}
                        style={{ ["--pts-sweep-delay" as string]: "0.2s" }}
                        className="pts-facade-sign-sheen pts-facade-sign-sheen-active absolute inset-0 font-display uppercase"
                      >
                        <span className="block text-[32px] font-black leading-none tracking-[0.16em] sm:text-[38px] lg:text-[42px] xl:text-[48px]">
                          PAWAR
                        </span>
                        <span className="mt-1.5 block whitespace-nowrap text-[11px] font-bold leading-none tracking-[0.22em] sm:text-[13px] lg:text-[14px] xl:text-[16px]">
                          TECHNOLOGY SERVICES
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div
                aria-hidden={activeSlide === 0}
                className={`absolute inset-0 ${
                  activeSlide === 0
                    ? "pointer-events-none opacity-0"
                    : "opacity-100 transition-opacity duration-300"
                }`}
              >
                {techStageMounted && (
                  <SectionErrorBoundary name="HeroShowcase3D" fallback={null}>
                    <HeroShowcase3D activeSlide={activeSlide} />
                  </SectionErrorBoundary>
                )}
              </div>
            </div>
          </div>

          {/* Key PTS Milestones Strip + Subtle Scroll Indicator */}
          <div className="mt-3">
            <div className="pts-glass-dark relative grid grid-cols-2 overflow-hidden lg:grid-cols-4">
              <span
                aria-hidden="true"
                className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-10 h-px opacity-80"
              />
              {HERO_METRICS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`group flex items-center gap-2.5 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B192B]/80 sm:gap-3 sm:px-5 sm:py-3 ${
                      idx < 2 ? "border-b border-[#14283D] lg:border-b-0" : ""
                    } ${idx % 2 === 0 ? "border-r border-[#14283D]" : ""} ${
                      idx < 3 ? "lg:border-r lg:border-[#14283D]" : ""
                    }`}
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/30 bg-[#040A13] transition-colors group-hover:border-[#00D9FF] group-hover:shadow-[0_0_16px_rgba(0,217,255,0.22)] sm:h-9 sm:w-9">
                      <Icon className="h-4 w-4 text-[#35E6FF]" strokeWidth={1.7} />
                    </div>
                    <div className="min-w-0">
                      <strong className="block font-display text-sm font-bold leading-tight text-[#F7F9FC] tabular-nums sm:text-lg">
                        {prefersReducedMotion || item.end === 2024 ? (
                          `${item.end}${item.suffix}`
                        ) : (
                          <CountUp
                            end={item.end}
                            duration={1.1}
                            separator=""
                            suffix={item.suffix}
                          />
                        )}
                      </strong>
                      <span className="mt-0.5 block text-[11px] font-medium text-[#C7D2DE] sm:text-xs">
                        {item.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-2.5 flex justify-center">
              <button
                type="button"
                onClick={() => scrollToSection("trusted-client-brands")}
                aria-label="Scroll down to explore PTS"
                className="group inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-2 rounded-xl border border-[#1E3A5F]/85 bg-[#071525]/85 px-4 py-1 text-[11px] font-medium text-[#C7D2DE] transition-all hover:border-[#00D9FF]/75 hover:text-[#35E6FF]"
              >
                <span className="font-mono uppercase tracking-[0.14em]">Scroll to Explore</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#35E6FF] transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Client Brands Marquee */}
      <section
        id="trusted-client-brands"
        aria-label="Trusted By 30+ Client Brands"
        className="relative z-10 scroll-mt-20 border-y border-[#14283D] bg-[#040A13] py-3.5 text-[#F7F9FC] sm:py-4"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-60"
          aria-hidden="true"
        />

        <div className="pts-container">
          <div className="mx-auto mb-2.5 flex max-w-4xl flex-col items-center justify-center gap-1 text-center sm:flex-row sm:gap-3">
            <RevealBlock className="flex items-center gap-2.5">
              <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-[#00D9FF]/70 sm:inline-block" />
              <h2 className="font-display text-base font-bold text-[#F7F9FC] sm:text-lg">
                Trusted by{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  30+ Client Brands
                </span>
              </h2>
              <span className="hidden h-px w-8 bg-gradient-to-l from-transparent to-[#00D9FF]/70 sm:inline-block" />
            </RevealBlock>

            <p className="hidden text-xs text-[#94A3B8] lg:inline">
              · Across retail, hospitality, education, finance &amp; enterprise
            </p>
          </div>
        </div>

        {prefersReducedMotion ? (
          <div className="pts-container">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {TRUSTED_CLIENT_BRANDS.map((brand) => (
                <div
                  key={brand.src}
                  title={brand.name}
                  className="group relative flex h-16 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#07111F] p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/70 sm:h-[74px]"
                >
                  <div className={`flex h-full w-full items-center justify-center overflow-hidden rounded-lg p-1.5 ${brand.bgClass}`}>
                    <img
                      src={brand.src}
                      alt={brand.name}
                      draggable={false}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="pts-marquee-container relative mx-auto w-full max-w-[1600px] overflow-hidden py-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#040A13] via-[#040A13]/85 to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#040A13] via-[#040A13]/85 to-transparent sm:w-28"
            />

            <div className="pts-marquee-track">
              <div className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5">
                {TRUSTED_CLIENT_BRANDS.map((brand) => (
                  <div
                    key={`track-a-${brand.src}`}
                    title={brand.name}
                    className="group relative flex h-16 w-[148px] shrink-0 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#07111F]/90 p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/75 hover:bg-[#0B192B] sm:h-[74px] sm:w-[178px]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/0 to-transparent transition-all duration-300 group-hover:via-[#00D9FF]/80"
                    />
                    <div className={`flex h-full w-full items-center justify-center overflow-hidden rounded-lg p-1.5 ${brand.bgClass}`}>
                      <img
                        src={brand.src}
                        alt={brand.name}
                        draggable={false}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-full w-full object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
              >
                {TRUSTED_CLIENT_BRANDS.map((brand) => (
                  <div
                    key={`track-b-${brand.src}`}
                    title={brand.name}
                    className="group relative flex h-16 w-[148px] shrink-0 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#07111F]/90 p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/75 hover:bg-[#0B192B] sm:h-[74px] sm:w-[178px]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/0 to-transparent transition-all duration-300 group-hover:via-[#00D9FF]/80"
                    />
                    <div className={`flex h-full w-full items-center justify-center overflow-hidden rounded-lg p-1.5 ${brand.bgClass}`}>
                      <img
                        src={brand.src}
                        alt=""
                        draggable={false}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-full w-full object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <BookingModal
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
      />
    </>
  );
};

export default HeroSection;