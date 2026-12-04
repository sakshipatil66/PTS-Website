import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  CinematicMask,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS, PRODUCT_WALKTHROUGH_VIDEOS } from "@/data/mediaAssets";
import InteractiveProductDemo from "@/components/products/InteractiveProductDemo";
import ProductSuiteSwitcher from "@/components/products/ProductSuiteSwitcher";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import RequestDemoModal from "@/components/RequestDemoModal";
import BookingModal from "@/components/BookingModal";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  GitBranch,
  Layers,
  Mail,
  Play,
  Users,
} from "lucide-react";

const CRM = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: Users,
      title: "01. Centralized Lead Hub",
      description:
        "Capture enquiries from corporate websites, landing pages, WhatsApp, and phone desks into structured account records.",
    },
    {
      icon: GitBranch,
      title: "02. Custom Sales Pipelines",
      description:
        "Track deals across custom stages—Discovery, Site Visit, Proposal Sent, Negotiation, and Closed Won.",
    },
    {
      icon: BellRing,
      title: "03. Follow-Up SLA Reminders",
      description:
        "Automated task reminders ensure every prospective buyer receives timely responses without manual spreadsheets.",
    },
    {
      icon: Mail,
      title: "04. Client Communication History",
      description:
        "Maintain complete email, call, quotation, and note timelines per account for smooth team handoffs.",
    },
    {
      icon: Layers,
      title: "05. Role & Team Permissions",
      description:
        "Assign territory managers, counselors, or sales executives with tailored access controls.",
    },
    {
      icon: BarChart3,
      title: "06. Pipeline Forecasting Views",
      description:
        "Inspect source attribution, stage drop-offs, and team workload clarity inside one dark/light interface.",
    },
  ];

  const useCases = [
    {
      sector: "Real Estate & Developers",
      detail: "Route residential buyer enquiries, schedule site visits, and monitor broker follow-ups.",
    },
    {
      sector: "B2B Manufacturing & Agencies",
      detail: "Track RFQ turnaround, multi-stakeholder quotations, and recurring service retainers.",
    },
    {
      sector: "Education & Training",
      detail: "Organize admission counselor callbacks, campus tour schedules, and enrollment stages.",
    },
  ];

  const walkthrough = [
    {
      step: "01",
      title: "Lead Ingestion & Tagging",
      desc: "Website, Meta, Google, and manual enquiries enter unified CRM queues with source tags.",
    },
    {
      step: "02",
      title: "Automated Owner Assignment",
      desc: "Assign records to the right representative based on geography, service vertical, or workload.",
    },
    {
      step: "03",
      title: "Structured Stage Progression",
      desc: "Track proposals, calls, and scheduled meetings on one unified customer card.",
    },
    {
      step: "04",
      title: "Handoff to Billing & ERP",
      desc: "Convert closed deals into onboarding records, GST invoices, or project scopes seamlessly.",
    },
  ];

  return (
    <Layout>
      <SeoHead
        title="CRM Software Suite | Pawar Technology Services (PTS)"
        description="PTS Customer Relationship Management (CRM) software for managing sales leads, client timelines, follow-up reminders, and conversion pipelines."
        path="/products/crm"
      />

      <SubpageHero
        variant="split"
        tone="cyan"
        eyebrow="Customer Relationship Management"
        title="Manage Every Lead & Client"
        accentTitle="With Clarity"
        description="Customizable CRM software built to centralize enquiries, structure sales follow-ups, and connect seamlessly with PTS billing and web funnels."
        image={MEDIA_PHOTOS.products.crmPreview}
        imageAlt="PTS CRM Platform dashboard preview"
        imageFit="contain"
        imageCaption="PTS CRM Workspace · Pipeline & Account Hub"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "CRM" },
        ]}
        actions={
          <>
            <MagneticButton>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="pts-btn-cyan"
              >
                <span>Request CRM Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-secondary-dark"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF]">Unified</p>
              <p className="text-xs text-[#C7D2DE]">Lead Capture</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white">Custom</p>
              <p className="text-xs text-[#C7D2DE]">Pipeline Stages</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF]">API-Ready</p>
              <p className="text-xs text-[#C7D2DE]">ERP &amp; BIS Sync</p>
            </div>
          </div>
        }
      />

      <ProductSuiteSwitcher current="crm" />

      {/* Chapter 01: Official PTS CRM Walkthrough Video Showcase — Charcoal Atelier */}
      <section className="pts-section-tight bg-charcoal-atelier relative overflow-x-clip border-b border-[#1E3A5F]/60 text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Official Product Recording"
            theme="dark"
            rightLabel="PTS CRM Architecture"
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow flex items-center gap-2 text-[#00D9FF]">
                  <Play className="h-3.5 w-3.5" />
                  <span>Official PTS Product Walkthrough</span>
                </p>
              </div>
              <h2 className="pts-subsection-title mt-4 text-white">
                See PTS CRM{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  in Action
                </span>
              </h2>
              <p className="pts-lead mt-3 text-[#C7D2DE]">
                Watch an actual screen recording of our CRM lead hub, pipeline stages, customer activity timeline, and follow-up controls built by the PTS engineering team.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Schedule Guided Walkthrough</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <div className="lg:col-span-7">
              <CinematicMask className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_28px_72px_rgba(2,6,14,0.75)]">
                <div className="pts-hairline-cyan h-[2px] w-full" />
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] bg-[#0B1930] px-4 py-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                    {PRODUCT_WALKTHROUGH_VIDEOS.crm.label}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                    Actual Software Recording
                  </span>
                </div>
                <video
                  src={PRODUCT_WALKTHROUGH_VIDEOS.crm.src}
                  poster={PRODUCT_WALKTHROUGH_VIDEOS.crm.poster}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-[#040A13] object-contain"
                />
              </CinematicMask>
            </div>
          </div>
        </div>
      </section>

      <InteractiveProductDemo
        mode="crm"
        onRequestDemo={() => setDemoOpen(true)}
        onBookConsultation={() => setBookingOpen(true)}
      />

      {/* Chapter 02: Core Features — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="System Capabilities"
            theme="light"
            rightLabel="6 Core Pipeline Modules"
          />

          <SectionHeader
            theme="light"
            eyebrow="CRM Architecture"
            title="Built for High-Accountability"
            editorialAccent="Sales Teams"
            description="Replace fragmented spreadsheets and WhatsApp threads with a structured pipeline tailored to your conversion workflow."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title}>
                  <SpotlightFrame
                    theme="light"
                    className="h-full rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_14px_36px_rgba(4,10,19,0.05)] transition-all hover:border-[#0077B6]/60"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {feature.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Chapter 03: Use Cases & Walkthrough — Obsidian Cinema */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Implementation & Sector Fit"
            theme="dark"
            rightLabel="4-Step Onboarding"
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
            <RevealBlock direction="left">
              <p className="pts-eyebrow text-[#00D9FF]">Business Use Cases</p>
              <h2 className="pts-section-title mt-3 text-white">
                Designed Around Real{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Team Workflows
                </span>
              </h2>
              <div className="mt-7 space-y-4">
                {useCases.map((item) => (
                  <div
                    key={item.sector}
                    className="pts-glass-dark rounded-xl p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                      <h3 className="pts-card-title text-white">{item.sector}</h3>
                    </div>
                    <p className="mt-2 text-sm text-[#C7D2DE]">{item.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Request CRM Walkthrough</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="pts-btn-secondary-dark min-h-[44px]"
                >
                  Book Consultation
                </button>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="pts-glass-dark overflow-hidden rounded-2xl">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="p-8">
                <p className="pts-eyebrow text-[#35E6FF]">
                  Guided Product Walkthrough
                </p>
                <h3 className="pts-subsection-title mt-2 text-white">
                  4-Step Lead-to-Customer Flow
                </h3>
                <div className="mt-6 space-y-5">
                  {walkthrough.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-4 border-b border-[#14283D] pb-4 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-sm font-bold text-[#00D9FF] tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-[#C7D2DE]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Bottom Link */}
      <section className="pts-section-tight bg-ivory-editorial overflow-x-clip">
        <RevealBlock className="pts-container text-center">
          <h2 className="pts-subsection-title text-[#07111F]">
            Need CRM Integrated With Website Leads or{" "}
            <span className="font-editorial italic font-normal text-[#0077B6]">
              GST Billing?
            </span>
          </h2>
          <p className="pts-lead mx-auto mt-3 text-[#475569]">
            We configure fields, permissions, email notifications, and billing sync tailored directly to your business structure.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="pts-btn-cyan min-h-[44px]"
            >
              Request Custom CRM Demo
            </button>
            <Link to="/products" className="pts-btn-secondary-light min-h-[44px]">
              Explore All PTS Products
            </Link>
          </div>
        </RevealBlock>
      </section>

      <RelatedSolutionsBand
        chapter="04"
        railLabel="Integrated Suite"
        title="Extend Your CRM"
        accentTitle="Across Operations."
        description="Connect sales wins seamlessly to automated GST invoicing, back-office ERP, and conversion websites."
        theme="dark"
        items={[
          {
            eyebrow: "Finance Automation",
            title: "Billing & Invoice System (BIS)",
            description: "Convert closed deals into GST invoices with instant UPI & payment gateway checkout links.",
            to: "/products/billing",
            ctaLabel: "Explore Billing System",
          },
          {
            eyebrow: "Back-Office Sync",
            title: "Enterprise Resource Planning",
            description: "Coordinate stock allocation, procurement batches, and ledger updates from one operational hub.",
            to: "/products/erp",
            ctaLabel: "Explore ERP Suite",
          },
          {
            eyebrow: "Pipeline Capture",
            title: "Lead & Sales Generation",
            description: "Feed qualified website, Search, and Meta inquiries directly into your CRM queues.",
            to: "/business/lead-sales-generation",
            ctaLabel: "Explore Pipeline Funnels",
          },
        ]}
      />

      <RequestDemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        defaultProduct="Customer Relationship Management (CRM)"
      />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService="CRM Implementation"
      />
    </Layout>
  );
};

export default CRM;
