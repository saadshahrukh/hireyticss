"use client";

import { useState } from "react";
import { PiInfoDuotone, PiLightbulbFilamentDuotone } from "react-icons/pi";

interface TooltipProps {
  content: React.ReactNode;
  label?: string;
}

export function Tooltip({ content, label = "More information" }: TooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex align-middle">
      <button
        type="button"
        className="ml-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/40 cursor-help"
        aria-label={label}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        <PiInfoDuotone className="h-3.5 w-3.5" />
      </button>
      <span
        role="tooltip"
        className={`pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-50 w-64 -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-left text-xs leading-relaxed text-slate-600 shadow-xl shadow-slate-200/60 transition-all duration-200 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-1 opacity-0"
        }`}
      >
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-slate-200 bg-white" />
        {content}
      </span>
    </span>
  );
}

interface RecallInfoTooltipProps {
  children: React.ReactNode;
  content?: string;
}

export const RECALL_EXPLANATION =
  "Recall is your recruiting team's built-in AI assistant and organizational brain — search, compare, and find answers across every candidate resume, interview transcript, and hiring note in seconds.";

export function RecallInfoTooltip({
  children,
  content = RECALL_EXPLANATION,
}: RecallInfoTooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex items-center gap-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1 border-b border-dotted border-slate-500 pb-[1px] font-medium text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700 focus:outline-none cursor-help text-left"
        aria-label="What is Recall?"
      >
        <span>{children}</span>
        <PiLightbulbFilamentDuotone className="h-4 w-4 shrink-0 text-amber-500" />
      </button>

      <span
        role="tooltip"
        className={`pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-50 w-72 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-3.5 text-left shadow-xl shadow-slate-200/70 transition-all duration-200 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-1 opacity-0"
        }`}
      >
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-slate-200 bg-white" />
        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
          <PiLightbulbFilamentDuotone className="h-4 w-4 shrink-0 text-amber-500" />
          <span>What is Recall?</span>
        </span>
        <span className="mt-1.5 block text-xs leading-relaxed font-normal text-slate-600">
          {content}
        </span>
      </span>
    </span>
  );
}
