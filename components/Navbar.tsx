"use client";

import { useState, useEffect, useRef } from "react";
import {
  PiBrainDuotone,
  PiCpuDuotone,
  PiWaveformDuotone,
  PiChartLineUpDuotone,
  PiFileMagnifyingGlassDuotone,
  PiKanbanDuotone,
  PiUserCheckDuotone,
  PiBuildingsDuotone,
  PiRocketLaunchDuotone,
  PiTerminalWindowDuotone,
  PiUsersThreeDuotone,
  PiScalesDuotone,
  PiCompassDuotone,
  PiBookOpenTextDuotone,
  PiSlidersHorizontalDuotone,
  PiCaretDownBold,
  PiCaretRightBold,
  PiArrowRightBold,
  PiArrowUpRightBold,
  PiListBold,
  PiXBold,
} from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

type ActiveMenu = "features" | "solutions" | null;

interface MegaMenuItem {
  title: string;
  href: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
}

interface QuickLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const featureColumns: { heading: string; items: MegaMenuItem[] }[] = [
  {
    heading: "AI Intelligence",
    items: [
      {
        title: "Recall AI Memory",
        href: "/recall",
        description:
          "Hiring intelligence that remembers context across every candidate and interview.",
        icon: <PiBrainDuotone className="h-[22px] w-[22px] text-violet-600" />,
        badge: "Core AI",
      },
      {
        title: "AI Recruiting Suite",
        href: "/features/ai-recruiting",
        description:
          "Autonomous candidate sourcing, qualification checks, and semantic skill matching.",
        icon: <PiCpuDuotone className="h-[22px] w-[22px] text-indigo-600" />,
        badge: "Popular",
      },
      {
        title: "AI Voice Interviews",
        href: "/features/automated-interviews",
        description:
          "Asynchronous voice screening with real-time transcription and rubric scoring.",
        icon: <PiWaveformDuotone className="h-[22px] w-[22px] text-fuchsia-600" />,
      },
      {
        title: "Talent Analytics & ROI",
        href: "/features",
        description:
          "Monitor hiring velocity, funnel conversion rates, and team throughput.",
        icon: <PiChartLineUpDuotone className="h-[22px] w-[22px] text-emerald-600" />,
      },
    ],
  },
  {
    heading: "Hiring Operations",
    items: [
      {
        title: "Candidate Screening",
        href: "/features/candidate-screening",
        description:
          "High-accuracy OCR resume parsing, skill vectors, and automated ranking.",
        icon: <PiFileMagnifyingGlassDuotone className="h-[22px] w-[22px] text-amber-600" />,
      },
      {
        title: "Applicant Tracking (ATS)",
        href: "/features/applicant-tracking",
        description:
          "Modern candidate pipeline management, panel scorecards, and stage automation.",
        icon: <PiKanbanDuotone className="h-[22px] w-[22px] text-sky-600" />,
      },
      {
        title: "AI Employee Onboarding",
        href: "/onboarding",
        description:
          "One-click candidate-to-hire handoff, compliance documents, and 30-60-90 ramp.",
        icon: <PiUserCheckDuotone className="h-[22px] w-[22px] text-teal-600" />,
        badge: "New",
      },
    ],
  },
];

const featureQuickLinks: QuickLinkItem[] = [
  { label: "Start 14-day free trial", href: "/free-trial" },
  { label: "Interactive onboarding", href: "/onboarding" },
  { label: "Pricing & plans", href: "/pricing" },
  { label: "All-in-One vs point tools", href: "/compare/all-in-one-vs-point-solutions" },
  { label: "Recruiting guides & blog", href: "/blog" },
];

