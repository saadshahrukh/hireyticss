"use client";

import React from "react";
import Link from "next/link";

type ButtonSize = "sm" | "md" | "lg";

interface SharedAnimatedButtonProps {
  children: React.ReactNode;
  hoverChildren?: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  size?: ButtonSize;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

const layeredSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4.5 text-xs shadow-[0_8px_22px_-8px_rgba(0,71,255,0.48)]",
  md: "h-11 px-6 text-[13.5px] shadow-[0_12px_28px_-10px_rgba(0,71,255,0.45)]",
  lg: "h-12 px-7 text-sm shadow-[0_14px_32px_-10px_rgba(0,71,255,0.48)]",
};

/**
 * Layered Liquid-Ripple Kinetic Pill Button (Blue -> Pink -> Sky -> Purple-Blue)
 * Adapted for Hireytics with zero styled-components runtime overhead.
 */
export function LayeredRippleButton({
  children,
  hoverChildren,
  href,
  external = false,
  onClick,
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: SharedAnimatedButtonProps) {
  const classes = `btn-layered ${layeredSizes[size]} ${
    disabled ? "pointer-events-none opacity-50" : ""
  } ${className}`;

  const content = (
    <>
      <span className="btn-layered-bg" aria-hidden="true">
        <span className="btn-layered-layers">
          <span className="btn-layered-layer btn-layered-layer-1" />
          <span className="btn-layered-layer btn-layered-layer-2" />
          <span className="btn-layered-layer btn-layered-layer-3" />
        </span>
      </span>
      <span className="btn-layered-inner">
        <span className="btn-layered-static">{children}</span>
        <span className="btn-layered-hover" aria-hidden="true">
          {hoverChildren ?? children}
        </span>
      </span>
    </>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}

const exploreSizes: Record<ButtonSize, { button: string; iconBox: string }> = {
  sm: {
    button: "h-9 pl-4 pr-1.5 text-xs gap-2",
    iconBox: "h-6 w-6 p-1.5",
  },
  md: {
    button: "h-11 pl-5 pr-2 text-[13.5px] gap-2.5",
    iconBox: "h-7 w-7 p-[7px]",
  },
  lg: {
    button: "h-12 pl-6 pr-2 text-sm gap-3",
    iconBox: "h-8 w-8 p-2",
  },
};

/**
 * Sliding Circle-Fill & Rotating Arrow Pill Button
 * Sweeps Hireytics Blue -> Purple -> Pink gradient from left to right on hover.
 */
export function ExploreSlideButton({
  children,
  href,
  external = false,
  onClick,
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: SharedAnimatedButtonProps) {
  const { button: sizeCls, iconBox } = exploreSizes[size];

  const classes = [
    "relative z-10 inline-flex items-center justify-center overflow-hidden rounded-full",
    "border border-slate-200/95 bg-white/95 font-semibold text-slate-800 shadow-xs backdrop-blur-md",
    "transition-all duration-300 hover:border-transparent hover:text-slate-600 hover:shadow-[0_10px_28px_-8px_rgba(124,58,237,0.45)]",
    "isolation-auto before:absolute before:-left-full before:-z-10 before:aspect-square before:w-full before:rounded-full",
    "before:bg-gradient-to-r before:from-[#0047FF] before:via-purple-600 before:to-pink-500",
    "before:transition-all before:duration-700 before:hover:left-0 before:hover:w-full before:hover:scale-150",
    "active:scale-[0.98] cursor-pointer group",
    disabled ? "pointer-events-none opacity-50" : "",
    sizeCls,
    className,
  ].join(" ");

  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <svg
        aria-hidden="true"
        className={`${iconBox} shrink-0 rotate-45 rounded-full border border-slate-300 bg-slate-50/80 transition-all duration-300 ease-linear group-hover:rotate-90 group-hover:border-white group-hover:bg-white`}
        viewBox="0 0 16 19"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
          className="fill-slate-800 transition-colors group-hover:fill-[#0047FF]"
        />
      </svg>
    </>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}
