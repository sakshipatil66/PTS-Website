import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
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
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { submitLead } from "@/lib/submissions";
import { hasMinNameLength, isValidEmail, isValidPhone } from "@/lib/validation";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileCheck2,
  FileText,
  Landmark,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";

const businessTypes = [
  {
    code: "llp",
    title: "Limited Liability Partnership (LLP)",
    shortTitle: "LLP",
    description:
      "Ideal for professional services firms and multi-partner businesses wanting limited liability with partnership flexibility.",
    image: "/media/photos/about/conference-glass.jpg",
    bestFor: "Professional firms, consulting agencies, multi-partner ventures",
    icon: Scale,
    highlights: [
      "Limited liability protection for partners",
      "Flexible profit and partner governance",
      "Lower annual compliance overhead than Pvt. Ltd.",
    ],
  },
  {
    code: "proprietorship",
    title: "Sole Proprietorship",
    shortTitle: "Proprietorship",
    description:
      "The streamlined structure for individual founders and consultants seeking fast registration and direct operational control.",
    image: "/media/photos/services/business-consulting.jpg",
    bestFor: "Individual consultants, boutique traders, solo founders",
    icon: FileText,
    highlights: [
      "Rapid registration and banking readiness",
      "Complete solo operational control",
      "Minimal statutory compliance complexity",
    ],
  },
  {
    code: "pvt_ltd",
    title: "Private Limited Company",
    shortTitle: "Pvt. Ltd.",
    description:
      "The preferred corporate structure for growth startups needing equity allocation, institutional credibility, and investor readiness.",
    image: "/image/pvt-ltd-registration.png",
    bestFor: "Scalable startups, B2B enterprises, venture-backed teams",
    icon: Landmark,
    highlights: [
      "Separate corporate legal identity",
      "Shareholding and fundraising ready",
      "High enterprise and banking credibility",
    ],
  },
];

const registrationProcess = [
  {
    step: "01",
    title: "Document Collection",
    description:
      "Identity, address, and promoter records gathered cleanly via encrypted checklist.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Name Reservation",
    description:
      "Availability screening and MCA RUN submission for proposed entity names.",
    icon: BadgeCheck,
  },
  {
    step: "03",
    title: "MOA & AOA Drafting",
    description:
      "Preparation of incorporation charters, DSC signatures, and statutory declarations.",
    icon: FileCheck2,
  },
  {
    step: "04",
    title: "Regulatory Filing",
    description:
      "Submission of SPICe+ / FiLLiP forms and PAN/TAN integration with authorities.",
    icon: Building2,
  },
  {
    step: "05",
    title: "Certificate Handover",
    description:
      "Delivery of Certificate of Incorporation, PAN, TAN, and post-setup checklist.",
    icon: ShieldCheck,
  },
];

