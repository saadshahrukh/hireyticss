import Image from "next/image";
import Link from "next/link";
import {
  FaLinkedinIn,
  FaXTwitter,
  FaFacebookF,
  FaGlobe,
  FaProductHunt,
} from "react-icons/fa6";
import FooterNewsletter from "@/components/FooterNewsletter";

type FooterLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

const footerColumns: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Recall AI Memory", href: "/recall" },
      { label: "AI Recruiting Software", href: "/features/ai-recruiting" },
      { label: "Candidate Screening", href: "/features/candidate-screening" },
      { label: "AI Voice Interviews", href: "/features/automated-interviews" },
      { label: "Applicant Tracking (ATS)", href: "/features/applicant-tracking" },
      { label: "AI Onboarding", href: "/onboarding" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Mid-Market HR Platform", href: "/solutions/mid-market" },
      { label: "Tech Companies", href: "/solutions/tech-companies" },
      { label: "Small Business & Startups", href: "/solutions/small-business" },
      { label: "Recruiting Teams", href: "/solutions/recruiting-teams" },
      { label: "All-in-One vs Point", href: "/compare/all-in-one-vs-point-solutions" },
      { label: "Solutions Overview", href: "/solutions" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Start Free Trial", href: "/free-trial" },
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Recruiting Blog", href: "/blog" },
      {
        label: "Candidate & Team Login",
        href: "https://app.hireytics.com/auth",
        external: true,
      },
    ],
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/hireytics",
    icon: <FaLinkedinIn className="h-3.5 w-3.5" />,
  },
  {
    name: "Product Hunt",
    href: "https://www.producthunt.com/products/hireytics",
    icon: <FaProductHunt className="h-3.5 w-3.5" />,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/hireytics",
    icon: <FaXTwitter className="h-3.5 w-3.5" />,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/hireytics",
    icon: <FaFacebookF className="h-3.5 w-3.5" />,
  },
  {
    name: "Website",
    href: "https://hireytics.com",
    icon: <FaGlobe className="h-3.5 w-3.5" />,
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden  border-t border-white/10 bg-[#080811] text-white">
      {/* Top inner shimmer border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/45 to-pink-400/35"
      />

      {/* Layered ambient blue / purple / pink glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            "radial-gradient(60% 92% at 92% 96%, rgba(236, 72, 153, 0.34) 0%, rgba(147, 51, 234, 0.28) 38%, rgba(59, 130, 246, 0.14) 68%, transparent 100%)",
            "radial-gradient(44% 68% at 78% 10%, rgba(56, 189, 248, 0.15) 0%, rgba(139, 92, 246, 0.14) 45%, transparent 78%)",
            "radial-gradient(38% 52% at 10% 100%, rgba(99, 102, 241, 0.14) 0%, transparent 75%)",
          ].join(", "),
        }}
      />

      {/* Oversized sweeping circular wave motif on the right (matching reference style) */}
     
      {/* <svg
        aria-hidden="true"
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute -right-24 -top-14 sm:-right-12 sm:-top-10 h-[430px] w-[430px] sm:h-[520px] sm:w-[520px] opacity-[0.22]"
      >
        <defs>
          <linearGradient id="hireyticsFooterWave" x1="60" y1="40" x2="480" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.9" />
          </linearGradient>
          <clipPath id="hireyticsFooterCircleClip">
            <circle cx="280" cy="260" r="230" />
          </clipPath>
        </defs>
        <circle
          cx="280"
          cy="260"
          r="230"
          fill="url(#hireyticsFooterWave)"
          fillOpacity="0.16"
        />
        <g clipPath="url(#hireyticsFooterCircleClip)">
          <path
            d="M30 140 C 160 80, 320 200, 520 110"
            stroke="url(#hireyticsFooterWave)"
            strokeWidth="26"
            strokeLinecap="round"
            strokeOpacity="0.32"
          />
          <path
            d="M30 220 C 165 160, 325 280, 520 190"
            stroke="url(#hireyticsFooterWave)"
            strokeWidth="26"
            strokeLinecap="round"
            strokeOpacity="0.28"
          />
          <path
            d="M30 300 C 170 240, 330 360, 520 270"
            stroke="url(#hireyticsFooterWave)"
            strokeWidth="26"
            strokeLinecap="round"
            strokeOpacity="0.24"
          />
          <path
            d="M30 380 C 175 320, 335 440, 520 350"
            stroke="url(#hireyticsFooterWave)"
            strokeWidth="26"
            strokeLinecap="round"
            strokeOpacity="0.20"
          />
        </g>
      </svg> */}

      {/* Boxed Main Content */}
      <div className="section-container relative z-10 pt-16 sm:pt-20 ">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-3">
              <Link href="/" className="group inline-flex items-center gap-3">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/15 shadow-[0_0_24px_-6px_rgba(168,85,247,0.65)] transition-transform duration-200 group-hover:scale-105">
                  <Image
                    src="/logo-icon-w.png"
                    alt="Hireytics Logo"
                    width={60}
                    height={40}
                    className="w-full"
                  />
                </span>
                <span className="text-xl font-bold tracking-tight text-white">
                  Hireytics
                  <span className="bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    .
                  </span>
                </span>
              </Link>

              <p className="mt-4 max-w-[270px] text-[13.5px] leading-relaxed text-slate-400">
                Turning complex hiring into effortless, data-rich decisions with
                AI screening, voice interviews, and Recall hiring memory.
              </p>

              <div className="mt-5">
                <a
                  href="mailto:contact@hireytics.com"
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-sky-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400" />
                  <span>contact@hireytics.com</span>
                </a>
              </div>
            </div>

            {/* Navigation Link Columns */}
            {footerColumns.map((column) => (
              <div key={column.title} className="lg:col-span-2">
                <h3 className="!font-sans !text-[14px] font-semibold tracking-wide text-white">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-slate-400 transition-colors duration-200 hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[13px] text-slate-400 transition-colors duration-200 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter Column */}
            <div className="sm:col-span-2 lg:col-span-3">
              <FooterNewsletter />
            </div>
          </div>

          {/* Gradient Divider */}
          <div className="mt-12 sm:mt-14 h-px w-full bg-gradient-to-r from-white/10 via-purple-400/35 to-pink-400/25" />

          {/* Bottom Bar */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-slate-400 md:flex-row">
            {/* Legal Links (Left) */}
            <div className="flex items-center gap-3">
              <Link
                href="/terms"
                className="transition-colors duration-200 hover:text-white"
              >
                Terms &amp; Conditions
              </Link>
              <span className="text-white/20" aria-hidden="true">
                |
              </span>
              <Link
                href="/privacy"
                className="transition-colors duration-200 hover:text-white"
              >
                Privacy Policy
              </Link>
            </div>

            {/* Copyright (Center) */}
            <p className="text-center text-slate-400/90">
              &copy; {new Date().getFullYear()} Hireytics Inc. All rights reserved.
            </p>

            {/* Circular Social Buttons (Right) */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-300 backdrop-blur-xs transition-all duration-200 hover:border-purple-400/70 hover:bg-gradient-to-br hover:from-sky-500/35 hover:via-purple-500/35 hover:to-pink-500/35 hover:text-white hover:shadow-[0_0_16px_-2px_rgba(168,85,247,0.7)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            
          </div>

               <Image 
       src="/loho-white.png"
                    alt="Hireytics Logo"
                    width={420}
                    height={30}
                    className="pointer-events-none select-none aligh-center mx-auto bottom-0 top-0 w-[610px] opacity-[0.12]"
      
      />
        </div>
    </footer>
  );
}
