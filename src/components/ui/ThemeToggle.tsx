"use client";

import { useId } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  locale: Locale;
  /** "overlay" is used over the dark hero; "auto" adapts to light Day / dark Night header */
  tone?: "overlay" | "auto";
  variant?: "segmented" | "labeled";
  className?: string;
}

export function ThemeToggle({
  locale,
  tone = "auto",
  variant = "segmented",
  className,
}: ThemeToggleProps) {
  const { theme, setTheme, toggleTheme } = useTheme();
  const pillId = useId();
  const isArabic = locale === "ar";
  const dayLabel = isArabic ? "نهاري" : "Day";
  const nightLabel = isArabic ? "ليلي" : "Night";
  const switchToNight = isArabic ? "التبديل إلى الوضع الليلي" : "Switch to Night View";
  const switchToDay = isArabic ? "التبديل إلى الوضع النهاري" : "Switch to Day View";

  const isOverlay = tone === "overlay";

  if (variant === "labeled") {
    return (
      <div
        role="group"
        aria-label={isArabic ? "مظهر الموقع" : "Display theme"}
        className={cn(
          "inline-flex items-center gap-0.5 rounded-full p-1",
          isOverlay ? "rv-liquid-capsule-dark" : "rv-liquid-capsule-light",
          className
        )}
      >
        {(["light", "dark"] as const).map((mode) => {
          const active = theme === mode;
          const Icon = mode === "light" ? Sun : Moon;
          return (
            <button
              key={mode}
              type="button"
              aria-pressed={active}
              onClick={() => setTheme(mode)}
              className={cn(
                "relative inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer",
                active
                  ? isOverlay
                    ? "text-white"
                    : "text-rv-navy dark:text-white"
                  : isOverlay
                    ? "text-white/75 hover:text-white"
                    : "text-rv-muted hover:text-rv-navy dark:hover:text-white"
              )}
            >
              {active ? (
                <motion.span
                  layoutId={`rv-theme-pill-${pillId}`}
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  className={cn(
                    "absolute inset-0 -z-10 rounded-full",
                    isOverlay ? "rv-liquid-pill-active-dark" : "rv-liquid-pill-active-light"
                  )}
                />
              ) : null}
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{mode === "light" ? dayLabel : nightLabel}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <>
      {/* Compact single orb on narrow mobile so the header stays uncrowded */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? switchToDay : switchToNight}
        title={theme === "dark" ? switchToDay : switchToNight}
        className={cn(
          "inline-flex sm:hidden h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer",
          isOverlay
            ? "rv-liquid-chip-dark text-white hover:bg-white/16"
            : "rv-liquid-chip-light text-rv-navy hover:bg-white dark:text-white",
          className
        )}
      >
        {theme === "dark" ? (
          <Sun className="h-[1.05rem] w-[1.05rem] text-rv-green" aria-hidden="true" />
        ) : (
          <Moon className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
        )}
      </button>

      {/* Desktop / tablet sleek iOS 27 segmented Day | Night glass switch */}
      <div
        role="group"
        aria-label={isArabic ? "مظهر الموقع" : "Day and Night View"}
        className={cn(
          "hidden sm:inline-flex h-10 shrink-0 items-center gap-0.5 rounded-full p-1",
          isOverlay ? "rv-liquid-capsule-dark" : "rv-liquid-capsule-light",
          className
        )}
      >
        <button
          type="button"
          onClick={() => setTheme("light")}
          aria-pressed={theme === "light"}
          aria-label={switchToDay}
          title={dayLabel}
          className={cn(
            "relative inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer",
            theme === "light"
              ? isOverlay
                ? "text-white"
                : "text-amber-600"
              : isOverlay
                ? "text-white/65 hover:text-white"
                : "text-rv-muted hover:text-rv-navy dark:text-slate-300 dark:hover:text-white"
          )}
        >
          {theme === "light" ? (
            <motion.span
              layoutId={`rv-theme-orb-${pillId}`}
              aria-hidden="true"
              transition={{ type: "spring", stiffness: 460, damping: 36 }}
              className={cn(
                "absolute inset-0 -z-10 rounded-full",
                isOverlay ? "rv-liquid-pill-active-dark" : "rv-liquid-pill-active-light"
              )}
            />
          ) : null}
          <Sun className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setTheme("dark")}
          aria-pressed={theme === "dark"}
          aria-label={switchToNight}
          title={nightLabel}
          className={cn(
            "relative inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer",
            theme === "dark"
              ? "text-rv-green"
              : isOverlay
                ? "text-white/65 hover:text-white"
                : "text-rv-muted hover:text-rv-navy"
          )}
        >
          {theme === "dark" ? (
            <motion.span
              layoutId={`rv-theme-orb-${pillId}`}
              aria-hidden="true"
              transition={{ type: "spring", stiffness: 460, damping: 36 }}
              className="rv-liquid-pill-active-dark absolute inset-0 -z-10 rounded-full"
            />
          ) : null}
          <Moon className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
