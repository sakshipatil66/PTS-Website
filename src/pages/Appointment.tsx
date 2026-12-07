import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CalendarIcon,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Globe2,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Target,
  Users,
  Video,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  PTS_GOOGLE_MAPS_DIRECTIONS_URL,
  PTS_GOOGLE_MAPS_EMBED_URL,
  PTS_GOOGLE_MAPS_URL,
  PTS_OFFICE_FULL_ADDRESS,
} from "@/lib/location";
import { getWhatsAppUrl } from "@/components/WhatsAppButton";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/lib/submissions";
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
import { MEDIA_PHOTOS } from "@/data/mediaAssets";

const Appointment = () => {
  const [searchParams] = useSearchParams();
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [consultationType, setConsultationType] = useState<ConsultationType>("video");
  const [visitorTimezone] = useState<string>(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
    } catch {
      return "Asia/Kolkata";
    }
  });
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");
  const [liveSlots, setLiveSlots] = useState<SlotAvailability[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<BookedAppointment | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    department: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: "saved" | "fallback" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const budgetParam = searchParams.get("budget");
    if (!serviceParam && !budgetParam) return;
    setFormData((prev) => ({
      ...prev,
      service: prev.service || serviceParam || "",
      message:
        prev.message ||
        (budgetParam ? `Indicative budget tier: ${budgetParam}.` : ""),
    }));
  }, [searchParams]);

  const services = [
    "Website & App Development",
    "Software Solutions",
    "Company Registration",
    "Corporate Branding",
    "Digital Marketing",
    "Hiring Support",
    "Real Estate & Loan Assistance",
  ];

  const departments = [
    "Sales",
    "Development",
    "Marketing",
    "Business Support",
    "Recruitment",
    "Support",
    "General Inquiry",
  ];

  const consultationModes: Array<{
    id: ConsultationType;
    label: string;
    subtitle: string;
    icon: typeof Video;
  }> = [
    {
      id: "video",
      label: "Online Video Call",
      subtitle: "Google Meet / screen-share discovery",
      icon: Video,
    },
    {
      id: "in_person",
      label: "In-Office (Pune)",
      subtitle: "Boulevard Towers, Camp, Pune",
      icon: Building2,
    },
    {
      id: "phone",
      label: "Phone Strategy Call",
      subtitle: "Direct phone call with specialist",
      icon: Phone,
    },
  ];

  const timeSlots = [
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

  const refreshAvailabilityForDate = async (selectedDateObj: Date) => {
    const isoDate = format(selectedDateObj, "yyyy-MM-dd");
    setAvailabilityLoading(true);
    setAvailabilityError("");
    try {
      const avail = await fetchAppointmentAvailability(isoDate);
      setLiveSlots(avail.slots);
      setSelectedTime((prev) => {
        if (!prev) return "";
        const found = avail.slots.find((s) => s.time === prev);
        return found && !found.available ? "" : prev;
      });
    } catch (err) {
      setAvailabilityError(
        err instanceof Error
          ? err.message
          : "Unable to check live slot availability. Standard IST slots shown."
      );
      setLiveSlots(timeSlots.map((time) => ({ time, available: true })));
    } finally {
      setAvailabilityLoading(false);
    }
  };

  useEffect(() => {
    if (!date) {
      setLiveSlots([]);
      return;
    }
    void refreshAvailabilityForDate(date);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const benefits = [
    {
      title: "Free 30-Minute Consultation",
      description:
        "Discuss your requirement with our team before making any commitment.",
      icon: Clock,
    },
    {
      title: "Expert Guidance",
      description:
        "Get practical recommendations based on your business goal and service need.",
      icon: Users,
    },
    {
      title: "Clear Next Steps",
      description:
        "Understand the recommended approach, timeline, and execution plan.",
      icon: Target,
    },
    {
      title: "No Obligation",
      description:
        "The first consultation is focused on clarity, not pressure.",
      icon: ShieldCheck,
    },
  ];

  const expectationItems = [
    {
      icon: Clock,
      title: "30-Minute Consultation",
      description:
        "A focused discussion about your requirement, current challenges, and expected outcome.",
    },
    {
      icon: Users,
      title: "Relevant Team Expert",
      description:
        "We connect you with the right specialist based on the service pillar you select.",
    },
    {
      icon: Target,
      title: "Recommended Next Step",
      description:
        "You leave with a clearer direction, suggested approach, and follow-up plan.",
    },
  ];

  const faqs = [
    {
      question: "Is the consultation really free?",
      answer:
        "Yes. The initial consultation is free and is intended to understand your requirement and recommend the right next step.",
    },
    {
      question: "Can I book for any PTS service?",
      answer:
        "Yes. The booking form covers every PTS pillar including engineering, software products, marketing, branding, hiring, registration, and expansion support.",
    },
    {
      question: "Can the meeting be online?",
      answer:
        "Yes. Consultations can be conducted remotely via video call or in person at our Boulevard Towers office in Camp, Pune.",
    },
    {
      question: "What happens after I book?",
      answer:
        "Your selected service, preferred date, time, and project brief are reviewed so the appropriate team member confirms with you promptly.",
    },
  ];

  const handleDownloadCalendarInvite = (booking: BookedAppointment) => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const fullName = `${firstName} ${lastName}`.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();

    if (!firstName || !lastName || !hasMinNameLength(fullName, 2)) {
      setSubmitFeedback({
        type: "error",
        text: "Please enter both your first and last name (at least 2 characters).",
      });
      return;
    }
    if (!isValidEmail(email)) {
      setSubmitFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }
    if (!isValidPhone(phone, 6)) {
      setSubmitFeedback({
        type: "error",
        text: "Please provide a valid phone number (at least 6 digits) so our team can reach you.",
      });
      return;
    }
    if (!formData.service) {
      setSubmitFeedback({
        type: "error",
        text: "Please choose a service interest for your consultation.",
      });
      return;
    }
    if (!date || !selectedTime) {
      setSubmitFeedback({
        type: "error",
        text: "Please pick both a preferred date and an available IST time slot.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitFeedback(null);

    const isoDate = format(date, "yyyy-MM-dd");

    try {
      const result = await bookAppointment({
        date: isoDate,
        timeSlot: selectedTime,
        visitorTimezone,
        consultationType,
        service: formData.service,
        department: formData.department || "General Inquiry",
        name: `${firstName} ${lastName}`,
        email,
        phone,
        company: formData.company.trim(),
        message: formData.message.trim(),
        source: "appointment_page",
      });

      if (result.saved && result.appointment) {
        const booking = result.appointment;
        setConfirmedBooking(booking);
        setSubmitFeedback({
          type: "saved",
          text: `Appointment reserved (${booking.bookingRef}) for ${booking.date} at ${booking.timeSlot} IST.`,
        });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          department: "",
          message: "",
        });
        setSelectedTime("");
        await refreshAvailabilityForDate(date);
      } else {
        const isConflict =
          result.statusCode === 409 || result.statusCode === 400;
        if (isConflict && date) {
          void refreshAvailabilityForDate(date);
        }
        setSubmitFeedback({
          type: isConflict ? "error" : "fallback",
          text:
            result.error || "Could not complete online booking right now.",
        });
      }
    } catch (error) {
      setSubmitFeedback({
        type: "fallback",
        text:
          error instanceof Error
            ? error.message
            : "Could not complete online booking right now.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = "pts-input-light mt-2";

  return (
    <Layout>
      <SeoHead
        title="Book a Free Consultation | Pawar Technology Services (PTS)"
        description="Schedule a free 30-minute consultation with Pawar Technology Services in Pune for CRM, ERP, billing software, web development, branding, or business consulting."
        path="/appointment"
      />
      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Free Business Consultation"
          title="Book a Free"
          accentTitle="Consultation."
          description="Tell us what you are building, modernizing, or scaling. We will connect you with the right specialist at PTS and map out the clearest next step."
          image={MEDIA_PHOTOS.about.brightOffice}
          imageAlt="Schedule a strategy session with Pawar Technology Services"
          variant="cinematic"
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Book Consultation" },
          ]}
          actions={
            <>
              <MagneticButton>
                <a href="#book-appointment" className="pts-btn-cyan">
                  <span>Schedule Appointment</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <a href="tel:+919096649556" className="pts-btn-secondary-dark">
                <Phone className="h-4 w-4 text-[#35E6FF]" />
                <span>Talk to Our Team</span>
              </a>
            </>
          }
        />

        {/* Chapter 01: Benefits Strip — Charcoal Atelier */}
        <section className="pts-section-tight bg-charcoal-atelier relative overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Consultation Assurance"
              theme="dark"
              rightLabel="Zero-Obligation Discovery"
            />
            <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <StaggerItem key={benefit.title} className="h-full">
                    <SpotlightFrame
                      theme="dark"
                      className="pts-surface-charcoal h-full p-5"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#040A13] text-[#35E6FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h2 className="pts-card-title mt-4 text-[#F7F9FC]">
                        {benefit.title}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#C5D0DC]">
                        {benefit.description}
                      </p>
                    </SpotlightFrame>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Booking Form + Side Brief — Ivory Editorial */}
        <section
          id="book-appointment"
          className="pts-section bg-ivory-editorial relative scroll-mt-24"
        >
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="Schedule Strategy Session"
              theme="light"
              rightLabel="30-Minute IST Slots"
            />
            <SectionHeader
              eyebrow="Schedule Session"
              title="Choose a Time That"
              editorialAccent="Works for You."
              description="Select the service area, share brief context, and pick your preferred date and IST slot."
              theme="light"
            />

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              {/* Form Card */}
              <RevealBlock direction="left">
              <SpotlightFrame
                theme="light"
                className="rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(7,21,37,0.05)]"
              >
                <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                <div className="p-6 sm:p-8">
                  <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#E6ECF3] pb-5">
                    <div>
                      <p className="pts-eyebrow text-[#0077B6]">
                        Appointment Details
                      </p>
                      <h3 className="pts-subsection-title mt-1 text-[#07111F]">
                        Book Your Consultation
                      </h3>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <CalendarDays className="h-4 w-4" />
                    </span>
                  </div>

                  <form noValidate onSubmit={handleSubmit} className="space-y-4">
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
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="First name"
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
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="Last name"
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
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="you@company.com"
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
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="+91 00000 00000"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="company"
                        className="text-xs font-semibold text-[#07111F]"
                      >
                        Company Name
                      </Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        className={fieldClass}
                        placeholder="Company name (optional)"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label
                          htmlFor="appointment-service"
                          className="text-xs font-semibold text-[#07111F]"
                        >
                          Service Interest *
                        </Label>
                        <Select
                          value={formData.service}
                          onValueChange={(value) =>
                            setFormData({ ...formData, service: value })
                          }
                        >
                          <SelectTrigger
                            id="appointment-service"
                            className="mt-2 h-11 rounded-lg border-[#D5DEE8] bg-white px-3.5 text-sm text-[#07111F] focus:ring-0 focus:ring-offset-0"
                          >
                            <SelectValue placeholder="Select service" />
                          </SelectTrigger>
                          <SelectContent className="border-[#D5DEE8] bg-white text-[#07111F]">
                            {services.map((service) => (
                              <SelectItem
                                key={service}
                                value={service}
                                className="text-xs"
                              >
                                {service}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label
                          htmlFor="appointment-department"
                          className="text-xs font-semibold text-[#07111F]"
                        >
                          Department
                        </Label>
                        <Select
                          value={formData.department}
                          onValueChange={(value) =>
                            setFormData({ ...formData, department: value })
                          }
                        >
                          <SelectTrigger
                            id="appointment-department"
                            className="mt-2 h-11 rounded-lg border-[#D5DEE8] bg-white px-3.5 text-sm text-[#07111F] focus:ring-0 focus:ring-offset-0"
                          >
                            <SelectValue placeholder="Choose department" />
                          </SelectTrigger>
                          <SelectContent className="border-[#D5DEE8] bg-white text-[#07111F]">
                            {departments.map((dept) => (
                              <SelectItem key={dept} value={dept} className="text-xs">
                                {dept}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-[#07111F]">
                        Consultation Mode *
                      </Label>
                      <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                        {consultationModes.map((mode) => {
                          const ModeIcon = mode.icon;
                          const active = consultationType === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setConsultationType(mode.id)}
                              className={cn(
                                "rounded-xl border p-3 text-left transition-all cursor-pointer",
                                active
                                  ? "border-[#071525] bg-[#071525] text-white"
                                  : "border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F] hover:border-[#0077B6]"
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <ModeIcon
                                  className={cn(
                                    "h-4 w-4 shrink-0",
                                    active ? "text-[#35E6FF]" : "text-[#0077B6]"
                                  )}
                                />
                                <span className="text-xs font-bold">{mode.label}</span>
                              </div>
                              <p
                                className={cn(
                                  "mt-1 text-[11px] leading-snug",
                                  active ? "text-[#B5C6D8]" : "text-[#52657D]"
                                )}
                              >
                                {mode.subtitle}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {consultationType === "in_person" && (
                        <div
                          data-testid="in-office-location-panel"
                          className="mt-3 overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#F7F9FC]"
                        >
                          <div className="pts-hairline-cyan h-[2px] w-full" />
                          <div className="p-4 sm:p-5">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="flex items-start gap-3">
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#1E3A5F] bg-[#0B1930] text-[#35E6FF]">
                                  <MapPin className="h-4 w-4" />
                                </span>
                                <div>
                                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                                    Pune Office Location
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-[#E2E8F0]">
                                    {PTS_OFFICE_FULL_ADDRESS}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                <a
                                  href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg bg-[#00D9FF] px-3 py-1.5 text-xs font-bold text-[#040A13] transition-colors hover:bg-[#35E6FF]"
                                >
                                  <Navigation className="h-3.5 w-3.5" />
                                  <span>Get Directions</span>
                                </a>
                                <a
                                  href={PTS_GOOGLE_MAPS_URL}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#0B1930] px-3 py-1.5 text-xs font-semibold text-[#C7D2DE] transition-colors hover:border-[#35E6FF] hover:text-white"
                                >
                                  <span>View Map</span>
                                  <ExternalLink className="h-3 w-3 text-[#35E6FF]" />
                                </a>
                              </div>
                            </div>

                            <div className="mt-4 overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#0B1930]">
                              <iframe
                                src={PTS_GOOGLE_MAPS_EMBED_URL}
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Pawar Technology Services Pune Office - Boulevard Towers, Camp"
                                className="h-[220px] w-full sm:h-[260px]"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-xs font-semibold text-[#07111F]">
                          Preferred Date *
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className={cn(
                                "mt-2 h-11 w-full justify-start rounded-lg border-[#D5DEE8] bg-white px-3.5 text-left text-sm font-normal text-[#07111F] hover:bg-[#FAFBFD]",
                                !date && "text-[#475569]/75"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4 text-[#0077B6]" />
                              {date ? format(date, "PPP") : <span>Pick a Monday–Saturday date</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto border-[#D5DEE8] bg-white p-0">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              disabled={(day) => {
                                const today = new Date();
                                today.setHours(0, 0, 0, 0);
                                return day < today || day.getDay() === 0;
                              }}
                              initialFocus
                              className="bg-white text-[#07111F]"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Label className="text-xs font-semibold text-[#07111F]">
                            Available IST Time Slots *
                          </Label>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#52657D]">
                            <Globe2 className="h-3.5 w-3.5 text-[#0077B6]" />
                            Local TZ: {visitorTimezone}
                          </span>
                        </div>

                        {!date ? (
                          <div className="mt-2 rounded-lg border border-dashed border-[#CBD7E4] bg-[#FAFBFD] p-4 text-xs text-[#52657D]">
                            Select a date first to inspect real-time slot availability.
                          </div>
                        ) : availabilityLoading ? (
                          <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] p-4 text-xs text-[#475569]">
                            <Loader2 className="h-4 w-4 animate-spin text-[#0077B6]" />
                            Checking live availability for {format(date, "PPP")}...
                          </div>
                        ) : (
                          <>
                            {availabilityError && (
                              <p className="mt-1.5 text-[11px] text-amber-700">
                                {availabilityError}
                              </p>
                            )}
                            <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {(liveSlots.length > 0
                                ? liveSlots
                                : timeSlots.map((time) => ({ time, available: true }))
                              ).map((slot) => {
                                const picked = selectedTime === slot.time;
                                return (
                                  <button
                                    key={slot.time}
                                    type="button"
                                    disabled={!slot.available}
                                    onClick={() => setSelectedTime(slot.time)}
                                    className={cn(
                                      "min-h-[44px] rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all text-center",
                                      !slot.available
                                        ? "border-[#E6ECF3] bg-[#F1F5F9] text-[#94A3B8] line-through cursor-not-allowed"
                                        : picked
                                          ? "border-[#071525] bg-[#071525] text-[#35E6FF] cursor-pointer"
                                          : "border-[#D5DEE8] bg-white text-[#07111F] hover:border-[#0077B6] cursor-pointer"
                                    )}
                                  >
                                    <span>{slot.time}</span>
                                    {!slot.available && (
                                      <span className="block text-[9px] font-normal no-underline text-[#94A3B8]">
                                        Booked
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                            {selectedTime && (() => {
                              const tz = formatSlotWithVisitorTimezone(
                                format(date, "yyyy-MM-dd"),
                                selectedTime,
                                visitorTimezone
                              );
                              return (
                                <p className="mt-2 text-[11px] font-medium text-[#0077B6]">
                                  Selected slot: {tz.istLabel}
                                  {tz.localLabel ? ` · Local: ${tz.localLabel}` : ""}
                                </p>
                              );
                            })()}
                          </>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="text-xs font-semibold text-[#07111F]"
                      >
                        Project / Requirement Details
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={4}
                        className="mt-2 resize-none rounded-lg border border-[#D5DEE8] bg-white px-3.5 py-3 text-sm text-[#07111F] shadow-none outline-none placeholder:text-[#475569]/75 focus:border-[#0077B6] focus:ring-0 focus-visible:ring-0"
                        placeholder="Tell us what you would like to discuss..."
                      />
                    </div>

                    {confirmedBooking && (
                      <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950 space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                              Consultation Reserved · Ref {confirmedBooking.bookingRef}
                            </p>
                            <p className="text-sm font-bold mt-0.5">
                              {confirmedBooking.service} ({confirmedBooking.consultationType.replace("_", " ")})
                            </p>
                            <p className="text-xs mt-1 text-emerald-900">
                              {(() => {
                                const tz = formatSlotWithVisitorTimezone(
                                  confirmedBooking.date,
                                  confirmedBooking.timeSlot,
                                  visitorTimezone
                                );
                                return tz.localLabel
                                  ? `${confirmedBooking.date} · ${tz.istLabel} (${tz.localLabel})`
                                  : `${confirmedBooking.date} · ${tz.istLabel}`;
                              })()}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleDownloadCalendarInvite(confirmedBooking)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#071525] px-3 py-1.5 text-xs font-semibold text-[#35E6FF] hover:opacity-95 cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Add to Calendar (.ics)</span>
                          </button>
                          <a
                            href={buildWhatsAppUrl(
                              `Hello PTS Team, I have booked consultation ${confirmedBooking.bookingRef} for ${confirmedBooking.service} on ${confirmedBooking.date} at ${confirmedBooking.timeSlot} IST.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Confirm on WhatsApp</span>
                          </a>
                          {confirmedBooking.consultationType === "in_person" && (
                            <a
                              href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0077B6]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#07111F] hover:border-[#0077B6]"
                            >
                              <Navigation className="h-3.5 w-3.5 text-[#0077B6]" />
                              <span>Get Directions</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {submitFeedback && !confirmedBooking && (
                      <div
                        className={`rounded-xl border p-4 text-xs leading-relaxed ${
                          submitFeedback.type === "saved"
                            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                            : submitFeedback.type === "fallback"
                            ? "border-[#0077B6]/60 bg-[#FAFBFD] text-[#07111F]"
                            : "border-red-300 bg-red-50 text-red-900"
                        }`}
                      >
                        <p>{submitFeedback.text}</p>
                        {submitFeedback.type === "fallback" && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            <a
                              href={buildMailtoUrl(
                                `[PTS Consultation] ${formData.service}`,
                                `Name: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${
                                  date ? format(date, "PPP") : ""
                                }\nTime: ${selectedTime}\n\n${formData.message}`
                              )}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#071525] px-3 py-1.5 font-semibold text-white"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Send via Email</span>
                            </a>
                            <a
                              href={buildWhatsAppUrl(
                                `Hello PTS Team, I want to book a ${formData.service} consultation on ${
                                  date ? format(date, "PPP") : ""
                                } at ${selectedTime}. Name: ${formData.firstName} ${formData.lastName}`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400 bg-emerald-100 px-3 py-1.5 font-semibold text-emerald-950"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Confirm via WhatsApp</span>
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="pts-btn-cyan group w-full justify-center disabled:opacity-50"
                    >
                      <span>
                        {isSubmitting ? "Submitting..." : "Book Appointment"}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    <p className="text-center text-xs text-[#64748B]">
                      Our team reviews your selected service, date, and time before confirming.
                    </p>
                  </form>
                </div>
              </SpotlightFrame>
              </RevealBlock>

              {/* Right Column: Expectations + Direct Contact + Office Hours */}
              <RevealBlock direction="right" className="space-y-5">
                <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    What to Expect
                  </p>
                  <h3 className="pts-card-title mt-1 text-[#07111F]">
                    A Focused First Conversation
                  </h3>
                  <div className="mt-5 space-y-3">
                    {expectationItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="flex gap-3 rounded-xl border border-[#E6ECF3] bg-[#FAFBFD] p-4"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-[#07111F]">
                              {item.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-obsidian-cinema overflow-hidden rounded-2xl border border-[#1E3A5F] text-white">
                  <div className="pts-hairline-cyan h-[2px] w-full" />
                  <div className="p-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                      Need Immediate Assistance?
                    </p>
                    <h3 className="pts-card-title mt-1 text-white">
                      Talk to Us Directly
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#C7D2DE]">
                      For urgent requirements, reach our team directly via WhatsApp, phone, or email.
                    </p>

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      <a
                        href={getWhatsAppUrl(
                          "Hello Pawar Technology Services, I would like to book a consultation."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pts-btn-cyan !min-h-[44px] !px-3 !text-xs justify-center"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href="tel:+919096649556"
                        className="pts-btn-secondary-dark !min-h-[44px] !px-3 !text-xs justify-center"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#35E6FF]" />
                        <span>Call Now</span>
                      </a>
                    </div>

                    <a
                      href="mailto:Pawartechnologyservices@gmail.com"
                      className="pts-btn-secondary-dark mt-2.5 !min-h-[44px] w-full !px-3 !text-xs justify-center"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#35E6FF]" />
                      <span className="truncate">
                        Pawartechnologyservices@gmail.com
                      </span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                        Office Hours
                      </p>
                      <h3 className="pts-card-title mt-1 text-[#07111F]">
                        Indian Standard Time (IST)
                      </h3>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Headphones className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between border-b border-[#E6ECF3] pb-2.5">
                      <span className="text-[#475569]">Monday – Saturday</span>
                      <span className="font-semibold text-[#07111F] tabular-nums">
                        9:30 AM – 6:30 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#475569]">Sunday</span>
                      <span className="text-[#64748B]">Closed</span>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* Chapter 03: FAQs — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-white">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="03"
              label="Consultation Guide"
              theme="dark"
              rightLabel="Frequently Asked Questions"
            />
            <SectionHeader
              eyebrow="Quick Answers"
              title="Frequently Asked"
              editorialAccent="Questions."
              theme="dark"
            />

            <StaggerGrid className="grid gap-4 lg:grid-cols-2">
              {faqs.map((faq, index) => (
                <StaggerItem key={faq.question} className="h-full">
                  <article className="pts-glass-dark h-full rounded-2xl p-6">
                    <p className="font-mono text-xs font-bold text-[#35E6FF] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="pts-card-title mt-2 text-white">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C7D2DE]">
                      {faq.answer}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Appointment;
