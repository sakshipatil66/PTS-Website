import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const EASE_PTS: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Reliable viewport + scrolled-past reveal hook.
 * Guarantees sections animate smoothly on scroll entry while never remaining stuck at opacity: 0
 * after fast scrolls, anchor jumps (#products), or tall card layouts.
 */
export function useRevealOnce(ref: React.RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    const checkRect = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 220) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkRect()) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + 220
          ) {
            setRevealed(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "220px 0px 220px 0px" }
    );
    io.observe(el);

    const onScrollOrResize = () => {
      if (checkRect()) {
        io.disconnect();
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
      }
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const fallbackTimer1 = window.setTimeout(() => {
      checkRect();
    }, 250);
    const fallbackTimer2 = window.setTimeout(() => {
      checkRect();
    }, 800);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.clearTimeout(fallbackTimer1);
      window.clearTimeout(fallbackTimer2);
    };
  }, [ref, revealed]);

  return revealed;
}

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  overlayClassName?: string;
  children?: ReactNode;
  priority?: boolean;
  frameAccent?: boolean;
  objectPosition?: "center" | "top" | "portrait";
  fit?: "cover" | "contain";
  hoverZoom?: boolean;
  parallax?: boolean;
  kenBurns?: boolean;
  sizes?: string;
}

/**
 * GSAP ScrollTrigger photographic reveal frame with clip-path curtain mask,
 * crisp zoom settle, styled fallback emblem on error, and architectural cyan accents.
 * Respects prefers-reduced-motion automatically.
 */
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  aspectClassName = "aspect-[16/10]",
  overlayClassName = "bg-gradient-to-t from-[#040A13]/75 via-[#07111F]/20 to-transparent",
  children,
  priority = false,
  frameAccent = false,
  objectPosition = "center",
  fit = "cover",
  hoverZoom = true,
  parallax = false,
  kenBurns = false,
  sizes,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || priority || !containerRef.current || !imgRef.current) return;

    const el = containerRef.current;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      return;
    }

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: isMobile ? "inset(3% 0% 0% 0%)" : "inset(6% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: isMobile ? 0.5 : 0.72,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: el,
            start: "top 100%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: isMobile ? 1.02 : 1.05, opacity: 0.94 },
        {
          scale: 1,
          opacity: 1,
          duration: isMobile ? 0.6 : 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 100%",
            once: true,
          },
        }
      );

      if (parallax && !isMobile) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [parallax, priority, src]);

  const posClass =
    fit === "contain"
      ? "object-contain object-center"
      : objectPosition === "portrait"
      ? "object-cover object-[50%_18%]"
      : objectPosition === "top"
      ? "object-cover object-top"
      : "object-cover object-center";

  return (
    <div
      ref={containerRef}
      className={`group/img relative overflow-hidden bg-[#07111F] ${aspectClassName} ${className}`}
    >
      {!imgFailed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`pts-img-crisp h-full w-full ${posClass} transition-transform duration-700 ease-out will-change-transform ${
            hoverZoom ? "group-hover/img:scale-[1.04]" : ""
          } ${kenBurns ? "pts-ken-burns" : ""} ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071525] via-[#0B1930] to-[#040A13] p-6 text-center"
        >
          <span className="font-display text-lg font-extrabold tracking-[0.2em] text-[#00D9FF]">
            PTS
          </span>
          <span className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#C7D2DE]">
            Pawar Technology Services
          </span>
        </div>
      )}

      {overlayClassName && (
        <div
          className={`pointer-events-none absolute inset-0 ${overlayClassName}`}
        />
      )}
      {frameAccent && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-[#00D9FF]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r border-t border-[#35E6FF]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-[#35E6FF]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b border-r border-[#00D9FF]/75"
          />
        </>
      )}
      {children}
    </div>
  );
}

interface SpotlightFrameProps {
  children: ReactNode;
  className?: string;
  theme?: "dark" | "light";
  tilt?: boolean;
}

/**
 * Interactive pointer-reactive architectural spotlight border card with optional subtle 3D tilt.
 * Updates CSS variables and DOM transforms directly via ref to achieve 60fps zero-rerender fluidity.
 */
export function SpotlightFrame({
  children,
  className = "",
  theme = "dark",
  tilt = false,
}: SpotlightFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches)
    ) {
      return;
    }

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      el.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      el.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
      if (glowRef.current) {
        glowRef.current.style.opacity = "1";
      }

      if (tilt && rect.width > 0 && rect.height > 0) {
        const nx = x / rect.width - 0.5;
        const ny = y / rect.height - 0.5;
        el.style.transition = "transform 0.1s linear";
        el.style.transform = `perspective(1100px) rotateX(${(-ny * 3.0).toFixed(2)}deg) rotateY(${(nx * 3.0).toFixed(2)}deg)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    if (tilt && frameRef.current) {
      frameRef.current.style.transition =
        "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
      frameRef.current.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative isolate overflow-hidden ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
          theme === "dark" ? "pts-hairline-cyan" : "pts-hairline-bright"
        }`}
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300 ${
          theme === "dark" ? "pts-spotlight-dark" : "pts-spotlight-light"
        }`}
      />
      {children}
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

/**
 * Subtle magnetic pointer-follow wrapper for executive CTAs.
 * Renders a native accessible <button> when onClick is provided, or a <div> wrapper around Links/buttons.
 * Uses direct DOM transforms via ref and disables automatically on coarse pointers or reduced motion.
 */
export function MagneticButton({
  children,
  className = "inline-block",
  strength = 0.24,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabledRef.current = finePointer && !reduced;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!enabledRef.current || !el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-8, Math.min(8, relX * strength));
    const clampedY = Math.max(-6, Math.min(6, relY * strength));
    el.style.transition = "transform 0.1s linear";
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "translate3d(0px, 0px, 0)";
  };

  if (onClick) {
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type={type}
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </div>
  );
}

