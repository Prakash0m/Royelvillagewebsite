"use client";

import { Compass, Moon, RotateCcw, SkipForward, Sun } from "lucide-react";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";
import type { LightingMode } from "./LightingRig";

interface ExperienceControlsProps {
  locale: Locale;
  lightingMode: LightingMode;
  exploreMode: boolean;
  canExplore: boolean;
  onToggleLighting: () => void;
  onToggleExplore: () => void;
  onRestart: () => void;
  onSkip: () => void;
}

/**
 * Top-end safe HUD controls clearing the fixed 80px Navbar (pt-24).
 * Full keyboard support and bilingual EN/AR labels. No fake audio button.
 */
export function ExperienceControls({
  locale,
  lightingMode,
  exploreMode,
  canExplore,
  onToggleLighting,
  onToggleExplore,
  onRestart,
  onSkip,
}: ExperienceControlsProps) {
  const isArabic = locale === "ar";
  const isEvening = lightingMode === "evening";

  return (
    <div className="pointer-events-auto absolute top-0 end-0 z-20 flex flex-wrap items-center justify-end gap-2 px-4 pt-24 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onToggleLighting}
        aria-label={
          isEvening
            ? isArabic
              ? "التبديل إلى إضاءة النهار"
              : "Switch to Day lighting"
            : isArabic
              ? "التبديل إلى إضاءة المساء"
              : "Switch to Evening lighting"
        }
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#0c2339]/74 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xl transition-colors hover:bg-[#0c2339]/90 cursor-pointer"
      >
        {isEvening ? (
          <>
            <Sun className="h-3.5 w-3.5 text-[#f4d998]" aria-hidden="true" />
            <span>{isArabic ? "نهار" : "Day"}</span>
          </>
        ) : (
          <>
            <Moon className="h-3.5 w-3.5 text-[#a9d516]" aria-hidden="true" />
            <span>{isArabic ? "مساء" : "Evening"}</span>
          </>
        )}
      </button>

      {canExplore ? (
        <button
          type="button"
          onClick={onToggleExplore}
          aria-pressed={exploreMode}
          className={cn(
            "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-xl transition-colors cursor-pointer",
            exploreMode
              ? "border-[#91b900] bg-[#91b900] text-[#0c2339]"
              : "border-white/25 bg-[#0c2339]/74 text-white hover:bg-[#0c2339]/90"
          )}
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {exploreMode
              ? isArabic
                ? "خروج"
                : "Exit Explore"
              : isArabic
                ? "استكشاف"
                : "Explore"}
          </span>
        </button>
      ) : null}

      <button
        type="button"
        onClick={onRestart}
        aria-label={isArabic ? "إعادة الجولة من البداية" : "Restart experience"}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#0c2339]/74 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xl transition-colors hover:bg-[#0c2339]/90 cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{isArabic ? "إعادة" : "Restart"}</span>
      </button>

      <button
        type="button"
        onClick={onSkip}
        aria-label={isArabic ? "تخطي الجولة ثلاثية الأبعاد" : "Skip experience"}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#0c2339]/74 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xl transition-colors hover:bg-[#0c2339]/90 cursor-pointer"
      >
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isArabic ? "تخطي الجولة" : "Skip experience"}</span>
      </button>
    </div>
  );
}
