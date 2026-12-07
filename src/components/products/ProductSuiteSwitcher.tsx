import { Link } from "react-router-dom";
import {
  Building2,
  CreditCard,
  GraduationCap,
  LayoutGrid,
  Users,
} from "lucide-react";

type SuiteKey = "crm" | "erp" | "billing" | "lms";

interface ProductSuiteSwitcherProps {
  current: SuiteKey;
}

const SUITES: {
  id: SuiteKey;
  short: string;
  label: string;
  to: string;
  icon: typeof Users;
}[] = [
  {
    id: "crm",
    short: "CRM",
    label: "Sales & Pipeline",
    to: "/products/crm",
    icon: Users,
  },
  {
    id: "erp",
    short: "ERP",
    label: "Unified Operations",
    to: "/products/erp",
    icon: Building2,
  },
  {
    id: "billing",
    short: "BIS",
    label: "GST Billing & Invoices",
    to: "/products/billing",
    icon: CreditCard,
  },
  {
    id: "lms",
    short: "LMS",
    label: "Learning Platform",
    to: "/products/lms",
    icon: GraduationCap,
  },
];

/**
 * Compact sub-navigation strip enabling instant comparison & switching
 * across all four PTS proprietary business software platforms.
 */
export default function ProductSuiteSwitcher({
  current,
}: ProductSuiteSwitcherProps) {
  return (
    <div
      aria-label="PTS Software Suite Navigation"
      className="border-b border-[#14283D] bg-[#040A13] py-3.5 text-white"
    >
      <div className="pts-container flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto sm:w-auto">
          <span className="hidden shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8] lg:inline">
            PTS Software Suites:
          </span>
          {SUITES.map((suite) => {
            const Icon = suite.icon;
            const active = suite.id === current;
            return (
              <Link
                key={suite.id}
                to={suite.to}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:min-h-[40px] sm:min-w-0 sm:justify-start ${
                  active
                    ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                    : "border-[#14283D] bg-[#081322] text-[#C7D2DE] hover:border-[#00D9FF]/60 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="font-mono font-bold">{suite.short}</span>
                <span className="hidden opacity-80 sm:inline">· {suite.label}</span>
              </Link>
            );
          })}
        </div>

        <Link
          to="/products#suite-matrix"
          className="inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#1E3A5F] bg-[#071525] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#35E6FF] transition-colors hover:border-[#00D9FF]"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Compare Suites</span>
        </Link>
      </div>
    </div>
  );
}
