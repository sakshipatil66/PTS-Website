import React, { useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  Handshake,
  Landmark,
  Layers,
  Mail,
  MessageCircle,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  submitLead,
} from "@/lib/submissions";
import {
  hasMinNameLength,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";

const PARTNERSHIP_TRACKS = [
  {
    id: "tech-integration",
    icon: Code2,
    tag: "Technology & Engineering",
    title: "Technology & Integration Partners",
    description:
      "Collaborate with our Pune software architects to integrate custom React portals, REST APIs, Cloud/DevOps pipelines, or PTS CRM, ERP, BIS, and LMS deployments into your client ecosystems.",
    highlights: [
      "Co-engineered web, portal & ERP integrations",
      "Cloud, DevOps & OWASP security QA backing",
      "Shared architectural documentation & SLA tracking",
    ],
  },
  {
    id: "agency-referral",
    icon: Sparkles,
    tag: "Agency & Creative Alliances",
    title: "Agency & Channel Referral Partners",
    description:
      "Design studios, branding houses, and performance marketers can extend full-stack web engineering, custom GST billing, and CRM pipeline setups to their clients without expanding internal headcount.",
    highlights: [
      "White-label or co-branded delivery coordination",
      "Transparent milestone schedules & scoping briefs",
      "Direct technical discovery calls in Camp, Pune or online",
    ],
  },
  {
    id: "startup-advisory",
    icon: Rocket,
    tag: "Ecosystem & Founders",
    title: "Business, CA & Startup Advisors",
    description:
      "Chartered accountants, company secretaries, and startup incubators partnering with PTS for Private Limited / LLP setup prep, corporate identity kits, MVP engineering, and launchpad marketing.",
    highlights: [
      "Company registration & compliance documentation prep",
      "MVP validation sprints & founder pitch decks",
      "Dedicated post-launch product & growth handover",
    ],
  },
  {
    id: "commercial-finance",
    icon: Landmark,
    tag: "Workspace & Credit",
    title: "Commercial Real Estate & Finance Allies",
    description:
      "Co-working operators, commercial property consultants, and banking/NBFC facilitation desks working alongside PTS to help growing teams secure office space and operational software.",
    highlights: [
      "Pune commercial workspace & expansion coordination",
      "Organized business loan underwriting readiness",
      "Unified tech & setup onboarding for new offices",
    ],
  },
];

const PARTNER_BENEFITS = [
  {
    icon: Layers,
    title: "360° Fulfillment Under One Roof",
    description:
      "Cover incorporation, branding, websites, custom CRM/ERP/Billing software, cloud security, and digital growth with a single engineering partner.",
  },
  {
    icon: ShieldCheck,
    title: "Clean NDA & Governance Standards",
    description:
      "Clear scope documentation, role-based portal tracking, IP protection, and transparent milestone sign-offs on every joint engagement.",
  },
  {
    icon: Users,
    title: "Dedicated Pune Delivery Desk",
    description:
      "Direct collaboration with our Camp, Pune founders, project coordinators, and full-stack engineering leads—no middle-layer agency delays.",
  },
  {
    icon: Building2,
    title: "Post-Launch Support & Maintenance",
    description:
      "Ongoing production monitoring, security hardening, and feature iterations so shared clients stay supported long after launch day.",
  },
];

const COLLABORATION_WORKFLOW = [
  {
    step: "01",
    title: "Submit Partner Brief",
    description:
      "Share your organization profile, collaboration model, and client sectors via the form below.",
  },
  {
    step: "02",
    title: "Leadership Alignment Call",
    description:
      "Meet our Pune team online or at Boulevard Towers, Camp to align on capabilities and communication cadences.",
  },
  {
    step: "03",
    title: "NDA & Engagement Charter",
    description:
      "Establish mutual confidentiality, escalation contacts, and scoped referral or co-delivery workflows.",
  },
  {
    step: "04",
    title: "Joint Client Delivery",
    description:
      "Execute projects with shared milestone visibility, clean QA verification, and ongoing technical support.",
  },
];

const TRACK_OPTIONS = [
  "Technology & Integration Partner",
  "Agency & Creative Alliance",
  "Business / CA / Startup Referral",
  "Commercial Real Estate & Finance Ally",
  "Strategic Enterprise Collaboration",
];

type PartnerFieldKey =
  | "fullName"
  | "email"
  | "phone"
  | "organization"
  | "message";

const Partners = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    track: TRACK_OPTIONS[0],
    city: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<PartnerFieldKey, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    status: "saved" | "fallback";
    name: string;
    email: string;
    organization: string;
    track: string;
    message: string;
  } | null>(null);

  const handleFieldChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSelectTrack = (trackLabel: string) => {
    setFormData((prev) => ({ ...prev, track: trackLabel }));
    document
      .getElementById("partner-enquiry")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors: Partial<Record<PartnerFieldKey, string>> = {};
    if (!hasMinNameLength(formData.fullName, 2)) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!isValidEmail(formData.email)) {
      errors.email = "Please enter a valid work email address.";
    }
    if (!isValidPhone(formData.phone, true)) {
      errors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!hasMinNameLength(formData.organization, 2)) {
      errors.organization = "Please enter your company or firm name.";
    }
    if (formData.message.trim().length < 15) {
      errors.message =
        "Please describe your partnership proposal in at least 15 characters.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError("Please fix the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const result = await submitLead({
        type: "contact",
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.organization.trim(),
        service: `Partnership: ${formData.track}`,
        message: [
          `Partnership Track: ${formData.track}`,
          formData.city.trim() ? `City / Region: ${formData.city.trim()}` : "",
          "",
          formData.message.trim(),
        ]
          .filter(Boolean)
          .join("\n"),
        source: "partners_page",
        meta: {
          enquiryKind: "partnership",
          partnershipTrack: formData.track,
          city: formData.city.trim() || "Unspecified",
        },
      });

      const snapshot = {
        status: result.saved ? ("saved" as const) : ("fallback" as const),
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        organization: formData.organization.trim(),
        track: formData.track,
        message: formData.message.trim(),
      };
      setSubmittedRecord(snapshot);

      if (result.saved) {
        toast.success("Partnership enquiry recorded! Our Pune desk will reach out.");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          organization: "",
          track: TRACK_OPTIONS[0],
          city: "",
          message: "",
        });
      } else {
        setSubmitError(
          result.error ||
            "Could not reach the server. Use Email or WhatsApp below to send directly."
        );
      }
    } catch {
      setSubmitError(
        "Unable to submit right now. Please use Email or WhatsApp below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "mt-1.5 min-h-[44px] sm:h-11 rounded-xl border border-[#1E3A5F] bg-[#040A13] px-3.5 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8] focus-visible:border-[#00D9FF] focus-visible:ring-2 focus-visible:ring-[#00D9FF]/40";

  return (
    <Layout>
      <SeoHead
        title="Partners & Strategic Collaborations | Pawar Technology Services (PTS)"
        description="Partner with Pawar Technology Services across technology integration, agency co-delivery, startup advisory, and commercial expansion from Camp, Pune."
        path="/partners"
      />

      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Strategic Collaborations · Pune & Beyond"
          title="Partner With"
          accentTitle="Pawar Technology Services."
          description="Collaborate with our engineering, software product, branding, and business advisory teams to co-deliver reliable digital systems and unlock shared client growth."
          image={MEDIA_PHOTOS.office.contactBriefing}
          imageAlt="Strategic partnership discussion at Pawar Technology Services"
          variant="cinematic"
          tone="cyan"
          highlights={[
            { label: "Collaboration", value: "Tech, Agency & Referral" },
            { label: "Core Platforms", value: "CRM · ERP · BIS · LMS" },
            { label: "Delivery Hub", value: "Camp, Pune" },
          ]}
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Partners" },
          ]}
          actions={
            <>
              <MagneticButton>
                <a href="#partner-enquiry" className="pts-btn-cyan">
                  <span>Submit Partnership Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <Link
                to="/trusted-business-partners"
                className="pts-btn-secondary-dark"
              >
                View Trusted Clients
              </Link>
            </>
          }
        />

        {/* Chapter 01: Partnership Tracks — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8]">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Partnership Opportunities"
              theme="light"
              rightLabel="4 Collaboration Tracks"
            />
            <SectionHeader
              eyebrow="How We Collaborate"
              title="Structured Partnership"
              editorialAccent="Programs."
              description="Whether you are a technology team, creative agency, CA/startup advisor, or commercial facilitator, we structure clear co-delivery and referral tracks."
              theme="light"
            />

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PARTNERSHIP_TRACKS.map((track) => {
                const Icon = track.icon;
                const selectLabel =
                  track.id === "tech-integration"
                    ? TRACK_OPTIONS[0]
                    : track.id === "agency-referral"
                      ? TRACK_OPTIONS[1]
                      : track.id === "startup-advisory"
                        ? TRACK_OPTIONS[2]
                        : TRACK_OPTIONS[3];

                return (
                  <StaggerItem key={track.id}>
                    <SpotlightFrame
                      theme="light"
                      className="flex h-full flex-col justify-between rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-[0_14px_34px_rgba(7,21,37,0.06)] transition hover:border-[#0077B6] sm:p-7"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#D5DEE8] bg-[#071525] text-[#35E6FF]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="rounded-md border border-[#D5DEE8] bg-[#FAFBFD] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                            {track.tag}
                          </span>
                        </div>

                        <h3 className="pts-subsection-title mt-5 text-[#07111F]">
                          {track.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                          {track.description}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-[#E6ECF3] pt-4">
                          {track.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-5 text-[#07111F]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectTrack(selectLabel)}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#071525] bg-[#071525] px-4 py-2.5 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#0077B6] hover:border-[#0077B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] sm:min-h-[40px] sm:w-auto"
                        >
                          <span>Enquire About This Track</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </SpotlightFrame>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Partner Benefits — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-white">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="Partner Advantages"
              theme="dark"
              rightLabel="Engineering · Governance · Support"
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <SectionHeader
                  eyebrow="Why Partner With PTS"
                  title="Built for Reliable"
                  editorialAccent="Co-Delivery."
                  description="We combine full-stack software capabilities, ready-to-deploy business suites, and transparent Pune-based project governance so partners can expand client value confidently."
                  theme="dark"
                />

                <ImageReveal
                  src={MEDIA_PHOTOS.about.ptsTeamGroup}
                  alt="Pawar Technology Services delivery and leadership team in Pune"
                  aspectClassName="aspect-[16/10]"
                  className="mt-6 rounded-2xl border border-[#1E3A5F]"
                />
              </div>

              <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PARTNER_BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <StaggerItem key={benefit.title}>
                      <SpotlightFrame
                        theme="dark"
                        className="pts-glass-dark h-full rounded-2xl p-5 sm:p-6"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="pts-card-title mt-4 text-white">
                          {benefit.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                          {benefit.description}
                        </p>
                      </SpotlightFrame>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>
          </div>
        </section>

        {/* Chapter 03: Collaboration Workflow & Client Proof Bridge — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8]">
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="03"
              label="Onboarding Process"
              theme="light"
              rightLabel="4-Stage Partner Flow"
            />
            <SectionHeader
              eyebrow="Partnership Lifecycle"
              title="From Brief to"
              editorialAccent="Joint Execution."
              description="A straightforward onboarding cadence designed for agencies, technical teams, and business advisors."
              theme="light"
            />

            <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COLLABORATION_WORKFLOW.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-[0_10px_28px_rgba(7,21,37,0.05)]">
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                        Step {item.step}
                      </span>
                      <h3 className="pts-card-title mt-2.5 text-[#07111F]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            {/* Clear cross-navigation to Trusted Clients showcase */}
            <RevealBlock delay={0.08}>
              <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-[0_12px_32px_rgba(7,21,37,0.06)] sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                    Client Directory &amp; Case Proof
                  </p>
                  <h3 className="pts-subsection-title mt-1 text-[#07111F]">
                    Explore Organizations Already Working With PTS
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
                    Browse our 25+ Trusted Clients across jewellery, real estate, education, and enterprise services, or inspect delivered case studies.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/trusted-business-partners"
                    className="pts-btn-secondary-light"
                  >
                    Trusted Clients
                  </Link>
                  <Link to="/case-studies" className="pts-btn-cyan">
                    <span>Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* Chapter 04: Dedicated Partnership Enquiry Form — Obsidian Cinema */}
        <section
          id="partner-enquiry"
          className="pts-section bg-obsidian-cinema relative scroll-mt-24 overflow-x-clip text-white"
        >
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="04"
              label="Partnership Desk"
              theme="dark"
              rightLabel="Direct Pune Review"
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
              <div>
                <p className="pts-eyebrow text-[#00D9FF]">
                  Initiate Collaboration
                </p>
                <h2 className="pts-section-title mt-2.5 text-white">
                  Apply to Partner With{" "}
                  <span className="font-editorial italic font-normal text-[#35E6FF]">
                    PTS.
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#C7D2DE]">
                  Tell us about your practice, the industries you serve, and how you would like to collaborate. Our Camp, Pune leadership desk reviews every partnership brief directly.
                </p>

                <div className="mt-6 space-y-3 rounded-2xl border border-[#1E3A5F] bg-[#071525] p-5">
                  <div className="flex items-start gap-3">
                    <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-[#35E6FF]" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Camp, Pune Headquarters
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-[#C7D2DE]">
                        Office No. A1002, Boulevard Towers, Sadhu Vaswani Chowk, Camp, Pune 411001
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#14283D] pt-3 flex flex-wrap gap-3">
                    <a
                      href="tel:+919096649556"
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-xs font-semibold text-[#35E6FF] hover:underline"
                    >
                      <span>+91 90966 49556</span>
                    </a>
                    <span className="text-[#1E3A5F]">·</span>
                    <a
                      href="mailto:Pawartechnologyservices@gmail.com"
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 break-all text-xs font-semibold text-[#35E6FF] hover:underline"
                    >
                      <span>Pawartechnologyservices@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>

              <SpotlightFrame
                theme="dark"
                className="pts-glass-dark relative overflow-hidden rounded-2xl border border-[#1E3A5F] p-6 sm:p-8"
              >
                <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85" />

                {submittedRecord && (
                  <div
                    role="status"
                    className={`mb-6 rounded-xl border p-4 sm:p-5 ${
                      submittedRecord.status === "saved"
                        ? "border-emerald-400/40 bg-emerald-950/50 text-emerald-100"
                        : "border-amber-400/40 bg-amber-950/50 text-amber-100"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {submittedRecord.status === "saved" ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                      )}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-base font-bold text-white">
                          {submittedRecord.status === "saved"
                            ? "Partnership Enquiry Recorded"
                            : "Use Direct Channel Below"}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-[#C7D2DE]">
                          {submittedRecord.status === "saved"
                            ? `Thank you, ${submittedRecord.name} (${submittedRecord.organization}). Your ${submittedRecord.track} proposal has been logged and we will reply to ${submittedRecord.email}.`
                            : "Unable to record automatically. Send your partnership brief via Email or WhatsApp below."}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <a
                            href={buildMailtoUrl(
                              `[PTS Partnership] ${submittedRecord.track} — ${submittedRecord.organization}`,
                              `Name: ${submittedRecord.name}\nOrganization: ${submittedRecord.organization}\nEmail: ${submittedRecord.email}\nTrack: ${submittedRecord.track}\n\n${submittedRecord.message}`
                            )}
                            className="inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-lg bg-[#00D9FF] px-3.5 py-2 text-xs font-bold text-[#071525] hover:bg-[#35E6FF]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send via Email</span>
                          </a>
                          <a
                            href={buildWhatsAppUrl(
                              `Hello PTS Team, partnership enquiry from ${submittedRecord.name} (${submittedRecord.organization}). Track: ${submittedRecord.track}. ${submittedRecord.message}`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#040A13] px-3.5 py-2 text-xs font-semibold text-[#35E6FF] hover:border-[#00D9FF]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp Desk</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-400/40 bg-rose-950/60 px-4 py-3 text-xs font-medium text-rose-200"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="partner-fullName"
                        className="text-xs font-semibold text-[#E2E8F0]"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="partner-fullName"
                        type="text"
                        placeholder="Your full name"
                        value={formData.fullName}
                        onChange={(e) =>
                          handleFieldChange("fullName", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? "error-partner-fullName" : undefined
                        }
                        required
                        className={fieldClass}
                      />
                      {fieldErrors.fullName && (
                        <p
                          id="error-partner-fullName"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-300"
                        >
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="partner-organization"
                        className="text-xs font-semibold text-[#E2E8F0]"
                      >
                        Organization / Firm *
                      </Label>
                      <Input
                        id="partner-organization"
                        type="text"
                        placeholder="Company, agency, or firm name"
                        value={formData.organization}
                        onChange={(e) =>
                          handleFieldChange("organization", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.organization)}
                        aria-describedby={
                          fieldErrors.organization
                            ? "error-partner-organization"
                            : undefined
                        }
                        required
                        className={fieldClass}
                      />
                      {fieldErrors.organization && (
                        <p
                          id="error-partner-organization"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-300"
                        >
                          {fieldErrors.organization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="partner-email"
                        className="text-xs font-semibold text-[#E2E8F0]"
                      >
                        Work Email *
                      </Label>
                      <Input
                        id="partner-email"
                        type="email"
                        placeholder="partner@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? "error-partner-email" : undefined
                        }
                        required
                        className={fieldClass}
                      />
                      {fieldErrors.email && (
                        <p
                          id="error-partner-email"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-300"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="partner-phone"
                        className="text-xs font-semibold text-[#E2E8F0]"
                      >
                        Phone / WhatsApp *
                      </Label>
                      <Input
                        id="partner-phone"
                        type="tel"
                        placeholder="+91 98XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) =>
                          handleFieldChange("phone", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={
                          fieldErrors.phone ? "error-partner-phone" : undefined
                        }
                        required
                        className={fieldClass}
                      />
                      {fieldErrors.phone && (
                        <p
                          id="error-partner-phone"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-300"
                        >
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="partner-track"
                        className="text-xs font-semibold text-[#E2E8F0]"
                      >
                        Partnership Track *
                      </Label>
                      <select
                        id="partner-track"
                        value={formData.track}
                        onChange={(e) =>
                          handleFieldChange("track", e.target.value)
                        }
                        className={`${fieldClass} w-full`}
                      >
                        {TRACK_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#071525] text-white"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label
                        htmlFor="partner-city"
                        className="text-xs font-semibold text-[#E2E8F0]"
                      >
                        City / Region (Optional)
                      </Label>
                      <Input
                        id="partner-city"
                        type="text"
                        placeholder="e.g., Pune, Mumbai, Bengaluru"
                        value={formData.city}
                        onChange={(e) =>
                          handleFieldChange("city", e.target.value)
                        }
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="partner-message"
                      className="text-xs font-semibold text-[#E2E8F0]"
                    >
                      Collaboration Scope &amp; Proposal *
                    </Label>
                    <Textarea
                      id="partner-message"
                      rows={4}
                      placeholder="Share your target industries, client profile, or how you'd like to collaborate with PTS..."
                      value={formData.message}
                      onChange={(e) =>
                        handleFieldChange("message", e.target.value)
                      }
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? "error-partner-message" : undefined
                      }
                      required
                      className="mt-1.5 min-h-[112px] rounded-xl border border-[#1E3A5F] bg-[#040A13] p-3.5 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8] focus-visible:border-[#00D9FF] focus-visible:ring-2 focus-visible:ring-[#00D9FF]/40"
                    />
                    {fieldErrors.message && (
                      <p
                        id="error-partner-message"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-300"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="pts-btn-cyan w-full justify-center min-h-[44px]"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {isSubmitting
                        ? "Submitting Partnership Brief..."
                        : "Submit Partnership Enquiry"}
                    </span>
                  </button>
                </form>
              </SpotlightFrame>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Partners;
