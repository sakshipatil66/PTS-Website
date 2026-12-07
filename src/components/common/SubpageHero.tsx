import { ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
} from "@/components/common/MotionPrimitives";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface HeroHighlightItem {
  label: string;
  value: string;
}

export type HeroTone = "cyan" | "electric" | "indigo" | "emerald" | "amber";

interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageCaption?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  rightSlot?: ReactNode;
  scene3D?: ReactNode;
  highlights?: HeroHighlightItem[];
  tone?: HeroTone;
  compact?: boolean;
  variant?: "cinematic" | "split" | "framed";
}

const TONE_GLOW_STYLES: Record<
  HeroTone,
  { primary: string; secondary: string; badgeBorder: string; accentHex: string }
> = {
  cyan: {
    primary: "rgba(0, 217, 255, 0.16)",
    secondary: "rgba(52, 120, 246, 0.14)",
    badgeBorder: "border-[#00D9FF]/35",
    accentHex: "#00D9FF",
  },
  electric: {
    primary: "rgba(52, 120, 246, 0.2)",
    secondary: "rgba(0, 217, 255, 0.14)",
    badgeBorder: "border-[#3478F6]/40",
    accentHex: "#35E6FF",
  },
  indigo: {
    primary: "rgba(99, 102, 241, 0.18)",
    secondary: "rgba(0, 217, 255, 0.14)",
    badgeBorder: "border-indigo-400/35",
    accentHex: "#818CF8",
  },
  emerald: {
    primary: "rgba(16, 185, 129, 0.15)",
    secondary: "rgba(0, 217, 255, 0.14)",
    badgeBorder: "border-emerald-400/35",
    accentHex: "#34D399",
  },
  amber: {
    primary: "rgba(245, 158, 11, 0.13)",
    secondary: "rgba(0, 217, 255, 0.14)",
    badgeBorder: "border-amber-400/35",
    accentHex: "#FBBF24",
  },
};

/**
 * Standardized architectural editorial subpage hero.
 * Enforces consistent navbar clearance, vertical rhythm, interactive radial lighting telemetry,
 * domain-tailored visual tones, accessible breadcrumbs, and drafting reticles across all inner routes.
 */
