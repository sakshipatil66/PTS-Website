import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  MagneticButton,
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
  DollarSign,
  Filter,
  MessageSquare,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const strategies = [
  {
    icon: Target,
    title: "High-Intent Paid Acquisition",
    description:
      "Precision Search, Meta, and LinkedIn campaigns engineered around verified buyer personas and clear cost-per-lead thresholds.",
  },
  {
    icon: MessageSquare,
    title: "Conversion Landing Funnels",
    description:
      "Dedicated campaign pages with sharp positioning, proof points, and frictionless inquiry flows.",
  },
  {
    icon: Filter,
    title: "Lead Scoring & Qualification",
    description:
      "Multi-step intake filters and CRM routing so sales teams prioritize high-fit opportunities first.",
  },
  {
    icon: Zap,
    title: "CRM Follow-Up Automation",
    description:
      "Instant WhatsApp, email, and calendar scheduling triggers that protect speed-to-lead around the clock.",
  },
];

const profitStrategy = [
  {
    icon: DollarSign,
    title: "Predictable Pipeline Economics",
    description:
      "Calibrate ad spend, landing conversion, and close velocity into a repeatable cost-per-acquisition model.",
  },
  {
    icon: TrendingUp,
    title: "Faster Sales Cycles",
    description:
      "Pre-qualify budget, timeline, and service scope before prospects ever reach a discovery call.",
  },
  {
    icon: Users,
    title: "Higher Customer LTV",
    description:
      "Attract aligned enterprise and growth-stage buyers rather than discount-driven one-off inquiries.",
  },
];

const results = [
  "Consistent daily flow of verified, intent-matched business inquiries",
  "Higher landing page conversion rates through A/B tested copy",
  "Lower wasted ad spend via negative keyword and audience exclusions",
  "Full CRM attribution from first ad click to closed invoice",
  "Real-time WhatsApp and email lead notifications for your sales desk",
];

const LeadGeneration = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Lead Generation Systems | Pawar Technology Services"
        description="Targeted paid media, conversion funnels, lead qualification, and CRM automation systems by Pawar Technology Services in Pune."
        path="/products/growth/lead-generation"
      />

      <SubpageHero
        variant="split"
        tone="electric"
        eyebrow="Pipeline Engineering"
        title="Qualified Lead"
        accentTitle="Generation."
        description="Build predictable demand engines combining targeted campaigns, high-converting landing pages, and automated CRM qualification."
        image={MEDIA_PHOTOS.services.leadGen}
        imageAlt="Sales and demand generation strategy meeting"
        imageCaption="Pipeline Engineering · Funnels & CRM Routing"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Lead Generation" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Request Pipeline Audit</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/business/lead-sales-generation"
              className="pts-btn-secondary-dark"
            >
              Explore Sales Enablement
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">CRM</p>
              <p className="text-xs text-[#C7D2DE]">Full Attribution</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">A/B</p>
              <p className="text-xs text-[#35E6FF]">Funnel Testing</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">24/7</p>
              <p className="text-xs text-[#C7D2DE]">Lead Triage</p>
            </div>
          </div>
        }
      />

      {/* Core Funnel Architecture — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Funnel Practice"
            theme="light"
            rightLabel="Full-Funnel Systems"
          />

          <SectionHeader
            theme="light"
            eyebrow="Acquisition Stack"
            title="Full-Funnel Lead"
            editorialAccent="Systems."
            description="Every stage from ad impression to CRM handoff is structured to protect lead quality and sales velocity."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {strategies.map((strategy) => {
              const Icon = strategy.icon;
              return (
                <StaggerItem key={strategy.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {strategy.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {strategy.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* ROI & Proven Outcomes — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Conversion Impact"
            theme="dark"
            rightLabel="Booked Pipeline"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Revenue Mechanics"
            title="Convert Inquiries Into"
            editorialAccent="Booked Revenue."
            description="We align campaign targeting with sales qualification criteria so your team closes faster."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {profitStrategy.map((strategy) => {
              const Icon = strategy.icon;
              return (
                <StaggerItem key={strategy.title}>
                  <article className="pts-glass-dark relative h-full p-7 transition hover:border-[#00D9FF]/50">
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-white">
                      {strategy.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#C7D2DE]">
                      {strategy.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.office.contactBriefing}
                alt="Lead qualification and sales pipeline strategy"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#1E3A5F]"
              />
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Pipeline Outcomes"
                title="Built for Sales"
                editorialAccent="Accountability."
              />

              <div className="space-y-3.5">
                {results.map((result) => (
                  <div
                    key={result}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-white"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{result}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <MagneticButton
                  onClick={() => setBookingOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Start Generating Leads</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="Pipeline Audit"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Demand Engineering
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready for Predictable{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Daily Inquiries?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Speak with our growth strategists to audit your ad funnels, landing conversion rates, and CRM lead handoff.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Get Free Lead Audit</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Sales Desk
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default LeadGeneration;
