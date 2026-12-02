import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import BookingModal from "../BookingModal";
import { MagneticButton } from "../common/MotionPrimitives";
import HeroVideoStage, { HeroVideoSlideMedia } from "./HeroVideoStage";
import HeroShowcase3D from "../three/HeroShowcase3D";
import { HERO_VIDEO, MEDIA_PHOTOS } from "@/data/mediaAssets";

const AUTOPLAY_INTERVAL_MS = 4500;
const OFFICIAL_PTS_LOGO = "/image/log.png";
const EASE_PTS: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Module-level flag ensures the animated logo opening plays once on initial page load
// without replaying on slide changes or in-app navigation back to home.
let hasPlayedHeroOpening = false;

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
    videoDesktopSrc: HERO_VIDEO.buildingDesktopSrc,
    videoMobileSrc: HERO_VIDEO.buildingMobileSrc,
    poster: HERO_VIDEO.buildingPoster,
    mobilePoster: HERO_VIDEO.buildingMobilePoster,
    posterAlt:
      "Pawar Technology Services modern glass corporate headquarters building",
    objectPositionClass:
      "object-center md:object-[50%_72%] lg:object-[78%_8%] xl:object-[center_8%]",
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
      target: "/technology/cloud-services",
    },
    secondaryCta: {
      label: "Technology Solutions",
      action: "link",
      target: "/technology/software-development",
    },
    videoDesktopSrc: HERO_VIDEO.cloudDesktopSrc,
    videoMobileSrc: HERO_VIDEO.cloudMobileSrc,
    poster: MEDIA_PHOTOS.services.cloud,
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
  },
  {
    src: "/image/brand/2.png",
    name: "Tiksha's Wedding Attire & Rentals",
  },
  {
    src: "/image/brand/3.png",
    name: "Swami Vivekananda School",
  },
  {
    src: "/image/brand/4.png",
    name: "Risepac LLP",
  },
  {
    src: "/image/brand/5.jpg",
    name: "Pawar Wealth Solutions",
  },
  {
    src: "/image/brand/6.jpg",
    name: "Celeb Fashion",
  },
  {
    src: "/image/brand/7.jpg",
    name: "Pawar Realty & Infrastructure",
  },
  {
    src: "/image/brand/8.jpg",
    name: "Edera",
  },
  {
    src: "/image/brand/12_removebg.png",
    name: "Dharma",
  },
  {
    src: "/image/brand/17_removebg.png",
    name: "Shree Omkar Infocom Pvt Ltd",
  },
  {
    src: "/image/brand/21_removebg.png",
    name: "Security 360 Plus",
  },
  {
    src: "/image/brand/kalcon_logo_removebg.png",
    name: "Kalcon Fiber",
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

  // Short non-blocking logo reveal overlay played once on initial load
  const [showOpening, setShowOpening] = useState(() => {
    if (typeof window === "undefined") return false;
    if (hasPlayedHeroOpening) return false;
    if (getInitialReducedMotion()) return false;
    return true;
  });
  const [openingLogoError, setOpeningLogoError] = useState(false);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentSlide = HERO_SLIDES[activeSlide];
  const autoplayPaused = isHoverPaused || prefersReducedMotion || showOpening;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePrefs = () => {
      const reduced = mqMotion.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setShowOpening(false);
      }
    };
    updatePrefs();

    mqMotion.addEventListener("change", updatePrefs);
    return () => {
      mqMotion.removeEventListener("change", updatePrefs);
    };
  }, []);

  useEffect(() => {
    if (!showOpening) return;
    const timer = window.setTimeout(() => {
      hasPlayedHeroOpening = true;
      setShowOpening(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [showOpening]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    HERO_SLIDES.forEach((slide) => {
      const img = new window.Image();
      img.referrerPolicy = "no-referrer";
      img.src = slide.poster;
    });
  }, []);

  useEffect(() => {
    if (autoplayPaused) return;

    const timerId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [autoplayPaused, interactionTick]);

  const finishOpeningEarly = useCallback(() => {
    hasPlayedHeroOpening = true;
    setShowOpening(false);
  }, []);

  const goToNext = useCallback(() => {
    finishOpeningEarly();
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setInteractionTick((t) => t + 1);
  }, [finishOpeningEarly]);

  const goToPrev = useCallback(() => {
    finishOpeningEarly();
    setActiveSlide((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
    setInteractionTick((t) => t + 1);
  }, [finishOpeningEarly]);

  const goToSlide = useCallback(
    (index: number) => {
      finishOpeningEarly();
      setActiveSlide(index);
      setInteractionTick((t) => t + 1);
    },
    [finishOpeningEarly]
  );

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

  const slideAnimateTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.42, ease: EASE_PTS };

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="Pawar Technology Services highlights"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocusCapture={() => setIsHoverPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHoverPaused(false);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            goToPrev();
          } else if (e.key === "ArrowRight") {
            goToNext();
          }
        }}
        className="relative flex min-h-[440px] flex-col justify-between overflow-x-clip bg-[#040A13] text-[#F7F9FC] sm:min-h-[475px] lg:min-h-[505px]"
      >
        {/* Full-Bleed Multi-Video Slide Stage + Subtle Architectural Texture */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <HeroVideoStage
            slides={HERO_VIDEO_MEDIA}
            activeSlide={activeSlide}
            prefersReducedMotion={prefersReducedMotion}
          />

          <div className="bg-architectural-grid absolute inset-0 z-[4] opacity-20" />
          <div
            className="absolute inset-0 z-[4]"
            style={{
              background:
                "radial-gradient(ellipse 46% 52% at 76% 42%, rgba(0,217,255,0.12), transparent 68%)",
            }}
          />
        </div>

        {/* Non-Blocking Animated Official PTS Logo Opening (Once on Initial Load) */}
        <AnimatePresence>
          {showOpening && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                scale: 1.015,
                transition: { duration: 0.32, ease: EASE_PTS },
              }}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#040A13]/92 px-6 backdrop-blur-[2px]"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.52, ease: EASE_PTS }}
                className="relative flex flex-col items-center overflow-hidden px-4 py-2"
              >
                {!openingLogoError ? (
                  <img
                    src={OFFICIAL_PTS_LOGO}
                    alt="Pawar Technology Services"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setOpeningLogoError(true)}
                    className="pts-img-crisp relative z-10 h-12 w-auto object-contain sm:h-16 md:h-[72px]"
                  />
                ) : (
                  <span className="relative z-10 font-display text-2xl font-bold tracking-[0.16em] text-[#F7F9FC] sm:text-3xl">
                    PTS
                  </span>
                )}

                {/* Subtle Diagonal Light Sweep Across Official Logo */}
                <motion.span
                  initial={{ x: "-130%", opacity: 0 }}
                  animate={{ x: "145%", opacity: [0, 0.85, 0] }}
                  transition={{ duration: 0.78, delay: 0.16, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 z-20 w-20 -skew-x-12 bg-gradient-to-r from-transparent via-[#35E6FF]/40 to-transparent"
                />
              </motion.div>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.22, ease: EASE_PTS }}
                className="mt-4 h-px w-36 origin-center bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent sm:w-48"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Hero Content Container: Left Copy + Right 3D Architectural / Tech Stage */}
        <div className="pts-container relative z-10 flex flex-1 flex-col justify-between pb-5 pt-[82px] sm:pb-6 sm:pt-24 lg:pb-6 lg:pt-24">
          <div className="grid flex-1 grid-cols-1 items-center gap-3 py-1 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-4 lg:py-2">
            {/* LEFT COLUMN: Headline, Description, CTAs & Minimal Slide Tabs */}
            <div className="flex flex-col justify-center lg:min-h-[454px] xl:min-h-[454px]">
              <AnimatePresence mode="wait" initial={!prefersReducedMotion}>
                <motion.div
                  key={currentSlide.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -6, transition: { duration: 0.14 } }
                  }
                  transition={{
                    duration: 0.24,
                    delay: showOpening ? 0.22 : 0,
                    ease: EASE_PTS,
                  }}
                  className="max-w-[600px]"
                >
                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.2, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      ...slideAnimateTransition,
                      delay: showOpening ? 0.38 : 0,
                    }}
                    className="flex items-center gap-3"
                  >
                    <span className="h-px w-8 shrink-0 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#35E6FF] [text-shadow:0_1px_12px_rgba(4,10,19,0.9)]">
                      {currentSlide.eyebrow}
                    </p>
                  </motion.div>

                  <motion.h1
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.2, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      ...slideAnimateTransition,
                      delay: showOpening ? 0.44 : 0.04,
                    }}
                    className="pts-hero-title mt-3 text-[#F7F9FC] [text-shadow:0_2px_20px_rgba(4,10,19,0.85)] sm:mt-3.5"
                  >
                    {currentSlide.titleMain}{" "}
                    <span className="mt-1 block font-editorial font-normal italic text-[#35E6FF]">
                      {currentSlide.titleAccent}
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.2, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      ...slideAnimateTransition,
                      delay: showOpening ? 0.5 : 0.08,
                    }}
                    className="pts-lead mt-3 text-[#E2E8F0] [text-shadow:0_1px_16px_rgba(4,10,19,0.85)] sm:mt-3.5"
                  >
                    {currentSlide.description}
                  </motion.p>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.2, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      ...slideAnimateTransition,
                      delay: showOpening ? 0.56 : 0.12,
                    }}
                    className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-3.5"
                  >
                    {renderCta(currentSlide.primaryCta, "primary")}
                    {renderCta(currentSlide.secondaryCta, "secondary")}
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Minimal Slide Progress Indicators */}
              <div
                className="mt-2.5 flex items-center gap-1 sm:mt-3.5"
                role="tablist"
                aria-label="Hero slide indicators"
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
                      className="flex min-h-[44px] items-center px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-8 bg-[#00D9FF]"
                            : "w-2.5 bg-white/35 hover:bg-white/65"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Open Stage for Slide 1 Building Video; 3D Tech Scenes Exclusively on Slides 2-4 */}
            <div className="relative h-[220px] w-full sm:h-[260px] lg:h-[385px] xl:h-[405px]">
              {activeSlide > 0 && <HeroShowcase3D activeSlide={activeSlide} />}
            </div>
          </div>

          {/* Key PTS Milestones Strip */}
          <div className="mt-1">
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
                    className={`group flex items-center gap-3 px-3.5 py-2.5 transition-colors duration-200 hover:bg-[#0B192B]/65 sm:gap-3.5 sm:px-6 sm:py-3.5 ${
                      idx < 2 ? "border-b border-[#14283D] lg:border-b-0" : ""
                    } ${idx % 2 === 0 ? "border-r border-[#14283D]" : ""} ${
                      idx < 3 ? "lg:border-r lg:border-[#14283D]" : ""
                    }`}
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-[#00D9FF]/30 bg-[#040A13] transition-colors group-hover:border-[#00D9FF]/70 sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4 text-[#35E6FF]" strokeWidth={1.7} />
                    </div>
                    <div className="min-w-0">
                      <strong className="block font-display text-base font-bold leading-tight text-[#F7F9FC] tabular-nums sm:text-xl">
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
                      <span className="mt-0.5 block text-xs font-medium text-[#C7D2DE]">
                        {item.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Client Brands Marquee */}
      <section
        id="trusted-client-brands"
        aria-label="Trusted By 30+ Client Brands"
        className="relative z-10 scroll-mt-20 border-y border-[#14283D] bg-[#040A13] py-10 text-[#F7F9FC] sm:py-14"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-60"
          aria-hidden="true"
        />

        <div className="pts-container">
          <div className="mx-auto mb-7 max-w-3xl text-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE_PTS }}
              className="flex flex-col items-center"
            >
              <div className="mb-3 flex items-center justify-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#00D9FF]/70 sm:w-20" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#00D9FF]" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D9FF]/70 sm:w-20" />
              </div>

              <h2 className="pts-subsection-title text-[#F7F9FC]">
                Trusted by{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  30+ Client Brands
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_PTS }}
              className="pts-lead mx-auto mt-3 text-[#C5D0DC]"
            >
              Selected organizations partnering with PTS across retail, hospitality, education, finance, and enterprise services.
            </motion.p>
          </div>
        </div>

        {prefersReducedMotion ? (
          <div className="pts-container">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
              {TRUSTED_CLIENT_BRANDS.map((brand) => (
                <div
                  key={brand.src}
                  title={brand.name}
                  className="group relative flex h-24 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#07111F] p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/70 sm:h-[112px]"
                >
                  <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-[#040A13] p-2">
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
          <div className="pts-marquee-container relative mx-auto w-full max-w-[1600px] overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#040A13] via-[#040A13]/85 to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#040A13] via-[#040A13]/85 to-transparent sm:w-28"
            />

            <div className="pts-marquee-track">
              <div className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
                {TRUSTED_CLIENT_BRANDS.map((brand) => (
                  <div
                    key={`track-a-${brand.src}`}
                    title={brand.name}
                    className="group relative flex h-24 w-[180px] shrink-0 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#07111F]/90 p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/75 hover:bg-[#0B192B] sm:h-[112px] sm:w-[224px]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/0 to-transparent transition-all duration-300 group-hover:via-[#00D9FF]/80"
                    />
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-[#040A13] p-2">
                      <img
                        src={brand.src}
                        alt={brand.name}
                        draggable={false}
                        loading="lazy"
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
                className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
              >
                {TRUSTED_CLIENT_BRANDS.map((brand) => (
                  <div
                    key={`track-b-${brand.src}`}
                    title={brand.name}
                    className="group relative flex h-24 w-[180px] shrink-0 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#07111F]/90 p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9FF]/75 hover:bg-[#0B192B] sm:h-[112px] sm:w-[224px]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/0 to-transparent transition-all duration-300 group-hover:via-[#00D9FF]/80"
                    />
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-[#040A13] p-2">
                      <img
                        src={brand.src}
                        alt=""
                        draggable={false}
                        loading="lazy"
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