export default function CompanyRegistration() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    businessType: "",
    businessName: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!hasMinNameLength(trimmedName, 2)) {
      const msg = "Please enter your full name (at least 2 characters).";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }
    if (!isValidPhone(trimmedPhone, 6)) {
      const msg = "Please enter a valid phone number (6 to 15 digits).";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      const msg = "Please enter a valid email address.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }
    if (!formData.businessType) {
      const msg = "Please select your preferred business structure.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);
    try {
      const result = await submitLead({
        type: "contact",
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        company: formData.businessName.trim(),
        service: `Company Registration (${formData.businessType})`,
        message: formData.message.trim(),
        source: "company_registration",
        meta: {
          businessType: formData.businessType,
        },
      });
      if (!result.saved) {
        const msg =
          result.error || "Unable to submit right now. Please call +91 90966 49556.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }
      toast.success(
        "Registration enquiry received. Our Pune incorporation desk will contact you shortly."
      );
      setIsModalOpen(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        businessType: "",
        businessName: "",
        message: "",
      });
    } catch {
      const msg = "Unable to submit right now. Please call +91 90966 49556.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <SeoHead
        title="Company Registration Services | Pawar Technology Services"
        description="Private Limited, LLP, and Sole Proprietorship company registration with full digital documentation support by Pawar Technology Services in Pune."
        path="/business/company-registration"
      />

      <SubpageHero
        variant="split"
        tone="amber"
        eyebrow="Business Incorporation Desk"
        title="Company"
        accentTitle="Registration."
        description="Launch your legal entity with structured guidance—from choosing the right corporate structure to digital filings and certificate handover."
        image={MEDIA_PHOTOS.services.registration}
        imageAlt="Company incorporation and business registration advisory"
        imageCaption="Incorporation Desk · Pvt Ltd, LLP & Proprietorship"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Company Registration" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Start Registration</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#business-types"
              className="pts-btn-secondary-dark"
            >
              Compare Structures
            </a>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">100%</p>
              <p className="text-xs text-[#C7D2DE]">Digital Filing</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">3 Types</p>
              <p className="text-xs text-[#35E6FF]">Pvt Ltd · LLP · Prop</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">5-Step</p>
              <p className="text-xs text-[#C7D2DE]">Guided Handover</p>
            </div>
          </div>
        }
      />

      {/* Entity Comparison — Ivory Editorial */}
      <section
        id="business-types"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Corporate Forms"
            theme="light"
            rightLabel="Pvt Ltd · LLP · Prop"
          />

          <SectionHeader
            theme="light"
            eyebrow="Entity Structures"
            title="Choose the Right"
            editorialAccent="Business Structure."
            description="Compare Indian incorporation options based on liability protection, ownership structure, and long-term funding goals."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {businessTypes.map((type) => {
              const Icon = type.icon;
              const isGraphic = type.image.startsWith("/image/");
              return (
                <StaggerItem key={type.code}>
                  <SpotlightFrame
                    theme="light"
                    className="group pts-surface-light relative flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-[#D5DEE8] bg-[#FAFBFD]">
                      <img
                        src={type.image}
                        alt={type.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                          isGraphic
                            ? "object-contain p-2 group-hover:scale-[1.02]"
                            : "object-cover object-center group-hover:scale-[1.03]"
                        }`}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                          {type.shortTitle}
                        </span>
                      </div>

                      <h3 className="pts-card-title mt-4 text-[#07111F]">
                        {type.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                        {type.description}
                      </p>

                      <div className="mt-5 rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-4">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#0077B6]">
                          Best Suited For
                        </p>
                        <p className="mt-1 text-sm font-medium leading-6 text-[#07111F]">
                          {type.bestFor}
                        </p>
                      </div>

                      <div className="mt-5 flex-1 space-y-2.5">
                        {type.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-[#07111F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            businessType: type.code,
                          }));
                          setIsModalOpen(true);
                        }}
                        className="pts-btn-primary mt-6 min-h-[44px] w-full"
                      >
                        <span>Register {type.shortTitle}</span>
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

      {/* 5-Step Process — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Filing Sequence"
            theme="dark"
            rightLabel="Auditable Filing"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Incorporation Roadmap"
            title="Simple Five-Step"
            editorialAccent="Registration."
            description="Every stage from document verification to final statutory certificate issuance follows a clear, auditable timeline."
          />

          <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
            {registrationProcess.map((step) => {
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

                    <h3 className="pts-card-title mt-5 text-white">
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

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="Incorporation Desk"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Incorporation Support
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Register{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Your Company?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Share your founder details and preferred entity type—our Pune incorporation specialists will prepare your document checklist immediately.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setIsModalOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Start Your Registration</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/business/branding"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Next: Corporate Branding
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        chapter="04"
        railLabel="Post-Incorporation Roadmap"
        title="What Founders Build"
        accentTitle="After Incorporation."
        description="Move cleanly from registration certificates to brand collateral, funding readiness, and business credit."
        theme="dark"
        items={[
          {
            eyebrow: "Visual Identity",
            title: "Corporate Branding Suite",
            description: "Logo marks, official letterheads, GST invoice masters, and company profile decks.",
            to: "/business/branding",
            ctaLabel: "Explore Branding",
          },
          {
            eyebrow: "Capital Access",
            title: "Business Loan Support",
            description: "Documentation and project-report preparation for MSME credit and working capital.",
            to: "/business/loan-support",
            ctaLabel: "Explore Loan Advisory",
          },
          {
            eyebrow: "Founder Launchpad",
            title: "Startup Business Planning",
            description: "3–5 year financial models and go-to-market roadmaps ready for partner & investor review.",
            to: "/products/startup/business-planning",
            ctaLabel: "View Planning Track",
          },
        ]}
      />

      {/* Registration Enquiry Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Start Your Incorporation"
          className="fixed inset-0 z-[250] flex items-center justify-center bg-[#040A13]/85 p-4 backdrop-blur-md"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[620px] overflow-hidden rounded-2xl border border-[#14283D] bg-[#071525] text-white shadow-[0_35px_120px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-85" />
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-xl border border-[#14283D] bg-[#0B1930] text-[#35E6FF] transition hover:border-[#00D9FF] hover:text-white"
              aria-label="Close registration modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="border-b border-[#14283D] px-6 py-5 sm:px-8">
              <p className="pts-eyebrow text-[#00D9FF]">
                Registration Enquiry
              </p>
              <h2 className="pts-subsection-title mt-1 text-white">
                Start Your{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Incorporation
                </span>
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-[#C7D2DE]">
                Submit your entity details and our team will prepare the document checklist.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-h-[75vh] space-y-4 overflow-y-auto p-6 sm:p-8"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200"
                >
                  {errorMsg}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-full-name"
                    className="mb-1.5 block text-xs font-medium text-[#35E6FF]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="reg-full-name"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter full name"
                    className="pts-input-dark"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-phone"
                    className="mb-1.5 block text-xs font-medium text-[#35E6FF]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+91 98XXXXXXXX"
                    className="pts-input-dark"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="mb-1.5 block text-xs font-medium text-[#35E6FF]"
                >
                  Email Address *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="founder@company.com"
                  className="pts-input-dark"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-structure"
                    className="mb-1.5 block text-xs font-medium text-[#35E6FF]"
                  >
                    Business Structure *
                  </label>
                  <select
                    id="reg-structure"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleInputChange}
                    required
                    className="pts-input-dark"
                  >
                    <option value="">Select structure</option>
                    <option value="llp">Limited Liability Partnership (LLP)</option>
                    <option value="proprietorship">Sole Proprietorship</option>
                    <option value="pvt_ltd">Private Limited Company</option>
                    <option value="other">Other / Advisory Needed</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="reg-company-name"
                    className="mb-1.5 block text-xs font-medium text-[#35E6FF]"
                  >
                    Proposed Company Name
                  </label>
                  <input
                    id="reg-company-name"
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    placeholder="e.g. Horizon Labs Pvt Ltd"
                    className="pts-input-dark"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-notes"
                  className="mb-1.5 block text-xs font-medium text-[#35E6FF]"
                >
                  Additional Notes
                </label>
                <textarea
                  id="reg-notes"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Number of directors/partners, GST requirements, or questions..."
                  className="pts-input-dark min-h-[96px] resize-none py-3"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="pts-btn-cyan w-full disabled:opacity-60"
              >
                <span>
                  {isSubmitting ? "Submitting..." : "Submit Registration Request"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}