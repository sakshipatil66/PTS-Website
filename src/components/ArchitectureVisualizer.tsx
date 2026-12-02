import { useState } from "react";
import { Layers, Maximize2, Minimize2, ShieldCheck } from "lucide-react";
import ProductAssembly3D, {
  SIX_LAYER_SPECS,
} from "@/components/three/ProductAssembly3D";
import { ArchitecturalCorners } from "@/components/common/MotionPrimitives";

interface LayerDetail {
  id: string;
  code: string;
  title: string;
  capabilityType: "Verified PTS Capability" | "Reference Pattern";
  stack: string;
  description: string;
  guarantees: string[];
}

const LAYER_DETAILS: LayerDetail[] = [
  {
    id: "frontend",
    code: "01 · FRONTEND",
    title: "UI & Client Experience Layer",
    capabilityType: "Verified PTS Capability",
    stack: "React 18 · TypeScript · Tailwind CSS · GSAP · Three.js",
    description:
      "Accessible single-page interfaces, multi-role executive consoles, interactive calculators, and responsive mobile-first layouts built for fast interaction.",
    guarantees: [
      "WCAG AA contrast and keyboard navigation across forms",
      "Reduced-motion and software-WebGL fallbacks",
      "Zero client-side hardcoded secret exposure",
    ],
  },
  {
    id: "backend",
    code: "02 · BACKEND",
    title: "Domain APIs & Business Services",
    capabilityType: "Verified PTS Capability",
    stack: "Node.js · Express · TypeScript · Zod Schema Validation",
    description:
      "Server-side REST orchestration handling CRM pipelines, appointment conflict checks, client portal updates, support tickets, and AI lead triage.",
    guarantees: [
      "Strict request schema validation with Zod",
      "Duplicate booking & slot collision protection",
      "Atomic queue-serialized storage writes",
    ],
  },
  {
    id: "api",
    code: "03 · API MESH",
    title: "API Integration & Webhook Gateway",
    capabilityType: "Reference Pattern",
    stack: "REST · Bearer Auth · SMTP / WhatsApp · Gemini SDK",
    description:
      "Structured integration bridge connecting payment gateways, transactional alerts, CRM synchronization, and optional Google Gemini advisory assistance.",
    guarantees: [
      "Graceful degradation when optional AI/cloud keys are absent",
      "Server-side proxy isolation for private credentials",
      "Structured audit logging on sensitive mutations",
    ],
  },
  {
    id: "database",
    code: "04 · DATABASE",
    title: "Data Persistence & Transactional Ledger",
    capabilityType: "Verified PTS Capability",
    stack: "Structured JSON Ledger · PostgreSQL · Firebase Realtime / Firestore",
    description:
      "Durable operational persistence tailored to client scale—supporting local persistent volumes as well as hosted SQL or cloud document engines.",
    guarantees: [
      "Normalized CRM, ticket, project, and booking records",
      "Clean CSV exports for reporting & finance reconciliation",
      "Non-destructive schema evolution",
    ],
  },
  {
    id: "cloud",
    code: "05 · CLOUD INFRA",
    title: "Cloud & Infrastructure Layer",
    capabilityType: "Reference Pattern",
    stack: "Node Runtime · Vite Dist Bundle · AWS / Docker / CDN Ready",
    description:
      "Unified production delivery where Express serves static compiled bundles cleanly alongside `/api/*` endpoints and SPA history fallback.",
    guarantees: [
      "Long-lived static caching + no-store HTML/API headers",
      "Health-check readiness endpoint (/api/health)",
      "Environment-configured data directory paths",
    ],
  },
  {
    id: "security",
    code: "06 · SECURITY",
    title: "Security, RBAC & Audit Controls",
    capabilityType: "Verified PTS Capability",
    stack: "HMAC-SHA256 Sessions · Scoped RBAC · Token Revocation",
    description:
      "End-to-end session verification separating public enquiries, authenticated Client Portal access, and Admin CRM operations.",
    guarantees: [
      "Signed session tokens with persistent revocation store",
      "Role isolation between client portal and admin CRM",
      "Server-side authorization on all protected downloads",
    ],
  },
];

export default function ArchitectureVisualizer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [explodeFactor, setExplodeFactor] = useState(0.72);
  const activeLayer = LAYER_DETAILS[selectedIndex] ?? LAYER_DETAILS[0];

  return (
    <div className="rounded-2xl border border-[#14283D] bg-[#071525] p-5 text-white sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#14283D] pb-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
            Interactive 6-Layer System Explorer
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
            How PTS Unifies Frontend, APIs, Data &amp; Security
          </h3>
        </div>

        {/* Explode / Assemble Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setExplodeFactor(0.05)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              explodeFactor < 0.35
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#35E6FF]"
                : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:text-white"
            }`}
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span>Assemble</span>
          </button>
          <button
            type="button"
            onClick={() => setExplodeFactor(0.95)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              explodeFactor >= 0.7
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#35E6FF]"
                : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:text-white"
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Explode Stack</span>
          </button>
          <label className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
            <span>Spread</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(explodeFactor * 100)}
              onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
              aria-label="Architecture 3D layer separation slider"
              className="h-1.5 w-24 accent-[#00D9FF] cursor-pointer"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: 3D Object Assembly & Disassembly Viewport */}
        <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-xl border border-[#14283D] bg-[#040A13] lg:col-span-6">
          <ArchitecturalCorners theme="dark" />
          <ProductAssembly3D
            selectedIndex={selectedIndex}
            onSelectLayer={setSelectedIndex}
            explodeFactor={explodeFactor}
            className="flex-1"
          />
          <div className="flex items-center justify-between border-t border-[#14283D] bg-[#071525] px-4 py-2.5 text-xs">
            <span className="font-mono text-[#35E6FF]">{activeLayer.code}</span>
            <span className="text-[#94A3B8]">
              Click any 3D tier or layer card to inspect
            </span>
          </div>
        </div>

        {/* Right: 6 Layer Selector Cards + Active Technical Breakdown */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SIX_LAYER_SPECS.map((spec, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={spec.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`rounded-lg border p-2.5 text-left transition-colors ${
                    active
                      ? "border-[#00D9FF] bg-[#0B1930] text-white"
                      : "border-[#14283D] bg-[#040A13] text-[#C5D0DC] hover:border-[#3478F6]"
                  }`}
                >
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#00D9FF]">
                    {spec.code}
                  </span>
                  <span className="mt-1 block text-xs font-semibold leading-snug">
                    {spec.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 rounded-xl border border-[#14283D] bg-[#040A13] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14283D] pb-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#00D9FF]" />
                <h4 className="font-display text-base font-bold text-white">
                  {activeLayer.title}
                </h4>
              </div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                {activeLayer.capabilityType}
              </span>
            </div>

            <p className="mt-3 font-mono text-xs text-[#00D9FF]">
              {activeLayer.stack}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#C5D0DC] sm:text-sm">
              {activeLayer.description}
            </p>

            <ul className="mt-4 space-y-2 border-t border-[#14283D] pt-3">
              {activeLayer.guarantees.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#E2E8F0]"
                >
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
