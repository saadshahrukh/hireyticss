"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiCheckBold,
  PiCheckCircleFill,
  PiCopySimpleBold,
  PiEnvelopeSimpleDuotone,
  PiFileTextDuotone,
  PiLinkSimpleDuotone,
  PiLockSimpleDuotone,
  PiShieldCheckDuotone,
  PiShieldWarningDuotone,
  PiSpinnerGapBold,
  PiTagDuotone,
  PiWarningCircleFill,
} from "react-icons/pi";
import { plans, normalizePlanId } from "@/components/pricing/data";

type PaymentPreference = "payment-link" | "corporate-invoice";

interface ConfirmedOrder {
  orderReference: string;
  planName: string;
  billingCycle: "monthly" | "yearly";
  finalPrice: number;
  paymentMethodLabel: string;
  email: string;
  customerName: string;
  companyName: string;
}

function generateOrderReference(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `HY-${year}-${num}`;
}

function CheckoutContent() {
  const searchParams = useSearchParams();

  const queryPlan = normalizePlanId(searchParams.get("plan") || "growth");
  const queryBilling = searchParams.get("billing") || "monthly";
  const queryEmail = searchParams.get("email") || "";
  const queryPersonalEmail = searchParams.get("personalEmail") || "";
  const queryWorkEmail = searchParams.get("workEmail") || "";
  const queryFirstName = searchParams.get("firstName") || searchParams.get("name") || "";
  const queryLastName = searchParams.get("lastName") || "";
  const queryCompany = searchParams.get("company") || "";
  const queryPhone = searchParams.get("phone") || "";
  const queryCountry = searchParams.get("country") || "";
  const queryDomain = searchParams.get("domain") || "";
  const queryRole = searchParams.get("role") || "";
  const queryCompanySize = searchParams.get("companySize") || "";

  const [selectedPlanId, setSelectedPlanId] = useState<string>(queryPlan);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    queryBilling === "yearly" ? "yearly" : "monthly"
  );

  // Account & Contact Details (Confirmation always goes to personal email)
  const [email, setEmail] = useState(queryPersonalEmail || queryEmail);
  const [firstName, setFirstName] = useState(queryFirstName);
  const [lastName, setLastName] = useState(queryLastName);
  const [companyName, setCompanyName] = useState(queryCompany);
  const [phone, setPhone] = useState(queryPhone);
  const [stayUpdated, setStayUpdated] = useState(true);

  // Payment Preference (Pre-Gateway: No raw card inputs)
  const [paymentMethod, setPaymentMethod] = useState<PaymentPreference>("payment-link");

  // Promo Code State
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState("");

  // Validation & Submission State
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Sync URL params (prefer personal email for confirmation)
  useEffect(() => {
    if (queryPlan) setSelectedPlanId(queryPlan);
    if (queryBilling) setBillingCycle(queryBilling === "yearly" ? "yearly" : "monthly");
    if (queryPersonalEmail || queryEmail) setEmail(queryPersonalEmail || queryEmail);
    if (queryFirstName) setFirstName(queryFirstName);
    if (queryLastName) setLastName(queryLastName);
    if (queryCompany) setCompanyName(queryCompany);
    if (queryPhone) setPhone(queryPhone);
  }, [queryPlan, queryBilling, queryPersonalEmail, queryEmail, queryFirstName, queryLastName, queryCompany, queryPhone]);

  // Plan Pricing
  const currentPlan = useMemo(() => {
    return (
      plans.find((p) => p.id === selectedPlanId) ||
      plans.find((p) => p.id === "growth") ||
      plans[2]
    );
  }, [selectedPlanId]);

  const rawMonthlyPrice = currentPlan.price || 40;
  const effectiveMonthlyPrice =
    billingCycle === "yearly" ? Math.round(rawMonthlyPrice * 0.8) : rawMonthlyPrice;
  const discountAmount = discountApplied ? Math.round(effectiveMonthlyPrice * 0.2) : 0;
  const finalPrice = Math.max(0, effectiveMonthlyPrice - discountAmount);

  // Field Validation
  const emailError = useMemo(() => {
    const trimmed = email.trim();
    if (!trimmed) return "Personal email is required to send your confirmation and official payment link.";
    if (/\s/.test(trimmed)) return "Email address cannot contain spaces.";
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
      return "Enter a valid personal email address (e.g. name@gmail.com).";
    }
    return "";
  }, [email]);

  const firstNameError = useMemo(() => {
    const trimmed = firstName.trim();
    if (!trimmed) return "First name is required.";
    if (trimmed.replace(/[^A-Za-zÀ-ÿ]/g, "").length < 2) {
      return "Enter at least 2 letters for your first name.";
    }
    return "";
  }, [firstName]);

  const companyError = useMemo(() => {
    const trimmed = companyName.trim();
    if (!trimmed) return "Company name is required for billing and workspace setup.";
    if (trimmed.length < 2) return "Company name must be at least 2 characters.";
    return "";
  }, [companyName]);

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    const code = discountCode.trim().toUpperCase();
    if (code === "HIRE20" || code === "LAUNCH20") {
      setDiscountApplied(true);
      setDiscountError("");
    } else {
      setDiscountError("Invalid promo code. Try HIRE20.");
      setDiscountApplied(false);
    }
  };

  const handleCopyRef = async (refId: string) => {
    try {
      await navigator.clipboard.writeText(refId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, firstName: true, companyName: true });
    setSubmitError("");

    if (emailError || firstNameError || companyError || isProcessing) {
      return;
    }

    setIsProcessing(true);
    const orderReference = generateOrderReference();
    const customerFullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const paymentMethodLabel =
      paymentMethod === "payment-link"
        ? "Online Payment Link (Card / SadaPay)"
        : "Corporate Invoice / Bank Transfer";
    const priceLabel = `USD $${finalPrice.toLocaleString()}/mo (${billingCycle === "yearly" ? "Yearly — Save 20%" : "Monthly"})`;

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "Order Summary & Payment Link Request",
          subject: `[${orderReference}] ${customerFullName} (${companyName.trim()}) — ${currentPlan.name} Plan ($${finalPrice}/mo)`,
          sendCustomerConfirmation: true,
          customerEmail: email.trim(),
          customerName: customerFullName,
          confirmationDetails: {
            orderReference,
            planName: currentPlan.name,
            billingCycle: billingCycle === "yearly" ? "Yearly (Save 20%)" : "Monthly",
            priceLabel,
            companyName: companyName.trim(),
            paymentMethod: paymentMethodLabel,
          },
          data: {
            orderReference,
            customerName: customerFullName,
            personalEmail: email.trim(),
            workEmail: queryWorkEmail || "Not provided",
            phone: phone.trim() || "Not provided",
            country: queryCountry || "Not specified",
            companyName: companyName.trim(),
            companyDomain: queryDomain || "Not specified",
            role: queryRole || "Not specified",
            companySize: queryCompanySize || "Not specified (Optional)",
            selectedPlan: currentPlan.name,
            billingCycle: billingCycle.toUpperCase(),
            estimatedRate: priceLabel,
            originalPrice: `$${rawMonthlyPrice}/mo`,
            discountApplied: discountApplied ? `20% Promo (${discountCode.trim().toUpperCase()})` : "None",
            billingPreference: paymentMethodLabel,
            stayUpdatedNewsletter: stayUpdated ? "Yes" : "No",
            timestamp: new Date().toISOString(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Order request failed.");
      }

      setConfirmedOrder({
        orderReference,
        planName: currentPlan.name,
        billingCycle,
        finalPrice,
        paymentMethodLabel,
        email: email.trim(),
        customerName: customerFullName,
        companyName: companyName.trim(),
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      setSubmitError(
        "We couldn't submit your order request right now. Please retry or email info@hireytics.com directly."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 flex flex-col justify-between">
      {/* Clean Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo-blue.png"
              alt="Hireytics Logo"
              width={144}
              height={32}
              className="h-7 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center gap-4">
            {!confirmedOrder && (
              <Link
                href="/onboarding"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900"
              >
                <PiArrowLeftBold className="h-3.5 w-3.5" />
                <span>Back to Onboarding</span>
              </Link>
            )}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-700">
              <PiShieldCheckDuotone className="h-4 w-4 text-[#0066FF]" />
              <span>{confirmedOrder ? "REQUEST CONFIRMED" : "ORDER SUMMARY"}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Stage Container */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-8 sm:py-10">
        <AnimatePresence mode="wait">
          {confirmedOrder ? (
            /* =================================================================
               STAGE 2 — Animated Original-Logo Confirmation Screen
               ================================================================= */
            <motion.section
              key="confirmation"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mx-auto max-w-2xl rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm"
            >
              {/* Animated Original Hireytics Logo + Verified Badge */}
              <div className="flex flex-col items-center text-center">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  {/* Subtle expanding blue pulse rings */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.55 }}
                    animate={{ scale: [0.92, 1.35], opacity: [0.45, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border-2 border-[#0074FF]/50"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.4 }}
                    animate={{ scale: [0.92, 1.55], opacity: [0.3, 0] }}
                    transition={{ duration: 2.2, delay: 0.65, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border border-sky-400/40"
                  />

                  {/* Original Hireytics Mark */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="relative z-10 flex h-[70px] w-[70px] items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_12px_32px_-8px_rgba(0,71,255,0.22)]"
                  >
                    <Image
                      src="/logo-icon.png"
                      alt="Hireytics"
                      width={52}
                      height={52}
                      className="h-full w-full rounded-xl object-contain"
                    />
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.25, type: "spring", stiffness: 360, damping: 18 }}
                      className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm"
                    >
                      <PiCheckCircleFill className="h-6 w-6 text-[#0066FF]" />
                    </motion.span>
                  </motion.div>
                </div>

                <h1 className="mt-6 !font-sans !text-2xl sm:!text-[28px] font-bold tracking-tight text-slate-900">
                  Congratulations — Your Request is Confirmed
                </h1>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600">
                  Thank you, <strong className="font-semibold text-slate-900">{confirmedOrder.customerName}</strong>. We have received your{" "}
                  <strong className="font-semibold text-slate-900">Hireytics {confirmedOrder.planName}</strong> order summary and sent an instant confirmation copy to{" "}
                  <strong className="font-semibold text-slate-900">{confirmedOrder.email}</strong>.
                </p>

                {/* Copyable Order Reference ID Pill */}
                <button
                  type="button"
                  onClick={() => handleCopyRef(confirmedOrder.orderReference)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold text-blue-950 transition hover:bg-blue-100/80 cursor-pointer"
                  title="Copy Order Reference ID"
                >
                  <span className="text-blue-700">Order Reference:</span>
                  <span className="font-mono font-bold tracking-wide text-[#0047FF]">
                    {confirmedOrder.orderReference}
                  </span>
                  {copiedRef ? (
                    <PiCheckBold className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <PiCopySimpleBold className="h-3.5 w-3.5 text-blue-500" />
                  )}
                </button>
              </div>

              {/* Receipt Summary */}
              <div className="mt-7 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Order Details
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Selected Plan</span>
                    <p className="font-semibold text-slate-900 sm:mt-0.5">
                      Hireytics {confirmedOrder.planName} ({confirmedOrder.billingCycle === "yearly" ? "Yearly — 20% Off" : "Monthly"})
                    </p>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Estimated Rate</span>
                    <p className="font-mono font-bold text-[#0047FF] sm:mt-0.5">
                      USD ${confirmedOrder.finalPrice.toLocaleString()} / month
                    </p>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Workspace Company</span>
                    <p className="font-semibold text-slate-900 sm:mt-0.5">{confirmedOrder.companyName}</p>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Preferred Payment Method</span>
                    <p className="font-semibold text-slate-900 sm:mt-0.5">{confirmedOrder.paymentMethodLabel}</p>
                  </div>
                </div>
              </div>

              {/* 3-Step Next Steps Timeline */}
              <div className="mt-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  What Happens Next
                </p>
                <ol className="space-y-2.5 text-xs text-slate-600">
                  <li className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-[#0047FF]">
                      1
                    </span>
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-slate-900">Receive your official payment link:</strong>{" "}
                      Our billing team will email your payment link directly from{" "}
                      <strong className="font-semibold text-slate-900">info@hireytics.com</strong> with your matching reference{" "}
                      <span className="font-mono font-semibold text-slate-800">{confirmedOrder.orderReference}</span>.
                    </p>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-[#0047FF]">
                      2
                    </span>
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-slate-900">Complete payment securely:</strong>{" "}
                      Proceed with payment only after verifying the sender is <strong className="font-semibold text-slate-900">info@hireytics.com</strong> and the reference number matches.
                    </p>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-[#0047FF]">
                      3
                    </span>
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-slate-900">Receive login link &amp; workspace credentials:</strong>{" "}
                      As soon as payment is confirmed, you will receive your workspace login link along with your account credentials via email.
                    </p>
                  </li>
                </ol>
              </div>

              {/* Explicit Anti-Scam & Verification Warning */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-950">
                <PiShieldWarningDuotone className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <p className="leading-relaxed">
                  <strong className="font-bold">Important Security Warning:</strong> Official Hireytics payment links are sent{" "}
                  <strong className="font-bold underline">exclusively from info@hireytics.com</strong>. If you receive a payment link from any other email address, do not pay — it is a scam, and Hireytics does not issue refunds for payments made to unauthorized senders.
                </p>
              </div>

              {/* Bottom Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0047FF] via-[#0074FF] to-[#00A3FF] px-6 py-3 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:brightness-110"
                >
                  <span>Return to Homepage</span>
                  <PiArrowRightBold className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Explore Platform Features
                </Link>
              </div>
            </motion.section>
          ) : (
            /* =================================================================
               STAGE 1 — Clean Order Summary & Activation Request
               ================================================================= */
            <motion.div
              key="summary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 lg:p-12 shadow-sm"
            >
              {/* Breadcrumb */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <Link href="/" className="hover:text-slate-700 hover:underline">HOME</Link>
                  {" / "}
                  <Link href="/onboarding" className="hover:text-slate-700 hover:underline">ONBOARDING</Link>
                  {" / "}
                  <span className="text-slate-600">ORDER SUMMARY</span>
                </p>

                <Link
                  href="/onboarding"
                  className="inline-flex sm:hidden items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  <PiArrowLeftBold className="h-3.5 w-3.5" />
                  <span>Back</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Account Summary, Payment Preference & Security Protocol */}
                <form onSubmit={handleSubmitOrder} noValidate className="lg:col-span-7 space-y-7">
                  <div>
                    <h1 className="!font-sans !text-xl sm:!text-2xl font-bold tracking-tight text-slate-900">
                      Review Order &amp; Request Activation
                    </h1>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                      Confirm your workspace details below. No payment is collected on this page — we send verified payment links directly from{" "}
                      <span className="font-semibold text-slate-700">info@hireytics.com</span>.
                    </p>
                  </div>

                  {/* Account & Workspace Details */}
                  <div className="space-y-3.5">
                    <h2 className="!font-sans !text-sm font-bold text-slate-900">
                      Account &amp; Billing Contact
                    </h2>

                    {/* Personal Email (Receives Confirmation & Official Payment Link) */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <label htmlFor="co-email" className="block text-xs font-semibold text-slate-700">
                          Personal / Confirmation Email *
                        </label>
                        <span className="text-[11px] text-slate-400">
                          Receipt &amp; payment link sent here
                        </span>
                      </div>
                      <input
                        id="co-email"
                        type="email"
                        required
                        placeholder="name@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value.replace(/\s+/g, ""))}
                        onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none transition ${
                          touched.email && emailError
                            ? "border-rose-400 bg-rose-50/30 focus:border-rose-500"
                            : "border-slate-200 bg-white focus:border-[#0066FF] focus:ring-2 focus:ring-blue-100"
                        }`}
                      />
                      {touched.email && emailError && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                          <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                          <span>{emailError}</span>
                        </p>
                      )}
                    </div>

                    {/* First & Last Name */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="co-first-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          First Name *
                        </label>
                        <input
                          id="co-first-name"
                          type="text"
                          required
                          placeholder="Sarah"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value.replace(/[^A-Za-zÀ-ÿ\s'-]/g, "").slice(0, 50))}
                          onBlur={() => setTouched((p) => ({ ...p, firstName: true }))}
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none transition ${
                            touched.firstName && firstNameError
                              ? "border-rose-400 bg-rose-50/30 focus:border-rose-500"
                              : "border-slate-200 bg-white focus:border-[#0066FF] focus:ring-2 focus:ring-blue-100"
                          }`}
                        />
                        {touched.firstName && firstNameError && (
                          <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                            <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                            <span>{firstNameError}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="co-last-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Last Name (Optional)
                        </label>
                        <input
                          id="co-last-name"
                          type="text"
                          placeholder="Jenkins"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value.replace(/[^A-Za-zÀ-ÿ\s'-]/g, "").slice(0, 50))}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#0066FF] focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>

                    {/* Company & Phone */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="co-company" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Company Name *
                        </label>
                        <input
                          id="co-company"
                          type="text"
                          required
                          placeholder="Acme Inc."
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value.slice(0, 80))}
                          onBlur={() => setTouched((p) => ({ ...p, companyName: true }))}
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none transition ${
                            touched.companyName && companyError
                              ? "border-rose-400 bg-rose-50/30 focus:border-rose-500"
                              : "border-slate-200 bg-white focus:border-[#0066FF] focus:ring-2 focus:ring-blue-100"
                          }`}
                        />
                        {touched.companyName && companyError && (
                          <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-rose-600">
                            <PiWarningCircleFill className="h-3.5 w-3.5 shrink-0" />
                            <span>{companyError}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="co-phone" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Phone Number (Optional)
                        </label>
                        <input
                          id="co-phone"
                          type="tel"
                          placeholder="+1 555 019 2834"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/[^0-9+\s-]/g, "").slice(0, 22))}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#0066FF] focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2 pt-1 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={stayUpdated}
                        onChange={(e) => setStayUpdated(e.target.checked)}
                        className="rounded border-slate-300 text-[#0066FF] focus:ring-0"
                      />
                      <span>Send product release notes and workspace onboarding tips</span>
                    </label>
                  </div>

                  {/* Preferred Payment Method (No Card Inputs) */}
                  <div>
                    <h2 className="!font-sans !text-sm font-bold text-slate-900 mb-3">
                      Preferred Payment Method
                    </h2>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("payment-link")}
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          paymentMethod === "payment-link"
                            ? "border-[#0066FF] bg-blue-50/40 ring-1 ring-[#0066FF]"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                        }`}
                      >
                        <PiLinkSimpleDuotone className="mt-0.5 h-5 w-5 shrink-0 text-[#0066FF]" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900">Online Payment Link</p>
                          <p className="mt-1 text-[11.5px] leading-snug text-slate-500">
                            Card / SadaPay / instant online payment link sent from info@hireytics.com.
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("corporate-invoice")}
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          paymentMethod === "corporate-invoice"
                            ? "border-[#0066FF] bg-blue-50/40 ring-1 ring-[#0066FF]"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                        }`}
                      >
                        <PiFileTextDuotone className="mt-0.5 h-5 w-5 shrink-0 text-[#0066FF]" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900">Corporate Invoice / Transfer</p>
                          <p className="mt-1 text-[11.5px] leading-snug text-slate-500">
                            Itemized PDF invoice sent to your billing contact for bank transfer approval.
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* How Payment & Activation Works */}
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      How Activation Works
                    </p>
                    <ol className="mt-3 space-y-2 text-xs text-slate-600">
                      <li className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700">1</span>
                        <span>Confirm your order summary below — <strong className="text-slate-900">no payment is charged today</strong>.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700">2</span>
                        <span>Receive your verified payment link and matching Order Reference ID exclusively from <strong className="text-slate-900">info@hireytics.com</strong>.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700">3</span>
                        <span>Complete payment to receive your workspace login link along with your account credentials.</span>
                      </li>
                    </ol>
                  </div>

                  {/* Anti-Phishing & Payment Security Notice */}
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/75 p-4 text-xs text-amber-950">
                    <PiShieldWarningDuotone className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    <p className="leading-relaxed">
                      <strong className="font-bold">Payment Verification Policy:</strong> Official Hireytics payment links are sent{" "}
                      <strong className="font-bold">exclusively from info@hireytics.com</strong>. Any payment request coming from another email address is a scam — Hireytics does not refund payments made to unauthorized senders.
                    </p>
                  </div>

                  {submitError && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                      <PiWarningCircleFill className="h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Primary Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0047FF] via-[#0074FF] to-[#00A3FF] py-3.5 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-65 cursor-pointer"
                    >
                      {isProcessing ? (
                        <>
                          <PiSpinnerGapBold className="h-4 w-4 animate-spin" />
                          <span>Confirming Order Summary...</span>
                        </>
                      ) : (
                        <>
                          <span>Confirm Plan &amp; Request Payment Link</span>
                          <PiArrowRightBold className="h-4 w-4" />
                        </>
                      )}
                    </button>
                    <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                      <PiLockSimpleDuotone className="h-3.5 w-3.5 text-slate-500" />
                      <span>No card required today • Instant confirmation email via Brevo</span>
                    </div>
                  </div>
                </form>

                {/* Right Column: Minimal Plan Summary Card */}
                <aside className="lg:col-span-5 h-fit rounded-2xl border border-slate-200/90 bg-slate-50/40 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="!font-sans !text-sm font-bold text-slate-900">Plan Summary</h2>

                    {/* Monthly / Yearly Switch */}
                    <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 cursor-pointer">
                      <span>Yearly (Save 20%)</span>
                      <input
                        type="checkbox"
                        checked={billingCycle === "yearly"}
                        onChange={(e) => setBillingCycle(e.target.checked ? "yearly" : "monthly")}
                        className="relative h-4 w-7 cursor-pointer appearance-none rounded-full bg-slate-300 transition-colors checked:bg-[#0066FF] after:absolute after:left-0.5 after:top-0.5 after:h-3 after:w-3 after:rounded-full after:bg-white after:transition-transform checked:after:translate-x-3"
                      />
                    </label>
                  </div>

                  {/* Selected Plan Tile with Original Hireytics Logo */}
                  <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1.5">
                        <Image
                          src="/logo-icon.png"
                          alt="Hireytics"
                          width={34}
                          height={34}
                          className="h-full w-full rounded-lg object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="!font-sans !text-sm font-bold text-slate-900">
                          Hireytics {currentPlan.name}
                        </h3>
                        <div className="mt-1 flex items-center gap-3 text-[11px] font-semibold">
                          <Link
                            href="/pricing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-600 underline underline-offset-4 hover:text-[#0066FF]"
                          >
                            View full plan details
                          </Link>
                          <Link
                            href="/onboarding"
                            className="text-[#0066FF] hover:underline"
                          >
                            Change
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0 pl-2">
                      <span className="font-mono text-base font-extrabold text-slate-900">
                        ${effectiveMonthlyPrice.toLocaleString()}
                      </span>
                      <span className="block text-[10px] text-slate-500">/ month</span>
                    </div>
                  </div>

                  {/* Promo Code Input */}
                  <div className="border-t border-slate-200/70 pt-4">
                    <label htmlFor="co-promo" className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                      <PiTagDuotone className="h-3.5 w-3.5 text-slate-400" />
                      <span>Promo Code</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="co-promo"
                        type="text"
                        placeholder="Enter code (e.g. HIRE20)"
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs uppercase text-slate-800 placeholder-slate-400 outline-none focus:border-[#0066FF]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyDiscount}
                        className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0066FF] cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {discountApplied && (
                      <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <PiCheckCircleFill className="h-3.5 w-3.5" />
                        <span>20% promo discount applied</span>
                      </p>
                    )}
                    {discountError && (
                      <p className="mt-1.5 text-[11px] font-medium text-rose-600">
                        {discountError}
                      </p>
                    )}
                  </div>

                  {/* Price & Estimated Total */}
                  <div className="space-y-2.5 border-t border-slate-200/70 pt-4 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Plan rate ({billingCycle === "yearly" ? "Yearly" : "Monthly"})</span>
                      <span className="font-mono font-semibold text-slate-900">
                        ${effectiveMonthlyPrice.toLocaleString()}
                      </span>
                    </div>
                    {discountApplied && (
                      <div className="flex justify-between font-semibold text-emerald-600">
                        <span>Promo Discount (20%)</span>
                        <span className="font-mono">- ${discountAmount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-slate-200/70 pt-3 text-sm font-bold text-slate-900">
                      <span>Estimated Total</span>
                      <span className="font-mono text-[#0047FF]">
                        USD ${finalPrice.toLocaleString()} / mo
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-white p-3 text-[11px] leading-relaxed text-slate-500">
                    <PiEnvelopeSimpleDuotone className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]" />
                    <span>
                      No charge today. You will only pay once you receive your official payment link from{" "}
                      <strong className="font-semibold text-slate-800">info@hireytics.com</strong>.
                    </span>
                  </div>
                </aside>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} Hireytics Inc. All rights reserved. •{" "}
          <Link href="/privacy" className="hover:text-slate-700 hover:underline">
            Privacy
          </Link>{" "}
          •{" "}
          <Link href="/terms" className="hover:text-slate-700 hover:underline">
            Terms
          </Link>
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          Official Billing &amp; Payment Links:{" "}
          <a href="mailto:info@hireytics.com" className="font-semibold text-slate-600 hover:underline">
            info@hireytics.com
          </a>{" "}
          • Support:{" "}
          <a href="mailto:support@hireytics.com" className="hover:underline">
            support@hireytics.com
          </a>
        </p>
      </footer>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] text-sm font-semibold text-slate-500">
          Loading Order Summary...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
