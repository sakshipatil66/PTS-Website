import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Linkedin,
  Instagram,
  ArrowUpRight,
  Calculator,
  FileText,
  Navigation,
} from "lucide-react";
import {
  PTS_GOOGLE_MAPS_DIRECTIONS_URL,
  PTS_GOOGLE_MAPS_URL,
  PTS_OFFICE_FULL_ADDRESS,
} from "@/lib/location";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  submitLead,
} from "@/lib/submissions";
import {
  handleTablistKeyDown,
  hasMinNameLength,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";
import { getWhatsAppUrl } from "@/components/WhatsAppButton";
import ProjectCostEstimator, {
  EstimatorPayload,
} from "@/components/ProjectCostEstimator";
import CinematicVideoBackdrop from "@/components/common/CinematicVideoBackdrop";
import { HERO_VIDEO, MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArchitecturalCorners,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";

const SERVICE_OPTIONS = [
  "Website Development",
  "Software Development",
  "UI/UX Design",
  "Digital Marketing",
  "Branding Solutions",
  "Company Registration",
  "Hiring Support",
  "Technology Consulting",
  "CRM / ERP / Billing Product",
  "Real Estate & Loan Support",
];

const BUDGET_OPTIONS = [
  "Flexible / Discuss on Call",
  "₹20,000 – ₹50,000",
  "₹50,000 – ₹1,20,000",
  "₹1,20,000 – ₹2,50,000",
  "₹2,50,000+",
];

const TIMELINE_OPTIONS = [
  "Flexible / Discovery First",
  "Immediate (2–4 Weeks)",
  "1–3 Months",
  "3–6 Months",
];

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState<"enquiry" | "estimator">("enquiry");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Website Development",
    budgetRange: "Flexible / Discuss on Call",
    timeline: TIMELINE_OPTIONS[0],
    preferredDate: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "saved" | "fallback">(
    "idle"
  );

  const handleApplyEstimator = (payload: EstimatorPayload) => {
    setFormData((prev) => ({
      ...prev,
      service: SERVICE_OPTIONS.includes(payload.service)
        ? payload.service
        : prev.service,
      budgetRange: payload.budgetRange,
      timeline: payload.timeline || prev.timeline,
      message: payload.summary,
    }));
    setSubmitState("idle");
    setActiveTab("enquiry");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();

    if (!hasMinNameLength(trimmedName, 2)) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedPhone && !isValidPhone(trimmedPhone, 6)) {
      setErrorMsg("Please enter a valid phone number (6 to 15 digits).");
      return;
    }
    if (trimmedMessage.length < 2) {
      setErrorMsg("Please share brief details about your project.");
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
        company: formData.company.trim(),
        service: formData.service,
        budgetRange: formData.budgetRange,
        preferredDate: formData.preferredDate,
        message: trimmedMessage,
        source: "homepage_contact_section",
        meta: {
          timeline: formData.timeline,
        },
      });

      if (result.saved) {
        setSubmitState("saved");
      } else if (
        result.statusCode &&
        result.statusCode >= 400 &&
        result.statusCode < 500
      ) {
        setErrorMsg(
          result.error || "Please review your enquiry details and try again."
        );
      } else {
        setSubmitState("fallback");
      }
    } catch (err) {
      console.error("Failed to submit contact form:", err);
      setSubmitState("fallback");
    } finally {
      setIsSubmitting(false);
    }
  };

  const directMailto = buildMailtoUrl(
    `[PTS Enquiry] ${formData.service}`,
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company}\nService: ${formData.service}\nExpected Timeline: ${formData.timeline}\nBudget Range: ${formData.budgetRange}\nPreferred Date: ${formData.preferredDate || "Flexible"}\n\nProject Details:\n${formData.message}`
  );

  const inputClass = "pts-input-light py-1.5 text-xs sm:text-sm";

  return (
    <section
      id="contact-section"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="09B"
          label="Executive Desk & Brief"
          theme="light"
          rightLabel="Camp, Pune · IST Consultation"
        />

        <SectionHeader
          eyebrow="Start a Conversation"
          title="Let's Build"
          editorialAccent="Together."
          description="Share your requirements directly or configure an indicative project scope with our Pune engineering and business team."
          theme="light"
          rightSlot={
            <div
              role="tablist"
              aria-label="Contact workflow mode"
              onKeyDown={handleTablistKeyDown}
              className="inline-flex w-fit rounded-xl border border-[#D5DEE8] bg-[#FFFFFF] p-1 shadow-sm"
            >
              {[
                { id: "enquiry" as const, label: "Project Enquiry", icon: FileText },
                { id: "estimator" as const, label: "Scope Estimator", icon: Calculator },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                      active
                        ? "text-[#35E6FF]"
                        : "text-[#475569] hover:text-[#07111F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="homeContactModePill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#040A13]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <TabIcon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left: Verified Pune Office & Direct Channels */}
          <RevealBlock
            direction="left"
            className="flex flex-col justify-between gap-3.5 lg:col-span-5"
          >
            <div className="pts-glass-dark pts-stage-shell relative flex-1 space-y-2.5 overflow-hidden p-4 text-[#F7F9FC] sm:p-5">
              <ArchitecturalCorners theme="dark" />
              <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />

              <CinematicVideoBackdrop
                desktopSrc={HERO_VIDEO.desktopSrc}
                mobileSrc={HERO_VIDEO.mobileSrc}
                poster={MEDIA_PHOTOS.office.ctaTower}
                posterAlt="Boulevard Towers Pune corporate advisory desk"
                overlayStyle="linear-gradient(155deg, rgba(4,10,19,0.90) 0%, rgba(7,17,31,0.85) 55%, rgba(11,25,43,0.80) 100%)"
              />
              <div className="relative z-10 flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]/90 text-[#00D9FF]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="pts-card-title text-[#F7F9FC]">
                    Pune Headquarters
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#C5D0DC]">
                    {PTS_OFFICE_FULL_ADDRESS}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 sm:mt-2">
                    <a
                      href={PTS_GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1 text-xs font-semibold text-[#35E6FF] transition-colors hover:text-[#FFFFFF] hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>View Map</span>
                    </a>
                    <a
                      href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1 text-xs font-semibold text-[#35E6FF] transition-colors hover:text-[#FFFFFF] hover:underline"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex items-start gap-3 border-t border-[#14283D] pt-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]/90 text-[#00D9FF]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="pts-card-title text-[#F7F9FC]">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href="tel:+919096649556"
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center font-mono text-xs text-[#35E6FF] transition-colors hover:text-[#00D9FF] sm:text-sm tabular-nums"
                  >
                    +91 9096649556
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex items-start gap-3 border-t border-[#14283D] pt-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]/90 text-[#00D9FF]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="pts-card-title text-[#F7F9FC]">
                    Email
                  </h3>
                  <a
                    href="mailto:Pawartechnologyservices@gmail.com"
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center break-all text-xs text-[#C5D0DC] transition-colors hover:text-[#35E6FF] sm:text-sm"
                  >
                    Pawartechnologyservices@gmail.com
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex items-start gap-3 border-t border-[#14283D] pt-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]/90 text-[#00D9FF]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="pts-card-title text-[#F7F9FC]">
                    Working Hours
                  </h3>
                  <p className="text-xs text-[#C5D0DC] sm:text-sm">
                    Mon – Sat: 9:30 AM – 6:30 PM IST
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Official Links */}
            <div className="pts-surface-light flex flex-wrap items-center justify-between gap-2.5 p-3.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0077B6]">
                Official Channels
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.linkedin.com/company/pawar-technology-services/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PTS LinkedIn"
                  className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] px-3 py-1.5 text-xs font-semibold text-[#07111F] transition-colors hover:border-[#0077B6] hover:text-[#0077B6]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#3478F6]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 text-[#0077B6]" />
                </a>
                <a
                  href="https://www.instagram.com/pawartechnologyservices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PTS Instagram"
                  className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] px-3 py-1.5 text-xs font-semibold text-[#07111F] transition-colors hover:border-[#0077B6] hover:text-[#0077B6]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#3478F6]" />
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3 w-3 text-[#0077B6]" />
                </a>
              </div>
            </div>
          </RevealBlock>

          {/* Right: Interactive Enquiry Form OR Scope Estimator */}
          <RevealBlock
            direction="right"
            delay={0.08}
            className="pts-surface-light relative overflow-hidden p-4 sm:p-5 lg:col-span-7"
          >
            <ArchitecturalCorners theme="light" />
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-[2px]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab === "estimator" ? "estimator" : submitState}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === "estimator" ? (
                  <ProjectCostEstimator
                    variant="light"
                    onApplyToEnquiry={handleApplyEstimator}
                  />
                ) : submitState !== "idle" ? (
              <div className="space-y-4 py-4">
                <div
                  className={`rounded-lg border p-4 ${
                    submitState === "saved"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "border-amber-200 bg-amber-50 text-amber-950"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submitState === "saved" ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    )}
                    <div>
                      <h3 className="pts-card-title mb-1 text-[#07111F]">
                        {submitState === "saved"
                          ? "Enquiry Received"
                          : "Send Directly to Our Team"}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {submitState === "saved"
                          ? `Thank you, ${formData.name}. Your ${formData.service} enquiry has been recorded and our team will contact you at ${formData.email}.`
                          : "Live online database storage is currently unavailable. Use Email or WhatsApp below with your details pre-filled."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a href={directMailto} className="pts-btn-primary text-xs">
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello PTS Team, my name is ${formData.name} (${formData.email}). I am enquiring about ${formData.service} (${formData.budgetRange}): ${formData.message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pts-btn-secondary-light text-xs"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitState("idle");
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      service: "Website Development",
                      budgetRange: "Flexible / Discuss on Call",
                      timeline: TIMELINE_OPTIONS[0],
                      preferredDate: "",
                      message: "",
                    });
                  }}
                  className="pts-btn-secondary-light text-xs"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-2.5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="home-contact-name"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your full name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-contact-email"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="home-contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="home-contact-phone"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="home-contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 90966 49556"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-contact-company"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="home-contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Company name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="home-contact-service"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="home-contact-service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className={inputClass}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-budget"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Indicative Budget
                    </label>
                    <select
                      id="home-contact-budget"
                      value={formData.budgetRange}
                      onChange={(e) =>
                        setFormData({ ...formData, budgetRange: e.target.value })
                      }
                      className={inputClass}
                    >
                      {!BUDGET_OPTIONS.includes(formData.budgetRange) && (
                        <option value={formData.budgetRange}>
                          {formData.budgetRange}
                        </option>
                      )}
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-timeline"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Expected Timeline
                    </label>
                    <select
                      id="home-contact-timeline"
                      value={formData.timeline}
                      onChange={(e) =>
                        setFormData({ ...formData, timeline: e.target.value })
                      }
                      className={inputClass}
                    >
                      {!TIMELINE_OPTIONS.includes(formData.timeline) && (
                        <option value={formData.timeline}>
                          {formData.timeline}
                        </option>
                      )}
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-date"
                      className="mb-1 block text-xs font-semibold text-[#07111F]"
                    >
                      Preferred Date (Optional)
                    </label>
                    <input
                      id="home-contact-date"
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          preferredDate: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="home-contact-message"
                    className="mb-1 block text-xs font-semibold text-[#07111F]"
                  >
                    Project Requirements *
                  </label>
                  <textarea
                    id="home-contact-message"
                    rows={2}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your website, software, product, or business requirement..."
                    className={inputClass}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="pts-btn-cyan text-xs disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {isSubmitting ? "Submitting..." : "Send Project Enquiry"}
                    </span>
                  </button>

                  <a
                    href={getWhatsAppUrl(
                      "Hello Pawar Technology Services, I would like to discuss a business or technology project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pts-btn-secondary-light text-xs"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#0077B6]" />
                    <span>Quick WhatsApp</span>
                  </a>
                </div>
              </form>
                )}
              </motion.div>
            </AnimatePresence>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
