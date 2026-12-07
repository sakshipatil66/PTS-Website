import { useState, FormEvent } from "react";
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
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { submitLead } from "@/lib/submissions";
import {
  hasMinNameLength,
  isValidEmail,
  isValidOptionalUrl,
} from "@/lib/validation";
import toast from "react-hot-toast";
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  Cloud,
  Code2,
  FileSearch,
  Globe,
  Lock,
  Mail,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Users,
} from "lucide-react";

const securityServices = [
  {
    icon: FileSearch,
    title: "Vulnerability Assessment",
    description:
      "Comprehensive scanning across applications, endpoints, and infrastructure to identify exposures before attackers do.",
  },
  {
    icon: ShieldAlert,
    title: "Penetration Testing",
    description:
      "Manual and simulated attack engagements testing authentication flows, business logic, APIs, and ERP portals.",
  },
  {
    icon: Code2,
    title: "Web & App Security Audit",
    description:
      "Thorough inspection of source code, authorization checks, third-party packages, and production telemetry.",
  },
  {
    icon: Shield,
    title: "Firewall & Edge Hardening",
    description:
      "WAF policy tuning, rate limiting, CORS tightening, and strict network segmentation controls.",
  },
  {
    icon: Lock,
    title: "Data Encryption & Backups",
    description:
      "Transport and at-rest encryption architecture paired with immutable, tested recovery snapshots.",
  },
  {
    icon: Cloud,
    title: "Secure Cloud & VPS Hosting",
    description:
      "AWS, GCP, Firebase, and Linux VPS hardening checklists covering IAM, SSH, and secret isolation.",
  },
  {
    icon: Globe,
    title: "API & Session Integrity",
    description:
      "JWT lifecycle review, CSRF protection, SQLi/XSS sanitization, and role-based permission validation.",
  },
  {
    icon: Activity,
    title: "Ransomware Readiness",
    description:
      "Endpoint isolation playbooks and verified restoration workflows minimizing operational downtime.",
  },
  {
    icon: Users,
    title: "Team Security Training",
    description:
      "Practical phishing awareness and secure coding habits tailored for developers and staff.",
  },
];

const securityCaseStudies = [
  {
    title: "Billing ERP Security Testing",
    client: "PTS Billing",
    scope: "Frontend & backend source code audit, API endpoint rate-limit & key review",
    tools: "OWASP ZAP, Postman",
    findings: "Identified 4 critical gaps including missing API rate limiting and exposed configuration endpoints",
    outcome: "Implemented token-scoped auth, request throttling, and encrypted API transport — security rating improved from C to A+.",
  },
  {
    title: "CRM Platform Security Audit",
    client: "PTS CRM",
    scope: "Session hijacking resistance, login brute-force prevention, XSS/SQLi verification",
    tools: "Burp Suite, OWASP ZAP, Chrome DevTools",
    findings: "Detected 2 XSS sanitization edge cases and 1 unparameterized query path",
    outcome: "Sanitized input pipelines, added request verification & JWT rotation — achieved 90% risk surface reduction.",
  },
];

const securityTools = [
  "OWASP ZAP & Burp Suite",
  "Nmap & Network Diagnostics",
  "Nessus & Nikto Auditing",
  "Wireshark Packet Analysis",
  "TLS 1.3 & Certificate Audits",
  "Linux Hardening Toolchains",
  "2FA, SSO & JWT Verification",
  "Container & CI/CD Scanning",
];

const standards = [
  "OWASP Top 10 Principles",
  "ISO/IEC 27001 Alignment",
  "GDPR Privacy Readiness",
  "NIST Security Framework",
];

