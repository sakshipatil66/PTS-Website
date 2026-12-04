import { ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
} from "@/components/common/MotionPrimitives";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  rightSlot?: ReactNode;
  scene3D?: ReactNode;
  variant?: "cinematic" | "split" | "framed";
}

/**
 * Architectural editorial subpage hero preserving all existing typography colors
 * while elevating framing, image clarity, depth layers, corner drafting reticles, and optional 3D stages.
 */
export default function SubpageHero({
  eyebrow,
  title,
  accentTitle,
  description,
  image,
  imageAlt,
  imageFit = "cover",
  breadcrumbs,
  actions,
  rightSlot,
  scene3D,
  variant = "cinematic",
}: SubpageHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [image]);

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
          duration: isMobile ? 0.45 : 0.6,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: isMobile ? 1.03 : 1.06 },
          {
            scale: 1,
            duration: isMobile ? 0.9 : 1.2,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [title, variant]);

  const renderBreadcrumbs = () =>
    breadcrumbs &&
    breadcrumbs.length > 0 && (
      <nav
        aria-label="Breadcrumb"
        className="subhero-stagger mb-5 flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#C7D2DE] sm:mb-6"
      >
        {breadcrumbs.map((crumb, idx) => (
          <span key={crumb.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3 w-3 text-[#00D9FF]" />}
            {crumb.to ? (
              <Link to={crumb.to} className="transition-colors hover:text-[#FFFFFF]">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-[#35E6FF]">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>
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

  if (variant === "framed") {
    return (
      <section
        ref={heroRef}
        className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] pb-12 pt-28 text-[#F7F9FC] sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36"
      >
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-65" />
        <div className="pts-grain pointer-events-none absolute inset-0 opacity-60" />
        <AmbientCyanField />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-65" />

        <div className="pts-container relative z-10">
          {renderBreadcrumbs()}

          <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
            <div className="pt-1">
              <div className="subhero-stagger flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">{eyebrow}</p>
              </div>

              <h1 className="subhero-stagger pts-page-title mt-4 text-[#F7F9FC]">
                {title}{" "}
                {accentTitle && (
                  <span className="font-editorial italic font-normal text-[#35E6FF]">
                    {accentTitle}
                  </span>
                )}
              </h1>

              <p className="subhero-stagger pts-lead mt-5 max-w-xl text-[#C7D2DE]">
                {description}
              </p>

              {actions && (
                <div className="subhero-stagger mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
                  {actions}
                </div>
              )}
            </div>

            <div className="subhero-stagger relative">
              <div className="pts-stage-shell p-2.5 sm:p-3">
                <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#14283D] bg-[#040A13]">
                  {scene3D ? (
                    scene3D
                  ) : (
                    <>
                      {renderHeroImage()}
                      {imageFit !== "contain" && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A13]/65 via-transparent to-[#040A13]/20" />
                      )}
                    </>
                  )}
                  <ArchitecturalCorners theme="dark" />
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
        className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] pb-12 pt-28 text-[#F7F9FC] sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36"
      >
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="pts-grain pointer-events-none absolute inset-0 opacity-50" />
        <AmbientCyanField />

        <div className="pts-container relative z-10">
          {renderBreadcrumbs()}

          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-2xl">
              <div className="subhero-stagger flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">{eyebrow}</p>
              </div>

              <h1 className="subhero-stagger pts-page-title mt-4 text-[#F7F9FC]">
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
                <div className="subhero-stagger mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
                  {actions}
                </div>
              )}
            </div>

            <div className="subhero-stagger relative">
              <div className="pts-stage-shell">
                <div className="h-[2px] w-full bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]" />
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040A13]">
                  {scene3D ? (
                    scene3D
                  ) : (
                    <>
                      {renderHeroImage()}
                      {imageFit !== "contain" && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A13]/60 via-transparent to-transparent" />
                      )}
                    </>
                  )}
                  <ArchitecturalCorners theme="dark" />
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
      className="relative overflow-x-clip border-b border-[#14283D] bg-[#040A13] pb-12 pt-28 text-[#F7F9FC] sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {renderHeroImage("opacity-30 pts-ken-burns")}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040A13]/96 via-[#040A13]/90 to-[#07111F]/76" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040A13] via-[#040A13]/25 to-[#040A13]/88" />
        <div className="bg-architectural-grid absolute inset-0 opacity-45" />
        <div className="pts-grain absolute inset-0 opacity-55" />
      </div>
      <AmbientCyanField />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px pts-hairline-cyan opacity-60" />

      <div className="pts-container relative z-10">
        {renderBreadcrumbs()}

        <div
          className={`grid grid-cols-1 items-end gap-9 lg:gap-10 ${
            rightSlot || scene3D ? "lg:grid-cols-[1.1fr_0.9fr]" : ""
          }`}
        >
          <div className="max-w-3xl">
            <div className="subhero-stagger flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="pts-eyebrow text-[#00D9FF]">{eyebrow}</p>
            </div>

            <h1 className="subhero-stagger pts-page-title mt-4 text-[#F7F9FC]">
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
              <div className="subhero-stagger mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
                {actions}
              </div>
            )}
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
