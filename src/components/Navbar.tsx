import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  Calendar,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  FileCheck2,
  FolderKanban,
  Handshake,
  Landmark,
  Layers,
  LineChart,
  Menu,
  Megaphone,
  Palette,
  Quote,
  Receipt,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import BookingModal from "./BookingModal";

const logo = "/image/log.png";

const serviceItems = [
  {
    title: "Website & App Development",
    description: "Websites, portals & mobile applications.",
    href: "/business/website-development",
    icon: Code2,
  },
  {
    title: "Software Solutions",
    description: "CRM, ERP, billing & custom systems.",
    href: "/business/software-development",
    icon: BriefcaseBusiness,
  },
  {
    title: "Company Registration",
    description: "Pvt. Ltd., LLP & proprietorship setup.",
    href: "/business/company-registration",
    icon: FileCheck2,
  },
  {
    title: "Corporate Branding",
    description: "Logo, company profile & identity kits.",
    href: "/business/branding",
    icon: Palette,
  },
  {
    title: "Digital Marketing",
    description: "SEO, paid media, social & analytics.",
    href: "/business/digital-marketing",
    icon: Megaphone,
  },
  {
    title: "Hiring Support",
    description: "Sourcing, screening & onboarding.",
    href: "/business/support-hiring",
    icon: Users,
  },
  {
    title: "Real Estate & Loan Assistance",
    description: "Commercial office & finance facilitation.",
    href: "/business/real-estate",
    icon: Landmark,
  },
];

const specializedLinks = [
  { label: "Industries We Serve", href: "/industries" },
  { label: "Technology Stack", href: "/tech-stack" },
  { label: "Cloud Infrastructure", href: "/it/cloud" },
  { label: "DevOps & CI/CD", href: "/it/devops" },
  { label: "Cybersecurity & QA", href: "/it/cybersecurity" },
  { label: "Partners", href: "/partners" },
  { label: "Trusted Clients", href: "/trusted-business-partners" },
  { label: "Leadership & Team", href: "/team" },
];

const itMobileLinks = [
  { title: "Cloud Infrastructure", href: "/it/cloud", icon: Cloud },
  { title: "DevOps & CI/CD", href: "/it/devops", icon: Terminal },
  { title: "Cybersecurity & QA", href: "/it/cybersecurity", icon: ShieldCheck },
];

const workDropdownItems = [
  {
    title: "Projects",
    description: "Delivered web platforms, apps & QA rollouts.",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    title: "Case Studies",
    description: "Client delivery dossiers with real metrics.",
    href: "/case-studies",
    icon: Award,
  },
  {
    title: "Testimonials",
    description: "Verified client feedback across sectors.",
    href: "/testimonials",
    icon: Quote,
  },
  {
    title: "Growth Results",
    description: "Attribution frameworks & acquisition velocity.",
    href: "/growth-results",
    icon: LineChart,
  },
];

const companyDropdownItems = [
  {
    title: "Leadership & Team",
    description: "Meet our Pune founders, engineers & delivery leads.",
    href: "/team",
    icon: Users,
  },
  {
    title: "Partners",
    description: "Collaboration programs & strategic alliances.",
    href: "/partners",
    icon: Handshake,
  },
  {
    title: "Trusted Clients",
    description: "25+ client brands & industry verticals.",
    href: "/trusted-business-partners",
    icon: Building2,
  },
  {
    title: "Careers",
    description: "Open engineering, design & growth roles.",
    href: "/careers",
    icon: BriefcaseBusiness,
  },
  {
    title: "Technology Stack",
    description: "6-layer architecture, cloud & security standards.",
    href: "/tech-stack",
    icon: Cpu,
  },
];

