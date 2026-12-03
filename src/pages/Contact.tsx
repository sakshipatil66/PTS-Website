import React, { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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
} from "@/components/common/MotionPrimitives";
import ProjectCostEstimator, {
  EstimatorPayload,
} from "@/components/ProjectCostEstimator";
import BusinessROICalculator from "@/components/BusinessROICalculator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";
import { getWhatsAppUrl } from "@/components/WhatsAppButton";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  submitLead,
} from "@/lib/submissions";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";

const PROJECT_TYPE_OPTIONS = [
  "Website & E-Commerce Development",
  "Custom Software / CRM / ERP / Billing",
  "Corporate Branding & Identity",
  "Digital Marketing & SEO",
  "Company Registration & Startup Setup",
  "Cloud, DevOps & Cybersecurity",
  "Recruitment & Hiring Support",
  "Real Estate & Loan Assistance",
  "General / Multi-Service Enquiry",
];

const TIMELINE_OPTIONS = [
  "Flexible / Discovery First",
  "Immediate (2–4 Weeks)",
  "1–3 Months",
  "3–6 Months",
];

const Contact = () => {
  const { hash } = useLocation();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<"enquiry" | "estimator" | "roi">(() => {
    if (hash === "#estimator" || searchParams.get("tab") === "estimator") return "estimator";
    if (hash === "#roi" || searchParams.get("tab") === "roi") return "roi";
    return "enquiry";
  });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    projectType: PROJECT_TYPE_OPTIONS[0],
    budget: "",
    timeline: TIMELINE_OPTIONS[0],
    preferredDate: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    status: "saved" | "fallback";
    name: string;
    email: string;
    projectType: string;
    timeline: string;
    subject: string;
    budget: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const requestedTab =
      hash === "#estimator" || searchParams.get("tab") === "estimator"
        ? "estimator"
        : hash === "#roi" || searchParams.get("tab") === "roi"
          ? "roi"
          : null;
    if (requestedTab) {
      setActiveTab(requestedTab);
      const timer = window.setTimeout(() => {
        document
          .getElementById("contact-hub-tabs")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [hash, searchParams]);

  useEffect(() => {
    const productParam = searchParams.get("product");
    const serviceParam = searchParams.get("service");
    const servicesParam = searchParams.get("services");
    const budgetParam = searchParams.get("budget");
    const timelineParam = searchParams.get("timeline");
    const scopeParam = searchParams.get("scope");
    const topic = productParam || serviceParam || servicesParam;
    if (!topic && !budgetParam && !timelineParam && !scopeParam) return;

    const firstTopic = servicesParam
      ? servicesParam.split(",")[0]?.trim() || topic
      : topic;

    setFormData((prev) => ({
      ...prev,
      projectType:
        servicesParam && servicesParam.includes(",")
          ? "General / Multi-Service Enquiry"
          : firstTopic &&
            PROJECT_TYPE_OPTIONS.some((opt) =>
              opt.toLowerCase().includes(firstTopic.toLowerCase())
            )
          ? PROJECT_TYPE_OPTIONS.find((opt) =>
              opt.toLowerCase().includes(firstTopic.toLowerCase())
            ) || prev.projectType
          : prev.projectType,
      subject:
        prev.subject ||
        (servicesParam
          ? `Multi-Service Scope: ${servicesParam}`
          : topic
          ? `${topic} Enquiry`
          : ""),
      budget: prev.budget || budgetParam || "",
      timeline:
        prev.timeline === TIMELINE_OPTIONS[0] && timelineParam
          ? timelineParam
          : prev.timeline,
      message:
        prev.message ||
        scopeParam ||
        (servicesParam
          ? `Hello PTS team, we would like a scoped proposal bundling: ${servicesParam}.${budgetParam ? ` Indicative budget: ${budgetParam}.` : ""}`
          : topic
          ? `Hello PTS team, we would like to discuss ${topic}${budgetParam ? ` (indicative budget: ${budgetParam})` : ""}.`
          : ""),
    }));
  }, [searchParams]);

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "Pawar Technology Services",
      icon: Linkedin,
      url: "https://in.linkedin.com/company/pawar-technology-services",
    },
    {
      name: "Instagram",
      handle: "@pawartechnologyservices",
      icon: Instagram,
      url: "https://www.instagram.com/pawartechnologyservices/",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleApplyEstimate = (payload: EstimatorPayload) => {
    setFormData((prev) => ({
      ...prev,
      projectType:
        PROJECT_TYPE_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(payload.service.toLowerCase())
        ) || prev.projectType,
      subject: `${payload.service} — Scope Estimate`,
      budget: payload.budgetRange,
      timeline: payload.timeline || prev.timeline,
      message: payload.summary,
    }));
    setActiveTab("enquiry");
    toast.success("Estimate added to your enquiry details.", {
      position: "bottom-center",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!firstName || !lastName) {
      toast.error("Please enter both first and last name.", {
        position: "bottom-center",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      toast.error("Please enter a valid email address.", {
        position: "bottom-center",
      });
      return;
    }

    if (!subject) {
      toast.error("Please specify a subject for your enquiry.", {
        position: "bottom-center",
      });
      return;
    }

    if (!message || message.length < 5) {
      toast.error(
        "Please provide your project details (at least 5 characters).",
        {
          position: "bottom-center",
        }
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const fullName = `${firstName} ${lastName}`;
      const result = await submitLead({
        type: "contact",
        name: fullName,
        email,
        phone,
        company: formData.company.trim(),
        service: `${formData.projectType} — ${subject}`,
        budgetRange: formData.budget.trim() || "To be discussed",
        preferredDate: formData.preferredDate,
        message,
        source: "contact_page",
        meta: {
          projectType: formData.projectType,
          timeline: formData.timeline,
        },
      });

      setSubmittedRecord({
        status: result.saved ? "saved" : "fallback",
        name: fullName,
        email,
        projectType: formData.projectType,
        timeline: formData.timeline,
        subject,
        budget: formData.budget.trim() || "To be discussed",
        message,
      });

      if (result.saved) {
        toast.success("Enquiry received! Our Pune team will respond shortly.", {
          position: "bottom-center",
          duration: 4500,
        });
      } else {
        toast.error(
          result.error ||
            "Please use direct Email or WhatsApp below to reach our team.",
          { position: "bottom-center", duration: 4500 }
        );
      }

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        projectType: PROJECT_TYPE_OPTIONS[0],
        budget: "",
        timeline: TIMELINE_OPTIONS[0],
        preferredDate: "",
        subject: "",
        message: "",
      });
    } catch (error: unknown) {
      console.error("Error submitting contact form:", error);
      toast.error(
        "Failed to process request. Please try again or email Pawartechnologyservices@gmail.com directly.",
        {
          position: "bottom-center",
          duration: 4000,
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = "pts-input-light mt-2";

  return (
    <Layout>
      <SeoHead
        title="Contact Us & Project Scope Estimator | Pawar Technology Services (PTS)"
        description="Contact Pawar Technology Services in Camp, Pune. Submit a project enquiry, estimate indicative budget & timeline, or book a consultation."
        path="/contact"
      />

      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Get In Touch"
          title="Let's Build"
          accentTitle="Something Great."
          description="Ready to transform your business? Tell us what you're building and our team in Pune will help shape the right technology, branding, or growth solution."
          image={MEDIA_PHOTOS.office.contactBriefing}
          imageAlt="Pawar Technology Services Pune office collaboration"
          variant="cinematic"
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
          actions={
            <>
              <MagneticButton>
                <a href="tel:+919096649556" className="pts-btn-cyan">
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">Call +91 90966 49556</span>
                </a>
              </MagneticButton>
              <a
                href="mailto:Pawartechnologyservices@gmail.com"
                className="pts-btn-secondary-dark"
              >
                <Mail className="h-4 w-4 text-[#35E6FF]" />
                <span>Email Our Team</span>
              </a>
            </>
          }
        />

        {/* Chapter 01: Form / Estimator + Direct Channels — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative border-b border-[#D5DEE8]">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Enquiry & Scope Planner"
              theme="light"
              rightLabel="Direct Engineering Desk"
            />
            <SectionHeader
              eyebrow="Start Your Project"
              title="Tell Us About Your"
              editorialAccent="Vision."
              description="Send a structured project brief or use the interactive scope estimator to model indicative ranges before submitting."
              theme="light"
              rightSlot={
                <div
                  id="contact-hub-tabs"
                  role="tablist"
                  aria-label="Contact hub mode"
                  className="flex w-full flex-wrap scroll-mt-28 gap-1 rounded-xl border border-[#D5DEE8] bg-white p-1 shadow-sm sm:inline-flex sm:w-auto"
                >
                  {(
                    [
                      { id: "enquiry", label: "Direct Enquiry", icon: Send },
                      { id: "estimator", label: "Scope Estimator", icon: Calculator },
                      { id: "roi", label: "ROI Calculator", icon: TrendingUp },
                    ] as const
                  ).map((tab) => {
                    const TabIcon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? "text-[#35E6FF]"
                            : "text-[#475569] hover:text-[#07111F]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contactPageModePill"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-[#071525]"
                          />
                        )}
                        <TabIcon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              }
            />

            <AnimatePresence mode="wait">
              {activeTab === "roi" ? (
                <motion.div
                  key="roi-calculator"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="mb-8"
                >
                  <BusinessROICalculator onApplyToEnquiry={handleApplyEstimate} />
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
              {/* Left Column: Enquiry Form OR Interactive Estimator */}
              <RevealBlock direction="left">
                <AnimatePresence mode="wait">
                {activeTab === "estimator" ? (
                  <motion.div
                    key="estimator"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <ProjectCostEstimator
                      variant="light"
                      onApplyToEnquiry={handleApplyEstimate}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="enquiry"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                  <SpotlightFrame
                    theme="light"
                    className="rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(7,21,37,0.05)]"
                  >
                    <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                    <div className="p-6 sm:p-8 lg:p-10">
                      <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-[#E6ECF3] pb-6">
                        <div className="flex items-start gap-4">
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                            <Send className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="pts-eyebrow text-[#0077B6]">
                              Direct Enquiry
                            </p>
                            <h3 className="pts-subsection-title mt-1 text-[#07111F]">
                              Send us a message
                            </h3>
                            <p className="mt-1.5 text-sm text-[#475569]">
                              All submissions are recorded and routed directly to
                              our response desk.
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveTab("estimator")}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] px-3.5 py-2 text-xs font-semibold text-[#07111F] transition hover:border-[#0077B6]"
                        >
                          <Calculator className="h-3.5 w-3.5 text-[#0077B6]" />
                          <span>Calculate Scope</span>
                        </button>
                      </div>

                      {submittedRecord && (
                        <div
                          role="status"
                          className={`mb-6 rounded-xl border p-5 ${
                            submittedRecord.status === "saved"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                              : "border-amber-200 bg-amber-50 text-amber-950"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {submittedRecord.status === "saved" ? (
                              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                            ) : (
                              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                            )}
                            <div className="min-w-0 flex-1">
                              <h4 className="font-display text-base font-bold text-[#07111F]">
                                {submittedRecord.status === "saved"
                                  ? "Enquiry Recorded Successfully"
                                  : "Use Direct Channel Below"}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                                {submittedRecord.status === "saved"
                                  ? `Thank you, ${submittedRecord.name}. Your brief for "${submittedRecord.subject}" is logged and we will reply to ${submittedRecord.email}.`
                                  : "Online storage is temporarily unreachable. Send your prefilled brief instantly via Email or WhatsApp."}
                              </p>
                                <div className="mt-3 flex flex-wrap gap-2.5">
                                  <a
                                    href={buildMailtoUrl(
                                      `[PTS Enquiry] ${submittedRecord.projectType} — ${submittedRecord.subject}`,
                                      `Name: ${submittedRecord.name}\nEmail: ${submittedRecord.email}\nProject Type: ${submittedRecord.projectType}\nExpected Timeline: ${submittedRecord.timeline}\nBudget: ${submittedRecord.budget}\n\n${submittedRecord.message}`
                                    )}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#071525] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0077B6]"
                                  >
                                    <Mail className="h-3.5 w-3.5" />
                                    <span>Copy via Email</span>
                                  </a>
                                  <a
                                    href={buildWhatsAppUrl(
                                      `Hello PTS Team, my name is ${submittedRecord.name} (${submittedRecord.email}). Project Type: ${submittedRecord.projectType} | Timeline: ${submittedRecord.timeline}. Subject: ${submittedRecord.subject} — ${submittedRecord.message}`
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/30 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                    <span>WhatsApp Desk</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                      <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <Label
                              htmlFor="firstName"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              First Name *
                            </Label>
                            <Input
                              id="firstName"
                              type="text"
                              className={fieldClass}
                              placeholder="Enter your first name"
                              value={formData.firstName}
                              onChange={handleInputChange}
                              required
                            />
                          </div>

                          <div>
                            <Label
                              htmlFor="lastName"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Last Name *
                            </Label>
                            <Input
                              id="lastName"
                              type="text"
                              className={fieldClass}
                              placeholder="Enter your last name"
                              value={formData.lastName}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <Label
                              htmlFor="email"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Email Address *
                            </Label>
                            <Input
                              id="email"
                              type="email"
                              className={fieldClass}
                              placeholder="you@company.com"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                            />
                          </div>

                          <div>
                            <Label
                              htmlFor="phone"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Phone Number *
                            </Label>
                            <Input
                              id="phone"
                              type="tel"
                              className={fieldClass}
                              placeholder="+91 90966 49556"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <Label
                              htmlFor="company"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Company Name
                            </Label>
                            <Input
                              id="company"
                              type="text"
                              className={fieldClass}
                              placeholder="Company name (optional)"
                              value={formData.company}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div>
                            <Label
                              htmlFor="budget"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Estimated Budget (INR)
                            </Label>
                            <Input
                              id="budget"
                              type="text"
                              list="pts-budget-tiers"
                              className={fieldClass}
                              placeholder="e.g. ₹50,000 – ₹1,50,000"
                              value={formData.budget}
                              onChange={handleInputChange}
                            />
                            <datalist id="pts-budget-tiers">
                              <option value="Under ₹50,000" />
                              <option value="₹50,000 – ₹1,50,000" />
                              <option value="₹1,50,000 – ₹3,50,000" />
                              <option value="₹3,50,000+" />
                            </datalist>
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <Label
                              htmlFor="projectType"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Project Type *
                            </Label>
                            <select
                              id="projectType"
                              className={fieldClass}
                              value={formData.projectType}
                              onChange={handleInputChange}
                              required
                            >
                              {PROJECT_TYPE_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <Label
                              htmlFor="timeline"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Expected Timeline
                            </Label>
                            <select
                              id="timeline"
                              className={fieldClass}
                              value={formData.timeline}
                              onChange={handleInputChange}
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
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <Label
                              htmlFor="subject"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Subject *
                            </Label>
                            <Input
                              id="subject"
                              type="text"
                              className={fieldClass}
                              placeholder="What can we help you build?"
                              value={formData.subject}
                              onChange={handleInputChange}
                              required
                            />
                          </div>

                          <div>
                            <Label
                              htmlFor="preferredDate"
                              className="text-xs font-semibold text-[#07111F]"
                            >
                              Preferred Consultation Date
                            </Label>
                            <Input
                              id="preferredDate"
                              type="date"
                              className={fieldClass}
                              value={formData.preferredDate}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div>
                          <Label
                            htmlFor="message"
                            className="text-xs font-semibold text-[#07111F]"
                          >
                            Project Details *
                          </Label>
                          <Textarea
                            id="message"
                            className="mt-2 min-h-[135px] w-full resize-none rounded-lg border border-[#D5DEE8] bg-white px-3.5 py-3 text-sm text-[#07111F] shadow-none outline-none transition placeholder:text-[#475569]/75 focus:border-[#0077B6] focus:ring-0 focus-visible:ring-0"
                            placeholder="Share your scope, goals, and timeline..."
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="pts-btn-cyan group w-full justify-center disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <span>
                            {isSubmitting ? "Sending..." : "Send Enquiry"}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </form>
                    </div>
                  </SpotlightFrame>
                  </motion.div>
                )}
                </AnimatePresence>
              </RevealBlock>

              {/* Direct Channels */}
              <RevealBlock direction="right" className="space-y-4">
                <a
                  href={getWhatsAppUrl(
                    "Hello Pawar Technology Services, I would like to enquire about your services."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-6 transition-colors hover:border-[#0077B6]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                      WhatsApp Direct
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#07111F] tabular-nums">
                      +91 90966 49556
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0077B6]">
                      <span>Start WhatsApp conversation</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:Pawartechnologyservices@gmail.com"
                  className="group flex items-start gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-6 transition-colors hover:border-[#0077B6]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                      Email Desk
                    </p>
                    <h3 className="mt-1 break-all font-display text-lg font-bold text-[#07111F] group-hover:text-[#0077B6]">
                      Pawartechnologyservices@gmail.com
                    </h3>
                    <p className="mt-1 text-xs text-[#475569]">
                      Project proposals, RFPs &amp; official correspondence
                    </p>
                  </div>
                </a>

                <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                        Headquarters
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#07111F]">
                        Pune Corporate Office
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        Office No. A1002, Boulevard Towers, Sadhu Vaswani Chowk,
                        Camp, Pune, Maharashtra 411001, India
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                        Business Hours
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#07111F]">
                        Monday – Saturday
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">
                        9:30 AM – 6:30 PM IST · Sunday Closed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-obsidian-cinema overflow-hidden rounded-2xl border border-[#1E3A5F] text-[#F7F9FC]">
                  <div className="pts-hairline-cyan h-[2px] w-full" />
                  <div className="p-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#35E6FF]">
                      Follow PTS
                    </p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {socialLinks.map((social) => {
                        const Icon = social.icon;
                        return (
                          <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 rounded-xl border border-[#14283D] bg-[#0B1930] p-3.5 transition-colors hover:border-[#00D9FF]"
                          >
                            <Icon className="h-4 w-4 text-[#35E6FF]" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white">
                                {social.name}
                              </p>
                              <p className="truncate text-xs text-[#C7D2DE]">
                                {social.handle}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* Chapter 02: Map & Office Section — Charcoal Atelier */}
        <section className="pts-section bg-charcoal-atelier relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="Pune Headquarters"
              theme="dark"
              rightLabel="Camp, Pune 411001"
            />
            <SectionHeader
              eyebrow="Our Location"
              title="Visit Our"
              editorialAccent="Office."
              description="Located at Boulevard Towers in Camp, Pune — easily accessible for client workshops and project kickoffs."
              theme="dark"
              rightSlot={
                <a
                  href="https://maps.app.goo.gl/ZVvNZZYkSjCVRXkq9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pts-btn-secondary-dark"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4 text-[#35E6FF]" />
                </a>
              }
            />

            <RevealBlock>
            <div className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] shadow-[0_24px_64px_rgba(7,21,37,0.2)]">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="relative grid min-h-[400px] lg:grid-cols-[0.4fr_0.6fr]">
                <AmbientCyanField />
                <div className="relative z-10 flex flex-col justify-center border-b border-[#14283D] p-7 text-[#F7F9FC] sm:p-10 lg:border-b-0 lg:border-r">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1930]">
                    <MapPin className="h-5 w-5 text-[#35E6FF]" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Pawar Technology Services
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
                    Office No. A1002, Boulevard Towers, Sadhu Vaswani Chowk,
                    Camp, Pune, Maharashtra 411001, India.
                  </p>

                  <div className="mt-6 space-y-3 border-t border-[#14283D] pt-5 text-xs text-[#C7D2DE]">
                    <a
                      href="tel:+919096649556"
                      className="flex items-center gap-2.5 transition-colors hover:text-[#35E6FF] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#35E6FF]" />
                      +91 90966 49556
                    </a>
                    <a
                      href="mailto:Pawartechnologyservices@gmail.com"
                      className="flex items-center gap-2.5 transition-colors hover:text-[#35E6FF]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#35E6FF]" />
                      Pawartechnologyservices@gmail.com
                    </a>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-3.5 w-3.5 text-[#35E6FF]" />
                      Mon – Sat · 9:30 AM – 6:30 PM IST
                    </div>
                  </div>
                </div>

                <div className="relative min-h-[320px] bg-[#0B1930]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.428778283783!2d73.85608767496005!3d18.51113098259191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1f55b86563b%3A0xe76bf0285653ddd5!2sBoulevard%20Towers%20by%20BramhaCorp!5e0!3m2!1sen!2sin!4v1740000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "320px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Boulevard Towers by BramhaCorp - Pawar Technology Services Office Location"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            </div>
            </RevealBlock>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;