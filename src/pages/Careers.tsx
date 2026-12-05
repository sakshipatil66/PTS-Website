import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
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
import {
  MapPin,
  Clock,
  Users,
  DollarSign,
  CheckCircle,
  Star,
  Award,
  Target,
  Users2,
  X,
  Mail,
  Phone,
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  Send,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import SeoHead from "@/components/common/SeoHead";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { submitLead } from "@/lib/submissions";
import {
  hasMinNameLength,
  isValidEmail,
  isValidOptionalUrl,
  isValidPhone,
} from "@/lib/validation";
import toast from "react-hot-toast";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];

function validateResumeFile(file: File | null): string | null {
  if (!file) {
    return "Please attach your resume (PDF, DOC, or DOCX up to 5 MB).";
  }
  const lower = file.name.toLowerCase();
  if (!ALLOWED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }
  if (file.size === 0 || file.size > MAX_RESUME_BYTES) {
    return "Resume file must be between 1 byte and 5 MB.";
  }
  return null;
}

async function uploadResumeToServer(file: File): Promise<{
  fileName: string;
  storedName: string;
  sizeBytes: number;
  url: string;
}> {
  const presignRes = await fetch("/api/uploads/resume/presign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      kind: "resume",
      fileName: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
    }),
  });

  if (presignRes.ok) {
    const presignData = (await presignRes.json().catch(() => ({}))) as {
      ok?: boolean;
      mode?: "r2" | "local";
      fileName?: string;
      storedName?: string;
      uploadUrl?: string;
      error?: string;
    };

    if (
      presignData.ok &&
      presignData.mode === "r2" &&
      presignData.uploadUrl &&
      presignData.storedName
    ) {
      const putRes = await fetch(presignData.uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type || "application/octet-stream",
        },
        body: file,
      });

      if (!putRes.ok) {
        throw new Error(
          "Unable to transfer resume file to private storage. Please try again."
        );
      }

      const completeRes = await fetch("/api/uploads/resume/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "resume",
          storedName: presignData.storedName,
        }),
      });

      const completeData = (await completeRes.json().catch(() => ({}))) as {
        ok?: boolean;
        fileName?: string;
        storedName?: string;
        sizeBytes?: number;
        url?: string;
        error?: string;
      };

      if (
        !completeRes.ok ||
        !completeData.ok ||
        !completeData.url ||
        !completeData.storedName
      ) {
        throw new Error(
          completeData.error ||
            "Uploaded resume could not be verified. Please check the file format and try again."
        );
      }

      return {
        fileName: completeData.fileName || file.name,
        storedName: completeData.storedName,
        sizeBytes: completeData.sizeBytes ?? file.size,
        url: completeData.url,
      };
    }
  } else if (presignRes.status !== 404) {
    const errData = (await presignRes.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(
      errData.error || "Unable to upload resume right now. Please try again."
    );
  }

  const dataBase64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () =>
      reject(new Error("Could not read the selected resume file."));
    reader.readAsDataURL(file);
  });

  const response = await fetch("/api/uploads/resume", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      kind: "resume",
      fileName: file.name,
      mimeType: file.type,
      dataBase64,
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    fileName?: string;
    storedName?: string;
    sizeBytes?: number;
    url?: string;
    error?: string;
  };

  if (!response.ok || !data.ok || !data.url || !data.storedName) {
    throw new Error(
      data.error || "Unable to upload resume right now. Please try again."
    );
  }

  return {
    fileName: data.fileName || file.name,
    storedName: data.storedName,
    sizeBytes: data.sizeBytes ?? file.size,
    url: data.url,
  };
}

interface Opening {
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
}