const solutionColumns: { heading: string; items: MegaMenuItem[] }[] = [
  {
    heading: "By Company Size",
    items: [
      {
        title: "Mid-Market HR Platform",
        href: "/solutions/mid-market",
        description:
          "Consolidate point tools into one unified AI hiring platform for 100–1,500 employees.",
        icon: <PiBuildingsDuotone className="h-[22px] w-[22px] text-indigo-600" />,
        badge: "100–1,500",
      },
      {
        title: "Tech Companies & Scaleups",
        href: "/solutions/tech-companies",
        description:
          "Screen software engineers and technical talent with structured AI voice rubrics.",
        icon: <PiTerminalWindowDuotone className="h-[22px] w-[22px] text-amber-600" />,
        badge: "Engineering",
      },
      {
        title: "Small Business & Startups",
        href: "/solutions/small-business",
        description:
          "Automate resume screening and first-round interviews without a large HR team.",
        icon: <PiRocketLaunchDuotone className="h-[22px] w-[22px] text-sky-600" />,
      },
    ],
  },
  {
    heading: "By Team & Comparison",
    items: [
      {
        title: "Talent Acquisition Teams",
        href: "/solutions/recruiting-teams",
        description:
          "Scale recruiter capacity 3.5× with automated pipelines and institutional memory.",
        icon: <PiUsersThreeDuotone className="h-[22px] w-[22px] text-purple-600" />,
      },
      {
        title: "All-in-One vs Point Solutions",
        href: "/compare/all-in-one-vs-point-solutions",
        description:
          "Save $45,000+ per year and eliminate fragmented recruiting vendor sprawl.",
        icon: <PiScalesDuotone className="h-[22px] w-[22px] text-rose-600" />,
        badge: "TCO Guide",
      },
      {
        title: "Solutions Overview",
        href: "/solutions",
        description:
          "Explore tailored recruiting and onboarding workflows for your organization.",
        icon: <PiCompassDuotone className="h-[22px] w-[22px] text-emerald-600" />,
      },
    ],
  },
];

const solutionQuickLinks: QuickLinkItem[] = [
  { label: "Start 14-day free trial", href: "/free-trial" },
  { label: "Launch workspace setup", href: "/onboarding" },
  { label: "Compare platform pricing", href: "/pricing" },
  { label: "Recall AI deep dive", href: "/recall" },
  {
    label: "Candidate & team login",
    href: "https://app.hireytics.com/auth",
    external: true,
  },
];

const allFeaturesFlat = featureColumns.flatMap((col) => col.items);
const allSolutionsFlat = solutionColumns.flatMap((col) => col.items);

