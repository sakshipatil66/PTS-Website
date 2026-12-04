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
  BarChart3,
  Building2,
  CheckCircle2,
  DollarSign,
  FileText,
  PieChart,
  Target,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Business Model Architecture",
    description:
      "Clear revenue mechanics, unit economics, and operational frameworks built for sustainable profitability.",
  },
  {
    icon: PieChart,
    title: "Market Sizing & Positioning",
    description:
      "Actionable TAM/SAM/SOM analysis and competitive whitespace mapping before you commit build capital.",
  },
  {
    icon: BarChart3,
    title: "Financial Projections",
    description:
      "3-to-5 year cash flow models, break-even timelines, and runway planning structured for clarity.",
  },
  {
    icon: Target,
    title: "Go-to-Market Roadmap",
    description:
      "Channel prioritization, milestone sequencing, and early customer acquisition targets from quarter one.",
  },
];

const outcomes = [
  "Investor-ready executive documentation and pitch assumptions",
  "Realistic unit economics and pricing tier validation",
  "Risk identification and contingency roadmaps prior to launch",
  "Direct alignment between technical MVP scope and business goals",
  "Structured operational checklists tailored for Indian incorporation",
];

const BusinessPlanning = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Startup Business Planning | Pawar Technology Services"
        description="Strategic business planning, financial modeling, and go-to-market roadmaps by Pawar Technology Services in Pune."
        path="/products/startup/business-planning"
      />

      <SubpageHero
        variant="split"
        tone="amber"
        eyebrow="Startup Advisory"
        title="Strategic Business"
        accentTitle="Planning."
        description="Transform early founder concepts into structured, investor-ready business models with disciplined unit economics and actionable execution milestones."
        image={MEDIA_PHOTOS.services.consulting}
        imageAlt="Startup business planning and executive strategy review"
        imageCaption="Founder Launchpad · Financial & GTM Plan"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Business Planning" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Schedule Planning Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/products/startup/mvp-development"
              className="pts-btn-secondary-dark"
            >
              Explore MVP Track
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">3–5 Yr</p>
              <p className="text-xs text-[#C7D2DE]">Financial Models</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-white">GTM</p>
              <p className="text-xs text-[#35E6FF]">Channel Roadmaps</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">1:1</p>
              <p className="text-xs text-[#C7D2DE]">Partner Advisory</p>
            </div>
          </div>
        }
      />

      {/* Core Planning Modules — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Launch Strategy"
            theme="light"
            rightLabel="Unit Economics & GTM"
          />

          <SectionHeader
            theme="light"
            eyebrow="Framework Pillars"
            title="Comprehensive Launch"
            editorialAccent="Architecture."
            description="Structured documentation covering operations, revenue mechanics, and market validation."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {service.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Strategic Value — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Financial Viability"
            theme="dark"
            rightLabel="Investor Readiness"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Commercial Clarity"
                title="Designed for Profit &"
                editorialAccent="Investor Readiness."
              />

              <div className="space-y-3.5">
                {outcomes.map((item) => (
                  <div
                    key={item}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-[#F7F9FC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="space-y-5 lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.about.brightOffice}
                alt="Conference table for startup strategy planning"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#1E3A5F] shadow-[0_24px_60px_rgba(2,6,14,0.65)]"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { icon: DollarSign, title: "Margin Focus", desc: "Clear unit economics" },
                  { icon: TrendingUp, title: "Phased Scaling", desc: "Milestone-gated spend" },
                  { icon: Building2, title: "Entity Ready", desc: "Compliant foundations" },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="pts-glass-dark p-4 transition hover:border-[#00D9FF]/70"
                    >
                      <Icon className="h-5 w-5 text-[#35E6FF]" />
                      <h3 className="mt-2.5 text-sm font-bold text-white">{card.title}</h3>
                      <p className="mt-1 text-xs text-[#C7D2DE]">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Ivory Editorial Closing CTA */}
      <section className="bg-ivory-editorial pts-section relative overflow-x-clip text-[#07111F]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="Founder Workshop"
          />
          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Founder Workshop
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Structure Your{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Launch Plan?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Book a session with our Pune startup advisors to map financials, product milestones, and incorporation steps.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Book Business Plan Session</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Request Custom Proposal
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default BusinessPlanning;
