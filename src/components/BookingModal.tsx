import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  CalendarIcon,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  Building2,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { submitLead } from "@/lib/submissions";
import { getWhatsAppUrl } from "./WhatsAppButton";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultBudget?: string;
  defaultMessage?: string;
}

const BookingModal = ({
  isOpen,
  onClose,
  defaultService = "",
  defaultBudget = "",
  defaultMessage = "",
}: BookingModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    department: "",
    budgetRange: defaultBudget,
    message: defaultMessage,
    company: "",
    attendees: "1",
    meetingType: "",
  });
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>("09:00 AM");
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "saved" | "fallback">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const services = [
    "Website & App Development",
    "Software Solutions",
    "Digital Marketing",
    "Corporate Branding",
    "Company Registration",
    "CRM Solutions",
    "ERP Systems",
    "Billing Solutions",
    "Hiring Support",
    "Real Estate & Loan Assistance",
  ];

  const allServices =
    defaultService && !services.includes(defaultService)
      ? [defaultService, ...services]
      : services;

  const departments = [
    "Sales",
    "Development",
    "Marketing",
    "Business Support",
    "Recruitment",
    "Support",
    "Management",
  ];

  const budgetRanges = [
    "Flexible / Discuss on Call",
    "₹20,000 – ₹50,000",
    "₹50,000 – ₹1,20,000",
    "₹1,20,000 – ₹2,50,000",
    "₹2,50,000+",
  ];

  const allBudgetRanges =
    defaultBudget && !budgetRanges.includes(defaultBudget)
      ? [defaultBudget, ...budgetRanges]
      : budgetRanges;

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: defaultService || prev.service,
        budgetRange: defaultBudget || prev.budgetRange,
        message: defaultMessage || prev.message,
      }));
      setErrorMsg(null);
    }
  }, [isOpen, defaultService, defaultBudget, defaultMessage]);

  const meetingTypes = ["Video Call", "Phone Call", "In-Person (Pune)", "Hybrid"];

  const times = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
  ];

  const resetAll = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: defaultService,
      department: "",
      budgetRange: defaultBudget,
      message: defaultMessage,
      company: "",
      attendees: "1",
      meetingType: "",
    });
    setDate(undefined);
    setTime("09:00 AM");
    setStep(1);
    setSubmitState("idle");
    setErrorMsg(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg("Please complete your contact details in Step 1.");
      setStep(1);
      return;
    }
    if (!date) {
      setErrorMsg("Please pick a preferred date in Step 2.");
      setStep(2);
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const formattedDate = `${format(date, "PPP")} at ${time}`;
      const result = await submitLead({
        type: "booking",
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        service: formData.service,
        budgetRange: formData.budgetRange || "Flexible",
        preferredDate: formattedDate,
        message: formData.message.trim(),
        source: "booking_modal",
        meta: {
          department: formData.department || "General",
          meetingType: formData.meetingType || "Video Call",
          attendees: formData.attendees,
        },
      });

      if (result.saved) {
        setSubmitState("saved");
      } else {
        setSubmitState("fallback");
      }
    } catch {
      setSubmitState("fallback");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (
        !formData.name.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) ||
        !formData.phone.trim()
      ) {
        setErrorMsg("Please provide a valid name, email, and phone number.");
        return;
      }
    }
    if (step === 2) {
      if (!formData.service || !date) {
        setErrorMsg("Please select a service and preferred consultation date.");
        return;
      }
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setErrorMsg(null);
    setStep(step - 1);
  };

  const directMailto = `mailto:Pawartechnologyservices@gmail.com?subject=${encodeURIComponent(
    `[PTS Consultation] ${formData.service || "Business Enquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company}\nService: ${formData.service}\nBudget: ${formData.budgetRange || "Flexible"}\nDate: ${
      date ? format(date, "PPP") : "-"
    }\nTime: ${time}\nMeeting Type: ${formData.meetingType}\n\nDetails:\n${formData.message}`
  )}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90svh] overflow-y-auto rounded-2xl border-[#1C3452] bg-[#040A13] p-5 text-[#F7F9FC] shadow-[0_28px_90px_rgba(4,10,19,0.9)] sm:max-w-[540px] sm:p-7">
        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px" />
        <DialogHeader>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF] tabular-nums">
            Step 0{step} / 03 · Discovery Session
          </p>
          <DialogTitle className="font-display text-2xl font-bold text-[#FFFFFF]">
            Schedule Your{" "}
            <span className="font-editorial font-normal italic text-[#35E6FF]">
              Consultation.
            </span>
          </DialogTitle>
          <DialogDescription className="text-sm text-[#94A3B8]">
            {step === 1
              ? "Share your contact details so our team knows how to reach you."
              : step === 2
              ? "Select the practice area, preferred date, and IST time slot."
              : "Review your details and confirm your session."}
          </DialogDescription>
        </DialogHeader>

        {submitState !== "idle" ? (
          <div className="flex flex-col items-center justify-center py-4 text-center">
            {submitState === "saved" ? (
              <>
                <CheckCircle className="mb-3 h-12 w-12 text-[#35E6FF]" />
                <h3 className="mb-1.5 font-display text-xl font-bold text-[#F7F9FC]">
                  Appointment Confirmed
                </h3>
                <p className="mb-5 text-sm text-[#94A3B8]">
                  We&apos;ve logged your consultation request for{" "}
                  <span className="text-[#F7F9FC]">{formData.email}</span>. Our team
                  will reach out prior to your selected slot.
                </p>
              </>
            ) : (
              <>
                <AlertCircle className="mb-3 h-12 w-12 text-[#35E6FF]" />
                <h3 className="mb-1.5 font-display text-xl font-bold text-[#F7F9FC]">
                  Direct Confirmation Recommended
                </h3>
                <p className="mb-5 text-sm text-[#94A3B8]">
                  We could not complete automated saving right now. Send your selected
                  slot directly via Email or WhatsApp to confirm immediately.
                </p>
              </>
            )}

            <div className="mb-5 w-full rounded-xl border border-[#14283D] bg-[#0B192B] p-4 text-left">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                Appointment Summary
              </h4>
              <div className="space-y-1.5 text-sm text-[#C5D0DC]">
                <SummaryRow label="Name" value={formData.name} />
                <SummaryRow label="Service" value={formData.service} />
                <SummaryRow
                  label="Date"
                  value={date ? format(date, "PPP") : "-"}
                />
                <SummaryRow label="Time" value={time} />
              </div>
            </div>

            <div className="mb-4 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={directMailto}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#3478F6] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#35E6FF] hover:text-[#07111F]"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello PTS, I have requested a consultation for ${formData.service} on ${
                    date ? format(date, "PPP") : ""
                  } at ${time}. Name: ${formData.name}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#35E6FF]/45 bg-[#14283D] px-3 text-xs font-semibold text-[#F7F9FC] transition-colors hover:border-[#35E6FF]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Team
              </a>
            </div>

            <Button
              type="button"
              onClick={resetAll}
              variant="outline"
              className="w-full border-[#14283D] bg-[#0B192B] text-white hover:border-[#35E6FF] hover:bg-[#14283D]"
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Linear Electric Cyan Step Progress Rule */}
            <div className="grid grid-cols-3 gap-2" aria-hidden="true">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1 rounded-sm transition-colors ${
                    i <= step ? "bg-[#00D9FF]" : "bg-[#14283D]"
                  }`}
                />
              ))}
            </div>

            {errorMsg && (
              <div className="rounded-lg border border-red-500/40 bg-red-950/35 px-3.5 py-2.5 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <InputField
                  label="Full Name"
                  icon={<User className="h-4 w-4 text-[#35E6FF]" />}
                  value={formData.name}
                  onChange={(val) => setFormData({ ...formData, name: val })}
                  id="booking-name"
                  placeholder="Your full name"
                  required
                />
                <InputField
                  label="Work Email"
                  icon={<Mail className="h-4 w-4 text-[#35E6FF]" />}
                  value={formData.email}
                  onChange={(val) => setFormData({ ...formData, email: val })}
                  id="booking-email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
                <InputField
                  label="Phone / WhatsApp"
                  icon={<Phone className="h-4 w-4 text-[#35E6FF]" />}
                  value={formData.phone}
                  onChange={(val) => setFormData({ ...formData, phone: val })}
                  id="booking-phone"
                  placeholder="+91 90966 49556"
                  required
                />
                <InputField
                  label="Company (Optional)"
                  icon={<Building2 className="h-4 w-4 text-[#35E6FF]" />}
                  value={formData.company}
                  onChange={(val) => setFormData({ ...formData, company: val })}
                  id="booking-company"
                  placeholder="Organization name"
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <Dropdown
                  label="Service"
                  value={formData.service}
                  onChange={(val) => setFormData({ ...formData, service: val })}
                  options={allServices}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Dropdown
                    label="Department"
                    value={formData.department}
                    onChange={(val) =>
                      setFormData({ ...formData, department: val })
                    }
                    options={departments}
                  />
                  <Dropdown
                    label="Budget Range (Optional)"
                    value={formData.budgetRange}
                    onChange={(val) =>
                      setFormData({ ...formData, budgetRange: val })
                    }
                    options={allBudgetRanges}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-xs text-[#C5D0DC]">
                      <CalendarIcon className="h-3.5 w-3.5 text-[#35E6FF]" /> Date
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className={cn(
                            "w-full justify-start border-[#14283D] bg-[#0B192B] text-left font-normal text-white hover:border-[#35E6FF] hover:bg-[#14283D]",
                            !date && "text-[#C5D0DC]"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4 text-[#35E6FF]" />
                          {date ? (
                            format(date, "PPP")
                          ) : (
                            <span>Select date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto border-[#14283D] bg-[#07111F] p-0">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                          className="bg-[#07111F] text-white"
                          disabled={(d) => {
                            const today = new Date();
                            today.setHours(0, 0, 0, 0);
                            return d < today || d.getDay() === 0;
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-xs text-[#C5D0DC]">
                      <Clock className="h-3.5 w-3.5 text-[#35E6FF]" /> Time (IST)
                    </Label>
                    <Select value={time} onValueChange={setTime}>
                      <SelectTrigger className="border-[#14283D] bg-[#0B192B] text-white">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 overflow-y-auto border-[#14283D] bg-[#07111F] text-white">
                        {times.map((t) => (
                          <SelectItem
                            key={t}
                            value={t}
                            className="focus:bg-[#14283D] focus:text-white"
                          >
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Dropdown
                    label="Meeting Type"
                    value={formData.meetingType}
                    onChange={(val) =>
                      setFormData({ ...formData, meetingType: val })
                    }
                    options={meetingTypes}
                  />
                  <Dropdown
                    label="Attendees"
                    value={formData.attendees}
                    onChange={(val) =>
                      setFormData({ ...formData, attendees: val })
                    }
                    options={["1", "2", "3", "4", "5", "6+"]}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="booking-message"
                    className="flex items-center gap-2 text-xs text-[#C5D0DC]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#35E6FF]" />{" "}
                    Project Brief / Agenda
                  </Label>
                  <Textarea
                    id="booking-message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="border-[#14283D] bg-[#0B192B] text-white placeholder:text-[#94A3B8] focus:border-[#35E6FF]"
                    placeholder="Share goals, timeline, or systems you want to discuss..."
                    rows={3}
                  />
                </div>

                <div className="rounded-xl border border-[#14283D] bg-[#0B192B] p-4">
                  <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                    Appointment Summary
                  </h4>
                  <div className="space-y-1.5 text-sm text-[#C5D0DC]">
                    <SummaryRow label="Name" value={formData.name} />
                    <SummaryRow label="Service" value={formData.service} />
                    <SummaryRow
                      label="Budget"
                      value={formData.budgetRange || "Flexible"}
                    />
                    <SummaryRow
                      label="Date"
                      value={date ? format(date, "PPP") : "-"}
                    />
                    <SummaryRow label="Time" value={time} />
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <input
                    id="booking-terms"
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-[#14283D] bg-[#0B192B] text-[#3478F6]"
                    required
                  />
                  <label
                    htmlFor="booking-terms"
                    className="text-xs leading-5 text-[#C5D0DC]"
                  >
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      onClick={onClose}
                      className="text-[#35E6FF] underline hover:text-white"
                    >
                      Terms of Service
                    </Link>{" "}
                    &amp;{" "}
                    <Link
                      to="/privacy"
                      onClick={onClose}
                      className="text-[#35E6FF] underline hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>
              </div>
            )}

            <div className="flex justify-between gap-3 border-t border-[#14283D] pt-4">
              {step > 1 ? (
                <Button
                  onClick={prevStep}
                  type="button"
                  variant="outline"
                  className="border-[#1C3452] bg-[#071525] text-white hover:border-[#00D9FF] hover:bg-[#0B1930]"
                >
                  Back
                </Button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <Button
                  onClick={nextStep}
                  type="button"
                  className="bg-gradient-to-r from-[#35E6FF] to-[#00D9FF] px-5 font-bold text-[#071525] hover:from-[#FFFFFF] hover:to-[#35E6FF]"
                >
                  Continue <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={isSubmitting || !date}
                  className="flex-1 bg-gradient-to-r from-[#35E6FF] to-[#00D9FF] font-bold text-[#071525] hover:from-[#FFFFFF] hover:to-[#35E6FF]"
                >
                  {isSubmitting ? "Submitting..." : "Confirm Appointment"}
                </Button>
              )}
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

interface InputFieldProps {
  label: string;
  icon: React.ReactNode;
  id: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}

const InputField = ({
  label,
  icon,
  id,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
}: InputFieldProps) => (
  <div className="space-y-1.5">
    <Label htmlFor={id} className="flex items-center gap-2 text-xs text-[#C5D0DC]">
      {icon} {label}
    </Label>
    <Input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      className="border-[#14283D] bg-[#0B192B] text-white placeholder:text-[#94A3B8] focus:border-[#35E6FF]"
      placeholder={placeholder}
    />
  </div>
);

interface DropdownProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

const Dropdown = ({ label, value, onChange, options }: DropdownProps) => (
  <div className="space-y-1.5">
    <Label className="text-xs text-[#C5D0DC]">{label}</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="border-[#14283D] bg-[#0B192B] text-white">
        <SelectValue placeholder={`Choose ${label.toLowerCase()}`} />
      </SelectTrigger>
      <SelectContent className="max-h-60 overflow-y-auto border-[#14283D] bg-[#07111F] text-white">
        {options.map((option) => (
          <SelectItem
            key={option}
            value={option}
            className="focus:bg-[#14283D] focus:text-white"
          >
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between gap-4">
    <span className="text-[#94A3B8]">{label}:</span>
    <span className="text-right font-medium text-[#F7F9FC] tabular-nums">{value}</span>
  </div>
);

export default BookingModal;