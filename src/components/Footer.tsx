import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import {
  PTS_GOOGLE_MAPS_DIRECTIONS_URL,
  PTS_GOOGLE_MAPS_URL,
  PTS_OFFICE_FULL_ADDRESS,
} from "@/lib/location";
import { submitNewsletter } from "@/lib/submissions";
import { isValidEmail } from "@/lib/validation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  RevealBlock,
} from "./common/MotionPrimitives";
const footerLogo = "/image/logo.png";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const companyLinks = [
    { label: "About PTS", to: "/about" },
    { label: "Leadership & Team", to: "/team" },
    { label: "Partners", to: "/partners" },
    { label: "Trusted Clients", to: "/trusted-business-partners" },
    { label: "Technology Stack", to: "/tech-stack" },
    { label: "Case Studies", to: "/case-studies" },
    { label: "Insights & Journal", to: "/blog" },
    { label: "Client Testimonials", to: "/testimonials" },
    { label: "Client Portal", to: "/portal" },
    { label: "Careers", to: "/careers" },
  ];

  const serviceLinks = [
    { label: "Business Consulting", to: "/services" },
    { label: "Company Registration", to: "/business/company-registration" },
    { label: "Branding & Design", to: "/business/branding" },
    { label: "Website Development", to: "/business/website-development" },
    { label: "Software Solutions", to: "/business/software-development" },
    { label: "Digital Marketing", to: "/business/digital-marketing" },
    { label: "Recruitment & Hiring", to: "/business/support-hiring" },
    { label: "Cloud Infrastructure", to: "/it/cloud" },
    { label: "DevOps & CI/CD", to: "/it/devops" },
    { label: "Cybersecurity & QA", to: "/it/cybersecurity" },
  ];

  const productLinks = [
    { label: "CRM Platform", to: "/products/crm" },
    { label: "Enterprise ERP", to: "/products/erp" },
    { label: "Billing & Invoicing (BIS)", to: "/products/billing" },
    { label: "LMS Platform", to: "/products/lms" },
    { label: "All Products & Launchpad", to: "/products" },
    { label: "Client Projects", to: "/projects" },
    { label: "Growth Results", to: "/growth-results" },
  ];

  const industryLinks = [
    { label: "All Industries Hub", to: "/industries" },
    { label: "Real Estate", to: "/business/real-estate" },
    { label: "Healthcare", to: "/business/website-development" },
    { label: "Education", to: "/products/lms" },
    { label: "E-commerce", to: "/products/billing" },
    { label: "Manufacturing", to: "/products/erp" },
    { label: "Finance", to: "/business/company-registration" },
    { label: "Hospitality & Media", to: "/business/digital-marketing" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReplayIntro = () => {
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    window.dispatchEvent(new CustomEvent("pts-replay-intro"));
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribing) return;

    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setSubscribing(true);
    setStatusMessage(null);

    try {
      const result = await submitNewsletter(trimmed, "footer");
      if (result.saved) {
        setEmail("");
        setStatusMessage({
          type: "success",
          text: result.alreadySubscribed
            ? "You are already subscribed to PTS Executive Dispatch."
            : "Subscribed! Thank you for joining PTS updates.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text:
            result.error ||
            "Unable to subscribe right now. Please email Pawartechnologyservices@gmail.com.",
        });
      }
    } catch (err) {
      console.error("Newsletter subscription error:", err);
      setStatusMessage({
        type: "error",
        text: "Unable to subscribe right now. Please email Pawartechnologyservices@gmail.com.",
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="relative overflow-x-clip border-t border-[#14283D] bg-[#040A13] text-[#F7F9FC]">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
      <AmbientCyanField />

      <div className="relative z-10 h-px w-full pts-hairline-cyan opacity-80" />

      <div className="pts-container relative z-10 py-6 lg:py-7">
        {/* Monumental Architectural Header Band */}
        <RevealBlock className="mb-5 grid grid-cols-1 gap-4 border-b border-[#14283D] pb-4 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="pts-eyebrow text-[#00D9FF]">
              Pawar Technology Services · Pune Global Headquarters
            </p>
            <h2 className="pts-section-title mt-1.5 text-[#FFFFFF]">
              Building Tomorrow.{" "}
              <span className="font-editorial italic font-normal text-[#35E6FF]">
                Transforming Business Today.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
            <Link to="/appointment" className="pts-btn-secondary-dark text-xs">
              Book Consultation
            </Link>
            <Link to="/contact" className="pts-btn-cyan group text-xs">
              <span>Initiate Partnership</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </RevealBlock>

        {/* Main Corporate Directory Grid */}
        <RevealBlock delay={0.08} className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.28fr_0.72fr_0.72fr_0.72fr_0.72fr_1.18fr] xl:gap-6">
          {/* Brand & Coordinates Column */}
          <div>
            <img
              src={footerLogo}
              alt="Pawar Technology Services"
              loading="lazy"
              decoding="async"
              className="pts-img-crisp h-[44px] w-[166px] object-contain object-left"
              referrerPolicy="no-referrer"
            />

            <p className="mt-2.5 max-w-[310px] text-xs leading-5 text-[#C7D2DE]">
              Your 360° business and technology partner in Pune — delivering incorporation, branding, custom engineering, CRM/ERP suites, and growth advisory.
            </p>

            <div className="mt-3 space-y-0 border-t border-[#14283D] pt-2.5 text-xs text-[#C7D2DE] sm:space-y-1.5">
              <p className="pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#00D9FF] sm:pb-0">
                18.5196° N · 73.8787° E · Camp, Pune
              </p>
              <p className="leading-4">
                {PTS_OFFICE_FULL_ADDRESS}.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0 pt-0.5 sm:gap-y-1">
                <a
                  href={PTS_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#35E6FF] transition-colors hover:text-[#FFFFFF] hover:underline sm:min-h-0"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>View Map</span>
                </a>
                <a
                  href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#35E6FF] transition-colors hover:text-[#FFFFFF] hover:underline sm:min-h-0"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
              <p>
                <a
                  href="tel:+919096649556"
                  className="inline-flex min-h-[44px] items-center font-mono text-[#FFFFFF] transition-colors hover:text-[#35E6FF] tabular-nums sm:min-h-0"
                >
                  +91 90966 49556
                </a>
              </p>
              <p>
                <a
                  href="mailto:Pawartechnologyservices@gmail.com"
                  className="inline-flex min-h-[44px] items-center break-all text-[#FFFFFF] transition-colors hover:text-[#35E6FF] sm:min-h-0"
                >
                  Pawartechnologyservices@gmail.com
                </a>
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <a
                href="mailto:Pawartechnologyservices@gmail.com"
                aria-label="Email Pawar Technology Services"
                title="Email"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition hover:-translate-y-0.5 hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <Mail className="h-4 w-4" />
              </a>

              <a
                href="tel:+919096649556"
                aria-label="Call Pawar Technology Services"
                title="Phone"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition hover:-translate-y-0.5 hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <Phone className="h-4 w-4" />
              </a>

              <a
                href={PTS_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PTS Pune Office on Google Maps"
                title="Google Maps"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition hover:-translate-y-0.5 hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <MapPin className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/company/pawar-technology-services/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PTS LinkedIn"
                title="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition hover:-translate-y-0.5 hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="https://www.instagram.com/pawartechnologyservices/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PTS Instagram"
                title="Instagram"
                className="grid h-11 w-11 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition hover:-translate-y-0.5 hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services Navigation */}
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-px w-4 bg-[#00D9FF]" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                Services
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-x-3 sm:block sm:space-y-1.5">
              {serviceLinks.map((service) => (
                <Link
                  key={service.label}
                  to={service.to}
                  className="pts-link-underline flex min-h-[44px] w-fit items-center text-[13px] text-[#C7D2DE] transition-colors hover:text-[#FFFFFF] sm:inline-flex sm:min-h-0"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Products Navigation */}
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-px w-4 bg-[#00D9FF]" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                Products
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-x-3 sm:block sm:space-y-1.5">
              {productLinks.map((product) => (
                <Link
                  key={product.label}
                  to={product.to}
                  className="pts-link-underline flex min-h-[44px] w-fit items-center text-[13px] text-[#C7D2DE] transition-colors hover:text-[#FFFFFF] sm:inline-flex sm:min-h-0"
                >
                  {product.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Industries Navigation */}
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-px w-4 bg-[#00D9FF]" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                Industries
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-x-3 sm:block sm:space-y-1.5">
              {industryLinks.map((ind) => (
                <Link
                  key={ind.label}
                  to={ind.to}
                  className="pts-link-underline flex min-h-[44px] w-fit items-center text-[13px] text-[#C7D2DE] transition-colors hover:text-[#FFFFFF] sm:inline-flex sm:min-h-0"
                >
                  {ind.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-px w-4 bg-[#00D9FF]" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                Company
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-x-3 sm:block sm:space-y-1.5">
              {companyLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="pts-link-underline flex min-h-[44px] w-fit items-center text-[13px] text-[#C7D2DE] transition-colors hover:text-[#FFFFFF] sm:inline-flex sm:min-h-0"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter Atelier Card */}
          <div>
            <div className="pts-glass-dark relative overflow-hidden p-4 shadow-[0_22px_54px_rgba(4,10,19,0.75)]">
              <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px opacity-85" />
              <ArchitecturalCorners theme="dark" />
              <div className="flex items-center gap-2.5">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/45 bg-[#040A13]">
                  <Send className="h-3.5 w-3.5 text-[#35E6FF]" />
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                    Executive Dispatch
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                    Quarterly Notes
                  </p>
                </div>
              </div>

              <p className="mt-2 text-xs leading-4 text-[#C7D2DE]">
                Software releases, case notes, and transformation guidance from our Pune studio.
              </p>

              <form onSubmit={handleSubscribe} noValidate className="mt-3">
                <div className="rounded-xl border border-[#1C3452] bg-[#040A13] p-1">
                  <div className="flex flex-col gap-1.5">
                    <Input
                      type="email"
                      aria-label="Email address for PTS newsletter"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="min-h-[44px] sm:h-10 border-0 bg-transparent px-3 text-sm text-[#FFFFFF] shadow-none placeholder:text-[#94A3B8] focus-visible:ring-2 focus-visible:ring-[#35E6FF] sm:text-xs"
                    />

                    <Button
                      type="submit"
                      disabled={subscribing}
                      className="group min-h-[44px] sm:h-10 w-full rounded-lg bg-[#00D9FF] px-4 text-xs font-bold text-[#071525] hover:bg-[#35E6FF] focus-visible:ring-2 focus-visible:ring-[#FFFFFF] whitespace-nowrap"
                    >
                      {subscribing ? "Joining..." : "Subscribe"}
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </form>

              {statusMessage ? (
                <p
                  role={statusMessage.type === "error" ? "alert" : "status"}
                  className={`mt-2 flex items-start gap-1.5 text-xs ${
                    statusMessage.type === "success"
                      ? "text-[#35E6FF]"
                      : "text-red-300"
                  }`}
                >
                  {statusMessage.type === "success" && (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                  )}
                  <span>{statusMessage.text}</span>
                </p>
              ) : (
                <p className="mt-2 text-[11px] leading-4 text-[#94A3B8]">
                  Concise dispatches only. Unsubscribe anytime.
                </p>
              )}
            </div>
          </div>
        </RevealBlock>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-6 border-t border-[#14283D] pb-16 pt-4 md:pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:pr-24 lg:pr-28">
            <div className="text-center text-xs text-[#94A3B8] md:text-left">
              © {new Date().getFullYear()} Pawar Technology Services. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-5">
              <Link
                to="/privacy"
                className="inline-flex min-h-[44px] items-center px-1 text-xs text-[#C7D2DE] transition-colors hover:text-[#35E6FF] sm:min-h-0 sm:px-0"
              >
                Privacy Policy
              </Link>

              <span className="text-[#00D9FF]/60" aria-hidden="true">
                ·
              </span>

              <Link
                to="/terms"
                className="inline-flex min-h-[44px] items-center px-1 text-xs text-[#C7D2DE] transition-colors hover:text-[#35E6FF] sm:min-h-0 sm:px-0"
              >
                Terms &amp; Conditions
              </Link>

              <span className="text-[#00D9FF]/60" aria-hidden="true">
                ·
              </span>

              <Link
                to="/admin"
                className="inline-flex min-h-[44px] items-center px-1 text-xs text-[#C7D2DE] transition-colors hover:text-[#35E6FF] sm:min-h-0 sm:px-0"
              >
                Admin Console
              </Link>

              <button
                type="button"
                onClick={handleReplayIntro}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1C3452] bg-[#071525] px-3.5 py-2 text-xs font-medium text-[#C7D2DE] transition hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
                <span>Replay Intro</span>
              </button>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1C3452] bg-[#071525] px-4 py-2 text-xs font-medium text-[#C7D2DE] transition hover:border-[#00D9FF] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;