import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  DollarSign,
  Rocket,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Lean Production Engineering",
    description:
      "Clean React, Next.js, and TypeScript builds designed to validate core hypotheses without throwaway code.",
  },
  {
    icon: Users,
    title: "User-Validated UX Flows",
    description:
      "Focused onboarding and high-priority user journeys crafted around real early-adopter feedback.",
  },
  {
    icon: Zap,
    title: "Iterative Weekly Sprints",
    description:
      "Transparent milestone demos every Friday so founders stay in complete control of scope and priorities.",
  },
  {
    icon: Target,
    title: "Built-In Telemetry",
    description:
      "Event tracking and conversion funnels configured before launch to measure real retention and activation.",
  },
];

const timeline = [
  { step: "01", week: "Weeks 1–2", title: "Scope & Architecture", desc: "Prioritize essential features, database schema, and UX wireframes." },
  { step: "02", week: "Weeks 3–5", title: "Core Feature Build", desc: "Full-stack implementation, authentication, payments, and APIs." },
  { step: "03", week: "Weeks 6–7", title: "QA & Beta Testing", desc: "Cross-device testing, security hardening, and pilot user feedback." },
  { step: "04", week: "Week 8", title: "Production Rollout", desc: "Live cloud deployment, analytics checks, and growth iteration handover." },
];

const MVPDevelopment = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Startup MVP Development | Pawar Technology Services"
        description="Launch investor-ready web and mobile MVPs in 8 weeks with Pawar Technology Services in Pune."
        path="/products/startup/mvp-development"
      />

      <SubpageHero
        variant="split"
        tone="electric"
        eyebrow="Startup Product Studio"
        title="Production-Ready"
        accentTitle="MVP Launches."
        description="Validate your startup thesis rapidly with lean, scalable minimum viable products engineered to attract early paying customers and investor confidence."
        image={MEDIA_PHOTOS.products.mobilePlatform}
        imageAlt="MVP application design and product engineering"
        imageCaption="8-Week MVP Studio · Full-Stack Delivery"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "MVP Development" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Scope Your MVP</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/projects"
              className="pts-btn-secondary-dark"
            >
              View Live Launches
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">8 Wks</p>
              <p className="text-xs text-[#C7D2DE]">Target Launch Window</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-white">Weekly</p>
              <p className="text-xs text-[#35E6FF]">Live Sprint Demos</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">100%</p>
              <p className="text-xs text-[#C7D2DE]">Code Ownership</p>
            </div>
          </div>
        }
      />

      {/* Core Features — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Product Scoping"
            theme="light"
            rightLabel="Lean Full-Stack Delivery"
          />

          <SectionHeader
            theme="light"
            eyebrow="MVP Methodology"
            title="Focused Engineering Without"
            editorialAccent="Feature Bloat."
            description="Every sprint focuses strictly on core functionality needed to prove demand and onboard early customers."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {item.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Strategic Benefits — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Founder Advantages"
            theme="dark"
            rightLabel="100% IP Ownership"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.products.startupStudio}
                alt="PTS startup engineering workspace"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#1E3A5F] shadow-[0_24px_60px_rgba(2,6,14,0.65)]"
              />
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Founder Advantages"
                title="Fast-Track From Concept to"
                editorialAccent="Traction."
              />

              <div className="space-y-3">
                {[
                  "Validate customer willingness to pay before full-scale investment",
                  "Clean TypeScript codebase ready to scale post-seed round",
                  "Integrated payment gateways, auth, and analytics from release one",
                  "Lower initial burn while retaining full IP and repository ownership",
                ].map((point) => (
                  <div
                    key={point}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-[#F7F9FC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {[
                  { icon: DollarSign, title: "Cost Controlled" },
                  { icon: TrendingUp, title: "Investor Ready" },
                  { icon: Rocket, title: "Rapid Shipping" },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="pts-glass-dark p-4 text-center transition hover:border-[#00D9FF]/70"
                    >
                      <Icon className="mx-auto h-5 w-5 text-[#35E6FF]" />
                      <p className="mt-2 text-xs font-bold text-white">{pillar.title}</p>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 8-Week Timeline — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section relative overflow-x-clip text-[#07111F]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Delivery Timeline"
            theme="light"
            rightLabel="8-Week Sprint Blueprint"
          />

          <SectionHeader
            theme="light"
            align="center"
            eyebrow="Execution Cadence"
            title="8-Week MVP"
            editorialAccent="Sprint Blueprint."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((phase) => (
              <StaggerItem key={phase.step}>
                <div className="pts-surface-light relative h-full overflow-hidden bg-white p-6 transition hover:border-[#0077B6]">
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-2xl italic text-[#0077B6] tabular-nums">
                      {phase.step}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0077B6]">{phase.week}</span>
                  </div>
                  <h3 className="pts-card-title mt-4 text-[#07111F]">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{phase.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <RevealBlock className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan min-h-[44px]"
            >
              <span>Start Your MVP Scoping Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default MVPDevelopment;
