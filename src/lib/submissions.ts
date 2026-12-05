import { database, ref, push } from "@/lib/firebase";

export type LeadSubmissionType =
  | "contact"
  | "demo"
  | "booking"
  | "appointment"
  | "solution_finder"
  | "roi_calculator"
  | "product_configurator"
  | "readiness_assessment"
  | "career";

export interface LeadSubmissionPayload {
  type: LeadSubmissionType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budgetRange?: string;
  preferredDate?: string;
  message?: string;
  source?: string;
  meta?: Record<string, string | number | boolean>;
}

export interface SubmissionResult {
  saved: boolean;
  backend: "api" | "firebase" | "error";
  statusCode?: number;
  id?: string;
  alreadySubscribed?: boolean;
  error?: string;
}

export const PTS_CONTACT_EMAIL = "Pawartechnologyservices@gmail.com";
export const PTS_WHATSAPP_NUMBER = "919096649556";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PTS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${PTS_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function mirrorLeadToFirebase(
  payload: LeadSubmissionPayload,
  createdAt: string
): Promise<boolean> {
  if (!database) return false;
  const firebasePathMap: Record<LeadSubmissionType, string> = {
    contact: "contact_inquiries",
    demo: "demo_requests",
    booking: "bookings",
    appointment: "appointments",
    solution_finder: "solution_finder_leads",
    roi_calculator: "roi_calculator_leads",
    product_configurator: "product_configurator_leads",
    readiness_assessment: "readiness_assessment_leads",
    career: "jobApplications",
  };
  try {
    await push(ref(database, firebasePathMap[payload.type]), {
      ...payload,
      createdAt,
    });
    return true;
  } catch {
    return false;
  }
}

export async function submitLead(
  payload: LeadSubmissionPayload
): Promise<SubmissionResult> {
  const createdAt = new Date().toISOString();

  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data: { ok?: boolean; id?: string; error?: string } = await response
      .json()
      .catch(() => ({}));

    if (!response.ok || !data.ok) {
      if (response.status >= 400 && response.status < 500) {
        return {
          saved: false,
          backend: "error",
          statusCode: response.status,
          error: data.error || "Please check your submission details and try again.",
        };
      }
      throw new Error(data.error || "Server error");
    }

    // Best-effort Firebase mirror when configured
    void mirrorLeadToFirebase(payload, createdAt);

    return {
      saved: true,
      backend: "api",
      statusCode: response.status,
      id: data.id,
    };
  } catch {
    const firebaseSaved = await mirrorLeadToFirebase(payload, createdAt);
    if (firebaseSaved) {
      return { saved: true, backend: "firebase" };
    }
    return {
      saved: false,
      backend: "error",
      error: "Unable to submit right now. You can also connect via WhatsApp or email below.",
    };
  }
}

export async function submitNewsletter(
  email: string,
  source = "footer"
): Promise<SubmissionResult> {
  const trimmed = email.trim();
  const createdAt = new Date().toISOString();

  try {
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: trimmed, source }),
    });

    const data: {
      ok?: boolean;
      id?: string;
      alreadySubscribed?: boolean;
      error?: string;
    } = await response.json().catch(() => ({}));

    if (!response.ok || !data.ok) {
      if (response.status >= 400 && response.status < 500) {
        return {
          saved: false,
          backend: "error",
          statusCode: response.status,
          error: data.error || "Please enter a valid email address.",
        };
      }
      throw new Error(data.error || "Server error");
    }

    if (database && !data.alreadySubscribed) {
      void push(ref(database, "newsletterSubscribers"), {
        email: trimmed.toLowerCase(),
        source,
        subscribedAt: createdAt,
      }).catch(() => {});
    }

    return {
      saved: true,
      backend: "api",
      statusCode: response.status,
      id: data.id,
      alreadySubscribed: Boolean(data.alreadySubscribed),
    };
  } catch {
    if (database) {
      try {
        await push(ref(database, "newsletterSubscribers"), {
          email: trimmed.toLowerCase(),
          source,
          subscribedAt: createdAt,
        });
        return { saved: true, backend: "firebase" };
      } catch {
        // fall through
      }
    }
    return {
      saved: false,
      backend: "error",
      error: "Unable to complete subscription right now. Please try again shortly.",
    };
  }
}
