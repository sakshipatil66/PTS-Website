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
  Download,
  Globe2,
  Loader2,
  MapPin,
  Navigation,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  PTS_GOOGLE_MAPS_DIRECTIONS_URL,
  PTS_GOOGLE_MAPS_URL,
  PTS_OFFICE_FULL_ADDRESS,
} from "@/lib/location";
import { getWhatsAppUrl } from "./WhatsAppButton";
import {
  bookAppointment,
  buildIcsCalendarInvite,
  fetchAppointmentAvailability,
  formatSlotWithVisitorTimezone,
  type BookedAppointment,
  type ConsultationType,
  type SlotAvailability,
} from "@/lib/appointmentsApi";
import {
  hasMinNameLength,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";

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
  const [datePopoverOpen, setDatePopoverOpen] = useState(false);
  const [time, setTime] = useState<string>("09:30 AM");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [visitorTimezone] = useState<string>(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
    } catch {
      return "Asia/Kolkata";
    }
  });
  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookedAppointment | null>(null);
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
    } else {
      setDatePopoverOpen(false);
    }
  }, [isOpen, defaultService, defaultBudget, defaultMessage]);

  const meetingTypes = ["Video Call", "Phone Call", "In-Person (Pune)"];

  const times = [
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
    "05:30 PM",
    "06:00 PM",
  ];

  const loadAvailability = async (selected: Date) => {
    setLoadingSlots(true);
    try {
      const avail = await fetchAppointmentAvailability(format(selected, "yyyy-MM-dd"));
      setSlots(avail.slots);
      const firstOpen = avail.slots.find((s) => s.available);
      setTime((prev) => {
        const match = avail.slots.find((s) => s.time === prev && s.available);
        return match ? prev : firstOpen?.time || "";
      });
    } catch {
      setSlots(times.map((t) => ({ time: t, available: true })));
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    if (!date) {
      setSlots([]);
      return;
    }
    void loadAvailability(date);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const mapMeetingType = (val: string): ConsultationType => {
    if (val === "Phone Call") return "phone";
    if (val === "In-Person (Pune)") return "in_person";
    return "video";
  };

  const handleDownloadIcs = (booking: BookedAppointment) => {
    const ics = buildIcsCalendarInvite(booking);
    if (!ics) return;
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${booking.bookingRef}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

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
    setDatePopoverOpen(false);
    setTime("09:30 AM");
    setAcceptedTerms(false);
    setSlots([]);
    setConfirmedBooking(null);
    setStep(1);
    setSubmitState("idle");
    setErrorMsg(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (step < 3) {
      nextStep();
      return;
    }

    if (!hasMinNameLength(formData.name, 2)) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      setStep(1);
      return;
    }
    if (!isValidEmail(formData.email)) {
      setErrorMsg("Please enter a valid work email address.");
      setStep(1);
      return;
    }
    if (!isValidPhone(formData.phone, 6)) {
      setErrorMsg("Please provide a valid phone number (at least 6 digits).");
      setStep(1);
      return;
    }
    if (!formData.service || !date || !time) {
      setErrorMsg("Please pick a service, preferred date, and available IST slot in Step 2.");
      setStep(2);
      return;
    }
    if (!acceptedTerms) {
      setErrorMsg("Please accept the Terms of Service & Privacy Policy to confirm.");
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const result = await bookAppointment({
        date: format(date, "yyyy-MM-dd"),
        timeSlot: time,
        visitorTimezone,
        consultationType: mapMeetingType(formData.meetingType),
        service: formData.service || "General Consultation",
        department: formData.department || "General",
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        message: [
          formData.budgetRange ? `Budget: ${formData.budgetRange}` : "",
          formData.attendees && formData.attendees !== "1"
            ? `Attendees: ${formData.attendees}`
            : "",
          formData.message.trim(),
        ]
          .filter(Boolean)
          .join("\n"),
        source: "booking_modal",
      });

      if (result.saved && result.appointment) {
        setConfirmedBooking(result.appointment);
        setSubmitState("saved");
      } else if (result.statusCode === 409 || result.statusCode === 400) {
        const msg =
          result.error ||
          "Please verify your booking details and selected slot.";
        setErrorMsg(msg);
        const lower = msg.toLowerCase();
        const isStep1FieldError =
          !lower.includes("already exists") &&
          (lower.includes("name") ||
            lower.includes("email") ||
            lower.includes("phone"));
        const isSlotOrDateIssue =
          lower.includes("slot") ||
          lower.includes("date") ||
          lower.includes("sunday") ||
          lower.includes("past") ||
          lower.includes("service") ||
          lower.includes("reserved");

        if (isStep1FieldError) {
          setStep(1);
        } else if (isSlotOrDateIssue) {
          setStep(2);
          if (date) void loadAvailability(date);
        } else if (result.statusCode === 409 && date) {
          void loadAvailability(date);
        }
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
      if (!hasMinNameLength(formData.name, 2)) {
        setErrorMsg("Please enter your full name (at least 2 characters).");
        return;
      }
      if (!isValidEmail(formData.email)) {
        setErrorMsg("Please enter a valid work email address.");
        return;
      }
      if (!isValidPhone(formData.phone, 6)) {
        setErrorMsg("Please provide a valid phone number (at least 6 digits).");
        return;
      }
    }
    if (step === 2) {
      if (!formData.service) {
        setErrorMsg("Please choose a service for your consultation.");
        return;
      }
      if (!date) {
        setErrorMsg("Please select a preferred consultation date.");
        return;
      }
      if (!time) {
        setErrorMsg("Please select an available IST time slot.");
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
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setDatePopoverOpen(false);
          onClose();
        }
      }}
    >
      <DialogContent
        onEscapeKeyDown={(e) => {
          if (datePopoverOpen) {
            e.preventDefault();
            setDatePopoverOpen(false);
            return;
          }
          if (document.querySelector('[role="listbox"]')) {
            e.preventDefault();
          }
        }}
        className="max-h-[90svh] overflow-y-auto rounded-2xl border-[#1C3452] bg-[#040A13] p-5 text-[#F7F9FC] shadow-[0_28px_90px_rgba(4,10,19,0.9)] sm:max-w-[540px] sm:p-7"
      >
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
                  Appointment Confirmed{" "}
                  {confirmedBooking?.bookingRef ? `· ${confirmedBooking.bookingRef}` : ""}
                </h3>
                <p className="mb-5 text-sm text-[#94A3B8]">
                  We&apos;ve reserved your slot for{" "}
                  <span className="text-[#F7F9FC]">{formData.email}</span>.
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
                {confirmedBooking?.bookingRef && (
                  <SummaryRow label="Booking Ref" value={confirmedBooking.bookingRef} />
                )}
                <SummaryRow label="Name" value={formData.name} />
                <SummaryRow label="Service" value={formData.service} />
                <SummaryRow
                  label="Date"
                  value={date ? format(date, "PPP") : "-"}
                />
                <SummaryRow
                  label="Time"
                  value={(() => {
                    if (!date || !time) return time;
                    const tz = formatSlotWithVisitorTimezone(
                      format(date, "yyyy-MM-dd"),
                      time,
                      visitorTimezone
                    );
                    return tz.localLabel
                      ? `${tz.istLabel} (${tz.localLabel})`
                      : tz.istLabel;
                  })()}
                />
              </div>
            </div>

            {confirmedBooking && (
              <div className="mb-3 flex w-full flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  onClick={() => handleDownloadIcs(confirmedBooking)}
                  className="flex-1 bg-[#14283D] text-[#35E6FF] hover:bg-[#1C3452]"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Calendar Invite (.ics)
                </Button>
                {confirmedBooking.consultationType === "in_person" && (
                  <a
                    href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] sm:h-10 items-center justify-center gap-2 rounded-md border border-[#35E6FF]/45 bg-[#0B192B] px-3 text-xs font-semibold text-[#35E6FF] transition-colors hover:border-[#35E6FF]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Get Directions</span>
                  </a>
                )}
              </div>
            )}

            <div className="mb-4 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={directMailto}
                className="inline-flex min-h-[44px] sm:h-10 items-center justify-center gap-2 rounded-lg bg-[#3478F6] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#35E6FF] hover:text-[#07111F]"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello PTS, I booked consultation ${
                    confirmedBooking?.bookingRef || ""
                  } for ${formData.service} on ${
                    date ? format(date, "PPP") : ""
                  } at ${time} IST. Name: ${formData.name}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] sm:h-10 items-center justify-center gap-2 rounded-lg border border-[#35E6FF]/45 bg-[#14283D] px-3 text-xs font-semibold text-[#F7F9FC] transition-colors hover:border-[#35E6FF]"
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
          <form
            noValidate
            onSubmit={handleSubmit}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                step < 3 &&
                e.target instanceof HTMLInputElement &&
                e.target.type !== "checkbox"
              ) {
                e.preventDefault();
                nextStep();
              }
            }}
            className="space-y-4"
          >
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
                  type="tel"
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
                    <Popover open={datePopoverOpen} onOpenChange={setDatePopoverOpen} modal>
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
                          onSelect={(selected) => {
                            setDate(selected);
                            if (selected) setDatePopoverOpen(false);
                          }}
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
                    <Label className="flex items-center justify-between gap-2 text-xs text-[#C5D0DC]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#35E6FF]" /> Time (IST)
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#94A3B8]">
                        <Globe2 className="h-3 w-3 text-[#35E6FF]" /> {visitorTimezone}
                      </span>
                    </Label>
                    {loadingSlots ? (
                      <div className="flex h-10 items-center gap-2 rounded-md border border-[#14283D] bg-[#0B192B] px-3 text-xs text-[#94A3B8]">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#35E6FF]" />
                        Checking slots...
                      </div>
                    ) : (
                      <Select value={time} onValueChange={setTime} disabled={!date}>
                        <SelectTrigger className="border-[#14283D] bg-[#0B192B] text-white">
                          <SelectValue placeholder={date ? "Select slot" : "Pick date first"} />
                        </SelectTrigger>
                        <SelectContent className="max-h-60 overflow-y-auto border-[#14283D] bg-[#07111F] text-white">
                          {(slots.length > 0
                            ? slots
                            : times.map((t) => ({ time: t, available: true }))
                          ).map((slot) => (
                            <SelectItem
                              key={slot.time}
                              value={slot.time}
                              disabled={!slot.available}
                              className="focus:bg-[#14283D] focus:text-white disabled:opacity-40"
                            >
                              {slot.time} {!slot.available ? "(Booked)" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                    {date && time && (() => {
                      const tz = formatSlotWithVisitorTimezone(
                        format(date, "yyyy-MM-dd"),
                        time,
                        visitorTimezone
                      );
                      return (
                        <p className="text-[10px] text-[#35E6FF]">
                          {tz.istLabel}
                          {tz.localLabel ? ` · Local: ${tz.localLabel}` : ""}
                        </p>
                      );
                    })()}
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

                {formData.meetingType === "In-Person (Pune)" && (
                  <div
                    data-testid="modal-in-office-location"
                    className="rounded-xl border border-[#1E3A5F] bg-[#0B192B] p-3.5 text-xs text-[#C5D0DC]"
                  >
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#35E6FF]" />
                      <div className="space-y-2">
                        <p className="font-semibold text-[#F7F9FC]">
                          PTS Pune Corporate Office
                        </p>
                        <p className="leading-relaxed text-[#C5D0DC]">
                          {PTS_OFFICE_FULL_ADDRESS}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-0.5">
                          <a
                            href={PTS_GOOGLE_MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#35E6FF] hover:text-white"
                          >
                            <MapPin className="h-3 w-3" />
                            <span>View Map</span>
                          </a>
                          <a
                            href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#35E6FF] hover:text-white"
                          >
                            <Navigation className="h-3 w-3" />
                            <span>Get Directions</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#14283D] bg-[#0B192B] text-[#3478F6]"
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
                  disabled={isSubmitting || !date || !time}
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