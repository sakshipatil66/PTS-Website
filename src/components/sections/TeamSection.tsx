import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Linkedin,
  UserRound,
  Users,
} from "lucide-react";
import { MEDIA_PHOTOS, VERIFIED_PTS_TEAM } from "@/data/mediaAssets";
import {
  AnimatedCounterValue,
  ArchitecturalCorners,
  ImageReveal,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export default function TeamSection() {
  const founders = VERIFIED_PTS_TEAM.filter(
    (member) => member.department === "Directors"
  );
  const coreTeam = VERIFIED_PTS_TEAM.filter(
    (member) => member.department !== "Directors"
  );

  const stats = [
    {
      value: "2024",
      label: "Founded in Pune",
      icon: UserRound,
    },
    {
      value: "50+",
      label: "Projects Delivered",
      icon: BriefcaseBusiness,
    },
    {
      value: "30+",
      label: "Client Partners",
      icon: Users,
    },
  ];

  return (
    <section
      id="founders"
      className="bg-charcoal-atelier pts-section relative overflow-x-clip border-t border-[#1C2F4A] text-[#F7F9FC]"
    >
      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="08C"
          label="Leadership & Engineering"
          theme="dark"
          rightLabel="Boulevard Towers · Camp, Pune"
        />

        <SectionHeader
          eyebrow="The People Behind PTS"
          title="Leadership &"
          editorialAccent="Delivery Team."
          description="The founders, project leads, software engineers, and growth specialists driving Pawar Technology Services in Camp, Pune."
          theme="dark"
          rightSlot={
            <Link to="/team" className="pts-btn-secondary-dark text-xs">
              <span>Explore Full Team &amp; Culture</span>
              <ArrowRight className="h-4 w-4 text-[#35E6FF]" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.05fr_1fr]">
          {/* LEFT STORY ANCHOR — Unobstructed 12:5 PTS Studio Team Photograph Above Mission Copy */}
          <RevealBlock
            direction="left"
            className="pts-glass-dark pts-stage-shell relative flex flex-col justify-between overflow-hidden text-[#F7F9FC]"
          >
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />

            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1E3A5F] bg-[#040A13]">
              <img
                src={MEDIA_PHOTOS.about.ptsTeamGroup}
                alt="Pawar Technology Services leadership and engineering team in Pune"
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="pts-img-crisp h-full w-full object-cover object-[center_20%]"
              />
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-between px-5 py-4 sm:py-5">
              <div className="max-w-[540px]">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                  Pune Studio · Boulevard Towers
                </p>
                <h3 className="pts-subsection-title mt-1.5 text-[#F7F9FC]">
                  Visionaries Behind{" "}
                  <span className="font-editorial font-normal italic text-[#35E6FF]">
                    the Journey.
                  </span>
                </h3>

                <p className="mt-2 max-w-[500px] text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
                  Our founders unite strategic architecture, engineering
                  discipline, and hands-on operational leadership to build
                  dependable digital ecosystems.
                </p>
              </div>

              {/* Animated Metrics Strip */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#1E3A5F] pt-3 sm:grid-cols-3 sm:gap-0">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className={`flex items-center gap-2.5 ${
                        index !== stats.length - 1
                          ? "sm:border-r sm:border-[#1E3A5F] sm:pr-3"
                          : ""
                      } ${index !== 0 ? "sm:pl-3" : ""}`}
                    >
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]">
                        <Icon className="h-4 w-4 text-[#00D9FF]" strokeWidth={1.7} />
                      </div>

                      <div>
                        <div className="font-mono text-lg font-bold leading-none text-[#F7F9FC] tabular-nums">
                          <AnimatedCounterValue value={stat.value} />
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#C5D0DC]">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealBlock>

          {/* RIGHT FOUNDER CARDS */}
          <RevealBlock
            direction="right"
            delay={0.08}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {founders.map((founder) => {
              const focusNote =
                founder.id === "rahul-pawar"
                  ? "Software architecture, custom ERP/CRM engineering & delivery excellence across global client accounts."
                  : "Capital planning, strategic alliances, commercial setup advisory & multi-city business expansion.";
              const remitLabel =
                founder.id === "rahul-pawar"
                  ? "Engineering · Architecture"
                  : "Capital · Partnerships";

              return (
                <article key={founder.id} className="h-full">
                  <SpotlightFrame
                    theme="dark"
                    tilt
                    className="pts-card-lift pts-surface-charcoal group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E3A5F] transition-colors duration-200 hover:border-[#00D9FF]"
                  >
                    <ImageReveal
                      src={founder.image}
                      alt={`${founder.name} — ${founder.designation} at PTS`}
                      aspectClassName="aspect-[4/4.4] w-full shrink-0"
                      objectPosition="portrait"
                      priority
                      overlayClassName="bg-gradient-to-t from-[#040A13]/45 via-transparent to-transparent"
                    />

                    <div className="relative flex flex-1 flex-col justify-between border-t border-[#1E3A5F] bg-[#040A13]/95 px-4 py-4 text-left">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-base font-bold tracking-[-0.02em] text-[#F7F9FC] sm:text-lg">
                              {founder.name}
                            </h3>

                            <p className="mt-0.5 truncate font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                              {founder.designation}
                            </p>
                          </div>

                          {founder.linkedin && (
                            <a
                              href={founder.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${founder.name} LinkedIn profile`}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/60 bg-[#071525] text-[#35E6FF] transition-colors duration-200 hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#071525]"
                            >
                              <Linkedin className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-[#C5D0DC]">
                          {focusNote}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#14283D] pt-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9EB3CA]">
                        <span>{remitLabel}</span>
                        <span className="text-[#35E6FF]">PTS Pune</span>
                      </div>
                    </div>
                  </SpotlightFrame>
                </article>
              );
            })}
          </RevealBlock>
        </div>

        {/* Verified Core Engineering & Delivery Team Strip */}
        <RevealBlock className="mt-6 border-t border-[#1E3A5F] pt-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#35E6FF]">
              Core Management &amp; Engineering Leads
            </p>
            <Link
              to="/team"
              className="pts-link-underline text-xs font-semibold text-[#F7F9FC] transition hover:text-[#35E6FF]"
            >
              View Full Profiles →
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {coreTeam.map((member) => (
              <StaggerItem key={member.id}>
                <div className="pts-surface-charcoal group relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-[#1E3A5F] px-2.5 pb-3 pt-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} LinkedIn`}
                      className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-md border border-[#00D9FF]/45 bg-[#040A13]/90 text-[#35E6FF] transition hover:bg-[#00D9FF] hover:text-[#071525]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#00D9FF]/50 bg-gradient-to-b from-[#EAF1F8] to-[#CBD8E6] shadow-[0_6px_18px_rgba(4,10,19,0.45)]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.designation}`}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pts-img-crisp h-full w-full object-cover object-[50%_15%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2.5 w-full">
                    <h4 className="truncate font-display text-xs font-bold text-[#F7F9FC] sm:text-sm">
                      {member.name}
                    </h4>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-[#35E6FF]">
                      {member.designation}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </RevealBlock>
      </div>
    </section>
  );
}
