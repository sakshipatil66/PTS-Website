/**
 * Contact & Mailto Helper Utility
 */

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export const createMailtoUrl = (data: ContactFormData): string => {
  const toEmail = import.meta.env.VITE_BUSINESS_EMAIL || "Pawartechnologyservices@gmail.com";
  const subject = encodeURIComponent(`[PTS Enquiry] ${data.subject.trim()}`);
  const body = encodeURIComponent(
    `Hello Pawar Technology Services team,\n\n` +
      `I would like to enquire about the following:\n\n` +
      `-----------------------------------------\n` +
      `Name: ${data.firstName.trim()} ${data.lastName.trim()}\n` +
      `Email: ${data.email.trim()}\n` +
      `Phone: ${data.phone?.trim() || "Not provided"}\n` +
      `Company: ${data.company?.trim() || "Not provided"}\n` +
      `Subject: ${data.subject.trim()}\n` +
      `-----------------------------------------\n\n` +
      `Project Details:\n${data.message.trim()}\n\n` +
      `Looking forward to your response.`
  );

  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
};
