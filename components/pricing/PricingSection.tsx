"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PiCalendarDotsDuotone, PiCheckBold, PiPlusCircleDuotone } from "react-icons/pi";
import BillingToggle, { type BillingPeriod } from "@/components/pricing/BillingToggle";
import PricingCard from "@/components/pricing/PricingCard";
import {
  plans,
  prepaidCapacityAddons,
  includedCommercialServices,
} from "@/components/pricing/data";
import { RecallInfoTooltip } from "@/components/ui/Tooltip";
import { useState } from "react";

export default function PricingSection() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <section className="section-block pt-28 md:pt-36">
      <div className="section-container !max-w-[1800px]">
        <div className="section-header">
          <p className="section-eyebrow">Pricing</p>
          <h1 className="section-title">
            Built for recruitment teams.{" "}
            <span className="text-black">Priced for organizations.</span>
          </h1>
          <p className="section-desc">
            Start free, grow with confidence. Every plan includes pooled Voice AI
            credits, Recall hiring memory, and ATS screening — billed per
            organization, not per recruiter seat.
          </p>

          <div className="mt-10 flex justify-center">
            <BillingToggle value={billing} onChange={setBilling} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {billing === "monthly" ? (
            <motion.div
              key="monthly"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div className="grid grid-cols-1 gap-6 overflow-visible sm:grid-cols-2 xl:grid-cols-5">
                {plans.map((plan, i) => (
                  <PricingCard key={plan.id} plan={plan} index={i} />
                ))}
              </div>

              {/* Organization Pooled Allowance Note */}
              <p className="mx-auto mt-10 max-w-3xl text-center text-xs sm:text-sm leading-relaxed text-slate-500">
                All paid subscriptions are billed per organization. AI allowances are
                pooled across your entire recruitment team, not allocated separately to
                each recruiter.
              </p>

              {/* Simple Prepaid Additional AI Capacity */}
              <div className="mx-auto mt-14 max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      <PiPlusCircleDuotone className="h-4 w-4 text-blue-600" />
                      <span>Additional AI Capacity</span>
                    </p>
                    <h2 className="mt-1 !font-sans !text-xl font-bold tracking-tight text-slate-900">
                      Simple prepaid capacity top-ups
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500">
                    Add extra usage anytime without upgrading your monthly tier.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {prepaidCapacityAddons.map((addon) => (
                    <div
                      key={addon.title}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 transition-colors hover:border-slate-300 hover:bg-white"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {addon.isRecall ? (
                            <RecallInfoTooltip>{addon.title}</RecallInfoTooltip>
                          ) : (
                            addon.title
                          )}
                        </p>
                        {addon.subtitle && (
                          <p className="mt-1 text-xs text-slate-500">{addon.subtitle}</p>
                        )}
                      </div>
                      <div className="mt-4 flex items-baseline justify-between border-t border-slate-200/60 pt-3">
                        <span className="text-[11px] font-medium text-slate-400">Prepaid pack</span>
                        <span className="font-mono text-lg font-extrabold text-slate-900">
                          {addon.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Always Included Services Strip */}
                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                  {includedCommercialServices.map((service) => (
                    <div
                      key={service.label}
                      className="flex items-center justify-between gap-2 rounded-xl bg-slate-50/80 px-3.5 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-1.5 font-medium text-slate-600">
                        <PiCheckBold className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{service.label}</span>
                      </span>
                      <span
                        className={`shrink-0 font-bold ${
                          service.value === "Free" ? "text-emerald-700" : "text-slate-700"
                        }`}
                      >
                        {service.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="annual"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-xl"
            >
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xl shadow-slate-200/40">
                <div className="absolute inset-0 bg-slate-100 opacity-50" />
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-slate-200 blur-3xl" />
                <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-slate-200 blur-3xl" />

                <div className="relative">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-black shadow-lg shadow-slate-400/20">
                    <PiCalendarDotsDuotone className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Annual billing coming soon
                  </h3>
                  <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                    We&apos;re preparing annual plans with exclusive savings for
                    teams committed to long-term hiring excellence. Check back
                    shortly or contact us for early access.
                  </p>
                  <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-5 py-2 text-xs font-semibold text-slate-900">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-400 opacity-50" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-slate-900" />
                    </span>
                    Launching Q3 2026
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