interface ArchitecturalCornersProps {
  theme?: "dark" | "light";
  className?: string;
}

/**
 * Precision drafting corner ticks that elevate hero frames, media stages, and 3D canvases.
 */
export function ArchitecturalCorners({
  theme = "dark",
  className = "",
}: ArchitecturalCornersProps) {
  const primary = theme === "dark" ? "border-[#00D9FF]/60" : "border-[#0077B6]/50";
  const secondary = theme === "dark" ? "border-[#35E6FF]/50" : "border-[#00D9FF]/60";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-20 ${className}`}
    >
      <span className={`absolute left-3 top-3 h-3.5 w-3.5 border-l border-t ${primary}`} />
      <span className={`absolute right-3 top-3 h-3.5 w-3.5 border-r border-t ${secondary}`} />
      <span className={`absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l ${secondary}`} />
      <span className={`absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r ${primary}`} />
    </div>
  );
}

interface ParallaxStageProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}

/**
 * Scroll-scrubbed vertical parallax container for layered imagery and bento stages.
 * Scales down automatically on narrow mobile screens for smooth scrolling.
 */
export function ParallaxStage({
  children,
  className = "",
  yOffset = 28,
}: ParallaxStageProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !ref.current) return;

    const effectiveOffset =
      typeof window !== "undefined" && window.innerWidth < 768
        ? Math.min(12, yOffset * 0.45)
        : yOffset;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: effectiveOffset },
        {
          y: -effectiveOffset,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [yOffset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "scale";
  delay?: number;
  duration?: number;
}

/**
 * Responsive scroll-triggered reveal wrapper tuned for mobile and desktop travel distances.
 */
export function RevealBlock({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 0.52,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnce(ref);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialVariant =
    direction === "up"
      ? { opacity: 0, y: 18 }
      : direction === "down"
      ? { opacity: 0, y: -18 }
      : direction === "left"
      ? { opacity: 0, x: -18 }
      : direction === "right"
      ? { opacity: 0, x: 18 }
      : { opacity: 0, scale: 0.96 };

  return (
    <motion.div
      ref={ref}
      initial={initialVariant}
      animate={
        revealed ? { opacity: 1, x: 0, y: 0, scale: 1 } : initialVariant
      }
      transition={{ duration, delay, ease: EASE_PTS }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Orchestrated staggered grid container + items for crisp card sequences across pages.
 */
export function StaggerGrid({
  children,
  className = "",
  stagger = 0.045,
  role,
  "aria-label": ariaLabel,
  onKeyDown,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  role?: string;
  "aria-label"?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnce(ref);

  if (prefersReduced) {
    return (
      <div
        role={role}
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className={className}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      role={role}
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      initial="hidden"
      animate={revealed ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: EASE_PTS },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * GPU-lightweight subtle cyan ambient field + floating architectural rings for dark flagship sections.
 * Automatically simplifies on mobile and pauses animation under prefers-reduced-motion.
 */
export function AmbientCyanField({
  className = "",
  intensity = "normal",
}: {
  className?: string;
  intensity?: "normal" | "subtle";
}) {
  const prefersReduced = useReducedMotion();
  const primaryGlow = intensity === "subtle" ? "bg-[#00D9FF]/5" : "bg-[#00D9FF]/8";
  const secondaryGlow = intensity === "subtle" ? "bg-[#3478F6]/6" : "bg-[#3478F6]/10";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className={`absolute -left-24 top-12 h-72 w-72 rounded-full ${primaryGlow} blur-[120px] ${
          prefersReduced ? "" : "pts-float-slow"
        }`}
      />
      <div
        className={`hidden sm:block absolute -right-24 bottom-10 h-80 w-80 rounded-full ${secondaryGlow} blur-[140px] ${
          prefersReduced ? "" : "pts-float-slow"
        }`}
      />
      <FloatingTechElements />
      {!prefersReduced && (
        <span className="pts-hairline-sweep absolute inset-x-0 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-[#00D9FF]/60 to-transparent" />
      )}
    </div>
  );
}

/**
 * Understated floating technology HUD geometry (orbital arcs & drafting nodes)
 * tailored for desktop/tablet without obscuring readable copy or interactive controls.
 */
export function FloatingTechElements({
  theme = "dark",
  className = "",
}: {
  theme?: "dark" | "light";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const strokeMain =
    theme === "dark" ? "rgba(0, 217, 255, 0.16)" : "rgba(0, 119, 182, 0.11)";
  const strokeAccent =
    theme === "dark" ? "rgba(53, 230, 255, 0.24)" : "rgba(52, 120, 246, 0.14)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 260 260"
        className={`hidden md:block absolute -right-14 top-10 h-56 w-56 opacity-70 ${
          prefersReduced ? "" : "pts-orbit-slow"
        }`}
        fill="none"
      >
        <circle
          cx="130"
          cy="130"
          r="102"
          stroke={strokeMain}
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="130"
          cy="130"
          r="68"
          stroke={strokeAccent}
          strokeWidth="0.85"
          strokeDasharray="24 14"
        />
        <circle cx="232" cy="130" r="2.5" fill={strokeAccent} />
      </svg>

      <div
        className={`hidden lg:block absolute bottom-16 left-8 ${
          prefersReduced ? "" : "pts-float-slow"
        }`}
      >
        <div
          className={`h-3 w-3 rotate-45 border ${
            theme === "dark" ? "border-[#00D9FF]/30" : "border-[#0077B6]/20"
          }`}
        />
      </div>
    </div>
  );
}

/**
 * Smooth text reveal mask for headlines, taglines, and chapter kickers.
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.55,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnce(ref);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`${
        revealed ? "overflow-visible" : "overflow-hidden"
      } py-[0.14em] -my-[0.14em] px-[0.04em] -mx-[0.04em] ${className}`}
    >
      <motion.div
        initial={{ y: "100%", opacity: 0.15 }}
        animate={revealed ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.15 }}
        transition={{ duration, delay, ease: EASE_PTS }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Cinematic curtain mask container for high-resolution photography, mockups, and dashboards.
 */
export function CinematicMask({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnce(ref);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === "left"
      ? "inset(0% 10% 0% 0%)"
      : direction === "right"
      ? "inset(0% 0% 0% 10%)"
      : "inset(6% 0% 0% 0%)";

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: initialClip, opacity: 0.94 }}
      animate={
        revealed
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          : { clipPath: initialClip, opacity: 0.94 }
      }
      transition={{ duration: 0.55, delay, ease: EASE_PTS }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionIndexRailProps {
  chapter: string;
  label: string;
  theme?: "dark" | "light";
  rightLabel?: string;
}

/**
 * Editorial architectural divider rail with animated cyan beam & chapter index.
 * Text colors are strictly preserved.
 */
export function SectionIndexRail({
  chapter,
  label,
  theme = "dark",
  rightLabel,
}: SectionIndexRailProps) {
  const isDark = theme === "dark";
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnce(ref);

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={
        prefersReduced
          ? undefined
          : revealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 10 }
      }
      transition={{ duration: 0.45, ease: EASE_PTS }}
      className={`relative mb-4 flex items-center justify-between gap-4 border-b pb-2.5 ${
        isDark ? "border-[#14283D]" : "border-[#D5DEE8]"
      }`}
    >
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        animate={
          prefersReduced
            ? undefined
            : revealed
            ? { scaleX: 1 }
            : { scaleX: 0 }
        }
        transition={{ duration: 0.75, ease: EASE_PTS }}
        className={`pointer-events-none absolute -bottom-px left-0 h-[1.5px] w-28 origin-left sm:w-44 ${
          isDark
            ? "bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-transparent"
            : "bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-transparent"
        }`}
      />

      <div className="flex items-center gap-3">
        <span
          className={`font-mono text-xs font-bold tracking-[0.14em] tabular-nums ${
            isDark ? "text-[#00D9FF]" : "text-[#0077B6]"
          }`}
        >
          {chapter}
        </span>
        <span
          className={`h-px w-8 ${
            isDark ? "bg-[#00D9FF]/55" : "bg-[#0077B6]/45"
          }`}
        />
        <span
          className={`pts-eyebrow ${
            isDark ? "text-[#C7D2DE]" : "text-[#475569]"
          }`}
        >
          {label}
        </span>
      </div>
      {rightLabel && (
        <span
          className={`hidden font-mono text-xs uppercase tracking-[0.14em] sm:inline ${
            isDark ? "text-[#94A3B8]" : "text-[#475569]"
          }`}
        >
          {rightLabel}
        </span>
      )}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  editorialAccent?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  rightSlot?: ReactNode;
}

/**
 * Editorial heading block across Deep Navy Dark and Ivory Light chapters
 * with cohesive scroll-triggered eyebrow rule & headline stagger.
 * Preserves established typography text color combinations verbatim.
 */
export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  editorialAccent,
  description,
  align = "left",
  theme = "light",
  rightSlot,
}: SectionHeaderProps) {
  const isLight = theme === "light";
  const isCenter = align === "center";
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnce(ref);

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      animate={
        prefersReduced
          ? undefined
          : revealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 16 }
      }
      transition={{ duration: 0.52, ease: EASE_PTS }}
      className={`mb-5 flex flex-col gap-3 sm:mb-6 ${
        isCenter
          ? "items-center text-center"
          : "lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <div className={isCenter ? "max-w-3xl" : "min-w-0 max-w-2xl lg:flex-1"}>
        <div
          className={`flex items-center gap-3 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span
            className={`h-px w-7 ${
              isLight
                ? "bg-gradient-to-r from-[#0077B6] to-[#00D9FF]"
                : "bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
            }`}
          />
          <p
            className={`pts-eyebrow ${
              isLight ? "text-[#0077B6]" : "text-[#00D9FF]"
            }`}
          >
            {eyebrow}
          </p>
        </div>

        <h2
          className={`pts-section-title mt-1.5 ${
            isLight ? "text-[#07111F]" : "text-[#FFFFFF]"
          }`}
        >
          {title}{" "}
          {accentWord && (
            <span className={isLight ? "text-[#0077B6]" : "text-[#35E6FF]"}>
              {accentWord}
            </span>
          )}
          {editorialAccent && (
            <span
              className={`font-editorial italic font-normal ${
                isLight ? "text-[#0077B6]" : "text-[#35E6FF]"
              }`}
            >
              {" "}
              {editorialAccent}
            </span>
          )}
        </h2>

        {description && (
          <p
            className={`pts-lead mt-2.5 ${
              isCenter ? "mx-auto max-w-2xl" : "max-w-xl"
            } ${isLight ? "text-[#475569]" : "text-[#C5D0DC]"}`}
          >
            {description}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}

/* ============================================================================
 * CINEMATIC STORYTELLING & MOTION PRIMITIVES (PHASE 3 TRANSFORMATION)
 * ============================================================================ */

interface KineticHeadlineProps {
  text: string;
  accentText?: string;
  className?: string;
  accentClassName?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}

/**
 * Staggered word-level kinetic display typography powered by Framer Motion.
 * Respects prefers-reduced-motion automatically without layout shift.
 */
export function KineticHeadline({
  text,
  accentText,
  className = "",
  accentClassName = "font-editorial italic font-normal text-[#35E6FF]",
  as = "h2",
  delay = 0,
}: KineticHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLHeadingElement | null>(null);
  const revealed = useRevealOnce(ref);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const accentWords = accentText ? accentText.trim().split(/\s+/).filter(Boolean) : [];
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {text}
        {accentText ? (
          <>
            {" "}
            <span className={accentClassName}>{accentText}</span>
          </>
        ) : null}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={`inline-block ${
            revealed ? "overflow-visible" : "overflow-hidden"
          } py-[0.14em] -my-[0.14em] px-[0.04em] -mx-[0.04em] align-bottom`}
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={revealed ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + i * 0.045,
              ease: EASE_PTS,
            }}
            className="inline-block"
          >
            {word}
            {i < words.length - 1 || accentWords.length > 0 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
      {accentWords.map((word, j) => (
        <span
          key={`acc-${word}-${j}`}
          className={`inline-block ${
            revealed ? "overflow-visible" : "overflow-hidden"
          } py-[0.16em] -my-[0.16em] px-[0.06em] -mx-[0.06em] align-bottom`}
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={revealed ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={{
              duration: 0.58,
              delay: delay + (words.length + j) * 0.045,
              ease: EASE_PTS,
            }}
            className={`inline-block ${accentClassName}`}
          >
            {word}
            {j < accentWords.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface MorphChapterDividerProps {
  from?: "dark" | "midnight" | "charcoal" | "light";
  to?: "dark" | "midnight" | "charcoal" | "light";
  chapterCode?: string;
  chapterTitle?: string;
  flip?: boolean;
}

const BAND_HEX_MAP: Record<NonNullable<MorphChapterDividerProps["from"]>, string> = {
  dark: "#040A13",
  midnight: "#071525",
  charcoal: "#0B111C",
  light: "#FAFBFD",
};

/**
 * Architectural morphing SVG boundary transitioning between dark navy/obsidian and ivory bands
 * with subtle GSAP ScrollTrigger curve parallax.
 */
export function MorphChapterDivider({
  from = "dark",
  to = "light",
  chapterCode,
  chapterTitle,
  flip = false,
}: MorphChapterDividerProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const fromHex = BAND_HEX_MAP[from];
  const toHex = BAND_HEX_MAP[to];

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !wrapRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        svgRef.current,
        { scaleY: 1.08, y: 4 },
        {
          scaleY: 0.92,
          y: -4,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{ backgroundColor: fromHex }}
      className="relative w-full overflow-hidden select-none"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`block h-3.5 w-full sm:h-4 ${flip ? "-scale-x-100" : ""}`}
      >
        <path
          d="M0,14 C300,40 540,2 840,24 C1100,42 1280,8 1440,18 L1440,40 L0,40 Z"
          fill={toHex}
        />
        <path
          d="M0,14 C300,40 540,2 840,24 C1100,42 1280,8 1440,18"
          fill="none"
          stroke="rgba(0, 217, 255, 0.34)"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}

export interface ComparisonItem {
  area: string;
  legacy: string;
  pts: string;
}

const DEFAULT_COMPARISON_ITEMS: ComparisonItem[] = [
  {
    area: "Lead & Customer Data",
    legacy: "Scattered spreadsheets, manual WhatsApp forwards, missed follow-ups",
    pts: "Unified CRM pipeline with automated lead capture, stage tracking & alerts",
  },
  {
    area: "Billing & Operations",
    legacy: "Disconnected invoice tools, duplicate manual entry, delayed GST checks",
    pts: "Synced ERP & GST billing workflows with audit trails and ledger exports",
  },
  {
    area: "Digital Presence",
    legacy: "Template website isolated from backend sales & customer portals",
    pts: "Custom high-speed platform wired directly to booking, ROI & portal workflows",
  },
  {
    area: "Cloud & Security",
    legacy: "Ad-hoc hosting, unmonitored SSL/auth, manual risky deployments",
    pts: "Zero-trust RBAC sessions, structured validation, backups & scalable cloud ops",
  },
];

interface SplitComparisonSliderProps {
  items?: ComparisonItem[];
  className?: string;
}

/**
 * Interactive pointer & keyboard-accessible split-screen comparison:
 * Traditional Fragmented Ops vs Unified PTS Digital Systems.
 */
export function SplitComparisonSlider({
  items = DEFAULT_COMPARISON_ITEMS,
  className = "",
}: SplitComparisonSliderProps) {
  const [splitPct, setSplitPct] = useState(54);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(14, Math.min(86, Math.round(pct))));
  };

  return (
    <div
      className={`rounded-2xl border border-[#14283D] bg-[#071525] p-5 sm:p-6 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
            Interactive System Comparison
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
            Fragmented Manual Workflows vs Unified PTS Systems
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSplitPct(22)}
            className={`min-h-[44px] sm:min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
              splitPct < 38
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#35E6FF]"
                : "border-[#14283D] text-[#94A3B8] hover:text-white"
            }`}
          >
            Focus PTS
          </button>
          <button
            type="button"
            onClick={() => setSplitPct(50)}
            className={`min-h-[44px] sm:min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
              splitPct >= 38 && splitPct <= 62
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#35E6FF]"
                : "border-[#14283D] text-[#94A3B8] hover:text-white"
            }`}
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setSplitPct(78)}
            className={`min-h-[44px] sm:min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
              splitPct > 62
                ? "border-[#F59E0B]/70 bg-[#F59E0B]/10 text-[#FCD34D]"
                : "border-[#14283D] text-[#94A3B8] hover:text-white"
            }`}
          >
            Focus Legacy
          </button>
        </div>
      </div>

      {/* Desktop interactive split curtain */}
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative hidden md:block min-h-[290px] overflow-hidden rounded-xl border border-[#14283D] bg-[#040A13] select-none cursor-ew-resize"
      >
        {/* Base Layer: Unified PTS Systems (Full Width Right-Aligned Highlight) */}
        <div className="grid h-full grid-cols-2 gap-4 bg-gradient-to-br from-[#071525] via-[#091C34] to-[#040A13] p-6">
          <div className="opacity-25" aria-hidden="true" />
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#00D9FF]/30 pb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#35E6FF]">
                Unified PTS Digital Architecture
              </span>
              <span className="font-mono text-xs text-[#00D9FF]">Structured</span>
            </div>
            {items.map((item) => (
              <div
                key={`pts-${item.area}`}
                className="rounded-lg border border-[#00D9FF]/25 bg-[#040A13]/80 px-3.5 py-2.5"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  {item.area}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#E2E8F0]">
                  {item.pts}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clipped Overlay Layer: Legacy Fragmented Ops */}
        <div
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          className="absolute inset-0 grid grid-cols-2 gap-4 bg-gradient-to-br from-[#12161F] via-[#0E131D] to-[#090C12] p-6"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-amber-400/25 pb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                Traditional Fragmented Operations
              </span>
              <span className="font-mono text-xs text-slate-400">Manual</span>
            </div>
            {items.map((item) => (
              <div
                key={`leg-${item.area}`}
                className="rounded-lg border border-slate-700/50 bg-[#0B0F17]/90 px-3.5 py-2.5"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300/90">
                  {item.area}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                  {item.legacy}
                </p>
              </div>
            ))}
          </div>
          <div aria-hidden="true" />
        </div>

        {/* Draggable Split Handle */}
        <div
          style={{ left: `${splitPct}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        >
          <div className="h-full w-0.5 bg-[#00D9FF]" />
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00D9FF] bg-[#071525] font-mono text-xs font-bold text-[#35E6FF] shadow-lg">
            ↔
          </div>
        </div>
      </div>

      {/* Accessible Slider Input for keyboard & fine control */}
      <div className="mt-3 hidden items-center justify-between gap-4 md:flex">
        <span className="font-mono text-xs text-[#94A3B8]">
          Drag divider or use arrow keys ({splitPct}% Legacy / {100 - splitPct}% PTS)
        </span>
        <input
          type="range"
          min={14}
          max={86}
          value={splitPct}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          aria-label="Comparison divider position between Traditional Operations and Unified PTS Digital Systems"
          className="h-1.5 w-48 accent-[#00D9FF] cursor-pointer"
        />
      </div>

      {/* Mobile clean side-by-side / stacked comparison cards (zero horizontal clipping) */}
      <div className="grid gap-3 md:hidden">
        {items.map((item) => (
          <div
            key={`mob-${item.area}`}
            className="rounded-lg border border-[#14283D] bg-[#040A13] p-3.5"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#00D9FF]">
              {item.area}
            </p>
            <p className="mt-2 text-xs text-[#94A3B8]">
              <span className="font-semibold text-amber-300">Before:</span> {item.legacy}
            </p>
            <p className="mt-1.5 text-xs text-[#E2E8F0]">
              <span className="font-semibold text-[#35E6FF]">With PTS:</span> {item.pts}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface ChapterItem {
  code: string;
  label: string;
  targetId: string;
}

/**
 * Floating 9-chapter navigation rail on wide desktop (>=1540px) + non-intrusive
 * mobile/tablet chapter switcher below Hero using accurate scroll-position spy.
 */
export function ChapterNavRail({ chapters }: { chapters: ChapterItem[] }) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.targetId || "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showMobilePill, setShowMobilePill] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || chapters.length === 0) {
      return;
    }

    let rafId: number | null = null;

    const updateActiveChapter = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const winH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const distFromBottom = docH - (scrollY + winH);

      setShowMobilePill(scrollY > 540 && distFromBottom > 420);

      if (distFromBottom < 140) {
        const last = chapters[chapters.length - 1];
        if (last) setActiveId(last.targetId);
        return;
      }

      const thresholdY = Math.min(winH * 0.45, 380);
      let currentTarget = chapters[0]?.targetId || "";

      for (const ch of chapters) {
        const el = document.getElementById(ch.targetId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          currentTarget = ch.targetId;
        }
      }

      setActiveId((prev) => (prev === currentTarget ? prev : currentTarget));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [chapters]);

  const jumpTo = (targetId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(targetId);
    }
  };

  const activeChapter =
    chapters.find((c) => c.targetId === activeId) || chapters[0];

  return (
    <>
      {/* Wide-desktop right-edge chapter rail (>=1540px prevents 1440px content overlap) */}
      <nav
        aria-label="Homepage narrative chapters"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 min-[1540px]:flex flex-col items-end gap-2"
      >
        <div className="rounded-xl border border-[#14283D] bg-[#040A13]/92 p-2 shadow-lg backdrop-blur-md">
          <ul className="flex flex-col gap-1.5">
            {chapters.map((ch) => {
              const active = activeId === ch.targetId;
              return (
                <li key={ch.targetId} className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => jumpTo(ch.targetId)}
                    aria-label={`Jump to Chapter ${ch.code}: ${ch.label}`}
                    aria-current={active ? "location" : undefined}
                    className={`group flex items-center gap-2 rounded-md px-2 py-1 text-right transition-colors ${
                      active
                        ? "bg-[#00D9FF]/15 text-[#35E6FF]"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    <span
                      className={`hidden max-w-[120px] truncate font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity 2xl:inline ${
                        active ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                      }`}
                    >
                      {ch.label}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        active ? "text-[#00D9FF]" : "text-[#64748B] group-hover:text-[#C7D2DE]"
                      }`}
                    >
                      {ch.code}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-all ${
                        active
                          ? "bg-[#00D9FF] scale-110"
                          : "bg-[#1E3A5F] group-hover:bg-[#35E6FF]/60"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile compact bottom-left chapter jump button (hidden on Hero & near Footer) */}
      {activeChapter && (showMobilePill || mobileOpen) && (
        <div className="fixed bottom-3.5 left-3 z-40 md:hidden">
          {mobileOpen && (
            <div
              role="dialog"
              aria-label="Story chapters navigation"
              className="mb-2 w-60 rounded-xl border border-[#14283D] bg-[#040A13]/95 p-2.5 shadow-2xl backdrop-blur-md"
            >
              <p className="mb-2 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                9-Chapter Story
              </p>
              <ul className="max-h-64 space-y-1 overflow-y-auto">
                {chapters.map((ch) => {
                  const active = activeId === ch.targetId;
                  return (
                    <li key={`m-${ch.targetId}`}>
                      <button
                        type="button"
                        onClick={() => jumpTo(ch.targetId)}
                        className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? "bg-[#00D9FF]/15 font-semibold text-[#35E6FF]"
                            : "text-[#C7D2DE] hover:bg-[#071525]"
                        }`}
                      >
                        <span className="truncate">{ch.label}</span>
                        <span className="ml-2 font-mono text-[11px] text-[#00D9FF]">
                          {ch.code}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Open 9-chapter homepage navigator"
            className="flex min-h-[44px] sm:min-h-[34px] items-center gap-1.5 rounded-lg border border-[#14283D] bg-[#040A13]/95 px-3 py-1.5 text-[11px] font-medium text-white shadow-lg backdrop-blur-md"
          >
            <span className="font-mono font-bold text-[#00D9FF]">
              {activeChapter.code}
            </span>
            <span className="max-w-[96px] truncate text-[#E2E8F0]">
              {activeChapter.label}
            </span>
          </button>
        </div>
      )}
    </>
  );
}

/**
 * Desktop-only GSAP ScrollTrigger pinned narrative container.
 * Uses gsap.matchMedia() >= 1024px so mobile/tablet remain natural flow with zero scroll trap.
 */
export function PinnedNarrativeStage({
  leftColumn,
  rightColumn,
  className = "",
}: {
  leftColumn: ReactNode;
  rightColumn: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current || !pinRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!rootRef.current || !pinRef.current) return;
      ScrollTrigger.create({
        trigger: rootRef.current,
        pin: pinRef.current,
        start: "top 104px",
        end: "bottom bottom",
        pinSpacing: false,
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className={`grid gap-10 lg:grid-cols-12 lg:items-start ${className}`}>
      <div ref={pinRef} className="lg:col-span-5">
        {leftColumn}
      </div>
      <div className="lg:col-span-7">{rightColumn}</div>
    </div>
  );
}

/**
 * Subtle desktop cursor illumination accent (zero blocking overlay, pointer: fine only).
 */
export function AmbientCursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !glowRef.current) return;

    const el = glowRef.current;
    let rafId: number | null = null;
    let nextX = -999;
    let nextY = -999;

    const onMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        el.style.transform = `translate3d(${nextX - 180}px, ${nextY - 180}px, 0)`;
        el.style.opacity = "1";
      });
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.06)_0%,rgba(52,120,246,0.025)_40%,transparent_70%)] transition-opacity duration-500 lg:block"
    />
  );
}