export default function Cybersecurity() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    websiteUrl: "",
    serviceType: "Vulnerability Assessment",
  });

  const handleAuditSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedUrl = formData.websiteUrl.trim();

    if (!hasMinNameLength(trimmedName, 2)) {
      const msg = "Please enter your full name (at least 2 characters).";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      const msg = "Please enter a valid work email address.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }
    if (!isValidOptionalUrl(trimmedUrl)) {
      const msg =
        "Please enter a valid website URL starting with http:// or https://.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      const result = await submitLead({
        type: "contact",
        name: trimmedName,
        email: trimmedEmail,
        company: formData.company.trim(),
        service: `Cybersecurity Audit — ${formData.serviceType}`,
        message: trimmedUrl
          ? `Target URL: ${trimmedUrl}`
          : "Security audit request",
        source: "cybersecurity_audit",
        meta: {
          serviceType: formData.serviceType,
          websiteUrl: trimmedUrl,
        },
      });
      if (!result.saved) {
        const msg =
          result.error ||
          "Could not send automatically. Email Pawartechnologyservices@gmail.com.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }
      setSubmitted(true);
      toast.success("Security audit request submitted. Our team will respond shortly.");
      setFormData({
        name: "",
        email: "",
        company: "",
        websiteUrl: "",
        serviceType: "Vulnerability Assessment",
      });
    } catch (error) {
      console.error("Failed to save security audit request:", error);
      const msg =
        "Could not send automatically. Email Pawartechnologyservices@gmail.com.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <SeoHead
        title="Cybersecurity & VAPT Audits | Pawar Technology Services"
        description="Vulnerability assessments, penetration testing, OWASP security audits, and cloud hardening by Pawar Technology Services in Pune."
        path="/it/cybersecurity"
      />

      <SubpageHero
        variant="split"
        tone="cyan"
        eyebrow="IT Security & Compliance"
        title="Protect Critical"
        accentTitle="Systems & Data."
        description="End-to-end cybersecurity assessments, penetration testing, OWASP source audits, and production hardening for web portals, mobile backends, and ERP software."
        image={MEDIA_PHOTOS.services.cybersecurity}
        imageAlt="Cybersecurity operations and system vulnerability monitoring"
        imageCaption="Application Security · VAPT & Cloud Hardening"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Cybersecurity" },
        ]}
        actions={
          <>
            <a
              href="#request-audit"
              className="pts-btn-cyan"
            >
              <span>Request Security Audit</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-secondary-dark"
            >
              Book Advisory Call
            </button>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">OWASP</p>
              <p className="text-xs text-[#C7D2DE]">Top 10 Audited</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">A+</p>
              <p className="text-xs text-[#35E6FF]">Hardening Target</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">NDA</p>
              <p className="text-xs text-[#C7D2DE]">Confidential Scoping</p>
            </div>
          </div>
        }
      />

      {/* Services Grid — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Defense Practice"
            theme="light"
            rightLabel="VAPT & Hardening"
          />

          <SectionHeader
            theme="light"
            eyebrow="Security Capabilities"
            title="Proactive Defense Across"
            editorialAccent="Code & Infrastructure."
            description="Every engagement delivers actionable remediation steps rather than generic automated scanner PDFs."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityServices.map((service) => {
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

      {/* Tooling & Compliance Standards — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Compliance & Tooling"
            theme="dark"
            rightLabel="Standard Frameworks"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Auditing Stack"
            title="Industry Tooling &"
            editorialAccent="Frameworks."
            description="Industry-standard security suites aligned with recognized regulatory baselines."
          />

          <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {securityTools.map((tool, index) => (
              <StaggerItem key={tool}>
                <div className="pts-glass-dark relative h-full p-5 transition hover:border-[#00D9FF]/50">
                  <p className="font-mono text-xs font-bold text-[#00D9FF] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">{tool}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map((cert) => (
              <StaggerItem key={cert}>
                <div className="pts-glass-dark flex h-full items-center gap-3 p-5 transition hover:border-[#00D9FF]/50">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-bold text-white">{cert}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Case Studies — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Audit Casework"
            theme="light"
            rightLabel="Internal & Client Audits"
          />

          <SectionHeader
            theme="light"
            eyebrow="Remediation Records"
            title="Recent Application"
            editorialAccent="Security Audits."
            description="Illustrative findings and hardening results from our internal product and client engagements."
          />

          <StaggerGrid className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {securityCaseStudies.map((study) => (
              <StaggerItem key={study.title}>
                <SpotlightFrame
                  theme="light"
                  className="pts-surface-light relative h-full bg-white p-7 transition hover:-translate-y-1 hover:border-[#0077B6] sm:p-9"
                >
                <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-85" />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                    {study.client}
                  </span>
                  <ShieldCheck className="h-5 w-5 text-[#0077B6]" />
                </div>
                <h3 className="pts-subsection-title mt-3 text-[#07111F]">
                  {study.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-[#E2E8F0] pt-5 text-sm">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#0077B6]">
                      Scope &amp; Tools
                    </dt>
                    <dd className="mt-1 text-[#07111F]">
                      {study.scope} · <span className="font-medium text-[#0077B6]">{study.tools}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#0077B6]">
                      Key Findings
                    </dt>
                    <dd className="mt-1 text-[#475569]">{study.findings}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#0077B6]">
                      Remediation Outcome
                    </dt>
                    <dd className="mt-1 font-medium text-[#07111F]">{study.outcome}</dd>
                  </div>
                </dl>
                </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Audit Request Form — Obsidian Cinema */}
      <section id="request-audit" className="bg-obsidian-cinema pts-section relative scroll-mt-24 overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10 max-w-[1140px]">
          <SectionIndexRail
            chapter="04"
            label="Security Desk"
            theme="dark"
            rightLabel="Confidential NDA Scoping"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RevealBlock direction="left" className="pts-glass-dark relative overflow-hidden p-8 text-white lg:col-span-5">
              <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-85" />
              <div className="flex items-center gap-2.5 text-[#00D9FF]">
                <Terminal className="h-5 w-5" />
                <span className="pts-eyebrow">
                  Security Desk
                </span>
              </div>
              <h2 className="pts-subsection-title mt-4 text-white">
                Request a Production{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Security Audit
                </span>
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#C7D2DE]">
                Share your application URL and assessment goals. Our Pune security team conducts an initial scoping review under strict NDA terms.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#14283D] pt-6 text-sm">
                <a
                  href="mailto:Pawartechnologyservices@gmail.com"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-3 text-white transition hover:text-[#35E6FF]"
                >
                  <Mail className="h-4 w-4 text-[#00D9FF]" />
                  <span>Pawartechnologyservices@gmail.com</span>
                </a>
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#35E6FF] hover:underline"
                >
                  <span>Browse Audited Security Case Entries</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="pts-surface-light relative bg-white p-8 lg:col-span-7">
              <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#071525] text-[#35E6FF]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="pts-subsection-title mt-4 text-[#07111F]">
                    Audit Request Received
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#475569]">
                    Our security engineering desk has logged your inquiry and will reply with a scoping checklist within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="pts-btn-primary mt-6"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuditSubmit} noValidate className="space-y-5">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                    >
                      {errorMsg}
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sec-audit-name"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="sec-audit-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="pts-input-light"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sec-audit-email"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="sec-audit-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="pts-input-light"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sec-audit-company"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Company
                      </label>
                      <input
                        id="sec-audit-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company name"
                        className="pts-input-light"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sec-audit-url"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Target Website / Portal URL
                      </label>
                      <input
                        id="sec-audit-url"
                        type="url"
                        value={formData.websiteUrl}
                        onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                        placeholder="https://example.com"
                        className="pts-input-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sec-audit-scope"
                      className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                    >
                      Assessment Scope
                    </label>
                    <select
                      id="sec-audit-scope"
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="pts-input-light"
                    >
                      <option>Vulnerability Assessment</option>
                      <option>Penetration Testing</option>
                      <option>Web &amp; App Security Audit</option>
                      <option>Firewall &amp; Cloud Hardening</option>
                      <option>Full Compliance Review</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="pts-btn-cyan w-full disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? "Submitting Request..." : "Submit Security Audit Request"}</span>
                  </button>
                </form>
              )}
            </RevealBlock>
          </div>
        </div>
      </section>

      <RelatedSolutionsBand
        chapter="05"
        railLabel="Connected Infrastructure"
        title="Adjacent Engineering &"
        accentTitle="Cloud Practices."
        description="Pair application security audits with hardened cloud environments and automated release governance."
        theme="light"
        items={[
          {
            eyebrow: "Infrastructure",
            title: "Cloud Migration & Hardening",
            description: "Private VPCs, encrypted storage, IAM policies, and disaster recovery planning.",
            to: "/it/cloud",
            ctaLabel: "Explore Cloud Services",
          },
          {
            eyebrow: "Release Safety",
            title: "DevOps & CI/CD Pipelines",
            description: "Automated dependency checks, container isolation, and zero-downtime deployment controls.",
            to: "/it/devops",
            ctaLabel: "Explore DevOps",
          },
          {
            eyebrow: "Platform Audits",
            title: "Custom Software & ERP",
            description: "Review how PTS hardens enterprise CRM, ERP, and Billing APIs from day one.",
            to: "/business/software-development",
            ctaLabel: "View Software Practice",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}