const productDropdownItems = [
  {
    title: "CRM Platform",
    description: "Lead management, deal stages & follow-up automation.",
    href: "/products/crm",
    icon: Users,
  },
  {
    title: "Enterprise ERP",
    description: "Finance, inventory, HR & operations in one suite.",
    href: "/products/erp",
    icon: Layers,
  },
  {
    title: "Billing & Invoicing (BIS)",
    description: "GST billing, recurring invoices & reconciliation.",
    href: "/products/billing",
    icon: Receipt,
  },
  {
    title: "LMS Platform",
    description: "Course management, certification & learner analytics.",
    href: "/products/lms",
    icon: Sparkles,
  },
];

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const servicesRef = useRef<HTMLDivElement | null>(null);
  const productsRef = useRef<HTMLDivElement | null>(null);
  const workRef = useRef<HTMLDivElement | null>(null);
  const companyRef = useRef<HTMLDivElement | null>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement | null>(null);
  const productsTriggerRef = useRef<HTMLButtonElement | null>(null);
  const workTriggerRef = useRef<HTMLButtonElement | null>(null);
  const companyTriggerRef = useRef<HTMLButtonElement | null>(null);
  const servicesHoverAtRef = useRef<number>(0);
  const productsHoverAtRef = useRef<number>(0);
  const workHoverAtRef = useRef<number>(0);
  const companyHoverAtRef = useRef<number>(0);

  const focusMenuItem = (
    container: HTMLDivElement | null,
    index: "first" | "last" = "first"
  ) => {
    window.requestAnimationFrame(() => {
      if (!container) return;
      const items = Array.from(
        container.querySelectorAll<HTMLElement>(
          '[role="menu"] a[href], [role="menu"] button:not([disabled])'
        )
      );
      if (items.length === 0) return;
      const target = index === "first" ? items[0] : items[items.length - 1];
      target.focus();
    });
  };

  const handleMenuContainerKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    containerRef: React.RefObject<HTMLDivElement | null>,
    triggerRef: React.RefObject<HTMLButtonElement | null>,
    closeMenu: () => void
  ) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      triggerRef.current?.focus();
      return;
    }

    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;
    const items = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[role="menu"] a[href], [role="menu"] button:not([disabled])'
      )
    );
    if (items.length === 0) return;

    event.preventDefault();
    const activeIndex = items.indexOf(document.activeElement as HTMLElement);
    let nextIndex = 0;

    if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    } else if (event.key === "ArrowDown") {
      nextIndex = activeIndex >= 0 ? (activeIndex + 1) % items.length : 0;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        activeIndex >= 0
          ? (activeIndex - 1 + items.length) % items.length
          : items.length - 1;
    }

    items[nextIndex]?.focus();
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (servicesRef.current && !servicesRef.current.contains(target)) {
        setServicesOpen(false);
      }
      if (productsRef.current && !productsRef.current.contains(target)) {
        setProductsOpen(false);
      }
      if (workRef.current && !workRef.current.contains(target)) {
        setWorkOpen(false);
      }
      if (companyRef.current && !companyRef.current.contains(target)) {
        setCompanyOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setProductsOpen(false);
        setWorkOpen(false);
        setCompanyOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setProductsOpen(false);
    setWorkOpen(false);
    setCompanyOpen(false);
    setMobileServicesOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname]);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  const servicesActive =
    location.pathname.startsWith("/services") ||
    location.pathname.startsWith("/business") ||
    location.pathname.startsWith("/it");

  const productsActive = location.pathname.startsWith("/products");

  const workActive =
    location.pathname.startsWith("/projects") ||
    location.pathname.startsWith("/case-studies") ||
    location.pathname.startsWith("/testimonials") ||
    location.pathname.startsWith("/growth-results");

  const companyActive =
    location.pathname.startsWith("/team") ||
    location.pathname.startsWith("/partners") ||
    location.pathname.startsWith("/trusted-business-partners") ||
    location.pathname.startsWith("/careers") ||
    location.pathname.startsWith("/tech-stack");

  const useSolidHeader =
    !isHome ||
    scrolled ||
    isOpen ||
    servicesOpen ||
    productsOpen ||
    workOpen ||
    companyOpen;

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[100] px-2 pt-2 sm:px-3 sm:pt-3 xl:px-5">
        <div
          className={`relative mx-auto max-w-[1380px] rounded-2xl border transition-all duration-300 ${
            useSolidHeader
              ? "border-[#1E3A5F] bg-[#071525]/95 shadow-[0_22px_56px_rgba(4,10,19,0.88)] backdrop-blur-xl"
              : "border-[#00D9FF]/28 bg-[#071525]/76 shadow-[0_12px_34px_rgba(4,10,19,0.45)] backdrop-blur-md"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/50 to-transparent"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[#35E6FF]/35 to-transparent transition-opacity duration-300 ${
              useSolidHeader ? "opacity-100" : "opacity-0"
            }`}
          />
          <nav
            aria-label="Main navigation"
            className="mx-auto flex h-[54px] items-center justify-between gap-2 px-3 sm:h-[60px] sm:px-4 lg:h-[64px] lg:px-4 xl:gap-3 xl:px-7"
          >
            {/* Brand Zone */}
            <Link
              to="/"
              className="flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] sm:min-h-0 sm:min-w-0"
              aria-label="Pawar Technology Services Home"
            >
              <img
                src={logo}
                alt="Pawar Technology Services"
                decoding="async"
                className="pts-img-crisp h-[28px] w-auto object-contain sm:h-[30px] xl:h-[36px]"
                referrerPolicy="no-referrer"
              />
            </Link>

            {/* Desktop Navigation — Single Crisp Row */}
            <div className="hidden items-center gap-2 lg:flex lg:gap-2 xl:gap-4 2xl:gap-5">
              <Link
                to="/"
                className={`relative whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                  isActive("/")
                    ? "text-[#FFFFFF]"
                    : "text-[#C7D2DE] hover:text-[#35E6FF]"
                }`}
              >
                Home
                {isActive("/") && (
                  <motion.span
                    layoutId="navbar-active-line"
                    className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] w-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                  />
                )}
              </Link>

              <Link
                to="/about"
                className={`relative whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                  isActive("/about")
                    ? "text-[#FFFFFF]"
                    : "text-[#C7D2DE] hover:text-[#35E6FF]"
                }`}
              >
                About
                {isActive("/about") && (
                  <motion.span
                    layoutId="navbar-active-line"
                    className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] w-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                  />
                )}
              </Link>

              {/* Services Mega Dropdown */}
              <div
                ref={servicesRef}
                className="relative"
                onMouseEnter={() => {
                  servicesHoverAtRef.current = Date.now();
                  setServicesOpen(true);
                  setProductsOpen(false);
                  setWorkOpen(false);
                  setCompanyOpen(false);
                }}
                onMouseLeave={() => setServicesOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setServicesOpen(false);
                  }
                }}
              >
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    if (Date.now() - servicesHoverAtRef.current < 350) {
                      setServicesOpen(true);
                    } else {
                      setServicesOpen((prev) => !prev);
                    }
                    setProductsOpen(false);
                    setWorkOpen(false);
                    setCompanyOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      setServicesOpen(true);
                      setProductsOpen(false);
                      setWorkOpen(false);
                      setCompanyOpen(false);
                      focusMenuItem(
                        servicesRef.current,
                        e.key === "ArrowUp" ? "last" : "first"
                      );
                    } else if (e.key === "Escape" && servicesOpen) {
                      e.preventDefault();
                      setServicesOpen(false);
                      servicesTriggerRef.current?.focus();
                    }
                  }}
                  className={`relative flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                    servicesActive || servicesOpen
                      ? "text-[#FFFFFF]"
                      : "text-[#C7D2DE] hover:text-[#35E6FF]"
                  }`}
                >
                  Services
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180 text-[#00D9FF]" : ""
                    }`}
                  />
                  {servicesActive && (
                    <span className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                  )}
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.985 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      aria-label="Services menu"
                      onKeyDown={(e) =>
                        handleMenuContainerKeyDown(
                          e,
                          servicesRef,
                          servicesTriggerRef,
                          () => setServicesOpen(false)
                        )
                      }
                      className="absolute -left-32 top-[calc(100%-2px)] w-[min(780px,calc(100vw-2rem))] pt-3 xl:left-1/2 xl:-translate-x-1/3"
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] p-4 shadow-[0_28px_84px_rgba(4,10,19,0.92)]">
                        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-6 top-0 h-px opacity-85" />
                        <div className="mb-3 flex items-center justify-between rounded-xl border border-[#14283D] bg-gradient-to-r from-[#071525] via-[#0B1930] to-[#102238] px-5 py-3.5">
                          <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                              360° Capabilities
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-[#FFFFFF]">
                              Technology, branding, incorporation &amp; growth under one roof.
                            </p>
                          </div>

                          <Link
                            to="/services"
                            role="menuitem"
                            onClick={() => setServicesOpen(false)}
                            className="group inline-flex items-center gap-1.5 rounded-lg border border-[#00D9FF]/60 bg-[#00D9FF] px-4 py-2 text-xs font-bold text-[#071525] transition hover:bg-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] whitespace-nowrap shrink-0"
                          >
                            All Services
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-[1.55fr_0.85fr] gap-3">
                          <div className="grid grid-cols-2 gap-2">
                            {serviceItems.map((service) => {
                              const Icon = service.icon;
                              const isCurrent = location.pathname === service.href;

                              return (
                                <Link
                                  key={service.title}
                                  to={service.href}
                                  role="menuitem"
                                  onClick={() => setServicesOpen(false)}
                                  className={`group flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                                    isCurrent
                                      ? "border-[#00D9FF] bg-[#14283D]"
                                      : "border-transparent hover:border-[#00D9FF]/45 hover:bg-[#0B1930]"
                                  }`}
                                >
                                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#14283D] bg-[#0B1930] transition group-hover:border-[#00D9FF]/75">
                                    <Icon className="h-4 w-4 text-[#00D9FF] transition-colors group-hover:text-[#FFFFFF]" />
                                  </span>

                                  <span className="min-w-0">
                                    <span className="block truncate text-[13px] font-semibold leading-5 text-[#FFFFFF]">
                                      {service.title}
                                    </span>
                                    <span className="mt-0.5 block truncate text-xs leading-4 text-[#C7D2DE]">
                                      {service.description}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>

                          <div className="flex flex-col justify-between rounded-xl border border-[#14283D] bg-[#0B1930] p-4">
                            <div>
                              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                IT &amp; Organization
                              </p>
                              <div className="mt-3 space-y-1.5">
                                {specializedLinks.map((item) => (
                                  <Link
                                    key={item.href}
                                    to={item.href}
                                    role="menuitem"
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#C7D2DE] transition hover:bg-[#14283D] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                                  >
                                    <span>{item.label}</span>
                                    <ArrowRight className="h-3 w-3 text-[#00D9FF] opacity-80 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div className="mt-4 border-t border-[#14283D] pt-3">
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setServicesOpen(false);
                                  setShowBooking(true);
                                }}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#00D9FF]/50 bg-[#071525] px-3 py-2 text-xs font-semibold text-[#FFFFFF] transition hover:border-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                              >
                                <Calendar className="h-3.5 w-3.5 text-[#00D9FF]" />
                                <span>Schedule Consultation</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Products Dropdown */}
              <div
                ref={productsRef}
                className="relative"
                onMouseEnter={() => {
                  productsHoverAtRef.current = Date.now();
                  setProductsOpen(true);
                  setServicesOpen(false);
                  setWorkOpen(false);
                  setCompanyOpen(false);
                }}
                onMouseLeave={() => setProductsOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setProductsOpen(false);
                  }
                }}
              >
                <button
                  ref={productsTriggerRef}
                  type="button"
                  aria-expanded={productsOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    if (Date.now() - productsHoverAtRef.current < 350) {
                      setProductsOpen(true);
                    } else {
                      setProductsOpen((prev) => !prev);
                    }
                    setServicesOpen(false);
                    setWorkOpen(false);
                    setCompanyOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      setProductsOpen(true);
                      setServicesOpen(false);
                      setWorkOpen(false);
                      setCompanyOpen(false);
                      focusMenuItem(
                        productsRef.current,
                        e.key === "ArrowUp" ? "last" : "first"
                      );
                    } else if (e.key === "Escape" && productsOpen) {
                      e.preventDefault();
                      setProductsOpen(false);
                      productsTriggerRef.current?.focus();
                    }
                  }}
                  className={`relative flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                    productsActive || productsOpen
                      ? "text-[#FFFFFF]"
                      : "text-[#C7D2DE] hover:text-[#35E6FF]"
                  }`}
                >
                  Products
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      productsOpen ? "rotate-180 text-[#00D9FF]" : ""
                    }`}
                  />
                  {productsActive && (
                    <span className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                  )}
                </button>

                <AnimatePresence>
                  {productsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.985 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      aria-label="Products menu"
                      onKeyDown={(e) =>
                        handleMenuContainerKeyDown(
                          e,
                          productsRef,
                          productsTriggerRef,
                          () => setProductsOpen(false)
                        )
                      }
                      className="absolute left-1/2 top-[calc(100%-2px)] w-[360px] -translate-x-1/2 pt-3"
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] p-3.5 shadow-[0_24px_70px_rgba(7,21,37,0.9)]">
                        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-6 top-0 h-px opacity-80" />
                        <div className="space-y-1.5">
                          {productDropdownItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                to={item.href}
                                role="menuitem"
                                onClick={() => setProductsOpen(false)}
                                className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-[#00D9FF]/45 hover:bg-[#0B1930] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                              >
                                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#14283D] bg-[#0B1930] text-[#00D9FF]">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold text-[#FFFFFF]">
                                    {item.title}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-4 text-[#C7D2DE]">
                                    {item.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="mt-3 border-t border-[#14283D] pt-2.5">
                          <Link
                            to="/products"
                            role="menuitem"
                            onClick={() => setProductsOpen(false)}
                            className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold text-[#00D9FF] transition hover:bg-[#0B1930] hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                          >
                            <span>View All Products &amp; Platforms</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/industries"
                className={`relative whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                  isActive("/industries")
                    ? "text-[#FFFFFF]"
                    : "text-[#C7D2DE] hover:text-[#35E6FF]"
                }`}
              >
                Industries
                {isActive("/industries") && (
                  <motion.span
                    layoutId="navbar-active-line"
                    className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] w-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                  />
                )}
              </Link>

              {/* Work Dropdown */}
              <div
                ref={workRef}
                className="relative"
                onMouseEnter={() => {
                  workHoverAtRef.current = Date.now();
                  setWorkOpen(true);
                  setServicesOpen(false);
                  setProductsOpen(false);
                  setCompanyOpen(false);
                }}
                onMouseLeave={() => setWorkOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setWorkOpen(false);
                  }
                }}
              >
                <button
                  ref={workTriggerRef}
                  type="button"
                  aria-expanded={workOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    if (Date.now() - workHoverAtRef.current < 350) {
                      setWorkOpen(true);
                    } else {
                      setWorkOpen((prev) => !prev);
                    }
                    setServicesOpen(false);
                    setProductsOpen(false);
                    setCompanyOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      setWorkOpen(true);
                      setServicesOpen(false);
                      setProductsOpen(false);
                      setCompanyOpen(false);
                      focusMenuItem(
                        workRef.current,
                        e.key === "ArrowUp" ? "last" : "first"
                      );
                    } else if (e.key === "Escape" && workOpen) {
                      e.preventDefault();
                      setWorkOpen(false);
                      workTriggerRef.current?.focus();
                    }
                  }}
                  className={`relative flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                    workActive || workOpen
                      ? "text-[#FFFFFF]"
                      : "text-[#C7D2DE] hover:text-[#35E6FF]"
                  }`}
                >
                  Work
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      workOpen ? "rotate-180 text-[#00D9FF]" : ""
                    }`}
                  />
                  {workActive && (
                    <span className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                  )}
                </button>

                <AnimatePresence>
                  {workOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.985 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      aria-label="Work menu"
                      onKeyDown={(e) =>
                        handleMenuContainerKeyDown(
                          e,
                          workRef,
                          workTriggerRef,
                          () => setWorkOpen(false)
                        )
                      }
                      className="absolute left-1/2 top-[calc(100%-2px)] w-[340px] -translate-x-1/2 pt-3"
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] p-3.5 shadow-[0_24px_70px_rgba(7,21,37,0.9)]">
                        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-6 top-0 h-px opacity-80" />
                        <div className="space-y-1.5">
                          {workDropdownItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                to={item.href}
                                role="menuitem"
                                onClick={() => setWorkOpen(false)}
                                className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-[#00D9FF]/45 hover:bg-[#0B1930] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                              >
                                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#14283D] bg-[#0B1930] text-[#00D9FF]">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold text-[#FFFFFF]">
                                    {item.title}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-4 text-[#C7D2DE]">
                                    {item.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Dropdown */}
              <div
                ref={companyRef}
                className="relative"
                onMouseEnter={() => {
                  companyHoverAtRef.current = Date.now();
                  setCompanyOpen(true);
                  setServicesOpen(false);
                  setProductsOpen(false);
                  setWorkOpen(false);
                }}
                onMouseLeave={() => setCompanyOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setCompanyOpen(false);
                  }
                }}
              >
                <button
                  ref={companyTriggerRef}
                  type="button"
                  aria-expanded={companyOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    if (Date.now() - companyHoverAtRef.current < 350) {
                      setCompanyOpen(true);
                    } else {
                      setCompanyOpen((prev) => !prev);
                    }
                    setServicesOpen(false);
                    setProductsOpen(false);
                    setWorkOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      setCompanyOpen(true);
                      setServicesOpen(false);
                      setProductsOpen(false);
                      setWorkOpen(false);
                      focusMenuItem(
                        companyRef.current,
                        e.key === "ArrowUp" ? "last" : "first"
                      );
                    } else if (e.key === "Escape" && companyOpen) {
                      e.preventDefault();
                      setCompanyOpen(false);
                      companyTriggerRef.current?.focus();
                    }
                  }}
                  className={`relative flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                    companyActive || companyOpen
                      ? "text-[#FFFFFF]"
                      : "text-[#C7D2DE] hover:text-[#35E6FF]"
                  }`}
                >
                  Company
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      companyOpen ? "rotate-180 text-[#00D9FF]" : ""
                    }`}
                  />
                  {companyActive && (
                    <span className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                  )}
                </button>

                <AnimatePresence>
                  {companyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.985 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      aria-label="Company menu"
                      onKeyDown={(e) =>
                        handleMenuContainerKeyDown(
                          e,
                          companyRef,
                          companyTriggerRef,
                          () => setCompanyOpen(false)
                        )
                      }
                      className="absolute left-1/2 top-[calc(100%-2px)] w-[350px] -translate-x-1/2 pt-3"
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] p-3.5 shadow-[0_24px_70px_rgba(7,21,37,0.9)]">
                        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-6 top-0 h-px opacity-80" />
                        <div className="space-y-1.5">
                          {companyDropdownItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                to={item.href}
                                role="menuitem"
                                onClick={() => setCompanyOpen(false)}
                                className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-[#00D9FF]/45 hover:bg-[#0B1930] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                              >
                                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#14283D] bg-[#0B1930] text-[#00D9FF]">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold text-[#FFFFFF]">
                                    {item.title}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-4 text-[#C7D2DE]">
                                    {item.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/blog"
                className={`relative whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                  isActive("/blog")
                    ? "text-[#FFFFFF]"
                    : "text-[#C7D2DE] hover:text-[#35E6FF]"
                }`}
              >
                Insights
                {isActive("/blog") && (
                  <motion.span
                    layoutId="navbar-active-line"
                    className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] w-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                  />
                )}
              </Link>

              <Link
                to="/contact"
                className={`relative whitespace-nowrap shrink-0 rounded-lg px-1 py-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] xl:text-sm ${
                  isActive("/contact")
                    ? "text-[#FFFFFF]"
                    : "text-[#C7D2DE] hover:text-[#35E6FF]"
                }`}
              >
                Contact
                {isActive("/contact") && (
                  <motion.span
                    layoutId="navbar-active-line"
                    className="absolute bottom-[10px] left-0 right-0 mx-auto h-[2px] w-full rounded-sm bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
                  />
                )}
              </Link>
            </div>

            {/* Right CTA Cluster */}
            <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
              <Link
                to="/portal"
                className="inline-flex min-h-[40px] shrink-0 items-center rounded-xl border border-[#1E3A5F] bg-[#071525] px-2.5 text-xs font-semibold text-[#C7D2DE] transition hover:border-[#00D9FF]/75 hover:text-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] whitespace-nowrap xl:px-3.5"
              >
                Client Portal
              </Link>
              <Link
                to="/contact"
                className="group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#35E6FF] to-[#00D9FF] px-3 text-xs font-bold text-[#071525] shadow-[0_8px_24px_rgba(0,217,255,0.28)] transition hover:from-[#FFFFFF] hover:to-[#35E6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] whitespace-nowrap xl:gap-2 xl:px-4"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="grid h-11 w-11 place-items-center rounded-xl border border-[#14283D] bg-[#0B1930] text-[#FFFFFF] transition-colors hover:border-[#00D9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] lg:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </nav>

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-[#14283D] lg:hidden"
              >
                <div className="max-h-[calc(100vh-88px)] overflow-y-auto px-3 pb-5 pt-3 sm:px-5">
                  <div className="space-y-1">
                    <Link
                      to="/"
                      onClick={() => setIsOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        isActive("/")
                          ? "bg-[#14283D] text-[#F7F9FC]"
                          : "text-[#C5D0DC] hover:bg-[#0B192B] hover:text-[#F7F9FC]"
                      }`}
                    >
                      Home
                    </Link>
                    <Link
                      to="/about"
                      onClick={() => setIsOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        isActive("/about")
                          ? "bg-[#14283D] text-[#F7F9FC]"
                          : "text-[#C5D0DC] hover:bg-[#0B192B] hover:text-[#F7F9FC]"
                      }`}
                    >
                      About
                    </Link>

                    {/* Mobile Services Accordion */}
                    <div className="overflow-hidden rounded-xl border border-[#14283D] bg-[#0B192B]/85">
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="flex min-h-[44px] w-full items-center justify-between px-3.5 py-3 text-sm font-medium text-[#F7F9FC]"
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#35E6FF] transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden border-t border-[#14283D]"
                          >
                            <div className="p-2">
                              <Link
                                to="/services"
                                onClick={() => setIsOpen(false)}
                                className="mb-1 flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#35E6FF] hover:bg-[#07111F]"
                              >
                                All Services Overview
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              {serviceItems.map((service) => {
                                const Icon = service.icon;
                                return (
                                  <Link
                                    key={service.title}
                                    to={service.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-[#07111F]"
                                  >
                                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#14283D] bg-[#07111F]">
                                      <Icon className="h-3.5 w-3.5 text-[#3478F6]" />
                                    </span>
                                    <span className="text-xs font-medium text-[#F7F9FC]">
                                      {service.title}
                                    </span>
                                  </Link>
                                );
                              })}
                              <p className="mt-2 px-3 pb-1 pt-2 border-t border-[#14283D] font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                                IT &amp; Security Infrastructure
                              </p>
                              {itMobileLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.href}
                                    to={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-[#07111F]"
                                  >
                                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#14283D] bg-[#07111F]">
                                      <Icon className="h-3.5 w-3.5 text-[#35E6FF]" />
                                    </span>
                                    <span className="text-xs font-medium text-[#F7F9FC]">
                                      {item.title}
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Mobile Products Accordion */}
                    <div className="overflow-hidden rounded-xl border border-[#14283D] bg-[#0B192B]/85">
                      <button
                        type="button"
                        aria-expanded={mobileProductsOpen}
                        onClick={() => setMobileProductsOpen((prev) => !prev)}
                        className="flex min-h-[44px] w-full items-center justify-between px-3.5 py-3 text-sm font-medium text-[#F7F9FC]"
                      >
                        <span>Products</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#35E6FF] transition-transform ${
                            mobileProductsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileProductsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden border-t border-[#14283D]"
                          >
                            <div className="p-2">
                              <Link
                                to="/products"
                                onClick={() => setIsOpen(false)}
                                className="mb-1 flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#35E6FF] hover:bg-[#07111F]"
                              >
                                All Software Products
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              {productDropdownItems.map((item) => (
                                <Link
                                  key={item.href}
                                  to={item.href}
                                  onClick={() => setIsOpen(false)}
                                  className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-xs font-medium text-[#F7F9FC] hover:bg-[#07111F]"
                                >
                                  {item.title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {[
                      { name: "Industries", href: "/industries" },
                      { name: "Technology Stack", href: "/tech-stack" },
                      { name: "Projects", href: "/projects" },
                      { name: "Case Studies", href: "/case-studies" },
                      { name: "Growth Results", href: "/growth-results" },
                      { name: "Testimonials", href: "/testimonials" },
                      { name: "Leadership & Team", href: "/team" },
                      { name: "Partners", href: "/partners" },
                      { name: "Trusted Clients", href: "/trusted-business-partners" },
                      { name: "Insights", href: "/blog" },
                      { name: "Careers", href: "/careers" },
                      { name: "Client Portal", href: "/portal" },
                      { name: "Contact", href: "/contact" },
                    ].map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                          isActive(item.href)
                            ? "bg-[#14283D] text-[#F7F9FC]"
                            : "text-[#C5D0DC] hover:bg-[#0B192B] hover:text-[#F7F9FC]"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        setShowBooking(true);
                      }}
                      className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#14283D] bg-[#0B192B] text-xs font-semibold text-[#F7F9FC]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#35E6FF]" />
                      Book Call
                    </button>
                    <Link
                      to="/contact"
                      onClick={() => setIsOpen(false)}
                      className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#3478F6] text-xs font-semibold text-[#F7F9FC] hover:bg-[#35E6FF] hover:text-[#07111F]"
                    >
                      Let&apos;s Talk
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <BookingModal
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
      />
    </>
  );
};

export default Navbar;
