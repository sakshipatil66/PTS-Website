import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import BookingModal from "../BookingModal";
import { getWhatsAppUrl } from "../WhatsAppButton";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  KineticHeadline,
  MagneticButton,
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";
import BrandParticleStage3D, {
  ParticleFormation,
} from "@/components/three/BrandParticleStage3D";
import SectionErrorBoundary from "@/components/common/SectionErrorBoundary";

const CTASection = () => {
  const [showBooking, setShowBooking] = useState(false);
  const [formation, setFormation] = useState<ParticleFormation>("constellation");

  const features = [
    {
      icon: Zap,
      title: "Quick Turnaround",
      description: "Focused delivery without compromising engineering quality.",
    },
    {
      icon: ShieldCheck,
      title: "100% Satisfaction",
      description: "Transparent milestones aligned with business outcomes.",
    },
    {
      icon: Users,
      title: "Free Consultation",
      description: "Direct architectural guidance from our Pune leadership.",
    },
    {
      icon: LockKeyhole,
      title: "Secure & Scalable",
      description: "Resilient digital systems engineered for long-term growth.",
    },
  ];

  return (
    <>
      <section
        id="cta"
        className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
      >
        {/* Full-Width Architectural Tech Campus Background + Obsidian Scrim */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA_PHOTOS.office.ctaTower}
            alt="Modern glass commercial office architecture"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="pts-img-crisp pts-ken-burns h-full w-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040A13]/92 via-[#07111F]/85 to-[#040A13]" />
        </div>
        <AmbientCyanField />

        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="09A"
            label="The Next Chapter"
            theme="dark"
            rightLabel="Boulevard Towers · Camp, Pune"
          />

          {/* MAIN OBSIDIAN ATELIER FRAME */}
          <div className="pts-glass-dark pts-stage-shell relative overflow-hidden">
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute left-[5%] right-[5%] top-0 h-[1.5px]" />

            <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-8 lg:p-8">
              {/* LEFT CONTENT */}
              <RevealBlock className="flex flex-col justify-center">
                <p className="pts-eyebrow text-[#00D9FF]">
                  Build The Future With PTS
                </p>

                <KineticHeadline
                  text="Have an Idea? Let's Build Something"
                  accentText="Exceptional."
                  accentClassName="font-editorial font-normal italic text-[#35E6FF]"
                  className="pts-section-title mt-3 text-[#F7F9FC]"
                />

                <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />

                <p className="pts-lead mt-4 text-[#E2E8F0]">
                  Partner with Pawar Technology Services and accelerate growth
                  with custom software, web platforms, corporate branding, and
                  digital marketing engineered in Pune.
                </p>

                <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
                  <MagneticButton
                    onClick={() => setShowBooking(true)}
                    className="pts-btn-cyan group min-h-[46px] px-5 sm:px-6"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </MagneticButton>

                  <a
                    href={getWhatsAppUrl(
                      "Hello Pawar Technology Services, I would like to discuss a project for my business."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pts-btn-secondary-dark min-h-[46px] px-5 sm:px-6"
                  >
                    <MessageCircle className="h-4 w-4 text-[#00D9FF]" />
                    <span>Talk on WhatsApp</span>
                  </a>
                </div>
              </RevealBlock>

              {/* RIGHT ARCHITECTURAL PARTICLE & CREST FRAME */}
              <RevealBlock
                delay={0.08}
                className="relative flex min-h-[260px] flex-col items-center justify-center lg:min-h-[300px]"
              >
                <div className="pts-stage-shell relative flex h-[235px] w-full max-w-[360px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#00D9FF]/35 bg-[#040A13] shadow-[0_0_80px_rgba(0,217,255,0.14)] sm:h-[255px]">
                  <ArchitecturalCorners theme="dark" />
                  <div className="absolute inset-0 opacity-85">
                    <SectionErrorBoundary
                      name="ClosingParticleStage"
                      fallback={null}
                    >
                      <BrandParticleStage3D
                        formation={formation}
                        compact
                        className="h-full w-full"
                      />
                    </SectionErrorBoundary>
                  </div>

                  <div className="pointer-events-none relative z-10 flex flex-col items-center rounded-xl bg-[#040A13]/80 px-5 py-3.5 text-center">
                    <img
                      src="/image/log.png"
                      alt="Pawar Technology Services"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pts-img-crisp w-[125px] object-contain sm:w-[140px]"
                    />
                    <div className="mt-2.5 h-px w-12 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                    <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#35E6FF]">
                      Your Growth · Our Mission
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  {(["constellation", "pts", "wave"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFormation(f)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase transition-colors ${
                        formation === f
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525] font-bold"
                          : "border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] hover:text-white"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-center font-mono text-xs font-semibold tracking-[0.12em] text-[#C5D0DC] tabular-nums">
                  Boulevard Towers · Camp, Pune · 18.5196° N, 73.8787° E
                </p>
              </RevealBlock>
            </div>

            {/* BENEFITS STRIP */}
            <RevealBlock delay={0.12} className="mx-5 mb-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#1C3452] bg-[#1C3452] sm:mx-7 sm:grid-cols-2 lg:mx-8 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex min-h-[84px] items-center gap-3.5 bg-[#040A13] px-4 py-3.5"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/30 bg-[#081322]">
                      <Icon className="h-4.5 w-4.5 text-[#00D9FF]" strokeWidth={1.7} />
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-bold text-[#F7F9FC]">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-[#C5D0DC]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </RevealBlock>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showBooking && (
          <BookingModal
            isOpen={showBooking}
            onClose={() => setShowBooking(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default CTASection;