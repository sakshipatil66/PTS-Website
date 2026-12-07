import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS, VERIFIED_PTS_TEAM } from "@/data/mediaAssets";
import { PTS_GOOGLE_MAPS_URL } from "@/lib/location";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Palette,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";

const squads = [
  {
    icon: Code2,
    title: "Web & Application Engineering",
    description:
      "Full-stack engineers shipping fast React, Next.js, Node.js, and mobile platforms.",
  },
  {
    icon: BriefcaseBusiness,
    title: "CRM, ERP & Custom Software",
    description:
      "Systems architects designing billing, inventory, and workflow automation suites.",
  },
  {
    icon: Palette,
    title: "UI/UX & Corporate Branding",
    description:
      "Product designers crafting intuitive interfaces, logo identities, and brand collateral.",
  },
  {
    icon: Megaphone,
    title: "Performance & Growth Marketing",
    description:
      "Search optimization, paid acquisition, analytics, and local visibility specialists.",
  },
  {
    icon: ShieldCheck,
    title: "Cloud, DevOps & QA Security",
    description:
      "Infrastructure reliability engineers handling OWASP checks, cloud deployment, and uptime.",
  },
  {
    icon: Users,
    title: "Incorporation & Hiring Advisory",
    description:
      "Dedicated specialists supporting company setup, talent recruitment, and commercial real estate.",
  },
];

const officeGallery = [
  {
    src: MEDIA_PHOTOS.about.ptsTeamGroup,
    alt: "Pawar Technology Services Pune office conference space",
  },
  {
    src: MEDIA_PHOTOS.about.ptsCultureOne,
    alt: "PTS software engineer coding inside Pune workspace",
  },
  {
    src: MEDIA_PHOTOS.about.ptsCultureTwo,
    alt: "PTS web engineer testing client delivery",
  },
  {
    src: MEDIA_PHOTOS.about.ptsCultureThree,
    alt: "Pawar Technology Services architectural corporate skyline visual",
  },
];

