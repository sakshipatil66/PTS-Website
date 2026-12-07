import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  LockKeyhole,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { PTS_GOOGLE_MAPS_URL } from "@/lib/location";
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
  StaggerGrid,
  StaggerItem,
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
          <div
            role="presentation"
            style={{ backgroundImage: `url("${MEDIA_PHOTOS.office.ctaTower}")` }}
            className="pts-ken-burns h-full w-full bg-cover bg-center opacity-20"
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

            <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-6">
              {/* LEFT CONTENT */}
              <RevealBlock className="flex flex-col justify-center">
                <p className="pts-eyebrow text-[#00D9FF]">
                  Build The Future With PTS
                </p>

                <KineticHeadline
                  text="Have an Idea? Let's Build Something"
                  accentText="Exceptional."
                  accentClassName="font-editorial font-normal italic text-[#35E6FF]"
                  className="pts-section-title mt-2.5 text-[#F7F9FC]"
                />

                <div className="mt-3 h-[2px] w-20 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />

                <p className="pts-lead mt-3 text-[#E2E8F0]">
                  Partner with Pawar Technology Services and accelerate growth
                  with custom software, web platforms, corporate branding, and
                  digital marketing engineered in Pune.
                </p>

                <div className="mt-4 flex flex-wrap gap-3 sm:gap-3.5">
                  <MagneticButton
                    onClick={() => setShowBooking(true)}
                    className="pts-btn-cyan group min-h-[44px] px-5 sm:px-6"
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
                    className="pts-btn-secondary-dark min-h-[44px] px-5 sm:px-6"
                  >
                    <MessageCircle className="h-4 w-4 text-[#00D9FF]" />
                    <span>Talk on WhatsApp</span>
                  </a>
                </div>
              </RevealBlock>

              {/* RIGHT ARCHITECTURAL PARTICLE & CREST FRAME */}
              <RevealBlock
                delay={0.08}
                className="relative flex min-h-[220px] flex-col items-center justify-center lg:min-h-[245px]"
              >
                <div className="pts-stage-shell relative flex h-[195px] w-full max-w-[350px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#00D9FF]/35 bg-[#040A13] shadow-[0_0_80px_rgba(0,217,255,0.14)] sm:h-[210px]">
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

                  <div className="pointer-events-none relative z-10 flex flex-col items-center rounded-xl bg-[#040A13]/80 px-5 py-3 text-center">
                    <img
                      src="/image/log.png"
                      alt="Pawar Technology Services"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pts-img-crisp w-[115px] object-contain sm:w-[130px]"
                    />
                    <div className="mt-2 h-px w-12 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                    <p className="mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#35E6FF]">
                      Your Growth · Our Mission
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                  {(["constellation", "pts", "wave"] as const).map((f) => {
                    const active = formation === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFormation(f)}
                        className={`relative min-h-[44px] sm:min-h-0 overflow-hidden rounded-md border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                          active
                            ? "border-[#00D9FF] text-[#071525] font-bold"
                            : "border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="ctaParticleFormationPill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-[#00D9FF]"
                          />
                        )}
                        <span className="relative z-10">{f}</span>
                      </button>
                    );
                  })}
                </div>

                <a
                  href={PTS_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex min-h-[44px] sm:min-h-0 items-center justify-center gap-1.5 text-center font-mono text-xs font-semibold tracking-[0.12em] text-[#C5D0DC] transition-colors hover:text-[#35E6FF] tabular-nums"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#00D9FF]" />
                  <span>Boulevard Towers · Camp, Pune · 18.5196° N, 73.8787° E</span>
                </a>
              </RevealBlock>
            </div>

            {/* BENEFITS STRIP */}
            <StaggerGrid className="mx-4 mb-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#1C3452] bg-[#1C3452] sm:mx-6 sm:grid-cols-2 lg:mx-6 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <StaggerItem key={feature.title}>
                    <div className="group flex h-full min-h-[70px] items-center gap-3 bg-[#040A13] px-3.5 py-2.5 transition-colors hover:bg-[#081322]">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/30 bg-[#081322] transition-colors group-hover:border-[#00D9FF]">
                        <Icon className="h-4 w-4 text-[#00D9FF]" strokeWidth={1.7} />
                      </div>

                      <div>
                        <h3 className="pts-card-title text-[#F7F9FC]">
                          {feature.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-snug text-[#C5D0DC]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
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