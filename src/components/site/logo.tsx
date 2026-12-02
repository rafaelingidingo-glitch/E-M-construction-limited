"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** color scheme — light = for white navbar, dark = for charcoal footer */
  variant?: "light" | "dark";
  /** show the E&M CONSTRUCTION wordmark next to the mark */
  wordmark?: boolean;
  className?: string;
}

/**
 * E&M Construction logo — rebuilt as scalable vector-style DOM.
 * Mark: navy squircle "brick" chip with E&M monogram (orange ampersand)
 * and an orange masonry block accent. Wordmark: two-line lockup.
 */
export function Logo({ variant = "light", wordmark = true, className }: LogoProps) {
  const dark = variant === "dark";

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {/* Monogram mark */}
      <span
        className={cn(
          "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.85rem] sm:h-11 sm:w-11",
          dark ? "bg-white/10 ring-1 ring-white/20" : "bg-navy shadow-[0_4px_14px_rgba(2,29,57,0.28)]"
        )}
        aria-hidden="true"
      >
        {/* faint blueprint grid */}
        <svg className="absolute inset-0 h-full w-full rounded-[0.85rem] opacity-[0.16]" aria-hidden="true">
          <defs>
            <pattern id={dark ? "em-grid-dark" : "em-grid-light"} width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#ffffff" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${dark ? "em-grid-dark" : "em-grid-light"})`} />
        </svg>
        {/* monogram */}
        <span className="font-archivo relative text-[15px] font-black leading-none tracking-tight text-white sm:text-[17px]">
          E<span className="text-brand">&amp;</span>M
        </span>
        {/* orange masonry block accent */}
        <span className="absolute bottom-[5px] right-[5px] h-[7px] w-[7px] rounded-[2px] bg-brand sm:h-2 sm:w-2" />
      </span>

      {/* Wordmark */}
      {wordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-archivo text-[15px] font-black uppercase tracking-tight sm:text-base",
              dark ? "text-white" : "text-charcoal"
            )}
          >
            E&amp;M <span className="text-brand">Construction</span>
          </span>
          <span
            className={cn(
              "mt-[3px] text-[8.5px] font-semibold uppercase tracking-[0.32em] sm:text-[9px]",
              dark ? "text-white/55" : "text-mutedtxt"
            )}
          >
            Company Ltd
          </span>
        </span>
      )}
    </span>
  );
}
