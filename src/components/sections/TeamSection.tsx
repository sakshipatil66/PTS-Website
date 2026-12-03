import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Linkedin,
  UserRound,
  Users,
} from "lucide-react";
import { MEDIA_PHOTOS, VERIFIED_PTS_TEAM } from "@/data/mediaAssets";
import {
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
            <Link to="/team" className="pts-btn-secondary-dark text-sm">
              <span>Explore Full Team &amp; Culture</span>
              <ArrowRight className="h-4 w-4 text-[#35E6FF]" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.08fr_1fr]">
          {/* LEFT STORY ANCHOR — Real Full PTS Team Group Photograph in Obsidian Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="pts-glass-dark pts-stage-shell relative min-h-[470px] overflow-hidden text-[#F7F9FC]"
          >
            <ArchitecturalCorners theme="dark" />
            <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px]" />

            <img
              src={MEDIA_PHOTOS.about.ptsTeamGroup}
              alt="Pawar Technology Services leadership and engineering team in Pune"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pts-img-crisp pts-ken-burns absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-45"
            />

            <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(4,10,19,0.94)_0%,rgba(7,17,31,0.8)_55%,rgba(16,34,56,0.52)_100%)]" />

            <div className="relative z-10 flex h-full min-h-[470px] flex-col justify-between px-7 py-8 sm:px-9 sm:py-9 lg:px-10">
              <div className="max-w-[580px] pt-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                  Pune Studio · Boulevard Towers
                </p>
                <h3 className="pts-subsection-title mt-3 text-[#F7F9FC]">
                  Visionaries Behind{" "}
                  <span className="font-editorial font-normal italic text-[#35E6FF]">
                    the Journey.
                  </span>
                </h3>

                <p className="mt-5 max-w-[560px] text-sm leading-7 text-[#E2E8F0] sm:text-[15px]">
                  Our founders bring together strategic vision, engineering
                  discipline, and hands-on operational leadership to build
                  dependable digital ecosystems grounded in accountability.
                </p>
              </div>

              {/* STATS */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#1E3A5F] pt-6 sm:grid-cols-3 sm:gap-0">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className={`flex items-center gap-3.5 ${
                        index !== stats.length - 1
                          ? "sm:border-r sm:border-[#1E3A5F] sm:pr-5"
                          : ""
                      } ${index !== 0 ? "sm:pl-5" : ""}`}
                    >
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00D9FF]/35 bg-[#040A13]">
                        <Icon className="h-5 w-5 text-[#00D9FF]" strokeWidth={1.7} />
                      </div>

                      <div>
                        <div className="font-mono text-2xl font-bold leading-none text-[#F7F9FC] tabular-nums">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs text-[#C5D0DC]">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT FOUNDER CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {founders.map((founder, index) => (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                <SpotlightFrame
                  theme="dark"
                  tilt
                  className="pts-card-lift pts-surface-charcoal group relative h-full overflow-hidden rounded-2xl border border-[#1E3A5F] transition-colors duration-200 hover:border-[#00D9FF]"
                >
                  <ImageReveal
                    src={founder.image}
                    alt={`${founder.name} — ${founder.designation} at PTS`}
                    aspectClassName="h-[325px] w-full sm:h-[345px]"
                    objectPosition="portrait"
                    overlayClassName="bg-[linear-gradient(180deg,transparent_58%,rgba(4,10,19,0.78)_100%)]"
                  >
                    {founder.linkedin && (
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${founder.name} LinkedIn profile`}
                        className="absolute bottom-4 right-4 z-20 grid h-11 w-11 place-items-center rounded-lg border border-[#00D9FF]/60 bg-[#040A13]/90 text-[#35E6FF] transition-colors duration-200 hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#071525]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </ImageReveal>

                  <div className="relative px-5 py-5 text-center sm:px-6">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#F7F9FC]">
                      {founder.name}
                    </h3>

                    <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                      {founder.designation}
                    </p>

                    <div className="mx-auto mt-3 h-px w-12 bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]" />
                  </div>
                </SpotlightFrame>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Verified Core Engineering & Delivery Team Strip */}
        <RevealBlock className="mt-12 border-t border-[#1E3A5F] pt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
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

          <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {coreTeam.map((member) => (
              <StaggerItem key={member.id}>
                <div className="pts-surface-charcoal group h-full overflow-hidden rounded-xl border border-[#1E3A5F] transition hover:-translate-y-0.5 hover:border-[#00D9FF]">
                  <div className="relative h-48 overflow-hidden bg-gradient-to-b from-[#0F2036] to-[#060E1A]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.designation}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        member.isCutout
                          ? "pts-img-crisp object-contain object-bottom px-2 pt-2"
                          : "pts-img-portrait object-cover"
                      }`}
                    />
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                        className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-md border border-[#00D9FF]/45 bg-[#040A13]/90 text-[#35E6FF] transition hover:bg-[#00D9FF] hover:text-[#071525]"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <div className="p-3.5">
                    <h4 className="truncate font-display text-sm font-bold text-[#F7F9FC]">
                      {member.name}
                    </h4>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#35E6FF]">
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