const openings: Opening[] = [
  {
    title: "Sales Executive",
    department: "Sales",
    location: "Pune / Mumbai, Maharashtra",
    type: "Full-time",
    experience: "2–3 years",
    salary: "To be discussed after interview",
    description:
      "We are seeking a dynamic Sales Executive to drive business growth and build durable client relationships across enterprise web, software, and branding engagements.",
    responsibilities: [
      "Identify and pursue new sales opportunities",
      "Build and maintain strong client relationships",
      "Achieve sales targets and KPIs",
      "Prepare and deliver sales presentations",
      "Collaborate with marketing team on lead generation",
      "Provide market feedback to management",
    ],
    requirements: [
      "Proven 2–3 years of consultative sales experience",
      "Excellent communication and negotiation skills",
      "Ability to build rapport with business decision-makers",
      "Self-motivated with a results-driven approach",
      "Bachelor's degree in Business or related field preferred",
    ],
    skills: ["Sales", "Negotiation", "CRM", "Communication", "Market Research"],
  },
  {
    title: "Assistant Project Manager",
    department: "Management",
    location: "Pune / Mumbai, Maharashtra",
    type: "Full-time",
    experience: "1–2 years",
    salary: "To be discussed after interview",
    description:
      "Support end-to-end delivery across engineering, brand design, and client growth projects while upholding milestone clarity and quality standards.",
    responsibilities: [
      "Assist in project planning and sprint scheduling",
      "Coordinate between delivery teams and stakeholders",
      "Track project progress and report clear status updates",
      "Maintain structured project documentation",
      "Identify and mitigate delivery risks early",
      "Support quality assurance sign-offs",
    ],
    requirements: [
      "1–2 years of project coordination experience",
      "Working understanding of agile delivery workflows",
      "Strong organizational and multitasking skills",
      "Proficiency with modern collaboration and tracking tools",
      "Bachelor's degree in relevant field",
    ],
    skills: [
      "Project Coordination",
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Time Management",
    ],
  },
  {
    title: "DevOps, Cloud & Cybersecurity Intern",
    department: "Technology",
    location: "Pune / Mumbai, Maharashtra",
    type: "Internship",
    experience: "Freshers welcome",
    salary: "3 months probation (performance conversion)",
    description:
      "A hands-on engineering internship for aspiring DevOps, Cloud, and Cybersecurity professionals. Strong-performing interns are evaluated for long-term roles after 3 months.",
    responsibilities: [
      "Assist in implementing CI/CD pipelines",
      "Support cloud infrastructure monitoring and deployment",
      "Participate in security hardening and review checklists",
      "Troubleshoot application and environment issues",
      "Document architecture processes cleanly",
      "Apply industry best practices across cloud operations",
    ],
    requirements: [
      "Pursuing or recently completed degree in CS/IT",
      "Foundational knowledge of cloud platforms (AWS/Azure/GCP)",
      "Understanding of cybersecurity fundamentals",
      "Familiarity with Linux and shell/Python scripting",
      "Strong curiosity and ownership mindset",
    ],
    skills: [
      "Cloud Computing",
      "CI/CD",
      "Security Basics",
      "Linux",
      "Scripting",
    ],
  },
];

const benefits = [
  "Performance-based career growth",
  "Learning and development opportunities",
  "Mentorship from senior specialists",
  "Flexible work environment",
  "Cross-industry networking opportunities",
  "Pathway to full-time employment",
  "Practical hands-on delivery experience",
  "Certificate of completion",
];

