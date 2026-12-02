import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import heroTeamImg from "@/assets/hero.jpeg";
import ptsTowerHeroImg from "@/assets/images/pts_tower_hero_1796091247352.jpg";
import BookingModal from "../BookingModal";
import { MagneticButton } from "../common/MotionPrimitives";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";

const AUTOPLAY_INTERVAL_MS = 4500;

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
  image: string;
  imagePosition?: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "pts-team-partner",
    eyebrow: "Your 360° Business & Technology Partner · Pune",
    titleMain: "Building Tomorrow.",
    titleAccent: "Transforming Business Today.",
    description:
      "Uniting business consulting, incorporation, corporate branding, web & software engineering, and digital growth inside one accountable partner in Pune.",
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
    image: heroTeamImg,
    imagePosition: "object-[72%_25%] lg:object-right",
    imageAlt: "Pawar Technology Services team in Pune",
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
    image: MEDIA_PHOTOS.products.suiteBanner,
    imagePosition: "object-center",
    imageAlt: "Custom enterprise software development at Pawar Technology Services",
  },
  {
    id: "brand-authority",
    eyebrow: "Company Incorporation & Corporate Branding",
    titleMain: "Launch Ready.",
    titleAccent: "Authority From Day One.",
    description:
      "Private Limited, LLP & Proprietorship setup paired with bespoke logos, corporate profiles, and cohesive visual identity systems built for lasting trust.",
    primaryCta: {
      label: "Branding & Identity",
      action: "link",
      target: "/business/branding",
    },
    secondaryCta: {
      label: "Company Registration",
      action: "link",
      target: "/business/company-registration",
    },
    image: ptsTowerHeroImg,
    imagePosition: "object-[70%_center]",
    imageAlt: "Pawar Technology Services corporate identity and headquarters visual",
  },
  {
    id: "digital-growth",
    eyebrow: "Web Engineering, SEO & Performance Growth",
    titleMain: "Digital Platforms.",
    titleAccent: "Engineered for Traction.",
    description:
      "Responsive websites, e-commerce storefronts, technical SEO, and performance acquisition campaigns designed to convert prospects into clients.",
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
    image: MEDIA_PHOTOS.services.digitalMarketing,
    imagePosition: "object-center",
    imageAlt: "Digital analytics and marketing campaign management at PTS",
  },
];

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
];

const HERO_METRICS = [
  { end: 50, suffix: "+", label: "Projects Delivered", icon: TrendingUp },
  { end: 30, suffix: "+", label: "Client Brands", icon: Users },
  { end: 100, suffix: "%", label: "Quality & Support", icon: ShieldCheck },
  { end: 2024, suffix: "", label: "Founded in Pune", icon: Code2 },
];

const HeroSection = () => {
  const [showBooking, setShowBooking] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentSlide = HERO_SLIDES[activeSlide];
  const autoplayPaused = isHoverPaused || prefersReducedMotion;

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
    if (autoplayPaused) return;

    const timerId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [autoplayPaused, interactionTick]);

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
        ? "pts-btn-cyan group min-h-[46px] px-6 sm:px-7"
        : "pts-btn-secondary-dark min-h-[46px] px-6 sm:px-7";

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
        className="relative flex min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] flex-col justify-between overflow-x-clip bg-[#040A13] text-[#F7F9FC]"
      >
        {/* Full-Bleed Background Photography Crossfade */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.imageAlt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`pts-img-crisp h-full w-full object-cover ${
                  currentSlide.imagePosition ?? "object-center"
                }`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Directional Dark Navy Gradient Scrim for Crisp Text Contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(4,10,19,0.94) 0%, rgba(4,10,19,0.82) 44%, rgba(7,17,31,0.38) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(4,10,19,0.68) 0%, rgba(4,10,19,0.12) 26%, rgba(4,10,19,0.22) 72%, rgba(4,10,19,0.94) 100%)",
            }}
          />
        </div>

        {/* Main Hero Content Container */}
        <div className="pts-container relative z-10 flex flex-1 flex-col justify-between pb-6 pt-24 sm:pb-8 sm:pt-28 lg:pb-9 lg:pt-28">
          <div className="flex flex-1 flex-col justify-center py-4 sm:py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-[650px]"
              >
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 shrink-0 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#00D9FF]">
                    {currentSlide.eyebrow}
                  </p>
                </div>

                <h1 className="pts-hero-title mt-4 text-[#F7F9FC]">
                  {currentSlide.titleMain}{" "}
                  <span className="mt-1 block font-editorial font-normal italic text-[#35E6FF]">
                    {currentSlide.titleAccent}
                  </span>
                </h1>

                <p className="pts-lead mt-4 text-[#E2E8F0]">
                  {currentSlide.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7">
                  {renderCta(currentSlide.primaryCta, "primary")}
                  {renderCta(currentSlide.secondaryCta, "secondary")}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Minimal, Subtle Slider Controls */}
            <div className="mt-7 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-1"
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

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous slide"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#040A13]/60 text-[#F7F9FC] backdrop-blur-sm transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#040A13]/60 text-[#F7F9FC] backdrop-blur-sm transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Key PTS Milestones Strip */}
          <div className="mt-2">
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
                    className={`group flex items-center gap-3.5 px-4 py-3 transition-colors duration-200 hover:bg-[#0B192B]/65 sm:px-6 sm:py-3.5 ${
                      idx < 2 ? "border-b border-[#14283D] lg:border-b-0" : ""
                    } ${idx % 2 === 0 ? "border-r border-[#14283D]" : ""} ${
                      idx < 3 ? "lg:border-r lg:border-[#14283D]" : ""
                    }`}
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#00D9FF]/30 bg-[#040A13] transition-colors group-hover:border-[#00D9FF]/70 sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4 text-[#35E6FF]" strokeWidth={1.7} />
                    </div>
                    <div className="min-w-0">
                      <strong className="block font-display text-lg font-bold leading-tight text-[#F7F9FC] tabular-nums sm:text-xl">
                        <CountUp end={item.end} duration={2} suffix={item.suffix} />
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
        className="relative z-10 scroll-mt-20 border-y border-[#14283D] bg-[#040A13] py-14 text-[#F7F9FC] sm:py-20"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-60"
          aria-hidden="true"
        />

        <div className="pts-container">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="mb-3.5 flex items-center justify-center gap-3" aria-hidden="true">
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
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="pts-lead mx-auto mt-3.5 text-[#C5D0DC]"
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