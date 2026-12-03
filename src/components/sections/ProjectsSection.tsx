import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";

const projects = [
  {
    id: "15",
    image: "/image/jewelskart.png",
    name: "Jewelskart India",
    category: "E-Commerce Platform",
    stack: "React · Node.js · OWASP Audited",
    outcome: "High-trust fine jewellery storefront & curated mobile checkout",
    tagline:
      "A modern jewellery e-commerce platform designed to provide a smooth and engaging online shopping experience.",
    tags: ["Jewellery", "E-Commerce"],
    link: "https://www.jewelskartindia.com/",
    surface: "#040A13",
  },
  {
    id: "20",
    image: "/image/brand/Shubh Interiors.png",
    name: "Shubh Interiors",
    category: "Architecture & Portfolio",
    stack: "React · Custom UI · Lead Routing",
    outcome: "Turnkey interior showcase built for residential & workspace inquiries",
    tagline:
      "Elegant interior design and renovation showcase crafted to transform modern spaces into stylish, functional environments.",
    tags: ["Interior Design", "Architecture"],
    link: "https://www.shubhinteriors.com/",
    surface: "#07111F",
  },
  {
    id: "16",
    image: "/image/brand/Baba Reeba Club.png",
    name: "Baba Reeba Club",
    category: "Hospitality Experience",
    stack: "React · Responsive Booking UI",
    outcome: "Cohesive digital flagship showcasing events, dining & membership",
    tagline:
      "A visually engaging hospitality and club website created to showcase services, experiences, and brand atmosphere.",
    tags: ["Hospitality", "Digital Experience"],
    link: "https://www.babareeba.club/",
    surface: "#081424",
  },
  {
    id: "6",
    image: "/image/brand/Z.png",
    name: "Zarinova",
    category: "Events & Booking",
    stack: "Next.js · Node.js · PostgreSQL",
    outcome: "Interactive event showcase paired with direct booking management",
    tagline:
      "An animation-rich event and entertainment platform supporting dynamic showcases and direct booking management.",
    tags: ["Events", "Entertainment"],
    link: "https://www.zarinova.in/",
    surface: "#050E1A",
  },
  {
    id: "23",
    image: "/image/brand/Kirti.png",
    name: "Kirtinail Studio",
    category: "Studio Platform",
    stack: "React · Node.js · Booking Flows",
    outcome: "Lookbook catalog and streamlined studio appointment experience",
    tagline:
      "A bespoke beauty studio platform designed to showcase nail art craftsmanship, services, and an elevated client booking experience.",
    tags: ["Beauty Studio", "Web Platform"],
    link: "https://kirtinailstudio.com/",
    surface: "#0A182B",
  },
];

type Project = (typeof projects)[number];

type ProjectPanelProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

