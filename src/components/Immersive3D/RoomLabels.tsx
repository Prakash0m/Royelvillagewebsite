"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Locale } from "@/types";
import { buildWhatsAppUrl, cn, getText, localizePath } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { IMMERSIVE_CTA, VILLA_STAGES, type VillaStage } from "./config";
import type { LightingMode } from "./LightingRig";

interface RoomLabelsProps {
  locale: Locale;
  stage: VillaStage;
  progressPct: number;
  lightingMode: LightingMode;
  exploreMode: boolean;
  onExploreStart?: () => void;
}

/**
 * Motion-powered Liquid Glass HTML overlays for the 9-stage walkthrough.
 * Adapts translucency & color to Day (warm alabaster glass) vs Evening (sapphire twilight glass).
 * Framer Motion drives HTML typography ONLY — never the 3D camera.
 */
export function RoomLabels({
  locale,
  stage,
  progressPct,
  lightingMode,
  exploreMode,
  onExploreStart,
}: RoomLabelsProps) {
  const isArabic = locale === "ar";
  const isIntro = stage.id === "intro";
  const isFinale = stage.id === "courtyard";
  const isDay = lightingMode === "day";
  const waHref = buildWhatsAppUrl(IMMERSIVE_CTA.finalWhatsappMessage[locale]);

  const glassSurface = isDay
    ? "border-white/55 bg-white/30 text-[#102b46] shadow-[0_18px_46px_-22px_rgba(18,52,84,0.3),inset_0_1px_0_rgba(255,255,255,0.78)]"
    : "border-white/22 bg-[#0c2339]/34 text-white shadow-[0_20px_48px_-22px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]";

  return (
    <>
      {/* Minimal translucent top-start room indicator for interior stages */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-36 sm:px-6 sm:pt-24 lg:px-8">
        <AnimatePresence mode="wait">
          {!isIntro && !isFinale ? (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "w-fit max-w-xs rounded-2xl border px-3.5 py-2 backdrop-blur-xl sm:max-w-sm",
                glassSurface
              )}
            >
              <div
                className={cn(
                  "flex items-center gap-2 text-[0.66rem] font-semibold",
                  isDay ? "text-[#4a6000]" : "text-[#b6e026]"
                )}
              >
                <span className="font-mono">
                  {String(stage.index).padStart(2, "0")} /{" "}
                  {String(VILLA_STAGES.length).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span className="font-mono opacity-80">{progressPct}%</span>
              </div>
              <p
                className={cn(
                  "mt-0.5 font-semibold",
                  isArabic ? "text-base leading-[1.4]" : "text-sm"
                )}
              >
                {getText(stage.label, locale)}
              </p>
              <p
                className={cn(
                  "mt-0.5 text-[0.72rem]",
                  isDay ? "text-[#102b46]/78" : "text-slate-200/90"
                )}
              >
                {getText(stage.subtitle, locale)}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Stage 1 — Opening Architectural Title & Scroll Cue */}
      <AnimatePresence>
        {isIntro && !exploreMode ? (
          <motion.div
            key="rv-3d-intro"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-12 z-20 flex flex-col items-center px-6 text-center"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-[#0c2339]/42 px-4 py-1.5 text-[0.68rem] font-semibold text-[#b6e026] backdrop-blur-xl">
              <span aria-hidden="true" className="h-[2px] w-4 bg-[#91b900]" />
              <span className={isArabic ? "tracking-normal" : "uppercase tracking-[0.2em]"}>
                {isArabic ? "رويال فيليج · جولة 3D" : "Royal Village · 3D Villa"}
              </span>
            </span>

            <h2
              className={cn(
                "mt-3.5 max-w-3xl font-semibold text-white drop-shadow-[0_4px_20px_rgba(6,16,28,0.65)] text-balance",
                isArabic
                  ? "text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.35]"
                  : "text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.025em]"
              )}
            >
              {getText(stage.heroTitle!, locale)}
            </h2>

            <motion.button
              type="button"
              onClick={onExploreStart}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="pointer-events-auto mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/32 bg-[#0c2339]/44 px-5 py-2.5 text-xs font-semibold text-white shadow-lg backdrop-blur-xl transition-colors hover:bg-[#0c2339]/62 cursor-pointer"
            >
              <span>
                {isArabic
                  ? "مرّر للأسفل للتجول داخل الغرف"
                  : "Scroll to Tour Inside All 9 Rooms"}
              </span>
              <ArrowDown className="h-3.5 w-3.5 text-[#a9d516] rv-scroll-cue" aria-hidden="true" />
            </motion.button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Stage 9 — Compact Translucent Liquid Glass Finale Card with Refined Animation */}
      <AnimatePresence>
        {isFinale && !exploreMode ? (
          <motion.div
            key="rv-3d-finale"
            initial={{ opacity: 0, y: 22, scale: 0.94, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 16, scale: 0.95, filter: "blur(6px)" }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 26,
              mass: 0.9,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center px-4 sm:bottom-10"
          >
            <div
              className={cn(
                "pointer-events-auto relative w-full max-w-[30rem] overflow-hidden rounded-[1.5rem] border px-5 py-4 text-center backdrop-blur-2xl sm:px-6 sm:py-5",
                glassSurface
              )}
            >
              {/* Soft specular top-edge shimmer */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: "140%", opacity: [0, 0.7, 0] }}
                transition={{
                  duration: 2.8,
                  delay: 0.45,
                  repeat: Infinity,
                  repeatDelay: 4.5,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              />

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.35 }}
                className={cn(
                  "text-[0.65rem] font-semibold",
                  isArabic ? "tracking-normal" : "uppercase tracking-[0.2em]",
                  isDay ? "text-[#4a6000]" : "text-[#b6e026]"
                )}
              >
                {isArabic ? "الفناء الداخلي · الغروب" : "Courtyard & Pool · Dusk"}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "mt-1 font-semibold text-balance",
                  isArabic
                    ? "text-[clamp(1.25rem,2.4vw,1.6rem)] leading-[1.35]"
                    : "text-[clamp(1.25rem,2.2vw,1.62rem)] leading-[1.15] tracking-[-0.02em]"
                )}
              >
                {getText(stage.heroTitle!, locale)}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.38 }}
                className="mt-4 flex flex-wrap items-center justify-center gap-2"
              >
                <motion.div whileHover={{ y: -1.5, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href={localizePath(locale, IMMERSIVE_CTA.projectsPath)}
                    className="group inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#91b900]/92 px-4 text-xs font-semibold text-[#0c2339] shadow-sm backdrop-blur-md transition-colors hover:bg-[#9fcc00]"
                  >
                    <span>
                      {isArabic ? "استكشف مشاريعنا" : "Explore Our Projects"}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>

                {waHref ? (
                  <motion.a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1.5, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      "inline-flex h-9 items-center justify-center gap-2 rounded-full border ps-1.5 pe-4 text-xs font-semibold backdrop-blur-md transition-colors",
                      isDay
                        ? "border-[#123454]/20 bg-[#123454]/78 text-white hover:bg-[#123454]/92"
                        : "border-white/28 bg-white/14 text-white hover:bg-white/24"
                    )}
                  >
                    <WhatsAppIcon variant="badge" className="h-6 w-6" />
                    <span>
                      {isArabic
                        ? "احجز استشارة عبر واتساب"
                        : "Book a Consultation on WhatsApp"}
                    </span>
                  </motion.a>
                ) : (
                  <span
                    aria-disabled="true"
                    className={cn(
                      "inline-flex h-9 items-center justify-center gap-2 rounded-full border ps-1.5 pe-4 text-xs font-semibold opacity-75 backdrop-blur-md cursor-default",
                      isDay
                        ? "border-[#123454]/15 bg-[#123454]/60 text-white"
                        : "border-white/20 bg-white/10 text-white/80"
                    )}
                  >
                    <WhatsAppIcon variant="badge" className="h-6 w-6 opacity-80" />
                    <span>
                      {isArabic
                        ? "احجز استشارة عبر واتساب"
                        : "Book a Consultation on WhatsApp"}
                    </span>
                  </span>
                )}
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Subtle hint while actively looking around in Explore Mode */}
      <AnimatePresence>
        {exploreMode ? (
          <motion.div
            key="rv-explore-hint"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="pointer-events-none absolute inset-x-0 bottom-8 z-20 mx-auto w-fit rounded-full border border-white/25 bg-[#0c2339]/55 px-4 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-xl"
          >
            {isArabic
              ? "اسحب للاستكشاف داخل الغرفة · اضغط Esc للعودة"
              : "Drag to look around · Press Esc to exit"}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