/**
 * Reliable viewport-triggered tabular count-up animation for numbers like "50+", "2,500+", "35+".
 * Keeps exact year strings (e.g. "2024") static without weird countdown artifacts.
 */
export function AnimatedCounterValue({
  value,
  duration = 700,
  className = "",
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const revealed = useRevealOnce(ref);
  const trimmed = value.trim();
  const isYear = /^\d{4}$/.test(trimmed);
  const numericMatch = trimmed.match(/([\d,]+)(.*)/);
  const hasNumericMatch = Boolean(numericMatch);
  const targetNum = numericMatch
    ? parseInt(numericMatch[1].replace(/,/g, ""), 10)
    : 0;
  const suffix = numericMatch ? numericMatch[2] : "";
  const hasComma = numericMatch ? numericMatch[1].includes(",") : false;
  const [displayNum, setDisplayNum] = useState(
    isYear || prefersReduced ? targetNum : 0
  );

  useEffect(() => {
    if (isYear || !revealed || prefersReduced || !hasNumericMatch) {
      setDisplayNum(targetNum);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(targetNum * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [revealed, targetNum, duration, isYear, prefersReduced, hasNumericMatch]);

  if (isYear || !hasNumericMatch) {
    return (
      <span ref={ref} className={`tabular-nums ${className}`}>
        {value}
      </span>
    );
  }

  const formatted = hasComma ? displayNum.toLocaleString("en-IN") : String(displayNum);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Animated SVG systems signal flow line for architecture and integration panels.
 */
export function AnimatedSignalConduit({
  labels,
  theme = "dark",
  className = "",
}: {
  labels?: string[];
  theme?: "dark" | "light";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";
  const nodeXs = [16, 124, 236, 344];

  return (
    <div className={className}>
      <svg
        viewBox="0 0 360 32"
        aria-hidden="true"
        className="h-6 w-full"
        fill="none"
      >
        <path
          d="M16 16 H344"
          stroke={isLight ? "rgba(15, 23, 42, 0.16)" : "rgba(20, 40, 61, 0.9)"}
          strokeWidth="1.5"
        />
        <path
          d="M16 16 H344"
          stroke="url(#ptsConduitGrad)"
          strokeWidth="2"
          className={prefersReduced ? "" : "pts-signal-flow"}
        />
        {nodeXs.map((cx, i) => (
          <g key={cx}>
            <circle
              cx={cx}
              cy={16}
              r={5}
              fill={isLight ? "#FFFFFF" : "#040A13"}
              stroke={isLight ? "#0077B6" : "#00D9FF"}
              strokeWidth="1.5"
            />
            <circle
              cx={cx}
              cy={16}
              r={2.2}
              fill={i % 2 === 0 ? (isLight ? "#0077B6" : "#35E6FF") : "#3478F6"}
              className={prefersReduced ? "" : "pts-node-pulse"}
            />
          </g>
        ))}
        <defs>
          <linearGradient id="ptsConduitGrad" x1="16" y1="16" x2="344" y2="16" gradientUnits="userSpaceOnUse">
            <stop stopColor={isLight ? "#0077B6" : "#00D9FF"} />
            <stop offset="0.5" stopColor="#00D9FF" />
            <stop offset="1" stopColor="#3478F6" />
          </linearGradient>
        </defs>
      </svg>
      {labels && labels.length > 0 && (
        <div className="mt-1 grid grid-cols-4 gap-2 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
          {labels.slice(0, 4).map((label) => (
            <span
              key={label}
              className={isLight ? "text-[#334155]" : "text-[#94A3B8]"}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Interactive animated narrative timeline rail with active chapter progress fill,
 * glowing pulse packets, and clickable milestone pills.
 */
export function AnimatedTimelineTrack({
  steps,
  activeIndex,
  onSelect,
  theme = "dark",
  className = "",
}: {
  steps: { code: string; title: string; subtitle?: string }[];
  activeIndex: number;
  onSelect?: (index: number) => void;
  theme?: "dark" | "light";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";
  const count = Math.max(1, steps.length);
  const progressPct = count <= 1 ? 100 : (activeIndex / (count - 1)) * 100;

  return (
    <div className={`relative ${className}`}>
      {/* Horizontal animated beam track */}
      <div className="relative mb-3 px-2">
        <div
          className={`h-[2px] w-full rounded-full ${
            isLight ? "bg-[#D5DEE8]" : "bg-[#14283D]"
          }`}
        />
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.45, ease: EASE_PTS }
          }
          className={`absolute left-2 top-0 h-[2px] rounded-full ${
            isLight
              ? "bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#3478F6]"
              : "bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
          }`}
        />
      </div>

      <div
        className={`grid gap-2 ${
          count <= 1
            ? "grid-cols-1"
            : count === 2
              ? "grid-cols-2"
              : count === 3
                ? "grid-cols-1 sm:grid-cols-3"
                : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {steps.map((step, idx) => {
          const active = idx === activeIndex;
          const passed = idx <= activeIndex;
          return (
            <button
              key={step.code + idx}
              type="button"
              onClick={() => onSelect?.(idx)}
              className={`group relative min-h-[48px] sm:min-h-0 rounded-lg border px-2.5 py-2 text-left transition-all ${
                active
                  ? isLight
                    ? "border-[#0077B6] bg-[#EFF6FF] shadow-sm"
                    : "border-[#00D9FF]/60 bg-[#0B1930] shadow-[0_8px_20px_-8px_rgba(0,217,255,0.28)]"
                  : isLight
                  ? "border-[#E2E8F0] bg-white hover:border-[#0077B6]/45"
                  : "border-[#14283D] bg-[#040A13]/80 hover:border-[#00D9FF]/35"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                    passed
                      ? isLight
                        ? "text-[#0077B6]"
                        : "text-[#00D9FF]"
                      : isLight
                      ? "text-[#64748B]"
                      : "text-[#64748B]"
                  }`}
                >
                  {step.code}
                </span>
                <span
                  className={`h-2 w-2 rounded-full transition-transform ${
                    active
                      ? isLight
                        ? "scale-125 bg-[#0077B6]"
                        : "scale-125 bg-[#35E6FF]"
                      : passed
                      ? isLight
                        ? "bg-[#0077B6]/60"
                        : "bg-[#00D9FF]/60"
                      : isLight
                      ? "bg-[#CBD5E1]"
                      : "bg-[#1E3A5F]"
                  }`}
                />
              </div>
              <p
                className={`mt-1 truncate font-display text-xs font-bold ${
                  active
                    ? isLight
                      ? "text-[#07111F]"
                      : "text-white"
                    : isLight
                    ? "text-[#334155]"
                    : "text-[#C7D2DE]"
                }`}
              >
                {step.title}
              </p>
              {step.subtitle && (
                <p
                  className={`hidden truncate font-mono text-[10px] sm:block ${
                    isLight ? "text-[#475569]" : "text-[#94A3B8]"
                  }`}
                >
                  {step.subtitle}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Interactive SVG multi-node technology topology diagram with live animated signal lines
 * highlighting the selected capability layer.
 */
export function ArchitectureNodeDiagram({
  nodes,
  activeId,
  onSelect,
  className = "",
}: {
  nodes: { id: string; label: string; metric: string }[];
  activeId: string;
  onSelect?: (id: string) => void;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const displayNodes = nodes.slice(0, 6);
  const positions = [
    { x: 64, y: 34 },
    { x: 210, y: 26 },
    { x: 356, y: 34 },
    { x: 64, y: 112 },
    { x: 210, y: 120 },
    { x: 356, y: 112 },
  ];

  const activeIdx = Math.max(
    0,
    displayNodes.findIndex((n) => n.id === activeId)
  );
  const activePos = positions[activeIdx] || positions[0];

  return (
    <div
      className={`rounded-xl border border-[#14283D] bg-[#040A13]/90 p-3 ${className}`}
    >
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
          Live Stack Topology · Connected Mesh
        </span>
        <span className="font-mono text-[10px] text-[#94A3B8]">
          Click node to inspect
        </span>
      </div>

      <svg viewBox="0 0 420 146" className="h-[112px] w-full" fill="none">
        {/* Background static mesh lines */}
        {positions.map((pos, idx) => (
          <line
            key={`mesh-${idx}`}
            x1={210}
            y1={73}
            x2={pos.x}
            y2={pos.y}
            stroke="rgba(28, 52, 82, 0.78)"
            strokeWidth="1.25"
          />
        ))}
        <line
          x1={positions[0].x}
          y1={positions[0].y}
          x2={positions[2].x}
          y2={positions[2].y}
          stroke="rgba(28, 52, 82, 0.55)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1={positions[3].x}
          y1={positions[3].y}
          x2={positions[5].x}
          y2={positions[5].y}
          stroke="rgba(28, 52, 82, 0.55)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Animated signal beam to active node */}
        <line
          x1={210}
          y1={73}
          x2={activePos.x}
          y2={activePos.y}
          stroke="#00D9FF"
          strokeWidth="2.2"
          className={prefersReduced ? "" : "pts-timeline-flow"}
        />

        {/* Central PTS Core Hub */}
        <circle
          cx={210}
          cy={73}
          r={16}
          fill="#071525"
          stroke="#00D9FF"
          strokeWidth="1.5"
        />
        <circle
          cx={210}
          cy={73}
          r={5}
          fill="#35E6FF"
          className={prefersReduced ? "" : "pts-node-pulse"}
        />
        <text
          x={210}
          y={76}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7"
          fontWeight="700"
          fontFamily="monospace"
        >
          PTS
        </text>

        {/* Peripheral Interactive Capability Nodes */}
        {displayNodes.map((node, idx) => {
          const p = positions[idx];
          if (!p) return null;
          const isActive = node.id === activeId;
          return (
            <g
              key={node.id}
              role={onSelect ? "button" : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={onSelect ? `Inspect ${node.label} stack layer` : undefined}
              aria-pressed={onSelect ? isActive : undefined}
              onClick={() => onSelect?.(node.id)}
              onKeyDown={(e) => {
                if (!onSelect) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(node.id);
                }
              }}
              className="focus:outline-none"
              style={{ cursor: onSelect ? "pointer" : "default" }}
            >
              <rect
                x={p.x - 48}
                y={p.y - 16}
                width={96}
                height={32}
                rx={7}
                fill={isActive ? "#0B1930" : "#071525"}
                stroke={isActive ? "#35E6FF" : "#1C3452"}
                strokeWidth={isActive ? 1.6 : 1}
              />
              <text
                x={p.x}
                y={p.y - 1}
                textAnchor="middle"
                fill={isActive ? "#35E6FF" : "#E2E8F0"}
                fontSize="8.2"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {node.label.slice(0, 14)}
              </text>
              <text
                x={p.x}
                y={p.y + 10}
                textAnchor="middle"
                fill={isActive ? "#FFFFFF" : "#94A3B8"}
                fontSize="6.8"
                fontFamily="monospace"
              >
                {node.metric.slice(0, 16)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}



