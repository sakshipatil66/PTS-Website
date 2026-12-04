import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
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
  CheckCircle2,
  Compass,
  Search,
  Users,
} from "lucide-react";

const modules = [
  {
    icon: Search,
    title: "Market Opportunity & Demand",
    description:
      "Validate real search demand, regional buyer appetite, and category growth trajectories before investing in build.",
  },
  {
    icon: Compass,
    title: "Competitor Benchmarking",
    description:
      "Audit competing offerings, pricing tiers, positioning gaps, and feature expectations across direct alternatives.",
  },
  {
    icon: Users,
    title: "Customer Persona Mapping",
    description:
      "Define decision makers, acquisition triggers, objections, and willingness-to-pay ranges cleanly.",
  },
  {
    icon: BarChart3,
    title: "Go-to-Market Validation",
    description:
      "Identify highest-leverage acquisition channels and realistic customer acquisition cost benchmarks.",
  },
];

const MarketResearch = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Startup Market Research | Pawar Technology Services"
        description="Primary market sizing, competitor benchmarking, and buyer persona analysis for startups by Pawar Technology Services."
        path="/products/startup/market-research"
      />

      <SubpageHero
        variant="split"
        tone="indigo"
        eyebrow="Startup Validation"
        title="Evidence-Led"
        accentTitle="Market Research."
        description="De-risk product launches with primary market sizing, competitor positioning teardowns, and structured customer insight."
        image={MEDIA_PHOTOS.services.digitalMarketing}
        imageAlt="Market analytics and customer research review"
        imageCaption="Primary Validation · Market & Competitor Audit"
        highlights={[
          { label: "Coverage", value: "TAM · SAM · SOM" },
          { label: "Teardowns", value: "Competitor Matrix" },
          { label: "Handover", value: "Executive Deck" },
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Market Research" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Request Market Study</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/products/startup/business-planning"
              className="pts-btn-secondary-dark"
            >
              Business Planning
            </Link>
          </>
        }
      />

      {/* Research Capabilities — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Market Intelligence"
            theme="light"
            rightLabel="Primary Validation"
          />

          <SectionHeader
            theme="light"
            eyebrow="Research Scope"
            title="Clarity Before You"
            editorialAccent="Commit Capital."
            description="Grounded research deliverables designed for founders and product leaders."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {modules.map((item) => {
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

      {/* Deliverables & CTA — Obsidian Cinema */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Deliverable Kit"
            theme="dark"
            rightLabel="Investor Appendix Ready"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <RevealBlock direction="left">
              <p className="pts-eyebrow text-[#00D9FF]">
                Deliverable Kit
              </p>
              <h2 className="pts-section-title mt-3 text-white">
                What You{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Receive.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
                Every research engagement wraps cleanly into an executive report and pitch deck appendix.
              </p>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan mt-7 min-h-[44px]"
              >
                <span>Book Discovery Session</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </RevealBlock>

            <StaggerGrid className="space-y-3">
              {[
                "Structured competitor feature & pricing comparison matrix",
                "Local and national search demand & keyword opportunity report",
                "Target customer segmentation and messaging recommendations",
                "Prioritized launch recommendations tied to product roadmap",
              ].map((line) => (
                <StaggerItem key={line}>
                  <div className="pts-glass-dark flex items-center gap-3 p-4 text-sm text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{line}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default MarketResearch;
