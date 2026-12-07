import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Calendar,
  Compass,
  Cpu,
  Globe,
  MessageCircle,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { getWhatsAppUrl } from "./WhatsAppButton";
import { SITE_SEARCH_INDEX } from "@/data/techStackData";

const QUICK_ROUTES = [
  {
    label: "Build a Website or E-Commerce Store",
    detail: "Custom frontend, SEO & high-conversion checkout",
    to: "/business/website-development",
    icon: Globe,
  },
  {
    label: "Custom Software, CRM, ERP or Billing",
    detail: "Ready-to-deploy & custom business automation",
    to: "/products",
    icon: Cpu,
  },
  {
    label: "Branding & Company Registration",
    detail: "Identity kits, Private Ltd / LLP setup & advisory",
    to: "/business/company-registration",
    icon: Briefcase,
  },
  {
    label: "Estimate Project Scope & Budget",
    detail: "Interactive scoping planner on our contact hub",
    to: "/contact#estimator",
    icon: Calculator,
  },
  {
    label: "Schedule a Discovery Consultation",
    detail: "Pick an IST slot with our Pune team",
    to: "/appointment",
    icon: Calendar,
  },
];

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

export default function PTSGuideWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"navigate" | "search" | "ask">("navigate");
  const [searchQuery, setSearchQuery] = useState("");
  const [aiConfigured, setAiConfigured] = useState<boolean>(false);
  const [aiAvailable, setAiAvailable] = useState<boolean>(false);
  const [fallbackMatches, setFallbackMatches] = useState<typeof SITE_SEARCH_INDEX>([]);

  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: "assistant",
      text: "Hello! Ask about PTS services, CRM/ERP/Billing software, timelines, or verified case studies.",
    },
  ]);

  const [showWidgetTrigger, setShowWidgetTrigger] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const syncScroll = () => {
      const distFromBottom =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setShowWidgetTrigger(window.scrollY > 520 && distFromBottom > 420);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    fetch("/api/ai/status")
      .then((res) => res.json())
      .then((data: { configured?: boolean; available?: boolean }) => {
        const configured = Boolean(data.configured);
        setAiConfigured(configured);
        setAiAvailable(configured && data.available === true);
      })
      .catch(() => {
        setAiConfigured(false);
        setAiAvailable(false);
      });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SITE_SEARCH_INDEX.slice(0, 6);
    return SITE_SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    ).slice(0, 7);
  }, [searchQuery]);

  const handleNavigate = (to: string) => {
    setOpen(false);
    if (to.includes("#estimator")) {
      navigate("/contact#estimator");
      window.setTimeout(() => {
        const el = document.getElementById("contact-hub-tabs");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 220);
      return;
    }
    navigate(to);
  };

  const findLocalFallbackMatches = (queryText: string) => {
    const tokens = queryText
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 2);
    if (tokens.length === 0) return SITE_SEARCH_INDEX.slice(0, 3);
    const scored = SITE_SEARCH_INDEX.map((item) => {
      const hay = `${item.title} ${item.description} ${item.category} ${item.keywords.join(" ")}`.toLowerCase();
      const score = tokens.reduce((acc, tok) => (hay.includes(tok) ? acc + 1 : acc), 0);
      return { item, score };
    })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.item);
    return scored.length > 0 ? scored : SITE_SEARCH_INDEX.slice(0, 3);
  };

  const handleAskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || asking) return;

    const nextHistory = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(nextHistory);
    setQuestion("");
    setAsking(true);
    setFallbackMatches([]);

    try {
      const response = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmed,
          history: messages.slice(-4),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        answer?: string;
        error?: string;
        fallback?: boolean;
      };
      if (response.ok && data.ok && data.answer) {
        setAiAvailable(true);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.answer! },
        ]);
      } else {
        setAiAvailable(false);
        setFallbackMatches(findLocalFallbackMatches(trimmed));
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text:
              data.error ||
              "Live assistant is currently unavailable. Use Smart Search or connect directly via WhatsApp (+91 90966 49556).",
          },
        ]);
      }
    } catch {
      setAiAvailable(false);
      setFallbackMatches(findLocalFallbackMatches(trimmed));
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Unable to reach our assistant right now. Please use Smart Search or message us directly on WhatsApp.",
        },
      ]);
    } finally {
      setAsking(false);
    }
  };

  return (
    <div
      className={`fixed bottom-[60px] right-3 z-40 flex-col items-end sm:bottom-[68px] sm:right-5 ${
        open || showWidgetTrigger ? "flex" : "hidden"
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="PTS Solution Navigator"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="relative mb-3 flex max-h-[calc(100svh-140px)] w-[calc(100vw-1.75rem)] max-w-[375px] flex-col overflow-hidden rounded-2xl border border-[#1C3452] bg-[#040A13] text-[#F7F9FC] shadow-[0_24px_65px_rgba(4,10,19,0.9)] backdrop-blur-md"
          >
            <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-px" />
            <div className="flex shrink-0 items-center justify-between border-b border-[#14283D] bg-[#071525] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#00D9FF]/45 bg-[#040A13] text-[#00D9FF]">
                  <Compass className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                    PTS Solution Navigator
                  </p>
                  <p className="text-sm font-bold text-[#FFFFFF]">
                    Explore, Search or Consult
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close PTS Guide"
                className="grid h-11 w-11 sm:h-9 sm:w-9 place-items-center rounded-md border border-[#14283D] text-[#C7D2DE] transition-colors hover:border-[#00D9FF] hover:text-[#35E6FF]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Widget Mode Switcher */}
            <div className="grid shrink-0 grid-cols-3 gap-1 border-b border-[#14283D] bg-[#040A13] p-2">
              <button
                type="button"
                onClick={() => setTab("navigate")}
                className={`min-h-[44px] sm:min-h-[38px] rounded-lg py-1.5 text-xs font-semibold transition ${
                  tab === "navigate"
                    ? "bg-[#00D9FF] text-[#071525] font-bold"
                    : "text-[#C7D2DE] hover:bg-[#0B1930]"
                }`}
              >
                Quick Guide
              </button>
              <button
                type="button"
                onClick={() => setTab("search")}
                className={`inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition ${
                  tab === "search"
                    ? "bg-[#00D9FF] text-[#071525] font-bold"
                    : "text-[#C7D2DE] hover:bg-[#0B1930]"
                }`}
              >
                <Search className="h-3 w-3" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => setTab("ask")}
                className={`inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition ${
                  tab === "ask"
                    ? "bg-[#00D9FF] text-[#071525] font-bold"
                    : "text-[#C7D2DE] hover:bg-[#0B1930]"
                }`}
              >
                <Sparkles className="h-3 w-3" />
                <span>Ask PTS</span>
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
            {tab === "navigate" && (
              <div className="divide-y divide-[#14283D] p-2">
                {QUICK_ROUTES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => handleNavigate(item.to)}
                      className="group flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#0B1930]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-[#14283D] bg-[#071525] text-[#00D9FF] group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF] group-hover:text-[#071525]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#FFFFFF]">
                            {item.label}
                          </p>
                          <p className="truncate text-xs text-[#C7D2DE]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#00D9FF] opacity-65 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </button>
                  );
                })}
              </div>
            )}

            {tab === "search" && (
              <div className="p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00D9FF]" />
                  <input
                    type="text"
                    aria-label="Search PTS services, products, and pages"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search CRM, ERP, GST, Web, Portal..."
                    className="h-10 w-full rounded-lg border border-[#14283D] bg-[#071525] pl-9 pr-3 text-xs text-[#FFFFFF] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:outline-none"
                  />
                </div>
                <div className="mt-2.5 max-h-60 space-y-1 overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <p className="py-5 text-center text-xs text-[#94A3B8]">
                      No direct matches. Try &ldquo;CRM&rdquo;, &ldquo;ERP&rdquo;, &ldquo;Portal&rdquo;, or &ldquo;SEO&rdquo;.
                    </p>
                  ) : (
                    searchResults.map((item) => (
                      <button
                        key={item.to}
                        type="button"
                        onClick={() => handleNavigate(item.to)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-transparent px-3 py-2 text-left transition hover:border-[#14283D] hover:bg-[#0B1930]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#FFFFFF]">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-[#C7D2DE]">
                            {item.category} · {item.description}
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === "ask" && (
              <div className="p-3">
                {!aiConfigured || !aiAvailable ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#14283D] bg-[#071525] p-4 text-xs leading-5 text-[#C7D2DE]">
                      <p className="font-semibold text-[#FFFFFF]">
                        Guided Service Concierge
                      </p>
                      <p className="mt-1.5">
                        Live AI assistant is currently offline. Use the interactive Solution Finder questionnaire or search across PTS services and software platforms, or speak directly with our Pune engineering desk.
                      </p>
                      <div className="mt-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            navigate("/");
                            window.setTimeout(() => {
                              document
                                .getElementById("solution-finder")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }, 220);
                          }}
                          className="h-11 sm:h-9 rounded-lg border border-[#00D9FF]/50 bg-[#040A13] px-3 text-xs font-semibold text-[#35E6FF]"
                        >
                          Open Smart Solution Finder
                        </button>
                        <button
                          type="button"
                          onClick={() => setTab("search")}
                          className="h-11 sm:h-9 rounded-lg bg-[#14283D] px-3 text-xs font-semibold text-[#FFFFFF]"
                        >
                          Search Catalog
                        </button>
                      </div>
                    </div>
                    {fallbackMatches.length > 0 && (
                      <div className="rounded-xl border border-[#14283D] bg-[#071525] p-3">
                        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#00D9FF]">
                          Recommended Catalog Pages
                        </p>
                        <div className="space-y-1">
                          {fallbackMatches.map((item) => (
                            <button
                              key={item.to}
                              type="button"
                              onClick={() => handleNavigate(item.to)}
                              className="flex min-h-[44px] sm:min-h-0 w-full items-center justify-between rounded-lg bg-[#040A13] px-2.5 py-1.5 text-left text-xs text-[#F7F9FC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                            >
                              <span className="truncate font-medium">{item.title}</span>
                              <ArrowRight className="h-3 w-3 shrink-0 text-[#00D9FF]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
                      {messages.map((m, idx) => (
                        <div
                          key={idx}
                          className={`rounded-xl px-3 py-2 text-xs leading-5 ${
                            m.role === "user"
                              ? "ml-6 bg-[#00D9FF] font-semibold text-[#071525]"
                              : "mr-4 border border-[#14283D] bg-[#071525] text-[#C7D2DE]"
                          }`}
                        >
                          {m.text}
                        </div>
                      ))}
                    </div>
                    <form noValidate onSubmit={handleAskSubmit} className="mt-2.5 flex gap-2">
                      <input
                        type="text"
                        aria-label="Ask about PTS services or products"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ask about PTS services or products..."
                        className="h-10 flex-1 rounded-lg border border-[#14283D] bg-[#071525] px-3 text-xs text-[#FFFFFF] placeholder:text-[#64748B] focus:border-[#00D9FF] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={asking}
                        aria-label="Send question"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#00D9FF] text-[#071525] transition hover:bg-[#35E6FF] disabled:opacity-50"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            )}

            </div>

            <div className="shrink-0 border-t border-[#14283D] bg-[#071525] px-4 py-3">
              <a
                href={getWhatsAppUrl(
                  "Hello Pawar Technology Services, I would like guidance on the right solution for my business."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#35E6FF] to-[#00D9FF] text-xs font-bold text-[#071525] transition-opacity hover:opacity-95"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Direct WhatsApp With Pune Team</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close PTS Solution Finder" : "Open PTS Solution Finder"}
        aria-expanded={open}
        className="flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-xl border border-[#00D9FF]/45 bg-[#071525]/95 px-2.5 text-xs font-semibold text-[#FFFFFF] shadow-[0_12px_32px_rgba(4,10,19,0.72)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#00D9FF] hover:bg-[#0B1930] sm:px-3.5"
      >
        <Compass className="h-4 w-4 text-[#00D9FF]" />
        <span className="hidden md:inline">Solution Finder</span>
      </button>
    </div>
  );
}
