"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { PiCheckBold, PiSpinnerGapBold } from "react-icons/pi";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "Newsletter Subscription",
          subject: `[Hireytics] New Newsletter Subscriber — ${trimmed}`,
          data: {
            email: trimmed,
            source: "Website Footer",
            subscribedAt: new Date().toISOString(),
          },
        }),
      });

      if (!res.ok) {
        throw new Error("Subscription request failed");
      }

      setStatus("success");
      setEmail("");
      setFeedback("You're subscribed to Hireytics product updates.");
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again shortly.");
    }
  }

  return (
    <div>
      <h3 className="!font-sans !text-[14px] font-semibold tracking-wide text-white">
        Get latest updates
      </h3>
      <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
        Product launches, Recall AI updates, and hiring insights — straight to your inbox.
      </p>

      <form onSubmit={handleSubmit} className="mt-4" noValidate>
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address
        </label>
        <div className="flex items-center rounded-full border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-md transition-all duration-200 focus-within:border-purple-400/70 focus-within:bg-white/[0.09] focus-within:shadow-[0_0_24px_-6px_rgba(168,85,247,0.55)]">
          <input
            id="footer-newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            placeholder="Enter email address"
            disabled={status === "loading"}
            className="min-w-0 flex-1 bg-transparent pl-3.5 pr-2 py-2 text-xs sm:text-[13px] text-white placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 px-4 sm:px-5 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(168,85,247,0.75)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-65 cursor-pointer"
          >
            {status === "loading" ? (
              <PiSpinnerGapBold className="h-3.5 w-3.5 animate-spin" />
            ) : status === "success" ? (
              <>
                <PiCheckBold className="h-3.5 w-3.5" />
                <span>Joined</span>
              </>
            ) : (
              <span>Subscribe</span>
            )}
          </button>
        </div>

        {feedback && (
          <p
            role="status"
            className={`mt-2.5 text-[11.5px] ${
              status === "success" ? "text-sky-300" : "text-pink-300"
            }`}
          >
            {feedback}
          </p>
        )}
      </form>

      {/* Compliance Logos below Subscribe Input */}
      <div className="mt-5 flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div
            title="EU GDPR Compliant"
            className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-white/25 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105"
          >
            <Image
              src="/gdpr.jpg"
              alt="EU GDPR Compliant"
              width={44}
              height={44}
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div
            title="CCPA Compliant"
            className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white/95 p-0.5 ring-1 ring-white/25 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105"
          >
            <Image
              src="/CCPA-Badge.webp"
              alt="CCPA Compliant"
              width={44}
              height={44}
              className="h-full w-full rounded-full object-contain"
            />
          </div>
        </div>
        <div className="text-[11px] leading-snug text-slate-400">
          <p className="font-semibold text-slate-200">Privacy &amp; Compliance</p>
          <p>EU GDPR &amp; CCPA Ready</p>
        </div>
      </div>
    </div>
  );
}
