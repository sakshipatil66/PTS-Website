import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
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
  Banknote,
  Building2,
  CheckCircle2,
  FileCheck2,
  Landmark,
  ShieldCheck,
  WalletCards,
} from "lucide-react";

const creditFacilities = [
  {
    icon: Banknote,
    title: "Unsecured Business Term Loans",
    description:
      "Fast working capital and expansion loans structured around audited GST returns and banking turnover.",
  },
  {
    icon: WalletCards,
    title: "Working Capital & CC/OD Limits",
    description:
      "Cash credit and overdraft facilities sized to bridge receivables and seasonal supplier cycles.",
  },
  {
    icon: Building2,
    title: "Commercial Property & Lease Loans",
    description:
      "Long-tenure mortgages and Loan Against Property (LAP) facilities for office acquisition and fit-out.",
  },
  {
    icon: Landmark,
    title: "MSME & CGTMSE Advisory",
    description:
      "Guidance on collateral-light government-backed MSME schemes and structured machinery finance.",
  },
];

const checklist = [
  "3-year ITR, balance sheet, and profit & loss audit readiness",
  "GST filing reconciliation and 12-month bank statement summary",
  "Co-applicant KYC, company incorporation charter, and shareholding records",
  "Side-by-side ROI, tenure, and processing-fee comparison across partner banks",
];

const partners = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "IDFC First Bank",
  "IndusInd Bank",
  "Yes Bank",
];

export default function LoanSupport() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Business Loan Support & Credit Advisory | Pawar Technology Services"
        description="Business term loans, working capital CC/OD, LAP advisory, and partner bank coordination by Pawar Technology Services in Pune."
        path="/business/loan-support"
      />

      <SubpageHero
        variant="split"
        eyebrow="Business Credit Desk"
        title="Business Loan"
        accentTitle="Advisory."
        description="Evaluate borrowing eligibility, prepare clean underwriting files, and compare commercial loan offers across leading Indian financial institutions."
        image={MEDIA_PHOTOS.services.loans}
        imageAlt="Business loan advisory and institutional banking coordination"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Loan Support" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Check Eligibility</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/business/real-estate"
              className="pts-btn-secondary-dark"
            >
              Real Estate &amp; Loans
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">8+ Banks</p>
              <p className="text-xs text-[#C7D2DE]">Partner Network</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">MSME</p>
              <p className="text-xs text-[#35E6FF]">Scheme Guidance</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">1:1</p>
              <p className="text-xs text-[#C7D2DE]">File Packaging</p>
            </div>
          </div>
        }
      />

      {/* Credit Facilities — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Capital Advisory"
            theme="light"
            rightLabel="Term · CC/OD · MSME"
          />

          <SectionHeader
            theme="light"
            eyebrow="Financing Instruments"
            title="Structured Capital"
            editorialAccent="Solutions."
            description="Every financing application is prepared to minimize back-and-forth queries during bank credit appraisal."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {creditFacilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <StaggerItem key={facility.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {facility.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {facility.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Underwriting Readiness & Partner Banks — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Sanction Readiness"
            theme="dark"
            rightLabel="Partner Bank Desk"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Underwriting Hygiene"
                title="Clean File"
                editorialAccent="Preparation."
                description="Well-organized financials speed up credit committee sanctioning and protect interest rate negotiation power."
              />

              <div className="space-y-3.5">
                {checklist.map((item) => (
                  <div
                    key={item}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-white"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <StaggerGrid className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {partners.map((partner) => (
                  <StaggerItem key={partner}>
                    <div className="pts-glass-dark flex h-full items-center justify-center px-3 py-3 text-center text-xs font-bold text-white transition hover:border-[#00D9FF]/50">
                      {partner}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </RevealBlock>

            <RevealBlock direction="right" delay={0.08} className="space-y-5 lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.services.loans}
                alt="Financial documentation review and loan advisory"
                aspectClassName="aspect-[16/10] w-full"
                className="rounded-2xl border border-[#1E3A5F]"
                kenBurns
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="pts-glass-dark p-5 transition hover:border-[#00D9FF]/50">
                  <FileCheck2 className="h-5 w-5 text-[#00D9FF]" />
                  <h3 className="mt-3 text-sm font-bold text-white">
                    Pre-Sanction Scrutiny
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#C7D2DE]">
                    Flag ratio or GST mismatches internally before formal bank login.
                  </p>
                </div>
                <div className="pts-glass-dark p-5 transition hover:border-[#00D9FF]/50">
                  <ShieldCheck className="h-5 w-5 text-[#00D9FF]" />
                  <h3 className="mt-3 text-sm font-bold text-white">
                    Confidential Handling
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#C7D2DE]">
                    Controlled financial record sharing strictly with authorized desks.
                  </p>
                </div>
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
            rightLabel="Credit Consultation"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Credit Consultation
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Need Clarity on{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Business Borrowing?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Speak with our Pune finance desk to review turnover eligibility, documentation requirements, and optimal lender options.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Schedule Loan Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Finance Desk
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="04"
        railLabel="Commercial & Advisory"
        title="Explore Related"
        accentTitle="Advisory Services"
        items={[
          {
            eyebrow: "Office & Leasing",
            title: "Real Estate & Office Expansion",
            description: "Pair capital planning with Pune commercial office search and lease negotiation.",
            to: "/business/real-estate",
          },
          {
            eyebrow: "Legal Foundation",
            title: "Company Registration Practice",
            description: "Ensure clean entity incorporation and documentation required by banking desks.",
            to: "/business/company-registration",
          },
          {
            eyebrow: "Financial Systems",
            title: "PTS Billing & ERP",
            description: "Maintain GST-compliant invoicing and clean financial ledgers across your growth stage.",
            to: "/products/billing",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}