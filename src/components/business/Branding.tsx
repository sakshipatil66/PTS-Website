import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArrowRight,
  BadgeCheck,
  Brush,
  CheckCircle2,
  FileText,
  IdCard,
  Layers3,
  Palette,
  Target,
} from "lucide-react";

const brandingServices = [
  {
    title: "Logo Design & Mark Systems",
    category: "Brand Identity",
    icon: Palette,
    image: "/image/branding/logo-design.png",
    description:
      "Distinctive logo marks built for instant recall across digital products, signage, and executive collateral.",
    features: [
      "3 distinct initial creative concepts",
      "Vector source files (SVG, AI, EPS, PDF)",
      "Light, dark, and monochrome variants",
      "Typography and color ratio specifications",
    ],
  },
  {
    title: "Company Profile Decks",
    category: "Corporate Design",
    icon: FileText,
    image: "/media/photos/services/uiux-design.jpg",
    description:
      "Persuasive 8–12 page corporate profiles articulating leadership, capabilities, and project credentials.",
    features: [
      "Print-ready and interactive digital PDF",
      "Structured capability narrative copy",
      "Custom infographics and layout hierarchy",
      "Sales pitch and tender submission formats",
    ],
  },
  {
    title: "Executive Visiting Cards",
    category: "Print Collateral",
    icon: IdCard,
    image: "/image/branding/portfolio-visiting-card.png",
    description:
      "Refined visiting cards balancing tactile paper specs, crisp typography, and QR contact integration.",
    features: [
      "Double-sided print-ready CMYK files",
      "Spot UV, foil, and matte finish prep",
      "Bleed and trim tolerance verified",
      "Digital vCard QR code variant",
    ],
  },
  {
    title: "Official Letterheads",
    category: "Business Stationery",
    icon: FileText,
    image: "/image/branding/portfolio-letterhead.png",
    description:
      "Cohesive letterhead templates for official proposals, contracts, and executive correspondence.",
    features: [
      "A4 and US Letter specifications",
      "Editable Word & Google Docs masters",
      "Matching envelope and folder layouts",
      "Exact brand palette calibration",
    ],
  },
  {
    title: "Branded Invoice Formats",
    category: "Finance Documents",
    icon: Layers3,
    image: MEDIA_PHOTOS.products.billingPreview,
    description:
      "Clean GST-compliant billing and quotation layouts designed for clarity and financial trust.",
    features: [
      "Excel, Word, and PDF master templates",
      "Tax and GST breakdown alignment",
      "Automated line-item formula support",
      "Branded header and payment blocks",
    ],
  },
  {
    title: "Corporate Identity Cards",
    category: "Employee Identity",
    icon: IdCard,
    image: "/image/branding/portfolio-id-card.png",
    description:
      "Uniform employee badge and lanyard identity systems tailored for corporate offices and site teams.",
    features: [
      "Standard CR80 portrait/landscape specs",
      "QR/barcode & access badge layouts",
      "Editable photo and designation masters",
      "Front and reverse safety/ID data",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Positioning",
    description:
      "Audit audience expectations, sector benchmarks, and the trust signals your brand must project.",
    icon: Target,
  },
  {
    step: "02",
    title: "Visual Territory",
    description:
      "Establish palette harmony, typographic voice, and conceptual mark directions.",
    icon: Brush,
  },
  {
    step: "03",
    title: "System Refinement",
    description:
      "Stress-test marks and stationery across digital viewports, mobile headers, and print proofs.",
    icon: Palette,
  },
  {
    step: "04",
    title: "Asset Handover",
    description:
      "Deliver organized vector masters, editable templates, and press-ready files ready for production.",
    icon: BadgeCheck,
  },
];

const portfolioItems = [
  {
    title: "Logo Identity Suite",
    category: "Brand Mark",
    image: "/image/branding/logo-design.png",
  },
  {
    title: "Corporate Profile",
    category: "Editorial Print",
    image: "/media/photos/services/uiux-design.jpg",
  },
  {
    title: "Executive Business Card",
    category: "Stationery",
    image: "/image/branding/portfolio-visiting-card.png",
  },
  {
    title: "Official Letterhead",
    category: "Correspondence",
    image: "/image/branding/portfolio-letterhead.png",
  },
  {
    title: "GST Invoice System",
    category: "Finance Template",
    image: MEDIA_PHOTOS.products.billingPreview,
  },
  {
    title: "Staff Identity Badge",
    category: "Corporate ID",
    image: "/image/branding/portfolio-id-card.png",
  },
  {
    title: "Commercial Office Identity",
    category: "Workspace Collateral",
    image: MEDIA_PHOTOS.about.brightOffice,
  },
];

export default function Branding() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Corporate Branding & Identity | Pawar Technology Services"
        description="Logo design, company profiles, visiting cards, letterheads, invoice templates, and complete corporate identity systems by Pawar Technology Services."
        path="/business/branding"
      />

      <SubpageHero
        variant="split"
        tone="indigo"
        eyebrow="Corporate Identity Studio"
        title="Corporate"
        accentTitle="Branding."
        description="Build unmistakable visual recognition and institutional credibility across digital interfaces, pitch decks, and printed business collateral."
        image={MEDIA_PHOTOS.services.branding}
        imageAlt="Brand identity architecture and visual design workshop"
        imageCaption="PTS Brand Studio · Identity & Stationery"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Corporate Branding" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Start Branding Brief</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#branding-services"
              className="pts-btn-secondary-dark"
            >
              Explore Deliverables
            </a>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">6 Suites</p>
              <p className="text-xs text-[#C5D0DC]">Digital &amp; Print</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">100%</p>
              <p className="text-xs text-[#35E6FF]">Vector Source Files</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">Press</p>
              <p className="text-xs text-[#C5D0DC]">CMYK &amp; Digital Ready</p>
            </div>
          </div>
        }
      />

      {/* Core Branding Services — Ivory Editorial */}
      <section
        id="branding-services"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Identity Catalog"
            theme="light"
            rightLabel="Identity & Stationery"
          />

          <SectionHeader
            theme="light"
            eyebrow="Brand Building Suite"
            title="Cohesive Visual"
            editorialAccent="Identity Systems."
            description="Every deliverable is engineered to keep customer-facing documents, proposals, and online touchpoints unmistakable."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {brandingServices.map((service) => {
              const Icon = service.icon;
              const isCollateral = service.image.startsWith("/image/");
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="group pts-surface-light relative flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#D5DEE8] bg-[#FAFBFD]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                          isCollateral
                            ? "object-contain p-2 group-hover:scale-[1.02]"
                            : "object-cover object-center group-hover:scale-[1.03]"
                        }`}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#040A13] text-[#35E6FF]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                          {service.category}
                        </span>
                      </div>

                      <h3 className="pts-card-title mt-4 text-[#07111F]">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#475569]">
                        {service.description}
                      </p>

                      <div className="mt-5 flex-1 space-y-2 border-t border-[#D5DEE8] pt-4">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-5 text-[#07111F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077B6]" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-primary mt-6 min-h-[44px] w-full"
                      >
                        <span>Request Branding Scope</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Design Process — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Design Process"
            theme="dark"
            rightLabel="Four-Stage Design"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Studio Workflow"
            title="Four-Stage Design"
            editorialAccent="Discipline."
            description="Structured reviews eliminate guesswork and ensure every asset scales seamlessly from favicon to exhibition banner."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.step}>
                  <article className="pts-glass-dark relative h-full p-6 transition hover:border-[#00D9FF]/50">
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                    <div className="flex items-center justify-between">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#00D9FF] tabular-nums">
                        STEP {step.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                      {step.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Selected Collateral Showcase — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Specimen Gallery"
            theme="light"
            rightLabel="Production Specimens"
          />

          <SectionHeader
            theme="light"
            eyebrow="Selected Collateral"
            title="Brand Specimens in"
            editorialAccent="Production."
            description="Sample stationery, corporate documents, and identity packs crafted for growth-stage and established businesses."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioItems.map((item) => {
              const isCollateral = item.image.startsWith("/image/");
              return (
              <StaggerItem key={item.title}>
                <SpotlightFrame
                  theme="light"
                  className="group pts-surface-light relative h-full overflow-hidden bg-white p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                >
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#D5DEE8] bg-[#FAFBFD]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                        isCollateral
                          ? "object-contain p-2 group-hover:scale-[1.02]"
                          : "object-cover object-center group-hover:scale-[1.03]"
                      }`}
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#07111F]">
                      {item.title}
                    </h3>
                  </div>
                </SpotlightFrame>
              </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom CTA — Obsidian Cinema */}
      <section className="relative bg-obsidian-cinema pts-section overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Next Step"
            theme="dark"
            rightLabel="Creative Briefing"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
              <p className="pts-eyebrow text-[#00D9FF]">
                Identity Refresh &amp; Launch
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#35E6FF] to-[#00D9FF]" />
            </div>
            <h2 className="pts-section-title mt-3 text-white">
              Ready to Elevate Your{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Corporate Identity?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#C7D2DE]">
              Book a creative briefing with our Pune brand studio to scope your logo system, stationery suite, and corporate profile.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Start Branding Project</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/projects"
                className="pts-btn-secondary-dark min-h-[44px]"
              >
                View Portfolio Cases
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        chapter="05"
        railLabel="Connected Capabilities"
        title="Pair Your Identity With"
        accentTitle="Launch Execution."
        description="Turn your new corporate identity system into an interactive website, compliant entity, and lead pipeline."
        theme="light"
        items={[
          {
            eyebrow: "Digital Flagship",
            title: "Website & Web App Engineering",
            description: "Translate your logo, palette, and typography directly into a fast, conversion-focused website.",
            to: "/business/website-development",
            ctaLabel: "Explore Web Engineering",
          },
          {
            eyebrow: "Entity Setup",
            title: "Company Registration",
            description: "Private Limited, LLP, and proprietorship registration aligned with your official corporate name.",
            to: "/business/company-registration",
            ctaLabel: "View Registration Options",
          },
          {
            eyebrow: "Demand Generation",
            title: "Digital Marketing & SEO",
            description: "Launch unified campaigns and search authority once your brand system goes live.",
            to: "/business/digital-marketing",
            ctaLabel: "Explore Marketing",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}