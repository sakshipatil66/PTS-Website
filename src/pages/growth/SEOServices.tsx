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
  CheckCircle2,
  DollarSign,
  Globe,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Keyword Research & Intent Mapping",
    description:
      "Comprehensive keyword architecture targeting high-converting commercial, technical, and local search queries.",
  },
  {
    icon: Globe,
    title: "Technical SEO Optimization",
    description:
      "Core Web Vitals, crawl depth, schema markup, canonicals, and site structure engineered for search indexing.",
  },
  {
    icon: TrendingUp,
    title: "On-Page & Content SEO",
    description:
      "Search-aligned landing pages and editorial clusters structured to rank competitively and convert organic visitors.",
  },
  {
    icon: BarChart3,
    title: "Local SEO & Map Pack Dominance",
    description:
      "Google Business Profile authority, local citations, and geo-targeted pages that capture nearby buyer demand.",
  },
];

const profitStrategy = [
  {
    icon: DollarSign,
    title: "Compounding Revenue Growth",
    description:
      "Capture high-intent organic traffic without paying per click, building durable inbound revenue month after month.",
  },
  {
    icon: Target,
    title: "Acquisition Cost Efficiency",
    description:
      "Lower blended customer acquisition costs as evergreen search rankings replace high-burn paid campaigns.",
  },
  {
    icon: TrendingUp,
    title: "Category Authority",
    description:
      "Win page-one visibility for non-branded buyer terms and establish market credibility before prospects call.",
  },
];

const benefits = [
  "Increase qualified organic traffic across core commercial pages",
  "Achieve page-one rankings for high-intent regional and national terms",
  "Improve technical site speed, indexability, and Core Web Vitals",
  "Lower long-term customer acquisition cost compared to paid ads",
  "Transparent monthly reporting tied to leads and revenue metrics",
];

const SEOServices = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="SEO Services & Organic Growth | Pawar Technology Services"
        description="Technical SEO, local search optimization, and organic revenue growth strategies by Pawar Technology Services in Pune."
        path="/products/growth/seo-services"
      />

      <SubpageHero
        variant="split"
        tone="emerald"
        eyebrow="Organic Growth Suite"
        title="Search Engine"
        accentTitle="Optimization."
        description="Boost search visibility and capture compounding organic demand with technical SEO, local authority, and conversion-focused content."
        image={MEDIA_PHOTOS.services.digitalMarketing}
        imageAlt="SEO analytics and organic search performance monitoring"
        imageCaption="Technical SEO · Local & Organic Authority"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "SEO Services" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Request Free SEO Audit</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/growth-results"
              className="pts-btn-secondary-dark"
            >
              View Client Results
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">Page 1</p>
              <p className="text-xs text-[#C7D2DE]">Commercial Focus</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-white">Core</p>
              <p className="text-xs text-[#35E6FF]">Technical Vitals</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">Monthly</p>
              <p className="text-xs text-[#C7D2DE]">ROI Reporting</p>
            </div>
          </div>
        }
      />

      {/* Comprehensive SEO Solutions — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Organic Visibility"
            theme="light"
            rightLabel="Technical & Local SEO"
          />

          <SectionHeader
            theme="light"
            eyebrow="Search Architecture"
            title="Comprehensive SEO"
            editorialAccent="Solutions."
            description="End-to-end technical, editorial, and local optimization engineered to turn search intent into pipeline."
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

      {/* Revenue Impact & Outcomes — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Pipeline Economics"
            theme="dark"
            rightLabel="Organic Pipeline"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Commercial ROI"
            title="How Search Visibility Drives"
            editorialAccent="Profit."
            description="We measure success by qualified pipeline and reduced acquisition costs—not vanity impressions."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {profitStrategy.map((strategy) => {
              const Icon = strategy.icon;
              return (
                <StaggerItem key={strategy.title}>
                  <article className="pts-glass-dark h-full p-7 transition hover:border-[#00D9FF]/70">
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
              <SectionHeader
                theme="dark"
                eyebrow="Measured Outcomes"
                title="Built for Long-Term"
                editorialAccent="Search Equity."
              />

              <div className="space-y-3.5">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-[#F7F9FC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Start SEO Optimization</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.office.whyPtsWorkspace}
                alt="Search analytics and technical SEO engineering workspace"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#1E3A5F] shadow-[0_24px_60px_rgba(2,6,14,0.65)]"
              />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section relative overflow-x-clip text-[#07111F]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="Technical Audit"
          />
          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Technical Audit &amp; Roadmap
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Capture{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Page-One Demand?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Book an SEO consultation with our Pune growth team for a technical crawl review and keyword opportunity roadmap.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Get Free SEO Audit</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Growth Desk
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default SEOServices;