const Team = () => {
  const founders = VERIFIED_PTS_TEAM.filter(
    (member) => member.department === "Directors"
  );
  const coreTeam = VERIFIED_PTS_TEAM.filter(
    (member) => member.department !== "Directors"
  );

  return (
    <Layout>
      <SeoHead
        title="Leadership & Team | Pawar Technology Services (PTS)"
        description="Meet founders Chetan Pawar and Rahul Pawar alongside our verified Pune engineering, project management, and digital growth leads at Pawar Technology Services."
        path="/team"
      />

      <SubpageHero
        variant="framed"
        eyebrow="Leadership & Culture"
        title="The People Behind"
        accentTitle="Pawar Technology Services."
        description="Based in Camp, Pune, our leadership and multidisciplinary delivery squads combine engineering rigor, clear design thinking, and practical business advisory."
        image={MEDIA_PHOTOS.about.ptsTeamGroup}
        imageAlt="Pawar Technology Services full leadership, engineering, and delivery team in Pune"
        imageFit="contain"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "About", to: "/about" },
          { label: "Leadership & Team" },
        ]}
        actions={
          <>
            <Link to="/careers" className="pts-btn-cyan">
              <span>Join Our Pune Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="pts-btn-secondary-dark">
              Contact Leadership
            </Link>
          </>
        }
        rightSlot={
          <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em] text-[#35E6FF]">
            <span>Boulevard Towers · Pune</span>
            <span className="text-[#94A3B8]">Est. 2024</span>
          </div>
        }
      />

      {/* Founders Section — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Founding Directors"
            theme="light"
            rightLabel="Hands-On Leadership"
          />

          <SectionHeader
            eyebrow="Founding Leadership"
            title="Guided by Builders &"
            editorialAccent="Business Operators."
            description="Direct founder involvement on architecture, client outcomes, and long-term partnerships."
            theme="light"
          />

          <StaggerGrid className="grid gap-8 lg:grid-cols-2">
            {founders.map((founder) => (
              <StaggerItem key={founder.id} className="h-full">
              <SpotlightFrame
                theme="light"
                className="group grid h-full grid-cols-1 overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_40px_rgba(7,17,31,0.06)] transition hover:border-[#0077B6] sm:grid-cols-[0.85fr_1.15fr]"
              >
                <ImageReveal
                  src={founder.image}
                  alt={`${founder.name} — ${founder.designation} at Pawar Technology Services`}
                  aspectClassName="aspect-[4/5] w-full sm:aspect-auto sm:h-full sm:min-h-[340px]"
                  objectPosition="portrait"
                />

                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                      {founder.designation}
                    </p>
                    <h2 className="pts-subsection-title mt-2 text-[#07111F]">
                      {founder.name}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#475569]">
                      {founder.bio}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5">
                    {founder.linkedin && (
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pts-btn-cyan text-sm"
                      >
                        <Linkedin className="h-4 w-4" />
                        <span>LinkedIn Profile</span>
                      </a>
                    )}
                    <a
                      href="mailto:Pawartechnologyservices@gmail.com"
                      className="pts-btn-secondary-light text-sm"
                    >
                      <Mail className="h-4 w-4 text-[#0077B6]" />
                      <span>Email Team</span>
                    </a>
                  </div>
                </div>
              </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Core Management & Engineering Leads */}
          <div className="mt-16">
            <SectionHeader
              eyebrow="Core Engineering & Delivery Leads"
              title="Management, Web, Software &"
              editorialAccent="Growth Leads."
              theme="light"
            />
            <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {coreTeam.map((member) => (
                <StaggerItem key={member.id}>
                <article
                  className="group h-full overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white transition hover:-translate-y-1 hover:border-[#0077B6] hover:shadow-lg"
                >
                  <div
                    className={`relative aspect-[4/4.2] overflow-hidden ${
                      member.isCutout
                        ? "border-b border-[#E2E8F0] bg-[#FAFBFD]"
                        : "bg-[#071525]"
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.designation}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        member.isCutout
                          ? "pts-img-crisp object-contain object-bottom px-3 pt-3"
                          : "pts-img-portrait object-cover object-[50%_15%]"
                      }`}
                    />
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn profile`}
                        className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-lg bg-[#071525]/90 text-[#35E6FF] transition hover:bg-[#00D9FF] hover:text-[#071525]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                      {member.designation}
                    </p>
                    <h3 className="pts-card-title mt-1 text-[#07111F]">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {member.bio}
                    </p>
                  </div>
                </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Practice Squads — Obsidian Cinema */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-y border-[#14283D] text-[#F7F9FC]">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Delivery Squads"
            theme="dark"
            rightLabel="6 Core Practices"
          />

          <SectionHeader
            eyebrow="Practice Groups"
            title="Coordinated Multidisciplinary"
            editorialAccent="Delivery Squads."
            description="Every engagement combines the exact engineering, design, growth, and compliance expertise required."
            theme="dark"
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {squads.map((squad) => {
              const Icon = squad.icon;
              return (
                <StaggerItem key={squad.title}>
                <SpotlightFrame
                  theme="dark"
                  className="pts-glass-dark h-full p-7 transition hover:-translate-y-1 hover:border-[#00D9FF]/60"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#00D9FF]/35 bg-[#071525] text-[#00D9FF]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="pts-card-title mt-5 text-[#F7F9FC]">
                    {squad.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C7D2DE]">
                    {squad.description}
                  </p>
                </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Authentic Pune Office Culture Gallery — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Pune Studio Culture"
            theme="light"
            rightLabel="Boulevard Towers · Camp"
          />
          <SectionHeader
            eyebrow="Inside Boulevard Towers, Pune"
            title="Life & Collaboration"
            editorialAccent="at PTS."
            theme="light"
            rightSlot={
              <a
                href={PTS_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 text-xs font-semibold text-[#475569] transition-colors hover:text-[#0077B6]"
              >
                <MapPin className="h-4 w-4 text-[#0077B6]" />
                <span>Sadhu Vaswani Chowk, Camp, Pune</span>
              </a>
            }
          />

          <div className="space-y-6">
            <RevealBlock>
              <div className="overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#040A13] shadow-[0_14px_38px_rgba(7,17,31,0.08)]">
                <div className="aspect-[12/5] w-full overflow-hidden bg-[#040A13]">
                  <img
                    src={officeGallery[0].src}
                    alt={officeGallery[0].alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#14283D] bg-[#071525] px-5 py-3 text-xs text-[#C7D2DE]">
                  <span className="font-mono font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                    Pawar Technology Services · Pune Team
                  </span>
                  <span>Boulevard Towers, Camp, Pune</span>
                </div>
              </div>
            </RevealBlock>

            <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {officeGallery.slice(1).map((photo) => {
                const isPortraitDesk =
                  photo.src === MEDIA_PHOTOS.about.ptsCultureTwo;
                return (
                  <StaggerItem key={photo.src}>
                    <ImageReveal
                      src={photo.src}
                      alt={photo.alt}
                      priority
                      fit={isPortraitDesk ? "contain" : "cover"}
                      objectPosition={isPortraitDesk ? "portrait" : "center"}
                      aspectClassName="aspect-[16/10] w-full"
                      className="rounded-2xl border border-[#D5DEE8] bg-[#040A13] shadow-[0_12px_32px_rgba(7,17,31,0.06)]"
                      imgClassName={isPortraitDesk ? "" : "hover:scale-[1.03]"}
                      overlayClassName="hidden"
                    />
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <RevealBlock className="pts-glass-dark relative mt-14 flex flex-col items-start justify-between gap-6 overflow-hidden p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />
            <div>
              <p className="pts-eyebrow text-[#00D9FF]">Build With Us</p>
              <h3 className="pts-subsection-title mt-2">
                Want to collaborate or join our Pune team?
              </h3>
              <p className="pts-lead mt-2 text-[#C7D2DE]">
                Explore open full-time &amp; internship roles or speak directly
                with our project advisory desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/careers" className="pts-btn-cyan">
                <span>View Open Roles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+919096649556" className="pts-btn-secondary-dark">
                <Phone className="h-4 w-4 text-[#00D9FF]" />
                <span>+91 9096649556</span>
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