export default function SubpageHero({
  eyebrow,
  title,
  accentTitle,
  description,
  image,
  imageAlt,
  imageFit = "cover",
  imageCaption,
  breadcrumbs,
  actions,
  rightSlot,
  scene3D,
  highlights,
  tone = "cyan",
  compact = false,
  variant = "cinematic",
}: SubpageHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const pointerGlowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const toneStyle = TONE_GLOW_STYLES[tone];

  useEffect(() => {
    setImgFailed(false);
  }, [image]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !heroRef.current) return;

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".subhero-stagger",
        { y: isMobile ? 8 : 12 },
        {
          y: 0,
          duration: isMobile ? 0.42 : 0.56,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: isMobile ? 1.02 : 1.05 },
          {
            scale: 1,
            duration: isMobile ? 0.85 : 1.15,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [title, variant]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    const glow = pointerGlowRef.current;
    if (!el || !glow) return;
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
      glow.style.background = `radial-gradient(520px circle at ${x.toFixed(1)}px ${y.toFixed(
        1
      )}px, ${toneStyle.primary}, transparent 68%)`;
      glow.style.opacity = "1";
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (pointerGlowRef.current) {
      pointerGlowRef.current.style.opacity = "0";
    }
  };

  const heightShellClass = compact
    ? "min-h-[300px] sm:min-h-[340px] lg:min-h-[370px] flex items-center pb-10 pt-28 sm:pb-12 sm:pt-32 lg:pb-12 lg:pt-32"
    : "min-h-[390px] sm:min-h-[430px] lg:min-h-[500px] flex items-center pb-12 pt-28 sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36";

  const renderBreadcrumbs = () =>
    breadcrumbs &&
    breadcrumbs.length > 0 && (
      <nav
        aria-label="Breadcrumb"
        className="subhero-stagger mb-4 flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE] sm:mb-5"
      >
        {breadcrumbs.map((crumb, idx) => (
          <span key={crumb.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3 w-3 text-[#00D9FF]" />}
            {crumb.to ? (
              <Link
                to={crumb.to}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded px-1 py-0.5 transition-colors hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#00D9FF] sm:min-h-0 sm:min-w-0 sm:justify-start"
              >
                {crumb.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#35E6FF]">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>
    );

  const renderHighlightsRow = () =>
    highlights &&
    highlights.length > 0 && (
      <div className="subhero-stagger mt-7 grid grid-cols-2 gap-3 border-t border-[#14283D] pt-5 sm:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.label} className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
              {item.label}
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white tabular-nums sm:text-base">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    );

  const renderHeroImage = (opacityClass = "") =>
    !imgFailed ? (
      <img
        ref={bgImgRef}
        src={image}
        alt={imageAlt}
        loading="eager"
        decoding="sync"
        className={`pts-img-crisp h-full w-full ${
          imageFit === "contain"
            ? "object-contain object-center p-2.5 sm:p-3"
            : "object-cover object-center"
        } ${opacityClass}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
      />
    ) : (
      <div
        aria-label={imageAlt}
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071525] via-[#0B1930] to-[#040A13]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]/60">
          PTS Architecture
        </span>
      </div>
    );

  const renderBackgroundChrome = (showBackdropPhoto = false) => (
    <>
      {showBackdropPhoto && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            role="presentation"
            style={{ backgroundImage: `url("${image}")` }}
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.22] pts-ken-burns"
          />
          <div className="absolute inset-0 bg-[#040A13]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040A13]/95 via-[#040A13]/85 to-[#07111F]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040A13] via-[#040A13]/35 to-[#040A13]/88" />
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 58% 55% at 84% 18%, ${toneStyle.primary}, transparent 64%), radial-gradient(ellipse 50% 45% at 14% 88%, ${toneStyle.secondary}, transparent 64%)`,
        }}
      />
      <div
        ref={pointerGlowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pts-grain pointer-events-none absolute inset-0 opacity-50" />
      <AmbientCyanField intensity="subtle" />
      <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px opacity-65" />
      <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-50" />
    </>
  );

  if (variant === "framed") {
    return (
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC] ${heightShellClass}`}
      >
        {renderBackgroundChrome(false)}

        <div className="pts-container relative z-10">
          {renderBreadcrumbs()}

          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
            <div>
              <div className="subhero-stagger flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">{eyebrow}</p>
              </div>

              <h1 className="subhero-stagger pts-page-title mt-3.5 text-[#F7F9FC]">
                {title}{" "}
                {accentTitle && (
                  <span className="font-editorial italic font-normal text-[#35E6FF]">
                    {accentTitle}
                  </span>
                )}
              </h1>

              <p className="subhero-stagger pts-lead mt-4 max-w-xl text-[#C7D2DE]">
                {description}
              </p>

              {actions && (
                <div className="subhero-stagger mt-7 flex flex-wrap items-center gap-3.5">
                  {actions}
                </div>
              )}

              {renderHighlightsRow()}
            </div>

            <div className="subhero-stagger relative">
              <div className="pts-stage-shell group p-2.5 sm:p-3 transition-colors duration-300 hover:border-[#00D9FF]/50">
                <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#14283D] bg-[#040A13]">
                  {scene3D ? (
                    scene3D
                  ) : (
                    <>
                      {renderHeroImage(
                        imageFit === "contain"
                          ? ""
                          : "transition-transform duration-700 group-hover:scale-[1.03]"
                      )}
                      {imageFit !== "contain" && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A13]/70 via-transparent to-[#040A13]/20" />
                      )}
                    </>
                  )}
                  <ArchitecturalCorners theme="dark" />
                  {imageCaption && (
                    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#040A13]/85 px-3 py-1.5 backdrop-blur-sm">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E2E8F0]">
                        {imageCaption}
                      </span>
                      <span
                        className="h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: toneStyle.accentHex }}
                      />
                    </div>
                  )}
                </div>
                {rightSlot && (
                  <div className="mt-2.5 rounded-xl border border-[#14283D] bg-[#040A13]/95 p-4">
                    {rightSlot}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC] ${heightShellClass}`}
      >
        {renderBackgroundChrome(false)}

        <div className="pts-container relative z-10">
          {renderBreadcrumbs()}

          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-2xl">
              <div className="subhero-stagger flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">{eyebrow}</p>
              </div>

              <h1 className="subhero-stagger pts-page-title mt-3.5 text-[#F7F9FC]">
                {title}{" "}
                {accentTitle && (
                  <span className="font-editorial italic font-normal text-[#35E6FF]">
                    {accentTitle}
                  </span>
                )}
              </h1>

              <p className="subhero-stagger pts-lead mt-4 max-w-xl text-[#C7D2DE]">
                {description}
              </p>

              {actions && (
                <div className="subhero-stagger mt-7 flex flex-wrap items-center gap-3.5">
                  {actions}
                </div>
              )}

              {renderHighlightsRow()}
            </div>

            <div className="subhero-stagger relative">
              <div className="pts-stage-shell group transition-colors duration-300 hover:border-[#00D9FF]/50">
                <div className="h-[2px] w-full bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]" />
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040A13]">
                  {scene3D ? (
                    scene3D
                  ) : (
                    <>
                      {renderHeroImage(
                        imageFit === "contain"
                          ? ""
                          : "transition-transform duration-700 group-hover:scale-[1.03]"
                      )}
                      {imageFit !== "contain" && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A13]/65 via-transparent to-transparent" />
                      )}
                    </>
                  )}
                  <ArchitecturalCorners theme="dark" />
                  {imageCaption && (
                    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#040A13]/85 px-3 py-1.5 backdrop-blur-sm">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E2E8F0]">
                        {imageCaption}
                      </span>
                      <span
                        className="h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: toneStyle.accentHex }}
                      />
                    </div>
                  )}
                </div>
                {rightSlot && (
                  <div className="border-t border-[#14283D] bg-[#040A13]/95 p-5">
                    {rightSlot}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-x-clip border-b border-[#14283D] bg-[#040A13] text-[#F7F9FC] ${heightShellClass}`}
    >
      {renderBackgroundChrome(true)}

      <div className="pts-container relative z-10">
        {renderBreadcrumbs()}

        <div
          className={`grid grid-cols-1 items-center gap-9 lg:gap-12 ${
            rightSlot || scene3D ? "lg:grid-cols-[1.08fr_0.92fr]" : ""
          }`}
        >
          <div className={rightSlot || scene3D ? "max-w-2xl" : "max-w-3xl"}>
            <div className="subhero-stagger flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="pts-eyebrow text-[#00D9FF]">{eyebrow}</p>
            </div>

            <h1 className="subhero-stagger pts-page-title mt-3.5 text-[#F7F9FC]">
              {title}{" "}
              {accentTitle && (
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  {accentTitle}
                </span>
              )}
            </h1>

            <p className="subhero-stagger pts-lead mt-4 max-w-2xl text-[#C7D2DE]">
              {description}
            </p>

            {actions && (
              <div className="subhero-stagger mt-7 flex flex-wrap items-center gap-3.5">
                {actions}
              </div>
            )}

            {renderHighlightsRow()}
          </div>

          {(scene3D || rightSlot) && (
            <div className="subhero-stagger w-full space-y-3">
              {scene3D && (
                <div className="pts-stage-shell aspect-[16/10] w-full">
                  {scene3D}
                  <ArchitecturalCorners theme="dark" />
                </div>
              )}
              {rightSlot}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
