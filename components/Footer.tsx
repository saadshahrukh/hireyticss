import Image from "next/image";
import Link from "next/link";
import { 
  FaLinkedinIn, 
  FaXTwitter, 
  FaFacebookF, 
  FaGlobe,
  FaProductHunt 
} from "react-icons/fa6";
import { Mail, Headphones } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Recall AI Memory", href: "/recall" },
    { label: "Start Free Trial", href: "/free-trial" },
    { label: "AI Employee Onboarding", href: "/onboarding" },
    { label: "Candidate Screening", href: "/features/candidate-screening" },
    { label: "AI Voice Interviews", href: "/features/automated-interviews" },
    { label: "AI Recruiting Software", href: "/features/ai-recruiting" },
    { label: "Applicant Tracking (ATS)", href: "/features/applicant-tracking" },
    { label: "Pricing & Plans", href: "/pricing" },
  ],
  Solutions: [
    { label: "Mid-Market HR Platform", href: "/solutions/mid-market" },
    { label: "Tech Companies & Scaleups", href: "/solutions/tech-companies" },
    { label: "All-in-One vs Point Solutions", href: "/compare/all-in-one-vs-point-solutions" },
    { label: "Small Business & Startups", href: "/solutions/small-business" },
    { label: "Recruiting & Talent Teams", href: "/solutions/recruiting-teams" },
    { label: "Solutions Overview", href: "/solutions" },
  ],
  "Platform & Access": [
    { label: "Candidate & Team Login", href: "https://app.hireytics.com/auth" },
    { label: "Start 14-Day Free Trial", href: "/free-trial" },
    { label: "AI Onboarding Engine", href: "/onboarding" },
    { label: "Recruiting Blog & Guides", href: "/blog" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/hireytics",
    icon: <FaLinkedinIn className="h-4 w-4" />,
    hover: "hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5]",
  },
  {
    name: "Product Hunt",
    href: "https://www.producthunt.com/products/hireytics",
    icon: <FaProductHunt className="h-4 w-4" />,
    hover: "hover:bg-[#DA552F] hover:text-white hover:border-[#DA552F]",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/hireytics",
    icon: <FaXTwitter className="h-4 w-4" />,
    hover: "hover:bg-black hover:text-white hover:border-black",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/hireytics",
    icon: <FaFacebookF className="h-4 w-4" />,
    hover: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
  },
  {
    name: "Website",
    href: "https://hireytics.com",
    icon: <FaGlobe className="h-4 w-4" />,
    hover: "hover:bg-indigo-600 hover:text-white hover:border-indigo-600",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-container section-block !pt-16 !pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo-icon.png" alt="Hireytics Logo" width={32} height={32} />
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Hireytics
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              The intelligent workforce platform that turns chaotic hiring into
              a seamless, data-rich experience — so you keep top talent and
              your team stays focused on what matters.
            </p>
            

            {/* Social & Contact Icons */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80 text-slate-600 transition-all duration-300 shadow-2xs ${social.hover}`}
                >
                  {social.icon}
                </a>
              ))}
             
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold text-slate-900">{title}</h4>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <p>&copy; {new Date().getFullYear()} Hireytics Inc. All rights reserved.</p>
          <p>
            Any queries? Contact us at{" "}
            <a href="mailto:contact@hireytics.com" className="font-semibold text-slate-600 hover:underline">
              contact@hireytics.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