const ProjectPanel = ({
  project,
  index,
  total,
  progress,
}: ProjectPanelProps) => {
  const segment = 1 / total;
  const start = index * segment;
  const exitStart = start + segment * 0.56;
  const exitEnd = start + segment;

  const x = useTransform(
    progress,
    [start, exitStart, exitEnd],
    ["0%", "0%", index === total - 1 ? "0%" : "-112%"]
  );

  const scale = useTransform(
    progress,
    [start, exitStart, exitEnd],
    [1, 1, index === total - 1 ? 1 : 0.985]
  );

  const pointerX = useMotionValue(0);

  const smoothPointerX = useSpring(pointerX, {
    stiffness: 125,
    damping: 22,
    mass: 0.35,
  });

  const screenshotX = useTransform(smoothPointerX, [-0.5, 0.5], [-7, 7]);
  const screenshotScale = useTransform(
    smoothPointerX,
    [-0.5, 0, 0.5],
    [1.008, 1, 1.008]
  );

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x,
        scale,
        zIndex: total - index,
        backgroundColor: project.surface,
      }}
      className="
        pts-stage-shell absolute inset-x-0 bottom-1 top-0 overflow-hidden rounded-2xl
        border border-[#1C3452] shadow-[0_32px_95px_rgba(4,10,19,0.85)]
        will-change-transform backface-hidden
      "
    >
      <ArchitecturalCorners theme="dark" />
      <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-6 z-0 select-none font-mono text-xs font-semibold tracking-widest text-[#35E6FF] tabular-nums"
      >
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>

      <div className="relative z-10 flex h-full flex-col px-7 pb-5 pt-6 lg:px-9 lg:pb-6 lg:pt-6">
        <div className="shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
              {project.category}
            </span>
            <span className="h-px w-8 bg-[#00D9FF]/40" />
            <span className="font-mono text-xs text-[#C5D0DC]">
              {project.stack}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F7F9FC] xl:text-[34px]">
            {project.name}
          </h3>

          <p className="mt-1.5 max-w-[740px] text-sm leading-relaxed text-[#C5D0DC]">
            {project.tagline}
          </p>
        </div>

        <motion.div
          style={{
            x: screenshotX,
            scale: screenshotScale,
            transformOrigin: "center center",
          }}
          className="relative mt-4 flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-xl border border-[#14283D] bg-[#040A13]"
        >
          <div className="flex items-center justify-between border-b border-[#14283D] bg-[#081322] px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rotate-45 bg-[#00D9FF]" />
              <span className="font-mono text-xs tracking-wider text-[#C5D0DC]">
                {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </span>
            </div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
              Production Build
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 w-full items-center justify-center overflow-hidden bg-[#040A13] p-4 sm:p-5">
            <img
              src={project.image}
              alt=""
              aria-hidden="true"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-2xl"
            />
            <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-40" />
            <img
              src={project.image}
              alt={`${project.name} live platform preview`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              referrerPolicy="no-referrer"
              className="pts-img-crisp relative z-10 block h-full max-h-[clamp(150px,30svh,300px)] max-w-full rounded-lg object-contain object-center drop-shadow-[0_18px_40px_rgba(4,10,19,0.75)]"
            />
          </div>
        </motion.div>

        <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 flex-1 text-xs font-medium text-[#C5D0DC]">
            <span className="mr-2 font-mono uppercase tracking-[0.12em] text-[#00D9FF]">
              Outcome:
            </span>
            {project.outcome}
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to={`/projects/${project.id}`}
              className="pts-btn-secondary-dark px-4 text-xs"
            >
              <span>Project Brief</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="pts-btn-cyan px-4 text-xs"
            >
              <span>View Live Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsShowcase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 24,
    mass: 0.42,
    restDelta: 0.0008,
  });

  const currentMobileProject = projects[mobileIdx];

  const jumpToDesktopProject = (idx: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.12) / projects.length;
    window.scrollTo({
      top: docTop + scrollable * Math.min(0.98, targetProgress),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="selected-portfolio"
      className="bg-obsidian-cinema relative border-t border-[#14283D] text-[#F7F9FC]"
    >
      <AmbientCyanField />
      {/* Header */}
      <div className="pts-container relative z-20 pb-6 pt-16 sm:pb-8 sm:pt-20 lg:pb-10">
        <SectionIndexRail
          chapter="07A"
          label="Selected Portfolio"
          theme="dark"
          rightLabel={`${projects.length} Flagship Launches`}
        />

        <RevealBlock className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="pts-eyebrow text-[#00D9FF]">Production Showcase</p>

            <h2 className="pts-section-title mt-3 text-[#F7F9FC]">
              Ideas{" "}
              <span className="font-editorial font-normal italic text-[#35E6FF]">
                Brought to Life.
              </span>
            </h2>

            <p className="pts-lead mt-3 text-[#C5D0DC]">
              Explore live digital platforms engineered and launched for clients
              across commerce, interiors, hospitality, and events.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 md:mb-1">
            <span className="font-mono text-xs text-[#35E6FF] tabular-nums">
              {projects.length} Featured Builds
            </span>
            <Link to="/projects" className="pts-btn-secondary-dark text-xs">
              <span>All Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
            </Link>
          </div>
        </RevealBlock>
      </div>

      {/* Mobile / Tablet Interactive Project Switcher */}
      <div className="pts-container pb-16 lg:hidden">
        <div className="pts-glass-dark relative overflow-hidden">
          <ArchitecturalCorners theme="dark" />
          <div className="flex items-center justify-between border-b border-[#14283D] px-4 py-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF] tabular-nums">
              {String(mobileIdx + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")} ·{" "}
              {currentMobileProject.category}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous featured project"
                onClick={() =>
                  setMobileIdx((prev) =>
                    prev === 0 ? projects.length - 1 : prev - 1
                  )
                }
                className="grid h-11 w-11 place-items-center rounded-md border border-[#14283D] bg-[#040A13] text-white transition-colors hover:border-[#00D9FF]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next featured project"
                onClick={() =>
                  setMobileIdx((prev) => (prev + 1) % projects.length)
                }
                className="grid h-11 w-11 place-items-center rounded-md border border-[#14283D] bg-[#040A13] text-[#35E6FF] transition-colors hover:border-[#00D9FF]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentMobileProject.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040A13] p-5">
                <img
                  src={currentMobileProject.image}
                  alt=""
                  aria-hidden="true"
                  loading={mobileIdx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-2xl"
                />
                <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
                <img
                  src={currentMobileProject.image}
                  alt={`${currentMobileProject.name} platform preview`}
                  loading={mobileIdx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pts-img-crisp relative z-10 h-full w-full object-contain object-center drop-shadow-[0_14px_30px_rgba(4,10,19,0.7)]"
                />
              </div>

              <div className="p-5">
                <p className="font-mono text-xs text-[#35E6FF]">
                  {currentMobileProject.stack}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F7F9FC]">
                  {currentMobileProject.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C5D0DC]">
                  {currentMobileProject.tagline}
                </p>
                <p className="mt-3 text-xs text-[#35E6FF]">
                  {currentMobileProject.outcome}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={currentMobileProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pts-btn-cyan text-xs"
                  >
                    <span>View Live Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to={`/projects/${currentMobileProject.id}`}
                    className="pts-btn-secondary-dark text-xs"
                  >
                    <span>Project Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-2 border-t border-[#14283D] bg-[#040A13]/80 px-4 py-2.5">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setMobileIdx(idx)}
                aria-label={`Select ${p.name}`}
                className={`min-h-[44px] flex-1 rounded-md font-mono text-xs font-semibold transition-colors tabular-nums ${
                  idx === mobileIdx
                    ? "bg-[#00D9FF] text-[#071525]"
                    : "text-[#C5D0DC] hover:bg-[#0B192B] hover:text-white"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Signature Scroll Stage */}
      <div
        ref={stageRef}
        className="relative hidden overflow-visible lg:block"
        style={{
          height: `${projects.length * 64}vh`,
        }}
      >
        <div className="sticky top-[92px] z-10 h-[calc(100svh-92px)] overflow-hidden">
          <div className="pts-container relative z-10 flex h-full flex-col py-4">
            <div className="relative flex-1" style={{ perspective: 1600 }}>
              {projects
                .slice()
                .reverse()
                .map((project, reversedIndex) => {
                  const originalIndex = projects.length - 1 - reversedIndex;

                  return (
                    <ProjectPanel
                      key={project.id}
                      project={project}
                      index={originalIndex}
                      total={projects.length}
                      progress={smoothScrollProgress}
                    />
                  );
                })}
            </div>

            <div className="mt-3 shrink-0 space-y-2">
              <div className="h-[2px] overflow-hidden bg-[#14283D]">
                <motion.div
                  className="h-full origin-left bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]"
                  style={{ scaleX: smoothScrollProgress }}
                />
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#C5D0DC]">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => jumpToDesktopProject(idx)}
                    className="inline-flex min-h-[32px] items-center truncate rounded px-2 py-1 text-left transition-colors hover:bg-[#0B192B] hover:text-[#F7F9FC]"
                  >
                    <span className="mr-1.5 text-[#00D9FF] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="hidden lg:inline">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;