import { Link } from "react-router-dom";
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
import { VERIFIED_CASE_STUDIES } from "@/data/caseStudiesData";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { ArrowRight, ExternalLink, Quote } from "lucide-react";

const VERIFIED_ENDORSEMENTS = VERIFIED_CASE_STUDIES.filter((item) =>
  Boolean(item.testimonial)
);

export default function Testimonials() {
  return (
    <Layout>
      <SeoHead
        title="Client Testimonials & Case Endorsements | Pawar Technology Services"
        description="Read feedback from organizations partnering with Pawar Technology Services across branding, full-stack websites, e-commerce, and continuous backend care."
        path="/testimonials"
      />

      <SubpageHero
        variant="cinematic"
        eyebrow="Client Feedback"
        title="Trusted Delivery From"
        accentTitle="Active Partners."
        description="Real feedback from organizations working directly with our Pune engineering, branding, and technical support teams."
        image={MEDIA_PHOTOS.about.ptsTeamGroup}
        imageAlt="Pawar Technology Services delivery team in Pune"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Testimonials" },
        ]}
        actions={
          <>
            <MagneticButton>
              <Link to="/case-studies" className="pts-btn-cyan">
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <Link to="/contact" className="pts-btn-secondary-dark">
              Start a Conversation
            </Link>
          </>
        }
      />

      <section className="pts-section bg-ivory-editorial relative overflow-x-clip text-[#07111F]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Direct Partner Statements"
            theme="light"
            rightLabel={`${VERIFIED_ENDORSEMENTS.length} Partner Statements`}
          />
          <SectionHeader
            theme="light"
            eyebrow="Direct Partner Statements"
            title="Partner & Client"
            editorialAccent="Testimonials."
            description="Every quote below corresponds directly to PTS engagements across real estate, events, and e-commerce."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {VERIFIED_ENDORSEMENTS.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <SpotlightFrame
                  theme="light"
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(7,21,37,0.05)] transition-all hover:border-[#0077B6]/60"
                >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <article className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0077B6]">
                          {item.industry}
                        </span>
                        <Quote className="h-5 w-5 text-[#0077B6]" />
                      </div>

                      <p className="mt-5 text-sm leading-7 text-[#07111F]">
                        &ldquo;{item.testimonial}&rdquo;
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E6ECF3] pt-5">
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.client}
                          loading="lazy"
                          decoding="async"
                          className="pts-img-crisp h-11 w-11 shrink-0 rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] object-contain p-1"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-bold text-[#07111F]">
                            {item.client}
                          </p>
                          <p className="truncate text-xs text-[#475569]">
                            {item.outcome}
                          </p>
                        </div>
                      </div>

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${item.client}`}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-[#1E3A5F] bg-[#071525] text-[#35E6FF] transition hover:border-[#00D9FF] hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </article>
                </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="pts-section-tight bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-center text-white">
        <AmbientCyanField />
        <div className="pts-container relative z-10 max-w-3xl">
          <SectionIndexRail
            chapter="02"
            label="Post-Launch Partnership"
            theme="dark"
            rightLabel="Engineering Support"
          />
          <RevealBlock>
            <p className="pts-eyebrow text-[#00D9FF]">Long-Term Engineering Care</p>
            <h2 className="pts-subsection-title mt-3 text-white">
              Every Delivery Backed by{" "}
              <span className="font-editorial italic font-normal text-[#35E6FF]">
                Continuous Support.
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-3 text-[#C7D2DE]">
              Explore our detailed project architectures or schedule a direct review with our Pune team.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link to="/projects" className="pts-btn-cyan">
                <span>Browse Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="pts-btn-secondary-dark">
                Book Consultation
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>
    </Layout>
  );
}
