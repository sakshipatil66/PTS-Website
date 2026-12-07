import { useEffect } from "react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { ShieldCheck } from "lucide-react";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <Layout>
      <SeoHead
        title="Privacy Policy | Pawar Technology Services"
        description="Learn how Pawar Technology Services (PTS) collects, stores, and protects contact enquiries, consultation requests, and client data."
        path="/privacy"
      />
      <div className="bg-ivory-editorial overflow-x-clip text-[#07111F]">
        <SubpageHero
          variant="cinematic"
          compact
          tone="cyan"
          eyebrow="Legal & Compliance"
          title="Privacy"
          accentTitle="Policy"
          description="Pawar Technology Services (PTS) · Pune, Maharashtra, India"
          image={MEDIA_PHOTOS.office.ctaTower}
          imageAlt="Pawar Technology Services Corporate Privacy & Compliance Charter"
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Privacy Policy" },
          ]}
          rightSlot={
            <div className="flex items-center gap-3 rounded-xl border border-[#14283D] bg-[#040A13]/90 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1930]">
                <ShieldCheck className="h-5 w-5 text-[#35E6FF]" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#00D9FF]">
                  Data Protection Charter
                </p>
                <p className="mt-0.5 text-xs text-[#C7D2DE]">
                  Zero third-party sale or rental of client enquiry and project data.
                </p>
              </div>
            </div>
          }
        />

        <section className="pts-section">
          <div className="pts-container max-w-4xl">
            <SectionIndexRail
              chapter="01"
              label="Data Privacy Charter"
              theme="light"
              rightLabel="Pune Jurisdiction"
            />
            <RevealBlock>
            <div className="overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(4,10,19,0.05)]">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="pts-prose space-y-7 p-6 text-sm leading-7 text-[#475569] sm:p-10">
                <section>
                  <h2 className="pts-subsection-title text-[#07111F]">
                    1. Information We Collect
                  </h2>
                  <p className="mt-2">
                    When you submit an enquiry, book a consultation, request a product demo, apply for a role, or subscribe to updates on Pawar Technology Services (PTS), we collect only the contact and project details you voluntarily provide (such as your name, email address, phone number, company name, and service requirements).
                  </p>
                </section>

                <section>
                  <h2 className="pts-subsection-title text-[#07111F]">
                    2. How We Use Your Information
                  </h2>
                  <p className="mt-2">
                    We use submitted information strictly to respond to your enquiries, schedule requested consultations, deliver agreed software or business services, evaluate career applications, and share relevant updates when you subscribe. We do not sell, rent, or trade your personal information to third parties.
                  </p>
                </section>

                <section>
                  <h2 className="pts-subsection-title text-[#07111F]">
                    3. Data Storage &amp; Security
                  </h2>
                  <p className="mt-2">
                    Enquiry and booking submissions are stored securely using access-controlled cloud database infrastructure and handled solely by authorized PTS personnel. Reasonable administrative and technical safeguards are maintained to protect against unauthorized access or disclosure.
                  </p>
                </section>

                <section>
                  <h2 className="pts-subsection-title text-[#07111F]">
                    4. Third-Party Links &amp; Services
                  </h2>
                  <p className="mt-2">
                    Our website links to external project showcases, WhatsApp direct messaging, LinkedIn, Instagram, and Google Maps. Please note that external platforms operate under their own privacy policies and terms.
                  </p>
                </section>

                <section>
                  <h2 className="pts-subsection-title text-[#07111F]">
                    5. Contact &amp; Data Requests
                  </h2>
                  <p className="mt-2">
                    To request correction or deletion of your submitted contact information, please reach out to us at{" "}
                    <a
                      href="mailto:Pawartechnologyservices@gmail.com"
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center font-semibold text-[#0077B6] underline underline-offset-4 hover:text-[#07111F]"
                    >
                      Pawartechnologyservices@gmail.com
                    </a>{" "}
                    or call{" "}
                    <a
                      href="tel:+919096649556"
                      className="inline-flex min-h-[44px] sm:min-h-0 items-center font-semibold text-[#0077B6] underline underline-offset-4 hover:text-[#07111F]"
                    >
                      +91 90966 49556
                    </a>
                    . Office address: Office No. A1002, Boulevard Towers, Sadhu Vaswani Chowk, Camp, Pune, Maharashtra 411001, India.
                  </p>
                </section>
              </div>
            </div>
            </RevealBlock>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;
