"use client";

import { useMemo, useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { IoSparklesSharp } from "react-icons/io5";
import {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiBriefcaseDuotone,
  PiBuildingsDuotone,
  PiCaretDownBold,
  PiCaretRightBold,
  PiCheckBold,
  PiCheckCircleFill,
  PiEnvelopeSimpleDuotone,
  PiGlobeHemisphereWestDuotone,
  PiLockSimpleDuotone,
  PiMagnifyingGlassBold,
  PiPhoneDuotone,
  PiPlugsConnectedDuotone,
  PiRocketLaunchDuotone,
  PiShieldCheckDuotone,
  PiUserDuotone,
  PiUsersThreeDuotone,
  PiWarningCircleFill,
  PiWaveformDuotone,
} from "react-icons/pi";
import { plans, normalizePlanId } from "@/components/pricing/data";

interface Country {
  name: string;
  code: string;
  dialCode: string;
  flag: string;
  minDigits: number;
  maxDigits: number;
  groups: number[];
  placeholder: string;
}

const COUNTRIES: Country[] = [
  { name: "United States", code: "US", dialCode: "+1", flag: "🇺🇸", minDigits: 10, maxDigits: 10, groups: [3, 3, 4], placeholder: "555 019 2834" },
  { name: "United Kingdom", code: "GB", dialCode: "+44", flag: "🇬🇧", minDigits: 10, maxDigits: 10, groups: [4, 3, 3], placeholder: "7700 900 123" },
  { name: "Canada", code: "CA", dialCode: "+1", flag: "🇨🇦", minDigits: 10, maxDigits: 10, groups: [3, 3, 4], placeholder: "416 555 0199" },
  { name: "Australia", code: "AU", dialCode: "+61", flag: "🇦🇺", minDigits: 9, maxDigits: 9, groups: [3, 3, 3], placeholder: "412 345 678" },
  { name: "Germany", code: "DE", dialCode: "+49", flag: "🇩🇪", minDigits: 10, maxDigits: 11, groups: [3, 4, 4], placeholder: "151 2345 6789" },
  { name: "France", code: "FR", dialCode: "+33", flag: "🇫🇷", minDigits: 9, maxDigits: 9, groups: [1, 2, 2, 2, 2], placeholder: "6 12 34 56 78" },
  { name: "India", code: "IN", dialCode: "+91", flag: "🇮🇳", minDigits: 10, maxDigits: 10, groups: [5, 5], placeholder: "98765 43210" },
  { name: "United Arab Emirates", code: "AE", dialCode: "+971", flag: "🇦🇪", minDigits: 9, maxDigits: 9, groups: [2, 3, 4], placeholder: "50 123 4567" },
  { name: "Saudi Arabia", code: "SA", dialCode: "+966", flag: "🇸🇦", minDigits: 9, maxDigits: 9, groups: [2, 3, 4], placeholder: "50 123 4567" },
  { name: "Singapore", code: "SG", dialCode: "+65", flag: "🇸🇬", minDigits: 8, maxDigits: 8, groups: [4, 4], placeholder: "9123 4567" },
  { name: "Pakistan", code: "PK", dialCode: "+92", flag: "🇵🇰", minDigits: 10, maxDigits: 10, groups: [3, 3, 4], placeholder: "300 123 4567" },
  { name: "Netherlands", code: "NL", dialCode: "+31", flag: "🇳🇱", minDigits: 9, maxDigits: 9, groups: [1, 4, 4], placeholder: "6 1234 5678" },
  { name: "Switzerland", code: "CH", dialCode: "+41", flag: "🇨🇭", minDigits: 9, maxDigits: 9, groups: [2, 3, 2, 2], placeholder: "79 123 45 67" },
  { name: "Spain", code: "ES", dialCode: "+34", flag: "🇪🇸", minDigits: 9, maxDigits: 9, groups: [3, 3, 3], placeholder: "612 345 678" },
  { name: "Italy", code: "IT", dialCode: "+39", flag: "🇮🇹", minDigits: 9, maxDigits: 10, groups: [3, 3, 4], placeholder: "312 345 6789" },
  { name: "Brazil", code: "BR", dialCode: "+55", flag: "🇧🇷", minDigits: 10, maxDigits: 11, groups: [2, 5, 4], placeholder: "11 91234 5678" },
  { name: "Japan", code: "JP", dialCode: "+81", flag: "🇯🇵", minDigits: 10, maxDigits: 10, groups: [2, 4, 4], placeholder: "90 1234 5678" },
  { name: "Ireland", code: "IE", dialCode: "+353", flag: "🇮🇪", minDigits: 9, maxDigits: 9, groups: [2, 3, 4], placeholder: "85 123 4567" },
  { name: "Sweden", code: "SE", dialCode: "+46", flag: "🇸🇪", minDigits: 9, maxDigits: 9, groups: [2, 3, 2, 2], placeholder: "70 123 45 67" },
  { name: "South Africa", code: "ZA", dialCode: "+27", flag: "🇿🇦", minDigits: 9, maxDigits: 9, groups: [2, 3, 4], placeholder: "82 123 4567" },
];

const TRUNK_ZERO_COUNTRIES = new Set([
  "PK",
  "GB",
  "AU",
  "DE",
  "FR",
  "AE",
  "SA",
  "NL",
  "CH",
  "IE",
  "SE",
  "ZA",
]);

const PLAN_DESCRIPTORS: Record<string, string> = {
  starter: "Independent recruiters & boutique agencies",
  growth: "Growing recruitment teams",
  agency: "Established manpower & staffing agencies",
};

const ROLES = [
  "CEO / Founder",
  "VP of Talent / People",
  "Head of Talent Acquisition",
  "Hiring Manager",
  "Technical Recruiter",
  "Head of Engineering",
  "HR Generalist / Operations",
  "Other Executive",
];

const SIZES = [
  "1 – 10 employees",
  "11 – 50 employees",
  "51 – 200 employees",
  "201 – 1,000 employees",
  "1,000+ employees",
];

const steps = [
  {
    stepNum: 1,
    title: "Personal Details",
    shortTitle: "Personal",
    subtitle: "Contact info",
    helper: "Tell us how to reach you so we can set up your workspace.",
  },
  {
    stepNum: 2,
    title: "Company Details",
    shortTitle: "Company",
    subtitle: "Workspace profile",
    helper: "Configure your company domain, role, and optional team size.",
  },
  {
    stepNum: 3,
    title: "Choose Package",
    shortTitle: "Package",
    subtitle: "Plan & billing",
    helper: "Select the plan that best fits your hiring pipeline.",
  },
];

function formatPhoneDigits(digits: string, groups: number[]): string {
  const parts: string[] = [];
  let cursor = 0;
  for (const size of groups) {
    if (cursor >= digits.length) break;
    parts.push(digits.slice(cursor, cursor + size));
    cursor += size;
  }
  if (cursor < digits.length) {
    parts.push(digits.slice(cursor));
  }
  return parts.join(" ");
}

function RecallTealLogo({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="recallTealGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CCFBF1" />
          <stop offset="55%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      {/* 5 Hub Spokes */}
      <line x1="12" y1="9.7" x2="12" y2="7.1" stroke="url(#recallTealGrad)" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="14.7" y1="11.6" x2="17.1" y2="10.8" stroke="url(#recallTealGrad)" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="13.7" y1="14.8" x2="15.2" y2="16.9" stroke="url(#recallTealGrad)" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="10.3" y1="14.8" x2="8.8" y2="16.9" stroke="url(#recallTealGrad)" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="9.3" y1="11.6" x2="6.9" y2="10.8" stroke="url(#recallTealGrad)" strokeWidth="1.75" strokeLinecap="round" />
      {/* Center Hub Ring */}
      <circle cx="12" cy="12.5" r="2.6" stroke="url(#recallTealGrad)" strokeWidth="1.85" />
      {/* 5 Outer Node Rings */}
      <circle cx="12" cy="4.7" r="2.2" stroke="url(#recallTealGrad)" strokeWidth="1.75" />
      <circle cx="19.3" cy="10.1" r="2.2" stroke="url(#recallTealGrad)" strokeWidth="1.75" />
      <circle cx="16.5" cy="18.7" r="2.2" stroke="url(#recallTealGrad)" strokeWidth="1.75" />
      <circle cx="7.5" cy="18.7" r="2.2" stroke="url(#recallTealGrad)" strokeWidth="1.75" />
      <circle cx="4.7" cy="10.1" r="2.2" stroke="url(#recallTealGrad)" strokeWidth="1.75" />
    </svg>
  );
}

type FieldKey =
  | "firstName"
  | "lastName"
  | "phoneNumber"
  | "personalEmail"
  | "companyName"
  | "companyUrl"
  | "emailUsername"
  | "companyRole";

function OnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planQuery = searchParams.get("plan");

  const [step, setStep] = useState(0);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlanId, setSelectedPlanId] = useState<string>("growth");
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});

  // STEP 1: Personal Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [personalEmail, setPersonalEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);
  const [phoneDigits, setPhoneDigits] = useState("");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  // STEP 2: Company Details
  const [companyName, setCompanyName] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [emailUsername, setEmailUsername] = useState("");
  const [companyRole, setCompanyRole] = useState("");
  const [companySize, setCompanySize] = useState("");

  const markTouched = (field: FieldKey) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  // Close country dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Pre-select plan if passed via URL parameter (supports legacy aliases too)
  useEffect(() => {
    if (planQuery) {
      const normalized = normalizePlanId(planQuery);
      if (normalized !== "free" && normalized !== "custom") {
        setSelectedPlanId(normalized);
      }
    }
  }, [planQuery]);

  // Formatted phone string with country-specific spacing
  const formattedPhone = useMemo(
    () => formatPhoneDigits(phoneDigits, selectedCountry.groups),
    [phoneDigits, selectedCountry]
  );

  // Clean company URL to domain
  const cleanDomain = useMemo(() => {
    if (!companyUrl) return "";
    return companyUrl
      .replace(/^https?:\/\//i, "")
      .replace(/^www\./i, "")
      .split("/")[0]
      .split("?")[0]
      .trim()
      .toLowerCase();
  }, [companyUrl]);

  // Strict field-level validators with specific human-readable errors
  const fieldErrors = useMemo(() => {
    const errors: Partial<Record<FieldKey, string>> = {};

    // First Name
    const trimmedFirst = firstName.trim();
    if (!trimmedFirst) {
      errors.firstName = "First name is required.";
    } else if (trimmedFirst.replace(/[^A-Za-zÀ-ÿ]/g, "").length < 2) {
      errors.firstName = "First name must contain at least 2 letters.";
    }

    // Last Name (Optional)
    const trimmedLast = lastName.trim();
    if (trimmedLast && trimmedLast.replace(/[^A-Za-zÀ-ÿ]/g, "").length < 2) {
      errors.lastName = "Enter at least 2 letters for last name or leave blank.";
    }

    // Phone Number (Exact country-specific digit validation)
    if (!phoneDigits) {
      errors.phoneNumber = `Enter your ${selectedCountry.name} (${selectedCountry.dialCode}) mobile number.`;
    } else if (phoneDigits.length < selectedCountry.minDigits) {
      const remaining = selectedCountry.minDigits - phoneDigits.length;
      const rangeText =
        selectedCountry.minDigits === selectedCountry.maxDigits
          ? `${selectedCountry.maxDigits} digits`
          : `${selectedCountry.minDigits}–${selectedCountry.maxDigits} digits`;
      errors.phoneNumber = `${selectedCountry.name} (${selectedCountry.dialCode}) numbers require ${rangeText} — ${remaining} more ${remaining === 1 ? "digit" : "digits"} needed.`;
    }

    // Personal Email
    const trimmedEmail = personalEmail.trim();
    if (!trimmedEmail) {
      errors.personalEmail = "Personal or contact email is required.";
    } else if (/\s/.test(trimmedEmail)) {
      errors.personalEmail = "Email address cannot contain spaces.";
    } else if (!trimmedEmail.includes("@")) {
      errors.personalEmail = "Include an '@' symbol (e.g. name@gmail.com).";
    } else {
      const [localPart, domainPart, ...extra] = trimmedEmail.split("@");
      if (extra.length > 0 || !localPart) {
        errors.personalEmail = "Enter a single valid username before the '@' symbol.";
      } else if (!domainPart || !domainPart.includes(".")) {
        errors.personalEmail = "Add a complete email domain (e.g. gmail.com or company.com).";
      } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmedEmail) || localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) {
        errors.personalEmail = "Enter a valid email format like sarah.jenkins@gmail.com.";
      }
    }

    // Company Name
    const trimmedCompany = companyName.trim();
    if (!trimmedCompany) {
      errors.companyName = "Company name is required.";
    } else if (trimmedCompany.length < 2) {
      errors.companyName = "Company name must be at least 2 characters.";
    } else if (!/[A-Za-zÀ-ÿ]/.test(trimmedCompany)) {
      errors.companyName = "Company name must include letters (not only numbers or symbols).";
    }

    // Company Domain URL
    if (!companyUrl.trim()) {
      errors.companyUrl = "Company website domain is required (e.g. acme.com).";
    } else if (/\s/.test(companyUrl.trim())) {
      errors.companyUrl = "Company domain cannot contain spaces.";
    } else if (!cleanDomain.includes(".")) {
      errors.companyUrl = "Include a domain extension such as .com, .io, or .co.uk.";
    } else if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,}$/.test(cleanDomain)) {
      errors.companyUrl = "Enter a valid website domain (e.g. acme.com or app.acme.co.uk).";
    }

    // Work Email Username
    const trimmedUser = emailUsername.trim();
    if (!cleanDomain || errors.companyUrl) {
      if (trimmedUser) {
        errors.emailUsername = "Enter a valid company domain above to verify your work email.";
      } else {
        errors.emailUsername = "Enter your company domain above, then your work email username.";
      }
    } else if (!trimmedUser) {
      errors.emailUsername = `Enter your work email username before @${cleanDomain}.`;
    } else if (trimmedUser.startsWith(".") || trimmedUser.endsWith(".") || trimmedUser.includes("..")) {
      errors.emailUsername = "Email username cannot start, end, or contain consecutive dots.";
    } else if (!/^[a-zA-Z0-9._+-]{1,64}$/.test(trimmedUser)) {
      errors.emailUsername = "Use only letters, numbers, dots, underscores, or hyphens.";
    }

    // Role (Required)
    if (!companyRole) {
      errors.companyRole = "Please select your role in the organization.";
    }

    return errors;
  }, [
    firstName,
    lastName,
    phoneDigits,
    selectedCountry,
    personalEmail,
    companyName,
    companyUrl,
    cleanDomain,
    emailUsername,
    companyRole,
  ]);

  const validDomain = Boolean(cleanDomain && !fieldErrors.companyUrl);

  // Valid flags for blue verified tick indicators
  const isFirstNameValid = Boolean(firstName.trim()) && !fieldErrors.firstName;
  const isLastNameValid = Boolean(lastName.trim()) && !fieldErrors.lastName;
  const isPhoneValid = phoneDigits.length >= selectedCountry.minDigits && !fieldErrors.phoneNumber;
  const isPersonalEmailValid = Boolean(personalEmail.trim()) && !fieldErrors.personalEmail;
  const isCompanyNameValid = Boolean(companyName.trim()) && !fieldErrors.companyName;
  const isCompanyUrlValid = validDomain;
  const isWorkEmailValid = validDomain && Boolean(emailUsername.trim()) && !fieldErrors.emailUsername;
  const isRoleValid = Boolean(companyRole);
  const isSizeSelected = Boolean(companySize);

  // Derived work email
  const fullWorkEmail = useMemo(() => {
    if (validDomain && emailUsername.trim()) {
      return `${emailUsername.trim()}@${cleanDomain}`;
    }
    return personalEmail.trim();
  }, [validDomain, cleanDomain, emailUsername, personalEmail]);

  const filteredCountries = useMemo(() => {
    if (!countrySearch.trim()) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
        c.dialCode.includes(countrySearch) ||
        c.code.toLowerCase().includes(countrySearch.toLowerCase())
    );
  }, [countrySearch]);

  // Validation per step (Company Size is optional on Step 2!)
  const isStepValid = (targetStep: number) => {
    if (targetStep === 0) {
      return isFirstNameValid && !fieldErrors.lastName && isPhoneValid && isPersonalEmailValid;
    }
    if (targetStep === 1) {
      return isCompanyNameValid && isCompanyUrlValid && isWorkEmailValid && isRoleValid;
    }
    if (targetStep === 2) {
      return Boolean(selectedPlanId);
    }
    return true;
  };

  const canProceed = () => isStepValid(step);

  const revealStepErrors = (targetStep: number) => {
    if (targetStep === 0) {
      setTouched((prev) => ({
        ...prev,
        firstName: true,
        lastName: Boolean(lastName.trim()),
        phoneNumber: true,
        personalEmail: true,
      }));
    } else if (targetStep === 1) {
      setTouched((prev) => ({
        ...prev,
        companyName: true,
        companyUrl: true,
        emailUsername: true,
        companyRole: true,
      }));
    }
  };

  const goNext = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (!canProceed()) {
      revealStepErrors(step);
      return;
    }
    if (step < steps.length - 1) {
      setStep((prev) => prev + 1);
    }
  };

  const goBack = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const handleTopBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    } else {
      router.push("/");
    }
  };

  const handlePhoneChange = (rawValue: string) => {
    let digitsOnly = rawValue.replace(/\D/g, "");
    if (
      TRUNK_ZERO_COUNTRIES.has(selectedCountry.code) &&
      digitsOnly.startsWith("0") &&
      digitsOnly.length > selectedCountry.maxDigits
    ) {
      digitsOnly = digitsOnly.slice(1);
    }
    setPhoneDigits(digitsOnly.slice(0, selectedCountry.maxDigits));
  };

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setPhoneDigits((prev) => prev.slice(0, country.maxDigits));
    setCountryDropdownOpen(false);
    setCountrySearch("");
  };

  const handleReviewOrderSummary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canProceed()) return;

    const query = new URLSearchParams({
      plan: selectedPlanId,
      billing: billingCycle,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: fullWorkEmail || personalEmail.trim(),
      personalEmail: personalEmail.trim(),
      phone: `${selectedCountry.dialCode} ${formattedPhone}`.trim(),
      country: selectedCountry.name,
      company: companyName.trim(),
      domain: cleanDomain || companyUrl.trim(),
      role: companyRole,
      ...(companySize ? { companySize } : {}),
    }).toString();

    router.push(`/checkout?${query}`);
  };

  const getInputBorderClass = (field: FieldKey, isValid: boolean) => {
    if (touched[field] && fieldErrors[field]) {
      return "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-100";
    }
    if (isValid) {
      return "border-blue-300/90 bg-blue-50/20 focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-blue-100";
    }
    return "border-slate-200 bg-slate-50/70 focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-blue-100";
  };

  return (
    <div className="w-full bg-white pt-[69px]">
      <div className="grid min-h-[calc(100vh-69px)] w-full overflow-hidden bg-white lg:grid-cols-[0.98fr_1.02fr]">
        
        {/* Right Branded Sidebar */}
        <aside className="relative order-2 flex min-h-[460px] items-end overflow-hidden bg-[#073f43] lg:order-2 lg:min-h-[680px]">
          <Image
            src="/onboarding.jpg"
            alt="Onboarding"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(4,44,48,0.18)_0%,_rgba(4,44,48,0.52)_45%,_rgba(3,37,40,0.95)_100%)]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.38)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.38)_1px,transparent_1px)] [background-size:52px_52px]" />
          
          <div className="relative z-10 flex h-full w-full flex-col justify-between p-7 text-white sm:p-10 lg:p-10 xl:p-12">
            <div>
              <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
                <IoSparklesSharp size={18} className="text-teal-200" />
                ONBOARDING
              </Link>

              <h1 className="mt-7 max-w-lg text-3xl font-bold leading-tight text-white sm:text-4xl">
                Set up your autonomous recruiting workspace.
              </h1>
              <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-teal-50">
                Voice screening, ATS sync, and company-wide hiring memory — configured to your hiring rubrics in 3 quick steps.
              </p>

              {/* 2x2 Feature Cards Grid with Phosphor Duotone Icons & Custom Teal Recall SVG */}
              <div className="mt-6 grid max-w-lg gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition-colors hover:bg-white/[0.14]">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <PiPlugsConnectedDuotone className="h-[18px] w-[18px] shrink-0 text-teal-200" />
                    <span>Instant ATS Integration</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-teal-50/90">
                    Connect Greenhouse, Lever, Ashby, and Workday in one click.
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition-colors hover:bg-white/[0.14]">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <PiRocketLaunchDuotone className="h-[18px] w-[18px] shrink-0 text-teal-200" />
                    <span>Fast Team Activation</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-teal-50/90">
                    Start shortlisting qualified candidates within minutes of setup.
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md transition-colors hover:bg-white/[0.14]">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <PiWaveformDuotone className="h-[18px] w-[18px] shrink-0 text-teal-200" />
                    <span>AI Voice Interviews</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-teal-50/90">
                    Run natural, structured first-round voice screens 24/7 with full transcripts.
                  </p>
                </div>

                <div className="rounded-xl border border-teal-300/35 bg-teal-400/10 p-4 backdrop-blur-md transition-colors hover:bg-teal-400/15">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <RecallTealLogo className="h-[19px] w-[19px] shrink-0" />
                    <span>Recall — Org Memory</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-teal-50/95">
                    Your team&apos;s living memory — remembers every resume, interview, and hiring decision on demand.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Trust & Compliance Bar: Left = Global HR & Staffing Agencies, Right = GDPR & CCPA Seals */}
            <div className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex -space-x-2.5 shrink-0">
                  <img
                    className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-[#073f43]"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Global HR Director"
                  />
                  <img
                    className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-[#073f43]"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                    alt="Talent Acquisition Lead"
                  />
                  <img
                    className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-[#073f43]"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                    alt="Staffing Agency Partner"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-snug text-white">
                    Trusted by <span className="font-bold text-teal-200">Global HR &amp; Staffing Agencies</span>
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-teal-100/80">
                    Powering compliant talent acquisition worldwide
                  </p>
                </div>
              </div>

              {/* Compliance Seals (GDPR & CCPA from public/) */}
              <div className="flex items-center gap-2.5 shrink-0 sm:border-l sm:border-white/20 sm:pl-4">
                <div
                  title="EU GDPR Compliant"
                  className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-white/25 shadow-lg transition-transform duration-200 hover:scale-105"
                >
                  <Image
                    src="/gdpr.jpg"
                    alt="EU GDPR Compliant"
                    width={48}
                    height={48}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div
                  title="CCPA Compliant"
                  className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full bg-white/95 p-0.5 ring-2 ring-white/25 shadow-lg transition-transform duration-200 hover:scale-105"
                >
                  <Image
                    src="/CCPA-Badge.webp"
                    alt="CCPA Compliant"
                    width={48}
                    height={48}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Left Main Flow Area */}
        <main className="order-1 flex min-w-0 flex-col justify-center overflow-y-auto px-5 py-7 sm:px-8 sm:py-10 lg:order-1 lg:px-8 lg:py-10 xl:px-14">
          {/* Borderless Text + Icon Back Button (replaces Hireytics logo) */}
          <div className="mx-auto mb-5 flex w-full max-w-[600px] items-center">
            <button
              type="button"
              onClick={handleTopBack}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950 cursor-pointer"
            >
              <PiArrowLeftBold className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Back</span>
            </button>
          </div>

          {/* Blue-Gradient Chevron UX Stepper */}
          <nav
            aria-label="Onboarding steps"
            className="relative z-0 mx-auto w-full max-w-[600px]"
          >
            <ol className="grid w-full grid-cols-3 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
              {steps.map((item, idx) => {
                const isActive = idx === step;
                const isCompleted = idx < step;
                const isNext = idx === step + 1;
                const isLast = idx === steps.length - 1;
                const zClass = idx === 0 ? "z-[3]" : idx === 1 ? "z-[2]" : "z-[1]";

                return (
                  <li
                    key={item.stepNum}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative flex min-w-0 ${zClass} ${
                      isActive
                        ? "bg-gradient-to-r from-[#0047FF] via-[#0074FF] to-[#00A3FF]"
                        : isCompleted
                        ? "bg-blue-50 transition-colors duration-200 hover:bg-blue-100"
                        : "bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      disabled={!isCompleted}
                      onClick={() => {
                        if (isCompleted) setStep(idx);
                      }}
                      className={`flex w-full min-w-0 flex-col justify-center text-left py-2.5 sm:py-3.5 transition-colors ${
                        idx === 0
                          ? "pl-3 pr-2 sm:pl-4 sm:pr-2.5 xl:pl-5 xl:pr-3"
                          : "pl-5 pr-2 sm:pl-6 sm:pr-2.5 xl:pl-7 xl:pr-3"
                      } ${isCompleted ? "cursor-pointer" : "cursor-default"}`}
                    >
                      <span
                        className={`flex items-center gap-1 truncate text-[11.5px] sm:text-[12px] xl:text-[13px] font-semibold leading-tight ${
                          isActive
                            ? "text-white"
                            : isCompleted
                            ? "text-blue-700"
                            : isNext
                            ? "text-[#1D74F5]"
                            : "text-slate-700"
                        }`}
                      >
                        {isCompleted && (
                          <PiCheckBold className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                        )}
                        <span className="sm:hidden truncate">{item.shortTitle}</span>
                        <span className="hidden sm:inline truncate">{item.title}</span>
                      </span>
                      <span
                        className={`mt-0.5 hidden sm:block truncate text-[10.5px] xl:text-[11px] leading-tight ${
                          isActive
                            ? "text-sky-100/95"
                            : isCompleted
                            ? "text-blue-600/75"
                            : "text-slate-400"
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </button>

                    {/* Interlocking Right Chevron Arrow */}
                    {!isLast && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 100"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -right-[13px] sm:-right-[15px] top-0 bottom-0 h-full w-[14px] sm:w-[16px]"
                      >
                        <polygon
                          points="0,0 1,0 16,50 1,100 0,100"
                          className={
                            isActive
                              ? "fill-[#00A3FF]"
                              : isCompleted
                              ? "fill-blue-50 transition-colors duration-200 group-hover:fill-blue-100"
                              : "fill-white"
                          }
                        />
                        {!isActive && (
                          <polyline
                            points="1,0 15.5,50 1,100"
                            fill="none"
                            strokeWidth="1.25"
                            vectorEffect="non-scaling-stroke"
                            className={
                              isCompleted ? "stroke-blue-200" : "stroke-slate-200"
                            }
                          />
                        )}
                      </svg>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Clean Step Heading */}
          <div className="mx-auto mt-6 w-full max-w-[600px] border-b border-slate-100 pb-4">
            <h2 className="!font-sans !text-xl sm:!text-2xl font-bold tracking-tight text-slate-900">
              {steps[step].title}
            </h2>
            <p className="mt-1 text-xs sm:text-[13px] text-slate-500">
              {steps[step].helper}
            </p>
          </div>

          {/* Form Content */}
          <div className="mx-auto mt-6 w-full max-w-[600px] flex-1 sm:mt-7">
            
            {/* STEP 1: Personal Details */}
            {step === 0 && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* First Name */}
                  <div>
                    <label htmlFor="ob-first-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <PiUserDuotone className="h-4 w-4 text-slate-400" /> First Name *
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="ob-first-name"
                        type="text"
                        required
                        autoComplete="given-name"
                        placeholder="Sarah"
                        value={firstName}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/[^A-Za-zÀ-ÿ\s'-]/g, "").slice(0, 50);
                          setFirstName(cleaned);
                        }}
                        onBlur={() => markTouched("firstName")}
                        className={`w-full rounded-xl border px-4 py-3 pr-10 text-sm text-slate-800 outline-none transition ${getInputBorderClass("firstName", isFirstNameValid)}`}
                      />
                      {isFirstNameValid && (
                        <PiCheckCircleFill
                          aria-label="Valid first name"
                          className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#0066FF]"
                        />
                      )}
                    </div>
                    {touched.firstName && fieldErrors.firstName && (
                      <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                        <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                        <span>{fieldErrors.firstName}</span>
                      </p>
                    )}
                  </div>

                  {/* Last Name (Optional) */}
                  <div>
                    <label htmlFor="ob-last-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <PiUserDuotone className="h-4 w-4 text-slate-400" /> Last Name (Optional)
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="ob-last-name"
                        type="text"
                        autoComplete="family-name"
                        placeholder="Jenkins"
                        value={lastName}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/[^A-Za-zÀ-ÿ\s'-]/g, "").slice(0, 50);
                          setLastName(cleaned);
                        }}
                        onBlur={() => markTouched("lastName")}
                        className={`w-full rounded-xl border px-4 py-3 pr-10 text-sm text-slate-800 outline-none transition ${getInputBorderClass("lastName", isLastNameValid)}`}
                      />
                      {isLastNameValid && (
                        <PiCheckCircleFill
                          aria-label="Valid last name"
                          className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#0066FF]"
                        />
                      )}
                    </div>
                    {touched.lastName && fieldErrors.lastName && (
                      <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                        <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                        <span>{fieldErrors.lastName}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Sensitive Country-Aware Phone Number Input */}
                <div className="relative" ref={countryDropdownRef}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="ob-phone" className="block text-xs font-semibold text-slate-700">
                      <span className="flex items-center gap-1.5">
                        <PiPhoneDuotone className="h-4 w-4 text-slate-400" /> Mobile Phone Number *
                      </span>
                    </label>
                    <span className="font-mono text-[10.5px] font-medium text-slate-400">
                      {phoneDigits.length}/{selectedCountry.maxDigits} digits
                    </span>
                  </div>

                  <div
                    className={`flex h-[48px] items-center overflow-visible rounded-xl border transition ${
                      touched.phoneNumber && fieldErrors.phoneNumber
                        ? "border-rose-400 bg-rose-50/30 focus-within:border-rose-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-rose-100"
                        : isPhoneValid
                        ? "border-blue-300/90 bg-blue-50/20 focus-within:border-[#0066FF] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
                        : "border-slate-200 bg-slate-50/70 focus-within:border-[#0066FF] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                      className="flex h-full shrink-0 items-center gap-2 rounded-l-xl border-r border-slate-200 bg-slate-100/80 px-3.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-200/70 cursor-pointer"
                    >
                      <span className="text-base leading-none">{selectedCountry.flag}</span>
                      <span className="font-mono text-xs leading-none">{selectedCountry.dialCode}</span>
                      <PiCaretDownBold className="h-3 w-3 text-slate-500" />
                    </button>

                    <input
                      id="ob-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder={selectedCountry.placeholder}
                      value={formattedPhone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      onBlur={() => markTouched("phoneNumber")}
                      className="h-full w-full bg-transparent px-3.5 py-3 text-sm font-medium tracking-wide text-slate-800 placeholder-slate-400 outline-none"
                    />

                    {isPhoneValid && (
                      <span className="pr-3.5 shrink-0" title="Valid phone number">
                        <PiCheckCircleFill className="h-[19px] w-[19px] text-[#0066FF]" />
                      </span>
                    )}
                  </div>

                  {touched.phoneNumber && fieldErrors.phoneNumber && (
                    <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                      <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                      <span>{fieldErrors.phoneNumber}</span>
                    </p>
                  )}

                  {/* Country Code Popover */}
                  {countryDropdownOpen && (
                    <div className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                      <div className="relative mb-2 px-1">
                        <PiMagnifyingGlassBold className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search country or dial code..."
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2 text-xs outline-none focus:border-[#0066FF]"
                        />
                      </div>
                      <div className="space-y-0.5">
                        {filteredCountries.map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            onClick={() => handleCountrySelect(c)}
                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                              selectedCountry.code === c.code
                                ? "bg-blue-50 font-bold text-blue-900"
                                : "text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="text-base leading-none">{c.flag}</span>
                              <span>{c.name}</span>
                            </span>
                            <span className="font-mono text-xs text-slate-400">{c.dialCode}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Personal / Contact Email */}
                <div>
                  <label htmlFor="ob-personal-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <PiEnvelopeSimpleDuotone className="h-4 w-4 text-slate-400" /> Personal / Contact Email *
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      id="ob-personal-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="sarah.jenkins@gmail.com"
                      value={personalEmail}
                      onChange={(e) => setPersonalEmail(e.target.value.replace(/\s+/g, ""))}
                      onBlur={() => markTouched("personalEmail")}
                      className={`w-full rounded-xl border px-4 py-3 pr-10 text-sm text-slate-800 outline-none transition ${getInputBorderClass("personalEmail", isPersonalEmailValid)}`}
                    />
                    {isPersonalEmailValid && (
                      <PiCheckCircleFill
                        aria-label="Valid email address"
                        className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#0066FF]"
                      />
                    )}
                  </div>
                  {touched.personalEmail && fieldErrors.personalEmail && (
                    <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                      <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                      <span>{fieldErrors.personalEmail}</span>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 2: Company Details (Company Size is Optional) */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Company Name */}
                  <div>
                    <label htmlFor="ob-company-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <PiBuildingsDuotone className="h-4 w-4 text-slate-400" /> Company Name *
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="ob-company-name"
                        type="text"
                        required
                        placeholder="Acme Inc."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value.slice(0, 80))}
                        onBlur={() => markTouched("companyName")}
                        className={`w-full rounded-xl border px-4 py-3 pr-10 text-sm text-slate-800 outline-none transition ${getInputBorderClass("companyName", isCompanyNameValid)}`}
                      />
                      {isCompanyNameValid && (
                        <PiCheckCircleFill
                          aria-label="Valid company name"
                          className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#0066FF]"
                        />
                      )}
                    </div>
                    {touched.companyName && fieldErrors.companyName && (
                      <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                        <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                        <span>{fieldErrors.companyName}</span>
                      </p>
                    )}
                  </div>

                  {/* Company Domain URL */}
                  <div>
                    <label htmlFor="ob-company-url" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <PiGlobeHemisphereWestDuotone className="h-4 w-4 text-slate-400" /> Company Domain URL *
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        id="ob-company-url"
                        type="text"
                        required
                        placeholder="e.g. acme.com"
                        value={companyUrl}
                        onChange={(e) => setCompanyUrl(e.target.value.replace(/\s+/g, "").slice(0, 120))}
                        onBlur={() => markTouched("companyUrl")}
                        className={`w-full rounded-xl border px-4 py-3 pr-10 text-sm text-slate-800 outline-none transition ${getInputBorderClass("companyUrl", isCompanyUrlValid)}`}
                      />
                      {isCompanyUrlValid && (
                        <PiCheckCircleFill
                          aria-label="Valid company domain"
                          className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#0066FF]"
                        />
                      )}
                    </div>
                    {touched.companyUrl && fieldErrors.companyUrl && (
                      <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                        <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                        <span>{fieldErrors.companyUrl}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Locked Work Email */}
                <div>
                  <label htmlFor="ob-work-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <PiEnvelopeSimpleDuotone className="h-4 w-4 text-slate-400" /> Work Email (Locked Domain) *
                    </span>
                  </label>
                  {validDomain ? (
                    <div
                      className={`flex overflow-hidden rounded-xl border transition ${
                        touched.emailUsername && fieldErrors.emailUsername
                          ? "border-rose-400 bg-rose-50/30 focus-within:border-rose-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-rose-100"
                          : isWorkEmailValid
                          ? "border-blue-300/90 bg-blue-50/20 focus-within:border-[#0066FF] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
                          : "border-slate-200 bg-slate-50/70 focus-within:border-[#0066FF] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
                      }`}
                    >
                      <input
                        id="ob-work-email"
                        type="text"
                        required
                        placeholder="username"
                        value={emailUsername}
                        onChange={(e) => {
                          const cleaned = e.target.value
                            .replace(/@.*/, "")
                            .replace(/[^a-zA-Z0-9._+-]/g, "")
                            .slice(0, 64);
                          setEmailUsername(cleaned);
                        }}
                        onBlur={() => markTouched("emailUsername")}
                        className="w-full bg-transparent px-3.5 py-3 text-sm text-slate-800 outline-none"
                      />
                      {isWorkEmailValid && (
                        <span className="flex items-center pr-2.5 shrink-0">
                          <PiCheckCircleFill className="h-[18px] w-[18px] text-[#0066FF]" />
                        </span>
                      )}
                      <div className="flex items-center gap-1.5 whitespace-nowrap border-l border-slate-200 bg-slate-100 px-3.5 py-3 text-xs font-semibold text-blue-950 select-none">
                        <PiLockSimpleDuotone className="h-3.5 w-3.5 text-slate-400" />
                        <span>@{cleanDomain}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-500">
                      Enter a valid company domain URL above (e.g. <span className="font-semibold text-slate-700">acme.com</span>) to lock your work email domain.
                    </div>
                  )}
                  {touched.emailUsername && fieldErrors.emailUsername && (
                    <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                      <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                      <span>{fieldErrors.emailUsername}</span>
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Your Role (Required) */}
                  <div>
                    <label htmlFor="ob-role" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <PiBriefcaseDuotone className="h-4 w-4 text-slate-400" /> Your Role *
                      </span>
                    </label>
                    <div className="relative">
                      <select
                        id="ob-role"
                        required
                        value={companyRole}
                        onChange={(e) => {
                          setCompanyRole(e.target.value);
                          markTouched("companyRole");
                        }}
                        onBlur={() => markTouched("companyRole")}
                        className={`w-full appearance-none rounded-xl border px-4 py-3 pr-14 text-sm text-slate-800 outline-none transition cursor-pointer ${getInputBorderClass("companyRole", isRoleValid)}`}
                      >
                        <option value="">Select your role</option>
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      {isRoleValid && (
                        <PiCheckCircleFill className="pointer-events-none absolute right-9 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#0066FF]" />
                      )}
                      <PiCaretDownBold className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    </div>
                    {touched.companyRole && fieldErrors.companyRole && (
                      <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                        <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                        <span>{fieldErrors.companyRole}</span>
                      </p>
                    )}
                  </div>

                  {/* Company Size (Optional) */}
                  <div>
                    <label htmlFor="ob-company-size" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <PiUsersThreeDuotone className="h-4 w-4 text-slate-400" /> Company Size (Optional)
                      </span>
                    </label>
                    <div className="relative">
                      <select
                        id="ob-company-size"
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className={`w-full appearance-none rounded-xl border px-4 py-3 pr-14 text-sm text-slate-800 outline-none transition cursor-pointer ${
                          isSizeSelected
                            ? "border-blue-300/90 bg-blue-50/20 focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-blue-100"
                            : "border-slate-200 bg-slate-50/70 focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-blue-100"
                        }`}
                      >
                        <option value="">Select size (optional)</option>
                        {SIZES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {isSizeSelected && (
                        <PiCheckCircleFill className="pointer-events-none absolute right-9 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#0066FF]" />
                      )}
                      <PiCaretDownBold className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Choose Package */}
            {step === 2 && (
              <div className="space-y-6">
                {/* Monthly / Yearly Toggle */}
                <div className="flex items-center justify-center gap-2">
                  <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        billingCycle === "monthly"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Monthly Billing
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("yearly")}
                      className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        billingCycle === "yearly"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Yearly Billing
                      <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                        Save 20%
                      </span>
                    </button>
                  </div>
                </div>

                {/* Minimal Plan Cards Grid (No credit/minute clutter — underlined View details link to /pricing) */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {plans
                    .filter((p) => p.id !== "free" && p.id !== "custom")
                    .map((plan) => {
                      const isSelected = selectedPlanId === plan.id;
                      const rawPrice = plan.price || 0;
                      const price = billingCycle === "yearly" ? Math.round(rawPrice * 0.8) : rawPrice;
                      const descriptor = PLAN_DESCRIPTORS[plan.id] || "Tailored hiring workspace";

                      return (
                        <div
                          key={plan.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedPlanId(plan.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedPlanId(plan.id);
                            }
                          }}
                          className={`relative flex flex-col justify-between cursor-pointer rounded-2xl border p-5 transition-all duration-200 ${
                            isSelected
                              ? "border-[#0066FF] bg-blue-50/35 ring-2 ring-[#0066FF] shadow-sm"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                          }`}
                        >
                          {plan.popular && (
                            <span className="absolute -top-2.5 right-3.5 rounded-full bg-gradient-to-r from-[#0047FF] to-[#00A3FF] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                              Recommended
                            </span>
                          )}

                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="!font-sans !text-[15px] font-bold text-slate-900">
                                {plan.name}
                              </h4>
                              <p className="mt-1 text-xs text-slate-500">
                                {descriptor}
                              </p>
                            </div>
                            <div className="shrink-0 text-right">
                              <span className="font-mono text-xl font-extrabold text-slate-900">
                                ${price.toLocaleString()}
                              </span>
                              <span className="block text-[10.5px] font-medium text-slate-400">
                                / month
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <Link
                              href="/pricing"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-xs font-semibold text-slate-600 underline underline-offset-4 transition-colors hover:text-[#0066FF]"
                            >
                              View details
                            </Link>

                            {isSelected ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0066FF]">
                                <PiCheckCircleFill className="h-4 w-4 text-[#0066FF]" />
                                <span>Selected</span>
                              </span>
                            ) : (
                              <span className="h-4 w-4 rounded-full border border-slate-300" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>

                {/* Transparent Pre-Gateway Info */}
                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs text-slate-600">
                  <PiShieldCheckDuotone className="mt-0.5 h-5 w-5 shrink-0 text-[#0066FF]" />
                  <p className="leading-relaxed">
                    <strong className="font-semibold text-slate-900">No card required today.</strong>{" "}
                    Review your order summary on the next step — official payment links are dispatched exclusively from{" "}
                    <span className="font-semibold text-slate-800">info@hireytics.com</span>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Navigation */}
          <div className="mx-auto mt-7 flex w-full max-w-[600px] flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 0}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <PiArrowLeftBold className="h-3.5 w-3.5" /> Back
            </button>

            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold text-white shadow-md transition-all cursor-pointer ${
                  canProceed()
                    ? "bg-gradient-to-r from-[#0047FF] via-[#0074FF] to-[#00A3FF] shadow-blue-500/20 hover:brightness-110 active:scale-95"
                    : "bg-slate-900/75 hover:bg-slate-900 shadow-slate-900/10"
                }`}
              >
                <span>Continue</span>
                <PiCaretRightBold className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReviewOrderSummary}
                disabled={!canProceed()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0047FF] via-[#0074FF] to-[#00A3FF] px-7 py-3 text-xs font-bold text-white shadow-lg shadow-sky-500/20 transition-all hover:brightness-110 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Review Order Summary</span>
                <PiArrowRightBold className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function OnboardingFlow() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm font-semibold text-slate-500">Loading Onboarding...</div>}>
      <OnboardingContent />
    </Suspense>
  );
}
