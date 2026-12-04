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
  CheckCircle2,
  CreditCard,
  DollarSign,
  FileText,
  Globe,
  Landmark,
  Play,
  RefreshCw,
  Shield,
  Zap,
} from "lucide-react";

const Billing = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: FileText,
      title: "01. Automated Invoicing",
      description:
        "Generate branded GST-ready invoices automatically on milestone completion, order dispatch, or subscription schedules.",
    },
    {
      icon: CreditCard,
      title: "02. Payment Gateway Sync",
      description:
        "Embedded UPI, card, and netbanking checkout links powered by leading domestic and global processors.",
    },
    {
      icon: Globe,
      title: "03. Multi-Currency Billing",
      description:
        "Issue cross-border invoices in USD, EUR, GBP, or INR with clean conversion records.",
    },
    {
      icon: DollarSign,
      title: "04. GST & Tax Automation",
      description:
        "Dynamic CGST, SGST, IGST, and HSN/SAC line calculation ready for monthly accounting export.",
    },
    {
      icon: Zap,
      title: "05. Subscription & Retainers",
      description:
        "Manage recurring SaaS, AMC, or retainer invoices with automated reminder schedules.",
    },
    {
      icon: Shield,
      title: "06. Audit-Ready Security",
      description:
        "Role-scoped invoice approvals, tamper-resistant numbering, and encrypted gateway webhooks.",
    },
  ];

  const benefits = [
    "Eliminate manual tax calculation errors with automated GST rules",
    "Accelerate receivables collection with embedded UPI and gateway payment links",
    "Export clean GST filing summaries in seconds",
    "Track paid, overdue, and partial settlements live",
    "Provide customers a self-serve statement & receipt portal",
    "Connect cleanly to ERP and accounting tools via REST API",
  ];

  const integrations = [
    { name: "Razorpay", icon: CreditCard },
    { name: "PayPal", icon: Globe },
    { name: "Stripe", icon: DollarSign },
    { name: "Square", icon: Shield },
    { name: "PayU", icon: RefreshCw },
    { name: "CCAvenue", icon: Landmark },
  ];

  return (
    <Layout>
      <SeoHead
        title="Billing & Invoice System (BIS) | Pawar Technology Services (PTS)"
        description="Automated GST invoicing, UPI & gateway payment links, and multi-currency billing software built by Pawar Technology Services."
        path="/products/billing"
      />
      <SubpageHero
        variant="split"
        tone="emerald"
        eyebrow="Finance & Billing Suite"
        title="Automated Invoicing &"
        accentTitle="Faster Collections"
        description="A unified Billing & Invoice System featuring automated GST tax computation, payment gateway links, multi-currency ledgers, and recurring subscription schedules."
        image={MEDIA_PHOTOS.products.billingPreview}
        imageAlt="PTS Billing and Invoice System application showcase"
        imageFit="contain"
        imageCaption="PTS QuickBill · GST & UPI Settlement Suite"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Billing & Invoice System" },
        ]}
        actions={
          <>
            <MagneticButton>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="pts-btn-cyan"
              >
                <span>Request Live Demo</span>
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
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF]">GST-Ready</p>
              <p className="text-xs text-[#C7D2DE]">CGST · SGST · IGST</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white">Multi-Mode</p>
              <p className="text-xs text-[#C7D2DE]">UPI, Cards &amp; NetBanking</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white">Recurring</p>
              <p className="text-xs text-[#C7D2DE]">Automated Subscriptions</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF]">Real-Time</p>
              <p className="text-xs text-[#C7D2DE]">Ledger Sync</p>
            </div>
          </div>
        }
      />

      <ProductSuiteSwitcher current="billing" />

      {/* Chapter 01: Official PTS Billing Walkthrough Video Showcase — Charcoal Atelier */}
      <section className="pts-section-tight bg-charcoal-atelier relative overflow-x-clip border-b border-[#1E3A5F]/60 text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Official Product Recording"
            theme="dark"
            rightLabel="GST & UPI Ledger Sync"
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
                Watch Billing &amp; GST Invoicing{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Live
                </span>
              </h2>
              <p className="pts-lead mt-3 text-[#C7D2DE]">
                Inspect an authentic walkthrough of the PTS Billing &amp; Invoice System (BIS)—covering itemized GST invoicing, payment link generation, and settlement tracking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Request Custom BIS Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <div className="lg:col-span-7">
              <CinematicMask className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_28px_72px_rgba(2,6,14,0.75)]">
                <div className="pts-hairline-cyan h-[2px] w-full" />
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] bg-[#0B1930] px-4 py-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                    {PRODUCT_WALKTHROUGH_VIDEOS.bs.label}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#C7D2DE]">
                    Actual Software Recording
                  </span>
                </div>
                <video
                  src={PRODUCT_WALKTHROUGH_VIDEOS.bs.src}
                  poster={PRODUCT_WALKTHROUGH_VIDEOS.bs.poster}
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
        mode="billing"
        onRequestDemo={() => setDemoOpen(true)}
        onBookConsultation={() => setBookingOpen(true)}
      />

      {/* Chapter 02: Core Features — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Finance & Tax Architecture"
            theme="light"
            rightLabel="6 Automated Capabilities"
          />

          <SectionHeader
            theme="light"
            eyebrow="Billing Capabilities"
            title="Built for Accurate,"
            editorialAccent="Frictionless Finance"
            description="Replace error-prone invoice templates with automated GST calculations and direct payment collection links."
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

      {/* Chapter 03: Workflow & Gateway Integrations — Obsidian Cinema */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Settlement & Gateway Ecosystem"
            theme="dark"
            rightLabel="6 Supported Processors"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <RevealBlock direction="left">
              <p className="pts-eyebrow text-[#00D9FF]">Operational Efficiency</p>
              <h2 className="pts-section-title mt-3 text-white">
                End-to-End Billing{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Automation
                </span>
              </h2>
              <div className="mt-7 space-y-3.5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <span className="text-sm leading-6 text-[#C7D2DE]/90">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="pts-btn-cyan mt-8 min-h-[44px]"
              >
                <span>Request Custom Walkthrough</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </RevealBlock>

            <RevealBlock direction="right" className="pts-glass-dark overflow-hidden rounded-2xl">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="p-8">
                <h3 className="pts-subsection-title text-white">
                  4-Step Invoice Lifecycle
                </h3>
                <div className="mt-6 space-y-5">
                  {[
                    {
                      step: "01",
                      title: "Generate Invoice",
                      desc: "Automatic line items, HSN codes, and GST rules",
                    },
                    {
                      step: "02",
                      title: "Dispatch Payment Link",
                      desc: "Email & WhatsApp delivery with one-click checkout",
                    },
                    {
                      step: "03",
                      title: "Collect Settlement",
                      desc: "Instant UPI, Card, or bank settlement confirmation",
                    },
                    {
                      step: "04",
                      title: "Reconcile Ledger",
                      desc: "Automated payment matching and tax-ready exports",
                    },
                  ].map((item) => (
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
                        <p className="mt-1 text-xs leading-5 text-[#35E6FF]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Payment Gateways */}
          <RevealBlock className="mt-16 border-t border-[#14283D] pt-14">
            <p className="pts-eyebrow text-center text-[#00D9FF]">
              Payment Ecosystem
            </p>
            <h3 className="pts-subsection-title mt-2 text-center text-white">
              Supported Payment Gateways
            </h3>
            <StaggerGrid className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {integrations.map((integration) => {
                const Icon = integration.icon;
                return (
                  <StaggerItem key={integration.name}>
                    <div className="pts-glass-dark rounded-xl p-5 text-center transition-all hover:border-[#00D9FF]/60">
                      <Icon className="mx-auto h-5 w-5 text-[#35E6FF]" />
                      <p className="mt-2.5 text-sm font-semibold text-white">
                        {integration.name}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </RevealBlock>
        </div>
      </section>

      {/* Chapter 04: Licensing Pricing — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial overflow-x-clip">
        <div className="pts-container">
          <SectionIndexRail
            chapter="04"
            label="Licensing & Investment"
            theme="light"
            rightLabel="Flexible Volume Plans"
          />

          <SectionHeader
            theme="light"
            align="center"
            eyebrow="Licensing Plans"
            title="Transparent Billing"
            editorialAccent="Tiers"
            description="Predictable setup pricing built around invoice volume and integration needs."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "₹1,50,000",
                subtitle: "For growing retail stores & service teams",
                items: [
                  "Up to 1,000 invoices/month",
                  "Core UPI & gateway link integration",
                  "Standard GST & financial exports",
                  "Dedicated email support",
                ],
                featured: false,
              },
              {
                name: "Professional",
                price: "₹3,00,000",
                subtitle: "For mid-market high-volume operations",
                items: [
                  "Up to 10,000 invoices/month",
                  "All domestic & international gateways",
                  "Advanced aging & cohort analytics",
                  "REST API & webhook access",
                  "Priority support SLA",
                ],
                featured: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                subtitle: "For multi-branch & white-label deployments",
                items: [
                  "Unlimited monthly invoices",
                  "Custom ERP / accounting middleware",
                  "Private cloud or on-premise hosting",
                  "24/7 dedicated engineering support",
                ],
                featured: false,
              },
            ].map((tier) => (
              <StaggerItem key={tier.name}>
                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-8 ${
                    tier.featured
                      ? "bg-obsidian-cinema border-[#00D9FF]/70 text-white shadow-[0_24px_64px_rgba(7,21,37,0.34)]"
                      : "border-[#D5DEE8] bg-white text-[#07111F] shadow-[0_12px_32px_rgba(4,10,19,0.04)]"
                  }`}
                >
                {tier.featured && (
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-[2px]" />
                )}
                <div>
                  {tier.featured && (
                    <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#35E6FF]">
                      Recommended · Most Popular
                    </p>
                  )}
                  <h3 className="font-display text-2xl font-bold">{tier.name}</h3>
                  <p
                    className={`mt-2 text-sm ${
                      tier.featured ? "text-[#C7D2DE]/85" : "text-[#475569]"
                    }`}
                  >
                    {tier.subtitle}
                  </p>
                  <div className="mt-5 font-mono text-4xl font-extrabold tabular-nums">
                    {tier.price}
                  </div>
                  <ul className="mt-7 space-y-3 border-t border-current/10 pt-6">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? "text-[#00D9FF]" : "text-[#0077B6]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {tier.price === "Custom" ? (
                  <Link
                    to="/contact?product=Billing%20System"
                    className="pts-btn-primary mt-8 min-h-[44px] w-full bg-[#071525] hover:bg-[#0077B6] hover:text-white"
                  >
                    Contact Sales
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className={`mt-8 min-h-[44px] w-full ${
                      tier.featured
                        ? "pts-btn-cyan"
                        : "pts-btn-primary bg-[#071525] text-white hover:bg-[#0077B6]"
                    }`}
                  >
                    Get Started
                  </button>
                )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <RelatedSolutionsBand
        chapter="05"
        railLabel="Integrated Suite"
        title="Pair Automated Billing With"
        accentTitle="CRM & Operations."
        description="Link invoicing tightly to client follow-ups, multi-branch stock ledgers, and branded stationary."
        theme="dark"
        items={[
          {
            eyebrow: "Back-Office Hub",
            title: "Enterprise Resource Planning",
            description: "Sync invoices automatically with warehouse stock, vendor payables, and monthly accounting.",
            to: "/products/erp",
            ctaLabel: "Explore ERP Suite",
          },
          {
            eyebrow: "Deal Pipelines",
            title: "Customer Relationship Management",
            description: "Trigger quotation creation and invoice schedules the moment a proposal closes.",
            to: "/products/crm",
            ctaLabel: "Explore CRM Suite",
          },
          {
            eyebrow: "Finance Collateral",
            title: "Corporate Branding Suite",
            description: "Pair your live billing templates with matching letterheads and executive identity.",
            to: "/business/branding",
            ctaLabel: "Explore Branding",
          },
        ]}
      />

      <RequestDemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        defaultProduct="Billing & Invoice System (BIS)"
      />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService="Billing & GST Invoicing Setup"
      />
    </Layout>
  );
};

export default Billing;
