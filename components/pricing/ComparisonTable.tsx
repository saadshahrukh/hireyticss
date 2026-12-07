"use client";

import { Fragment } from "react";
import { PiCheckBold, PiMinusBold } from "react-icons/pi";
import { FadeIn } from "@/components/ui/Motion";
import { RecallInfoTooltip } from "@/components/ui/Tooltip";
import {
  comparisonSections,
  type ComparisonValue,
  type PlanId,
} from "@/components/pricing/data";

const planLabels: { id: PlanId; label: string }[] = [
  { id: "free", label: "Free Trial" },
  { id: "starter", label: "Starter" },
  { id: "growth", label: "Growth" },
  { id: "agency", label: "Agency" },
  { id: "custom", label: "Custom" },
];

function CellValue({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50">
        <PiCheckBold className="h-3.5 w-3.5 text-emerald-600" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-50">
        <PiMinusBold className="h-3.5 w-3.5 text-slate-300" />
      </span>
    );
  }
  return (
    <span className="text-sm font-medium text-slate-700">{value}</span>
  );
}

export default function ComparisonTable() {
  return (
    <section className="section-block bg-slate-50/60">
      <div className="section-container max-w-[1400px]">
        <FadeIn>
          <div className="section-header">
            <p className="section-eyebrow">Compare Plans</p>
            <h2 className="section-title">Complete package comparison</h2>
            <p className="section-desc">
              See every allowance, Recall chat limit, Voice AI credit pool, and
              customization included across each organization plan.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80">
                    <th className="sticky left-0 z-10 bg-slate-50/95 px-6 py-5 text-left text-sm font-bold text-slate-900 backdrop-blur-sm">
                      Features
                    </th>
                    {planLabels.map((plan) => (
                      <th
                        key={plan.id}
                        className="px-4 py-5 text-center text-sm font-bold text-slate-900"
                      >
                        {plan.label}
                        {plan.id === "growth" && (
                          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                            Recommended
                          </span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonSections.map((section) => (
                    <Fragment key={section.category}>
                      <tr className="border-b border-slate-200/80 bg-slate-50/90">
                        <td
                          colSpan={planLabels.length + 1}
                          className="sticky left-0 z-10 bg-slate-50/95 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          {section.category}
                        </td>
                      </tr>
                      {section.rows.map((row) => (
                        <tr
                          key={section.category + row.feature}
                          className="border-b border-slate-100 transition-colors hover:bg-slate-50/50"
                        >
                          <td className="sticky left-0 z-10 bg-white px-6 py-4 text-sm font-medium text-slate-700">
                            {row.isRecall ? (
                              <RecallInfoTooltip>{row.feature}</RecallInfoTooltip>
                            ) : (
                              row.feature
                            )}
                          </td>
                          {planLabels.map((plan) => (
                            <td
                              key={plan.id}
                              className={`px-4 py-4 text-center ${
                                plan.id === "growth" ? "bg-blue-50/35" : ""
                              }`}
                            >
                              <CellValue value={row[plan.id]} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
