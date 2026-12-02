export type ConsultationType = "video" | "in_person" | "phone";

export interface SlotAvailability {
  time: string;
  available: boolean;
}

export interface AvailabilityResponse {
  ok: boolean;
  date: string;
  timezone: string;
  isPast: boolean;
  isSunday: boolean;
  slots: SlotAvailability[];
}

export interface BookedAppointment {
  id: string;
  bookingRef: string;
  date: string;
  timeSlot: string;
  timezone: string;
  visitorTimezone: string;
  consultationType: ConsultationType;
  service: string;
  department: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  status: "pending" | "confirmed" | "completed" | "cancelled" | "rescheduled";
  createdAt: string;
}

export async function fetchAppointmentAvailability(
  date: string
): Promise<AvailabilityResponse> {
  const res = await fetch(
    `/api/appointments/availability?date=${encodeURIComponent(date)}`
  );
  const data = (await res.json().catch(() => ({}))) as AvailabilityResponse & {
    error?: string;
  };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Unable to fetch slot availability.");
  }
  return data;
}

export async function bookAppointment(payload: {
  date: string;
  timeSlot: string;
  consultationType: ConsultationType;
  visitorTimezone: string;
  service: string;
  department?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  message?: string;
  source?: string;
}): Promise<{
  saved: boolean;
  statusCode: number;
  appointment?: BookedAppointment;
  error?: string;
}> {
  try {
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      appointment?: BookedAppointment;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        saved: false,
        statusCode: res.status,
        error: data.error || "Unable to confirm booking right now.",
      };
    }
    return {
      saved: true,
      statusCode: res.status,
      appointment: data.appointment,
    };
  } catch {
    return {
      saved: false,
      statusCode: 0,
      error: "Network unavailable. Use WhatsApp or Email below to confirm.",
    };
  }
}

export function formatSlotWithVisitorTimezone(
  dateStr: string,
  timeSlot: string,
  visitorTimezone: string
): { istLabel: string; localLabel: string | null } {
  const istLabel = `${timeSlot} IST`;
  if (!dateStr || !timeSlot || !visitorTimezone || visitorTimezone === "Asia/Kolkata") {
    return { istLabel, localLabel: null };
  }
  const match = timeSlot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return { istLabel, localLabel: null };

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return { istLabel, localLabel: null };

  // IST is UTC+05:30 -> UTC ms = UTC(y,m-1,d,hours,minutes) - 330 min
  const utcMs = Date.UTC(y, m - 1, d, hours, minutes) - 330 * 60 * 1000;
  try {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: visitorTimezone,
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZoneName: "short",
    }).format(new Date(utcMs));
    return { istLabel, localLabel: formatted };
  } catch {
    return { istLabel, localLabel: null };
  }
}

export function buildIcsCalendarInvite(appointment: {
  bookingRef: string;
  date: string;
  timeSlot: string;
  service: string;
  consultationType: ConsultationType;
  name: string;
}): string | null {
  const match = appointment.timeSlot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  const [y, m, d] = appointment.date.split("-").map(Number);
  if (!y || !m || !d) return null;

  const startUtc = new Date(Date.UTC(y, m - 1, d, hours, minutes) - 330 * 60 * 1000);
  const endUtc = new Date(startUtc.getTime() + 30 * 60 * 1000);
  const toIcsStamp = (dt: Date) =>
    dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const modeLabel =
    appointment.consultationType === "in_person"
      ? "Office No. A1002, Boulevard Towers, Camp, Pune 411001"
      : appointment.consultationType === "phone"
      ? "Phone Strategy Call (+91 90966 49556)"
      : "Online Video Consultation (PTS Desk)";

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pawar Technology Services//Consultation Booking//EN",
    "BEGIN:VEVENT",
    `UID:${appointment.bookingRef}@pawartechnologyservices.com`,
    `DTSTAMP:${toIcsStamp(new Date())}`,
    `DTSTART:${toIcsStamp(startUtc)}`,
    `DTEND:${toIcsStamp(endUtc)}`,
    `SUMMARY:PTS Consultation — ${appointment.service} (${appointment.bookingRef})`,
    `DESCRIPTION:30-minute consultation booked by ${appointment.name}. Reference: ${appointment.bookingRef}.`,
    `LOCATION:${modeLabel}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