export default function Navbar({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileFeaturesExpanded, setMobileFeaturesExpanded] = useState(true);
  const [mobileSolutionsExpanded, setMobileSolutionsExpanded] = useState(true);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isMenuOpen = activeMenu !== null;
  const isSolid = solid || scrolled || isMenuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileDrawerOpen]);

  const openMenu = (menu: Exclude<ActiveMenu, null>) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenu(menu);
  };

  const scheduleClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 160);
  };

  const cancelClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
  };

  const closeImmediately = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenu(null);
  };

  const activeColumns =
    activeMenu === "features" ? featureColumns : solutionColumns;
  const activeQuickLinks =
    activeMenu === "features" ? featureQuickLinks : solutionQuickLinks;

  return (
    <>
      {/* Subtle page backdrop when full-width mega menu is open */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeImmediately}
            aria-hidden="true"
            className="fixed inset-0 z-40 hidden bg-slate-950/15 backdrop-blur-[1.5px] md:block"
          />
        )}
      </AnimatePresence>

      {/* Unified Fixed Navbar + Attached Full-Screen Width Mega Menu */}
      <header
        onMouseLeave={scheduleClose}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isMenuOpen
            ? "bg-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.14)]"
            : isSolid
            ? "bg-white/95 backdrop-blur-xl shadow-xs border-b border-slate-200/80"
            : "bg-transparent"
        }`}
      >
        <nav className="section-container flex max-w-6xl items-center justify-between py-3.5 md:py-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={closeImmediately}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="flex h-9 w-9 items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo-icon.png"
                alt="Hireytics Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <span>
              <Image
                src="/logo-grad.png"
                alt="Hireytics Logo"
                width={150}
                height={52}
                className="hidden h-7 w-auto md:block object-contain"
              />
            </span>
          </Link>

          {/* Desktop Navigation Triggers */}
          <ul className="hidden items-center gap-2 lg:gap-3 md:flex">
            {/* Features Trigger */}
            <li onMouseEnter={() => openMenu("features")}>
              <Link
                href="/features"
                onClick={closeImmediately}
                onFocus={() => openMenu("features")}
                aria-expanded={activeMenu === "features"}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                  activeMenu === "features"
                    ? "bg-slate-100 font-semibold text-slate-950"
                    : "font-medium text-slate-600 hover:bg-slate-100/70 hover:text-slate-950"
                }`}
              >
                <span>Features</span>
                <PiCaretDownBold
                  className={`h-3 w-3 transition-transform duration-200 ${
                    activeMenu === "features"
                      ? "rotate-180 text-slate-900"
                      : "text-slate-400"
                  }`}
                />
              </Link>
            </li>

            {/* Solutions Trigger */}
            <li onMouseEnter={() => openMenu("solutions")}>
              <Link
                href="/solutions"
                onClick={closeImmediately}
                onFocus={() => openMenu("solutions")}
                aria-expanded={activeMenu === "solutions"}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                  activeMenu === "solutions"
                    ? "bg-slate-100 font-semibold text-slate-950"
                    : "font-medium text-slate-600 hover:bg-slate-100/70 hover:text-slate-950"
                }`}
              >
                <span>Solutions</span>
                <PiCaretDownBold
                  className={`h-3 w-3 transition-transform duration-200 ${
                    activeMenu === "solutions"
                      ? "rotate-180 text-slate-900"
                      : "text-slate-400"
                  }`}
                />
              </Link>
            </li>

            {/* Static Links */}
            <li onMouseEnter={closeImmediately}>
              <Link
                href="/pricing"
                onClick={closeImmediately}
                className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-100/70 hover:text-slate-950"
              >
                Pricing
              </Link>
            </li>
            <li onMouseEnter={closeImmediately}>
              <Link
                href="/blog"
                onClick={closeImmediately}
                className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-100/70 hover:text-slate-950"
              >
                Blog
              </Link>
            </li>
          </ul>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://app.hireytics.com/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-slate-700 transition hover:text-slate-950"
            >
              <span className="underline">Login</span>
              <PiArrowUpRightBold className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href="/free-trial"
              onClick={closeImmediately}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              Free Trial
            </Link>

            <Link
              href="/onboarding"
              onClick={closeImmediately}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:brightness-110"
            >
              <span>Try Now</span>
              <PiArrowRightBold className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 p-2 text-slate-700 shadow-2xs backdrop-blur-xs transition hover:bg-slate-100 md:hidden"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open mobile navigation drawer"
          >
            <PiListBold className="h-5 w-5" />
          </button>
        </nav>

        {/* =====================================================================
           Full-Screen Width Unified Mega Menu Panel (Desktop)
           ===================================================================== */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="hidden w-full border-t border-slate-100 border-b border-slate-200/90 bg-white md:block"
            >
              <div className="section-container max-w-6xl py-8 lg:py-9">
                <div className="grid grid-cols-12 gap-8 lg:gap-10">
                  {/* Left & Middle Categorized Columns */}
                  {activeColumns.map((column) => (
                    <div key={column.heading} className="col-span-4">
                      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-400">
                        {column.heading}
                      </p>
                      <div className="space-y-1.5">
                        {column.items.map((item) => (
                          <Link
                            key={item.href + item.title}
                            href={item.href}
                            onClick={closeImmediately}
                            className="group -mx-3 flex items-start gap-3.5 rounded-xl p-3 transition-colors duration-150 hover:bg-slate-50"
                          >
                            <span className="mt-0.5 shrink-0 transition-transform duration-150 group-hover:scale-105">
                              {item.icon}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[14px] font-semibold text-slate-900 transition-colors group-hover:text-slate-950">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="inline-flex items-center rounded-md border border-slate-200/90 bg-white px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-slate-600 shadow-2xs">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[12.5px] leading-[1.45] text-slate-500">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Right Tinted Sidebar Card (Matching Reference Style) */}
                  <div className="col-span-4">
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/60 bg-slate-50/95 p-6">
                      <div>
                        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-400">
                          {activeMenu === "features"
                            ? "Get Started"
                            : "Quick Actions"}
                        </p>
                        <ul className="space-y-3">
                          {activeQuickLinks.map((qLink) => (
                            <li key={qLink.label}>
                              {qLink.external ? (
                                <a
                                  href={qLink.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={closeImmediately}
                                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-700 transition-colors hover:text-slate-950"
                                >
                                  <span>{qLink.label}</span>
                                  <PiArrowUpRightBold className="h-3 w-3 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-700" />
                                </a>
                              ) : (
                                <Link
                                  href={qLink.href}
                                  onClick={closeImmediately}
                                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-700 transition-colors hover:text-slate-950"
                                >
                                  <span>{qLink.label}</span>
                                  <PiCaretRightBold className="h-3 w-3 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-slate-700" />
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200/70">
                        <Link
                          href={
                            activeMenu === "features"
                              ? "/features"
                              : "/solutions"
                          }
                          onClick={closeImmediately}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-800 shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                        >
                          {activeMenu === "features" ? (
                            <>
                              <PiBookOpenTextDuotone className="h-4 w-4 text-slate-600" />
                              <span>Explore all features</span>
                            </>
                          ) : (
                            <>
                              <PiSlidersHorizontalDuotone className="h-4 w-4 text-slate-600" />
                              <span>View all solutions</span>
                            </>
                          )}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =========================================================================
         Mobile Slide-Out Drawer Navigation
         ========================================================================= */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setMobileDrawerOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[330px] max-w-[88vw] flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/logo-icon.png"
                      alt="Hireytics"
                      width={26}
                      height={26}
                      className="object-contain"
                    />
                    <span className="font-heading text-base font-bold text-slate-900">
                      Hire<span className="gradient-text">ytics</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
                    aria-label="Close drawer"
                  >
                    <PiXBold className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-2">
                  {/* Features Accordion */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-2">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileFeaturesExpanded(!mobileFeaturesExpanded)
                      }
                      className="flex w-full items-center justify-between px-2 py-2 text-sm font-bold text-slate-900"
                    >
                      <span className="flex items-center gap-2">
                        <PiCpuDuotone className="h-4 w-4 text-indigo-600" />
                        Features
                      </span>
                      <PiCaretDownBold
                        className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                          mobileFeaturesExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {mobileFeaturesExpanded && (
                      <div className="mt-2 space-y-1 border-t border-slate-200/60 pt-2">
                        {allFeaturesFlat.map((item) => (
                          <Link
                            key={item.href + item.title}
                            href={item.href}
                            onClick={() => setMobileDrawerOpen(false)}
                            className="flex items-start gap-3 rounded-xl p-2 text-xs font-semibold text-slate-800 transition hover:bg-white"
                          >
                            <span className="mt-0.5 shrink-0">{item.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-slate-900">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9.5px] font-medium text-slate-600">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-[11px] font-normal leading-tight text-slate-500">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Solutions Accordion */}
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-2">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSolutionsExpanded(!mobileSolutionsExpanded)
                      }
                      className="flex w-full items-center justify-between px-2 py-2 text-sm font-bold text-slate-900"
                    >
                      <span className="flex items-center gap-2">
                        <PiBuildingsDuotone className="h-4 w-4 text-indigo-600" />
                        Solutions
                      </span>
                      <PiCaretDownBold
                        className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                          mobileSolutionsExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {mobileSolutionsExpanded && (
                      <div className="mt-2 space-y-1 border-t border-slate-200/60 pt-2">
                        {allSolutionsFlat.map((item) => (
                          <Link
                            key={item.href + item.title}
                            href={item.href}
                            onClick={() => setMobileDrawerOpen(false)}
                            className="flex items-start gap-3 rounded-xl p-2 text-xs font-semibold text-slate-800 transition hover:bg-white"
                          >
                            <span className="mt-0.5 shrink-0">{item.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-slate-900">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9.5px] font-medium text-slate-600">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-[11px] font-normal leading-tight text-slate-500">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Pricing */}
                  <Link
                    href="/pricing"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                  >
                    <span>Pricing</span>
                    <PiCaretRightBold className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  {/* Blog */}
                  <Link
                    href="/blog"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                  >
                    <span>Blog</span>
                    <PiCaretRightBold className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Drawer Bottom Actions & Footer */}
              <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4">
                <Link
                  href="/onboarding"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:brightness-110"
                >
                  <span>Try Now — Start Onboarding</span>
                  <PiArrowRightBold className="h-4 w-4" />
                </Link>

                <Link
                  href="/free-trial"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-800 shadow-2xs hover:bg-slate-50"
                >
                  <span>Start 14-Day Free Trial</span>
                </Link>

                <a
                  href="https://app.hireytics.com/auth"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-950"
                >
                  <span className="underline">Candidate &amp; Team Login</span>
                  <PiArrowUpRightBold className="h-3.5 w-3.5" />
                </a>

                <div className="flex items-center justify-between pt-1 text-[10.5px] text-slate-400">
                  <span>© Hireytics 2026</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
