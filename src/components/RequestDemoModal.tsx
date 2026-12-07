import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, X, Mail, MessageCircle } from "lucide-react";
import { submitLead } from "@/lib/submissions";
import { hasMinNameLength, isValidEmail, isValidPhone } from "@/lib/validation";
import { getWhatsAppUrl } from "@/components/WhatsAppButton";

interface RequestDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

const RequestDemoModal = ({
  isOpen,
  onClose,
  defaultProduct = "",
}: RequestDemoModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product: defaultProduct,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: "saved" | "fallback";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        product: defaultProduct || prev.product,
      }));
      setErrorMsg(null);
      setStatusMessage(null);
    }
  }, [isOpen, defaultProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const selectedProduct = formData.product.trim() || "General Product Demo";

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

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const result = await submitLead({
        type: "demo",
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        company: formData.company.trim(),
        service: selectedProduct,
        message: formData.message.trim(),
        source: "request_demo_modal",
      });

      if (result.saved) {
        setStatusMessage({
          type: "saved",
          text: `Your demo request for ${selectedProduct} has been logged. Our product team will contact ${trimmedEmail} shortly.`,
        });
      } else if (
        result.statusCode &&
        result.statusCode >= 400 &&
        result.statusCode < 500
      ) {
        setErrorMsg(
          result.error || "Please review your demo request details and try again."
        );
      } else {
        setStatusMessage({
          type: "fallback",
          text:
            result.error ||
            "Please forward your demo request via Email or WhatsApp below so our team can schedule it immediately.",
        });
      }
    } catch {
      setErrorMsg(
        "Unable to submit demo request online right now. Please contact Pawartechnologyservices@gmail.com or +91 9096649556."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const directMailto = `mailto:Pawartechnologyservices@gmail.com?subject=${encodeURIComponent(
    `[PTS Demo Request] ${formData.product || "Software Demo"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company}\nProduct: ${formData.product}\n\nRequirements:\n${formData.message}`
  )}`;

  const inputClass =
    "pts-input-dark bg-[#0B192B]";

  return (
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#040A13]/85 p-3 backdrop-blur-md sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-demo-title"
        onClick={onClose}
      >
        <div
          className="relative max-h-[90svh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#1C3452] bg-[#040A13] p-5 text-[#F7F9FC] shadow-[0_24px_80px_rgba(4,10,19,0.9)] sm:p-7"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px" />
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#14283D] pb-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#00D9FF]">
                Product Walkthrough
              </p>
              <h2
                id="request-demo-title"
                className="mt-1 font-display text-xl font-bold text-white"
              >
                Request a Live{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Demo
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-11 w-11 sm:h-10 sm:w-10 place-items-center rounded-lg border border-[#14283D] bg-[#071525] text-[#C7D2DE] transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

        {statusMessage ? (
          <div className="space-y-4 py-2">
            <div
              className={`rounded-xl border p-4 ${
                statusMessage.type === "saved"
                  ? "border-[#35E6FF]/40 bg-[#14283D]/70 text-[#F7F9FC]"
                  : "border-[#C5D0DC]/35 bg-[#0B192B] text-[#F7F9FC]"
              }`}
            >
              <div className="flex items-start gap-3">
                {statusMessage.type === "saved" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#35E6FF]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C5D0DC]" />
                )}
                <p className="text-sm leading-relaxed">{statusMessage.text}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={directMailto}
                className="inline-flex min-h-[44px] sm:h-10 items-center justify-center gap-2 rounded-lg bg-[#3478F6] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello PTS Team, I requested a demo for ${
                    formData.product || "your software"
                  }. Name: ${formData.name}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] sm:h-10 items-center justify-center gap-2 rounded-lg border border-[#35E6FF]/40 bg-[#14283D] px-3 text-xs font-semibold text-[#F7F9FC] transition-colors hover:border-[#35E6FF]"
              >
                <MessageCircle className="h-4 w-4 text-[#35E6FF]" />
                WhatsApp Team
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] sm:h-10 w-full rounded-lg border border-[#14283D] bg-[#0B192B] text-xs font-semibold text-white transition-colors hover:border-[#35E6FF] hover:bg-[#14283D]"
            >
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-red-500/40 bg-red-950/35 px-3.5 py-2.5 text-xs text-red-200"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="demo-name"
                className="mb-1.5 block text-xs font-medium text-[#C5D0DC]"
              >
                Full Name *
              </label>
              <input
                id="demo-name"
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

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-email"
                  className="mb-1.5 block text-xs font-medium text-[#C5D0DC]"
                >
                  Work Email *
                </label>
                <input
                  id="demo-email"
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
              <div>
                <label
                  htmlFor="demo-phone"
                  className="mb-1.5 block text-xs font-medium text-[#C5D0DC]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+91 90966 49556"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-company"
                  className="mb-1.5 block text-xs font-medium text-[#C5D0DC]"
                >
                  Company
                </label>
                <input
                  id="demo-company"
                  type="text"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  placeholder="Company name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="demo-product"
                  className="mb-1.5 block text-xs font-medium text-[#C5D0DC]"
                >
                  Product Interest
                </label>
                <input
                  id="demo-product"
                  type="text"
                  value={formData.product}
                  onChange={(e) =>
                    setFormData({ ...formData, product: e.target.value })
                  }
                  placeholder="CRM, ERP, LMS, BIS"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-message"
                className="mb-1.5 block text-xs font-medium text-[#C5D0DC]"
              >
                Requirements
              </label>
              <textarea
                id="demo-message"
                rows={3}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell us about your team size or workflow requirements..."
                className={inputClass}
              />
            </div>

            <div className="flex gap-3 border-t border-[#14283D] pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="pts-btn-cyan flex-1 text-xs disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="pts-btn-secondary-dark text-xs"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default RequestDemoModal;