const cultureValues = [
  {
    icon: Target,
    title: "Performance-Driven",
    description: "We reward measurable outcomes, ownership, and dedication.",
  },
  {
    icon: Award,
    title: "Learning Culture",
    description: "Continuous technical and domain upskilling sits at our core.",
  },
  {
    icon: Users2,
    title: "True Collaboration",
    description: "Designers, engineers, and strategists ship work side by side.",
  },
  {
    icon: Star,
    title: "Practical Innovation",
    description: "We solve real business problems with clean execution.",
  },
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<Opening | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!showApplicationModal && !showContactInfo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowApplicationModal(false);
        setSelectedJob(null);
        setShowContactInfo(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showApplicationModal, showContactInfo]);

  const JobApplicationModal = ({
    onClose,
    job,
  }: {
    onClose: () => void;
    job: Opening;
  }) => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      resume: null as File | null,
      coverLetter: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formError, setFormError] = useState("");
    const [uploadedResumeName, setUploadedResumeName] = useState("");

    const handleResumeSelect = (file: File | null) => {
      if (!file) {
        setFormData((prev) => ({ ...prev, resume: null }));
        return;
      }
      const err = validateResumeFile(file);
      if (err) {
        setFormError(err);
        toast.error(err, { position: "bottom-center" });
        return;
      }
      setFormError("");
      setFormData((prev) => ({ ...prev, resume: file }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (submitting) return;
      setFormError("");

      if (!hasMinNameLength(formData.name, 2)) {
        setFormError("Please enter your full name (at least 2 characters).");
        return;
      }
      if (!isValidEmail(formData.email)) {
        setFormError("Please enter a valid email address.");
        return;
      }
      if (!isValidPhone(formData.phone, 6)) {
        setFormError("Please provide a valid phone number (at least 6 digits).");
        return;
      }
      const resumeErr = validateResumeFile(formData.resume);
      if (resumeErr || !formData.resume) {
        setFormError(resumeErr || "Please attach your resume.");
        return;
      }

      setSubmitting(true);

      try {
        const uploaded = await uploadResumeToServer(formData.resume);
        setUploadedResumeName(uploaded.fileName);

        const result = await submitLead({
          type: "career",
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          service: job.title,
          message:
            formData.coverLetter.trim() ||
            `Role-specific application for ${job.title}`,
          source: "careers_role_modal",
          meta: {
            applicationType: "role-specific",
            department: job.department,
            resumeFileName: uploaded.fileName,
            resumeStoredName: uploaded.storedName,
            resumeSizeBytes: uploaded.sizeBytes,
            resumeUrl: uploaded.url,
          },
        });

        if (!result.saved) {
          const errMsg =
            result.error ||
            "Unable to submit right now. Please try emailing Pawartechnologyservices@gmail.com.";
          setFormError(errMsg);
          toast.error(errMsg, { position: "bottom-center" });
          return;
        }

        setSubmitted(true);
        toast.success(`Application submitted for ${job.title}.`, {
          position: "bottom-center",
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Resume upload failed. Your application was not submitted.";
        setFormError(msg);
        toast.error(msg, { position: "bottom-center" });
      } finally {
        setSubmitting(false);
      }
    };

    const fieldClass = "pts-input-light";

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Apply for ${job.title}`}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#071525]/85 p-3 backdrop-blur-sm sm:p-5"
        onClick={onClose}
      >
        <div
          className="relative max-h-[92vh] w-full max-w-[960px] overflow-y-auto rounded-2xl border border-[#D5DEE8] bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-lg border border-[#D5DEE8] bg-white text-[#07111F] transition hover:border-[#0077B6]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-obsidian-cinema border-b border-[#14283D] p-6 text-white sm:p-8 lg:border-b-0 lg:border-r">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1930]">
                <BriefcaseBusiness className="h-5 w-5 text-[#35E6FF]" />
              </div>
              <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                Applying For
              </p>
              <h2 className="mt-2 pr-6 font-display text-2xl font-bold text-white sm:text-3xl">
                {job.title}
              </h2>
              <p className="mt-3 text-xs leading-6 text-[#C7D2DE]/85">
                Share your contact details and resume. Our hiring team reviews
                every application directly.
              </p>

              <div className="mt-6 space-y-3 rounded-xl border border-[#14283D] bg-[#0B1930] p-4 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#35E6FF]/85">Department</span>
                  <span className="font-semibold text-white">{job.department}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#35E6FF]/85">Experience</span>
                  <span className="font-semibold text-white">{job.experience}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#35E6FF]/85">Location</span>
                  <span className="text-right font-semibold text-white">
                    {job.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="flex h-full flex-col items-start justify-center py-8">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#07111F]">
                    Application Received
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Thank you, {formData.name}. Your profile and resume (
                    <strong className="text-[#07111F]">
                      {uploadedResumeName || formData.resume?.name}
                    </strong>
                    ) for <strong className="text-[#07111F]">{job.title}</strong> have
                    been uploaded and logged. Our recruitment desk will review and
                    follow up at {formData.email}.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="pts-btn-cyan mt-6"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    Application Form
                  </p>
                  <h3 className="mt-1 mb-6 font-display text-2xl font-bold text-[#07111F]">
                    Tell us about yourself
                  </h3>

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {formError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
                      >
                        {formError}
                      </div>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-job-name"
                          className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="career-job-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-job-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="career-job-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="+91 00000 00000"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="career-job-email"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="career-job-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={fieldClass}
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="career-job-resume"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Resume *
                      </label>
                      <label
                        htmlFor="career-job-resume"
                        className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-[#0077B6]/60 bg-[#FAFBFD] p-4 transition hover:border-[#0077B6]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <FileText className="h-5 w-5 shrink-0 text-[#0077B6]" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#07111F]">
                              {formData.resume?.name || "Choose resume file"}
                            </p>
                            <p className="text-xs text-[#475569]">
                              {formData.resume
                                ? `${(formData.resume.size / 1024).toFixed(0)} KB · PDF, DOC or DOCX`
                                : "PDF, DOC or DOCX (max 5 MB)"}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-md border border-[#D5DEE8] bg-white px-3 py-1 text-xs font-medium text-[#07111F]">
                          Browse
                        </span>
                        <input
                          id="career-job-resume"
                          type="file"
                          required
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            handleResumeSelect(e.target.files?.[0] || null)
                          }
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label
                        htmlFor="career-job-cover"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Cover Note
                      </label>
                      <textarea
                        id="career-job-cover"
                        value={formData.coverLetter}
                        onChange={(e) =>
                          setFormData({ ...formData, coverLetter: e.target.value })
                        }
                        rows={3}
                        className={`${fieldClass} resize-none`}
                        placeholder="Share why you are a strong fit for this role..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="pts-btn-cyan w-full justify-center disabled:opacity-50"
                    >
                      <span>
                        {submitting ? "Uploading & Submitting..." : "Submit Application"}
                      </span>
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const GeneralApplicationModal = ({ onClose }: { onClose: () => void }) => {
    const [formData, setFormData] = useState({
      candidateName: "",
      email: "",
      phone: "",
      position: "",
      degree: "",
      specialization: "",
      experience: "",
      currentLocation: "",
      linkedin: "",
      portfolio: "",
      resume: null as File | null,
      message: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formError, setFormError] = useState("");
    const [uploadedResumeName, setUploadedResumeName] = useState("");

    const handleResumeSelect = (file: File | null) => {
      if (!file) {
        setFormData((prev) => ({ ...prev, resume: null }));
        return;
      }
      const err = validateResumeFile(file);
      if (err) {
        setFormError(err);
        toast.error(err, { position: "bottom-center" });
        return;
      }
      setFormError("");
      setFormData((prev) => ({ ...prev, resume: file }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (submitting) return;
      setFormError("");

      if (!hasMinNameLength(formData.candidateName, 2)) {
        setFormError("Please enter your full name (at least 2 characters).");
        return;
      }
      if (!hasMinNameLength(formData.position, 2)) {
        setFormError("Please specify the position or skill area you are targeting.");
        return;
      }
      if (!isValidEmail(formData.email)) {
        setFormError("Please enter a valid email address.");
        return;
      }
      if (!isValidPhone(formData.phone, 6)) {
        setFormError("Please provide a valid phone number (at least 6 digits).");
        return;
      }
      if (!hasMinNameLength(formData.degree, 2)) {
        setFormError("Please enter your highest degree or qualification.");
        return;
      }
      if (!isValidOptionalUrl(formData.linkedin)) {
        setFormError("LinkedIn URL must start with http:// or https://.");
        return;
      }
      if (!isValidOptionalUrl(formData.portfolio)) {
        setFormError("Portfolio / GitHub URL must start with http:// or https://.");
        return;
      }
      const resumeErr = validateResumeFile(formData.resume);
      if (resumeErr || !formData.resume) {
        setFormError(resumeErr || "Please attach your resume.");
        return;
      }

      setSubmitting(true);

      try {
        const uploaded = await uploadResumeToServer(formData.resume);
        setUploadedResumeName(uploaded.fileName);

        const result = await submitLead({
          type: "career",
          name: formData.candidateName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          service: formData.position.trim() || "General Application",
          message:
            formData.message.trim() ||
            `General application for ${formData.position.trim() || "open roles"}`,
          source: "careers_general_modal",
          meta: {
            applicationType: "general",
            degree: formData.degree.trim(),
            specialization: formData.specialization.trim(),
            experience: formData.experience.trim(),
            currentLocation: formData.currentLocation.trim(),
            linkedin: formData.linkedin.trim(),
            portfolio: formData.portfolio.trim(),
            resumeFileName: uploaded.fileName,
            resumeStoredName: uploaded.storedName,
            resumeSizeBytes: uploaded.sizeBytes,
            resumeUrl: uploaded.url,
          },
        });

        if (!result.saved) {
          const errMsg =
            result.error ||
            "Unable to submit right now. Please email Pawartechnologyservices@gmail.com.";
          setFormError(errMsg);
          toast.error(errMsg, { position: "bottom-center" });
          return;
        }

        setSubmitted(true);
        toast.success("General application received by PTS.", {
          position: "bottom-center",
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Resume upload failed. Your application was not submitted.";
        setFormError(msg);
        toast.error(msg, { position: "bottom-center" });
      } finally {
        setSubmitting(false);
      }
    };

    const fieldClass = "pts-input-light";

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="General career application"
        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#071525]/85 p-3 backdrop-blur-sm sm:p-5"
        onClick={onClose}
      >
        <div
          className="relative max-h-[92vh] w-full max-w-[1040px] overflow-y-auto rounded-2xl border border-[#D5DEE8] bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-lg border border-[#D5DEE8] bg-white text-[#07111F] transition hover:border-[#0077B6]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
            <div className="bg-obsidian-cinema border-b border-[#14283D] p-6 text-white sm:p-8 lg:border-b-0 lg:border-r">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1930]">
                <GraduationCap className="h-5 w-5 text-[#35E6FF]" />
              </div>
              <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                General Application
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Build Your Future With PTS
              </h2>
              <p className="mt-3 text-xs leading-6 text-[#C7D2DE]/85">
                Don&apos;t see an exact fit listed above? Share your profile and
                we&apos;ll consider you for upcoming roles across technology,
                design, and business operations.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-[#C7D2DE]/85">
                {[
                  "Specify your target role or skill area",
                  "Include degree and specialization details",
                  "Attach portfolio or LinkedIn links",
                  "Upload your current resume",
                ].map((tip) => (
                  <div key={tip} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="flex h-full flex-col items-start justify-center py-8">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#07111F]">
                    Profile Submitted Successfully
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Thank you, {formData.candidateName}. Your general application and
                    resume (
                    <strong className="text-[#07111F]">
                      {uploadedResumeName || formData.resume?.name}
                    </strong>
                    ) for <strong className="text-[#07111F]">{formData.position}</strong>{" "}
                    have been uploaded and saved for review.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="pts-btn-cyan mt-6"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                    Candidate Profile
                  </p>
                  <h3 className="mt-1 mb-5 font-display text-2xl font-bold text-[#07111F]">
                    Complete your application
                  </h3>

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {formError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
                      >
                        {formError}
                      </div>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-gen-name"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Candidate Name *
                        </label>
                        <input
                          id="career-gen-name"
                          type="text"
                          required
                          value={formData.candidateName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              candidateName: e.target.value,
                            })
                          }
                          className={fieldClass}
                          placeholder="Full name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-gen-position"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Position Interested In *
                        </label>
                        <input
                          id="career-gen-position"
                          type="text"
                          required
                          value={formData.position}
                          onChange={(e) =>
                            setFormData({ ...formData, position: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="e.g. React Developer"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-gen-email"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="career-gen-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="you@example.com"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-gen-phone"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="career-gen-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="+91 00000 00000"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-gen-degree"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Highest Degree *
                        </label>
                        <input
                          id="career-gen-degree"
                          type="text"
                          required
                          value={formData.degree}
                          onChange={(e) =>
                            setFormData({ ...formData, degree: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="e.g. B.E. / B.Tech / MBA"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-gen-experience"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Experience
                        </label>
                        <input
                          id="career-gen-experience"
                          type="text"
                          value={formData.experience}
                          onChange={(e) =>
                            setFormData({ ...formData, experience: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="e.g. Fresher / 2 years"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-gen-linkedin"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          LinkedIn URL
                        </label>
                        <input
                          id="career-gen-linkedin"
                          type="url"
                          value={formData.linkedin}
                          onChange={(e) =>
                            setFormData({ ...formData, linkedin: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="https://linkedin.com/in/..."
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-gen-portfolio"
                          className="mb-1 block text-xs font-semibold text-[#07111F]"
                        >
                          Portfolio / GitHub
                        </label>
                        <input
                          id="career-gen-portfolio"
                          type="url"
                          value={formData.portfolio}
                          onChange={(e) =>
                            setFormData({ ...formData, portfolio: e.target.value })
                          }
                          className={fieldClass}
                          placeholder="https://..."
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="career-gen-resume"
                        className="mb-1 block text-xs font-semibold text-[#07111F]"
                      >
                        Resume *
                      </label>
                      <label
                        htmlFor="career-gen-resume"
                        className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-[#0077B6]/60 bg-[#FAFBFD] p-4 transition hover:border-[#0077B6]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <FileText className="h-5 w-5 shrink-0 text-[#0077B6]" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#07111F]">
                              {formData.resume?.name || "Choose PDF, DOC, or DOCX"}
                            </p>
                            <p className="text-xs text-[#475569]">
                              {formData.resume
                                ? `${(formData.resume.size / 1024).toFixed(0)} KB · Ready to upload`
                                : "Max file size 5 MB"}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-md border border-[#D5DEE8] bg-white px-3 py-1 text-xs font-medium text-[#07111F]">
                          Browse
                        </span>
                        <input
                          id="career-gen-resume"
                          type="file"
                          required
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            handleResumeSelect(e.target.files?.[0] || null)
                          }
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label
                        htmlFor="career-gen-intro"
                        className="mb-1 block text-xs font-semibold text-[#07111F]"
                      >
                        Short Introduction
                      </label>
                      <textarea
                        id="career-gen-intro"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={3}
                        className={`${fieldClass} resize-none`}
                        placeholder="Describe your key skills and the role you are targeting..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="pts-btn-cyan w-full justify-center disabled:opacity-50"
                    >
                      <span>
                        {submitting
                          ? "Uploading & Submitting..."
                          : "Submit General Application"}
                      </span>
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <SeoHead
        title="Careers & Internships | Pawar Technology Services (PTS)"
        description="Explore full-time careers and engineering internships in Pune & Mumbai at Pawar Technology Services across sales, project coordination, DevOps, cloud, and security."
        path="/careers"
      />
      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Join Our Team"
          title="Turn Ambition Into"
          accentTitle="Lasting Impact."
          description="Join Pawar Technology Services and grow inside an engineering, branding, and digital business culture that values skill, initiative, and long-term ownership."
          image={MEDIA_PHOTOS.office.careersHub}
          imageAlt="Careers at Pawar Technology Services"
          variant="cinematic"
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}
          actions={
            <>
              <MagneticButton>
                <a href="#openings" className="pts-btn-cyan">
                  <span>View Open Roles</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <button
                type="button"
                onClick={() => {
                  setSelectedJob(null);
                  setShowApplicationModal(true);
                }}
                className="pts-btn-secondary-dark"
              >
                <span>General Application</span>
              </button>
            </>
          }
        />

        {/* Chapter 01: Culture Values Band — Crisp Light */}
        <section className="pts-section-tight border-b border-[#D5DEE8] bg-white">
          <div className="pts-container">
            <SectionIndexRail
              chapter="01"
              label="Engineering Culture"
              theme="light"
              rightLabel="Values & Ownership"
            />
            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cultureValues.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title} className="h-full">
                    <SpotlightFrame
                      theme="light"
                      className="h-full rounded-2xl border border-[#D5DEE8] bg-[#FAFBFD] p-6"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h2 className="pts-card-title mt-4 text-[#07111F]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </SpotlightFrame>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Current Openings — Charcoal Atelier */}
        <section
          id="openings"
          className="pts-section bg-charcoal-atelier relative scroll-mt-24 overflow-x-clip border-b border-[#14283D] text-[#F7F9FC]"
        >
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="Open Roles & Internships"
              theme="dark"
              rightLabel={`${String(openings.length).padStart(2, "0")} Active Positions`}
            />

            <SectionHeader
              eyebrow="Opportunities"
              title="Current"
              editorialAccent="Openings."
              description="Explore available positions across sales, project coordination, cloud engineering, and cybersecurity."
              theme="dark"
              rightSlot={
                <div className="rounded-xl border border-[#1E3A5F] bg-[#040A13] px-5 py-3 text-right shadow-sm">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                    Open Positions
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-[#F7F9FC] tabular-nums">
                    {String(openings.length).padStart(2, "0")}
                  </p>
                </div>
              }
            />

            <div className="space-y-6">
              {openings.map((job, index) => (
                <RevealBlock key={job.title} delay={index * 0.04}>
                  <SpotlightFrame
                    theme="dark"
                    className="pts-surface-charcoal rounded-2xl shadow-[0_18px_46px_rgba(4,10,19,0.5)]"
                  >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <article className="p-6 sm:p-8">
                    <div className="grid gap-8 lg:grid-cols-[1fr_290px]">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                          {String(index + 1).padStart(2, "0")} · {job.department}
                        </p>

                        <h3 className="pts-subsection-title mt-2 text-[#F7F9FC]">
                          {job.title}
                        </h3>

                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#C7D2DE]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#00D9FF]" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#00D9FF]" />
                            {job.type}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-[#00D9FF]" />
                            {job.experience}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <DollarSign className="h-3.5 w-3.5 text-[#00D9FF]" />
                            {job.salary}
                          </span>
                        </div>

                        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#C5D0DC]">
                          {job.description}
                        </p>

                        <div className="mt-6 grid gap-6 rounded-xl border border-[#1C3452] bg-[#040A13]/85 p-5 md:grid-cols-2">
                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                              Key Responsibilities
                            </p>
                            <ul className="mt-3 space-y-2">
                              {job.responsibilities.map((resp) => (
                                <li
                                  key={resp}
                                  className="flex items-start gap-2 text-xs leading-6 text-[#C7D2DE]"
                                >
                                  <CheckCircle className="mt-1 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                              Requirements
                            </p>
                            <ul className="mt-3 space-y-2">
                              {job.requirements.map((req) => (
                                <li
                                  key={req}
                                  className="flex items-start gap-2 text-xs leading-6 text-[#C7D2DE]"
                                >
                                  <CheckCircle className="mt-1 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <p className="mt-4 font-mono text-xs text-[#9FB0C3]">
                          Core Skills: {job.skills.join(" · ")}
                        </p>
                      </div>

                      <aside className="flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#040A13] text-white">
                        <div className="pts-hairline-cyan h-[2px] w-full" />
                        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                              <BriefcaseBusiness className="h-4 w-4" />
                              <span>Role Summary</span>
                            </div>
                            <div className="mt-4 divide-y divide-[#14283D] text-xs">
                              <div className="flex justify-between py-2.5">
                                <span className="text-[#9FB0C3]">Department</span>
                                <span className="font-semibold text-white">
                                  {job.department}
                                </span>
                              </div>
                              <div className="flex justify-between py-2.5">
                                <span className="text-[#9FB0C3]">Experience</span>
                                <span className="font-semibold text-white">
                                  {job.experience}
                                </span>
                              </div>
                              <div className="flex justify-between gap-3 py-2.5">
                                <span className="text-[#9FB0C3]">Compensation</span>
                                <span className="text-right font-semibold text-white">
                                  {job.salary}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedJob(job);
                              setShowApplicationModal(true);
                            }}
                            className="pts-btn-cyan w-full justify-center"
                          >
                            <span>Apply for this role</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </aside>
                    </div>
                  </article>
                  </SpotlightFrame>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter 03: Benefits + Internship Track — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="03"
              label="Growth & Internship Track"
              theme="light"
              rightLabel="Employee Experience"
            />
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6 sm:p-8 shadow-sm">
                <p className="pts-eyebrow text-[#0077B6]">Employee Experience</p>
                <h2 className="pts-subsection-title mt-1 text-[#07111F]">
                  What We Offer
                </h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] px-4 py-3 text-xs font-medium text-[#07111F]"
                    >
                      <CheckCircle className="h-4 w-4 shrink-0 text-[#0077B6]" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-obsidian-cinema flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1E3A5F] text-white">
                <div className="pts-hairline-cyan h-[2px] w-full" />
                <div className="p-6 sm:p-8">
                  <div className="grid gap-6 sm:grid-cols-[140px_1fr] sm:items-center">
                    <div className="rounded-xl border border-[#14283D] bg-[#0B1930] p-5 text-center">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                        Minimum
                      </p>
                      <p className="mt-2 font-display text-4xl font-bold text-white tabular-nums">
                        03
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#C7D2DE]/80">
                        Months
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                        Learn · Build · Grow
                      </p>
                      <h3 className="pts-subsection-title mt-1 text-white">
                        PTS Internship Program
                      </h3>
                      <div className="mt-4 divide-y divide-[#14283D] text-xs">
                        {[
                          ["Evaluation", "Monthly Performance Reviews"],
                          ["Conversion", "Merit & Role Availability"],
                          ["Focus", "Production Engineering & Design"],
                        ].map(([k, v]) => (
                          <div key={k} className="flex justify-between py-2.5">
                            <span className="text-[#9FB0C3]">{k}</span>
                            <span className="font-semibold text-white">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-[#14283D] bg-[#0B1930] p-4 text-xs leading-6 text-[#C7D2DE]/85">
                    High-performing interns are reviewed for long-term full-time onboarding
                    upon completion of their three-month probation track.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 04: Hiring Process + CTA — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-white">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="04"
              label="Recruitment Workflow"
              theme="dark"
              rightLabel="4 Clear Stages"
            />

            <SectionHeader
              eyebrow="Hiring Process"
              title="Four Clear Steps to"
              editorialAccent="Join PTS."
              theme="dark"
            />

            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "01", title: "Application", desc: "Submit your resume and brief online" },
                { step: "02", title: "Screening", desc: "Initial conversation with HR" },
                { step: "03", title: "Assessment", desc: "Practical & domain interviews" },
                { step: "04", title: "Onboarding", desc: "Offer rollout and team kickoff" },
              ].map((phase) => (
                <StaggerItem key={phase.step} className="h-full">
                  <div className="pts-glass-dark h-full rounded-2xl p-6">
                    <p className="font-mono text-xs font-bold text-[#35E6FF] tabular-nums">
                      {phase.step}
                    </p>
                    <h3 className="pts-card-title mt-3 text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C7D2DE]/85">
                      {phase.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <RevealBlock delay={0.08}>
            <div className="pts-glass-dark mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center">
              <div>
                <p className="pts-eyebrow text-[#00D9FF]">
                  Your Next Chapter Starts Here
                </p>
                <h2 className="pts-subsection-title mt-1 text-white">
                  Ready to Apply?
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#C7D2DE]/85">
                  Submit your resume and a short note — our team considers strong talent
                  across both open and upcoming roles.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedJob(null);
                    setShowApplicationModal(true);
                  }}
                  className="pts-btn-cyan"
                >
                  <span>Submit Application</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowContactInfo(true)}
                  className="pts-btn-secondary-dark"
                >
                  <Phone className="h-4 w-4 text-[#35E6FF]" />
                  <span>Contact Recruitment</span>
                </button>
              </div>
            </div>
            </RevealBlock>
          </div>
        </section>

        {showApplicationModal && selectedJob && (
          <JobApplicationModal
            job={selectedJob}
            onClose={() => {
              setShowApplicationModal(false);
              setSelectedJob(null);
            }}
          />
        )}

        {showApplicationModal && !selectedJob && (
          <GeneralApplicationModal
            onClose={() => setShowApplicationModal(false)}
          />
        )}

        {showContactInfo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Recruitment Desk"
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#071525]/85 p-4 backdrop-blur-sm"
            onClick={() => setShowContactInfo(false)}
          >
            <div
              className="relative w-full max-w-md rounded-2xl border border-[#D5DEE8] bg-white p-6 shadow-2xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowContactInfo(false)}
                aria-label="Close recruitment contact dialog"
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg border border-[#D5DEE8] text-[#07111F]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#07111F]">
                Recruitment Desk
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Questions about internships or open roles at PTS? Reach our HR desk directly.
              </p>
              <div className="mt-5 space-y-3">
                <a
                  href="mailto:Pawartechnologyservices@gmail.com"
                  className="flex items-center gap-3 rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-4 transition hover:border-[#0077B6]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0077B6]" />
                  <span className="truncate text-xs font-semibold text-[#07111F]">
                    Pawartechnologyservices@gmail.com
                  </span>
                </a>
                <a
                  href="tel:+919096649556"
                  className="flex items-center gap-3 rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-4 transition hover:border-[#0077B6]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#0077B6]" />
                  <span className="text-xs font-semibold text-[#07111F] tabular-nums">
                    +91 90966 49556
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Careers;