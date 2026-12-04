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
  Calendar,
  CheckCircle2,
  FileText,
  PenTool,
  TrendingUp,
  Users,
} from "lucide-react";

const strategies = [
  {
    icon: Calendar,
    title: "Editorial Calendar Architecture",
    description:
      "Quarterly content roadmaps mapped to product launches, seasonal buyer peaks, and SEO search clusters.",
  },
  {
    icon: PenTool,
    title: "Long-Form & Campaign Writing",
    description:
      "Authoritative blogs, case studies, landing page copy, and executive decks written for clarity and persuasion.",
  },
  {
    icon: Users,
    title: "Buyer Persona & Intent Research",
    description:
      "Deep alignment with real customer objections, technical procurement questions, and search behavior.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Telemetry & Refresh",
    description:
      "Continuous performance measurement to update top-performing assets and multiply organic lead yield.",
  },
];

const benefits = [
  "Compound organic search traffic through authoritative topic clusters",
  "Establish domain trust with well-researched case studies and briefs",
  "Equip sales teams with collateral that shortens deal cycles",
  "Maintain cohesive brand voice across web, social, and email",
  "Track content attribution directly to demo and audit requests",
];

const processSteps = [
  {
    step: "01",
    title: "Audience & Gap Audit",
    description:
      "Review existing site messaging, search gaps, and competitor narratives to spot high-leverage topics.",
  },
  {
    step: "02",
    title: "Content System Design",
    description:
      "Define topic clusters, editorial guidelines, tone rules, and conversion call-to-action structures.",
  },
  {
    step: "03",
    title: "Production & Optimization",
    description:
      "Publish refined articles, visual assets, and landing pages engineered for readability and search indexing.",
  },
];

const ContentStrategy = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Content Strategy & Editorial Systems | Pawar Technology Services"
        description="Strategic content planning, editorial copywriting, and conversion-aligned content systems by Pawar Technology Services in Pune."
        path="/products/growth/content-strategy"
      />

      <SubpageHero
        variant="split"
        tone="amber"
        eyebrow="Editorial & Growth Copy"
        title="Strategic Content"
        accentTitle="Systems."
        description="Publish authoritative content that earns executive trust, ranks across search, and turns reader attention into measurable pipeline."
        image={MEDIA_PHOTOS.about.brightOffice}
        imageAlt="Content strategists reviewing editorial roadmap"
        imageCaption="Editorial Growth · SEO & Executive Copy"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Content Strategy" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Build Content Roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/blog"
              className="pts-btn-secondary-dark"
            >
              Explore Insights Journal
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">SEO</p>
              <p className="text-xs text-[#C7D2DE]">Topic Clusters</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">B2B/B2C</p>
              <p className="text-xs text-[#35E6FF]">Voice Precision</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">ROI</p>
              <p className="text-xs text-[#C7D2DE]">Funnel Aligned</p>
            </div>
          </div>
        }
      />

      {/* Strategy Pillars — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Editorial Practice"
            theme="light"
            rightLabel="Research-Led Copy"
          />

          <SectionHeader
            theme="light"
            eyebrow="Content Architecture"
            title="Research-Led Editorial"
            editorialAccent="Execution."
            description="Every article, landing page, and case study has a defined commercial job inside your acquisition funnel."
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

      {/* Conversion Benefits & Process — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Editorial Authority"
            theme="dark"
            rightLabel="Three-Stage Workflow"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.portfolio.boardroom}
                alt="Editorial planning and brand messaging workshop"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#1E3A5F]"
              />
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Commercial Outcomes"
                title="Content That Builds"
                editorialAccent="Authority."
              />

              <div className="space-y-3.5">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-white"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <MagneticButton
                  onClick={() => setBookingOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Develop Your Strategy</span>
                </MagneticButton>
              </div>
            </RevealBlock>
          </div>

          <div className="mt-20">
            <SectionHeader
              theme="dark"
              eyebrow="Delivery Rhythm"
              title="Three-Stage Content"
              editorialAccent="Workflow."
            />

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {processSteps.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="pts-glass-dark relative h-full p-7 transition hover:border-[#00D9FF]/50">
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                    <p className="pts-eyebrow text-[#00D9FF] tabular-nums">
                      STAGE {item.step}
                    </p>
                    <h3 className="pts-card-title mt-3 text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#C7D2DE]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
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
            rightLabel="Editorial Engagement"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Brand Narrative &amp; SEO Copy
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Elevate Your{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Brand Narrative?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Partner with our editorial strategists in Pune to establish a repeatable publishing system that compounds inbound trust.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Start Content Strategy</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Request Editorial Sample
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default ContentStrategy;
