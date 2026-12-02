import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Compass,
  Cpu,
  Wrench,
  TrendingUp,
  Headphones,
  Layers,
  ArrowRight,
} from "lucide-react";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArchitecturalCorners,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    index: "01",
    tag: "Unified Delivery",
    title: "End-to-End Business Solutions",
    description:
      "From company registration and brand identity to custom software and growth marketing, everything operates under one coordinated team.",
    icon: Compass,
  },
  {
    index: "02",
    tag: "Modern Stack",
    title: "Technology-Driven Approach",
    description:
      "Modern engineering stacks, clean architecture, and practical automation replace fragmented manual spreadsheets and slow legacy workflows.",
    icon: Cpu,
  },
  {
    index: "03",
    tag: "Tailored Systems",
    title: "Custom Development",
    description:
      "Software, portals, and websites tailored around how your team actually sells, bills, tracks inventory, and serves customers.",
    icon: Wrench,
  },
  {
    index: "04",
    tag: "Outcome Aligned",
    title: "Business-Focused Solutions",
    description:
      "Every design decision and feature prioritizes measurable lead generation, operational speed, and customer confidence.",
    icon: TrendingUp,
  },
  {
    index: "05",
    tag: "Pune Team Care",
    title: "Professional Support",
    description:
      "Direct communication from our Pune team with structured onboarding, post-launch maintenance, and responsive technical guidance.",
    icon: Headphones,
  },
  {
    index: "06",
    tag: "Modular Scale",
    title: "Scalable Digital Systems",
    description:
      "Modular foundations that support new branches, expanding product catalogs, and growing user volumes without starting over.",
    icon: Layers,
  },
];

export default function WhyChoosePTSSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const ctx = gsap.context(() => {
      gsap.from(".why-pillar-card", {
        y: isMobile ? 14 : 22,
        opacity: 0,
        duration: isMobile ? 0.44 : 0.58,
        stagger: isMobile ? 0.04 : 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".why-pillars-grid",
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-pts"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pts-container">
        <SectionIndexRail
          chapter="09"
          label="Why Choose PTS"
          theme="light"
          rightLabel="Institutional Execution Standard"
        />

        <RevealBlock className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="pts-section-title text-[#07111F]">
              A Single Partner Built for{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Long-Term Execution.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="pts-lead max-w-sm text-[#475569]">
              Technology, creative direction, and business setup aligned so
              nothing gets lost between agencies.
            </p>
            <Link to="/about" className="pts-btn-primary text-xs">
              <span>About PTS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Sticky Obsidian Studio Feature Frame */}
          <RevealBlock direction="left" className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="pts-stage-shell relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_28px_72px_rgba(4,10,19,0.28)]">
              <ArchitecturalCorners theme="dark" />
              <div className="pts-hairline-sweep h-[2px] w-full bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]" />
              <ImageReveal
                src={MEDIA_PHOTOS.office.whyPtsWorkspace}
                alt="Pawar Technology Services executive engineering workspace"
                aspectClassName="aspect-[4/3] w-full"
                frameAccent
              />
              <div className="p-7 text-[#F7F9FC]">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                  Pune Engineering &amp; Consulting Hub
                </p>
                <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-[#F7F9FC]">
                  Accountable execution from architecture blueprint to production rollout.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C5D0DC]">
                  Work directly with our product engineers, designers, and growth leads inside Boulevard Towers, Pune.
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.06em] text-[#35E6FF] transition-colors hover:text-white"
                >
                  <span>Speak With Our Pune Team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </RevealBlock>

          {/* Right 6-Pillar Architectural Monolith Matrix */}
          <div className="why-pillars-grid grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#D5DEE8] sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.index}
                  className="why-pillar-card group relative flex flex-col justify-between bg-[#FFFFFF] p-7 transition-colors duration-200 hover:bg-[#FAFBFD]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors duration-200 group-hover:bg-gradient-to-r group-hover:from-[#00D9FF] group-hover:to-[#3478F6]"
                  />
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] text-[#3478F6] transition-colors group-hover:border-[#040A13] group-hover:bg-[#040A13] group-hover:text-[#35E6FF]">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </div>
                      <span className="font-editorial text-2xl italic text-[#0077B6] tabular-nums">
                        {pillar.index}
                      </span>
                    </div>

                    <h3 className="mb-2 font-display text-lg font-bold leading-snug text-[#07111F]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#07111F]">
                      {pillar.tag}
                    </span>
                    <span className="h-px w-12 bg-[#D5DEE8] transition-colors duration-200 group-hover:bg-[#0077B6]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
