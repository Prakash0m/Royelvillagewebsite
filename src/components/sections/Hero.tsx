"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { buildWhatsAppUrl, cn, localizePath } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { useTheme } from "@/components/ui/ThemeProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface HeroSlide {
  src: string;
  labelEn: string;
  labelAr: string;
  altEn: string;
  altAr: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/hero-slide-1.jpg",
    labelEn: "Olive Relief Master Suite",
    labelAr: "جناح النوم الرئيسي باللون الزيتوني",
    altEn: "Luxury olive and cream botanical relief arched master bedroom in Doha, Qatar",
    altAr: "غرفة نوم رئيسية فاخرة بقوس جصي نباتي زيتوني في الدوحة، قطر",
  },
  {
    src: "/images/hero/hero-slide-2.jpg",
    labelEn: "Fluted Walnut Evening Suite",
    labelAr: "جناح نوم مسائي بخشب الجوز",
    altEn: "Warm fluted walnut luxury master bedroom overlooking Doha at night",
    altAr: "غرفة نوم فاخرة بألواح الجوز المحزز وإضاءة مسائية دافئة في الدوحة",
  },
  {
    src: "/images/hero/hero-slide-3.jpg",
    labelEn: "Arched Plaster Sanctuary",
    labelAr: "جناح القوس الجصي الهادئ",
    altEn: "Minimalist master bedroom with sculpted tree relief arch and orb sconces",
    altAr: "غرفة نوم هادئة بقوس جصي منحوت وإضاءة جانبية دافئة",
  },
  {
    src: "/images/hero/hero-slide-4.jpg",
    labelEn: "Marble & Chandelier Majlis",
    labelAr: "مجلس الرخام والثريا المعاصر",
    altEn: "Grand contemporary Qatari majlis lounge with bookmatched marble and crystal chandelier",
    altAr: "مجلس قطري فاخر بجدار رخام متناظر وثريا كريستالية عصرية",
  },
  {
    src: "/images/hero/hero-slide-5.jpg",
    labelEn: "Double-Height Living Salon",
    labelAr: "صالة معيشة مزدوجة الارتفاع",
    altEn: "Double-height luxury travertine fireplace living salon in Doha",
    altAr: "صالة معيشة فاخرة مزدوجة الارتفاع بحجر الترافرتين في الدوحة",
  },
  {
    src: "/images/hero/hero-slide-6.jpg",
    labelEn: "Curved Marble Media Lounge",
    labelAr: "صالة تلفاز بجدار رخامي منحني",
    altEn: "Modern evening villa TV lounge with S-curve fluted wall and golden LED contour",
    altAr: "صالة تلفاز عصرية بجدار رخامي منحني وإضاءة مخفية ذهبية",
  },
];

const SLIDE_INTERVAL_MS = 5500;

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function Hero({ locale, dict }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const isArabic = locale === "ar";
  const waHref = buildWhatsAppUrl(dict.whatsappMessages.hero);

  // Auto-slide every 5.5s when not paused (respects OS prefers-reduced-motion by default)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Subtle GSAP ScrollTrigger parallax depth on the active full-bleed backdrop
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 9,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];
  const slideLabel = isArabic ? currentSlide.labelAr : currentSlide.labelEn;

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={isArabic ? "معرض صور رويال فيليج الداخلية" : "Royal Village interior showcase"}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-rv-navy-deep text-white"
    >
      {/* Full HD 1920x1080 auto-sliding interior background carousel */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-6 -bottom-6 will-change-transform"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.src}
            initial={{ opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 6.2, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={currentSlide.src}
              alt=""
              fill
              priority={activeIndex === 0}
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
              quality={92}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Preload adjacent slide cleanly so cross-fades never flicker */}
        <div className="pointer-events-none sr-only">
          <Image
            src={HERO_SLIDES[(activeIndex + 1) % HERO_SLIDES.length].src}
            alt=""
            width={1920}
            height={1080}
            quality={92}
            loading="eager"
          />
        </div>
      </div>

      {/* Balanced editorial scrim: crisp text legibility on start side, crystal-clear Full HD interior across main frame */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 transition-opacity duration-500",
          theme === "dark" ? "opacity-95" : "opacity-88",
          isArabic
            ? "bg-gradient-to-l from-rv-navy-deep/80 via-rv-navy-deep/34 to-rv-navy-deep/5"
            : "bg-gradient-to-r from-rv-navy-deep/80 via-rv-navy-deep/34 to-rv-navy-deep/5"
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-rv-navy-deep/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-rv-navy-deep/82 via-rv-navy-deep/24 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-32 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "inline-flex items-center gap-3 text-rv-green",
              isArabic
                ? "text-sm font-medium"
                : "text-xs font-semibold uppercase tracking-[0.24em]"
            )}
          >
            <span aria-hidden="true" className="h-[2px] w-10 bg-rv-green" />
            <span>{dict.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "mt-6 font-semibold text-white text-balance drop-shadow-[0_4px_24px_rgba(4,14,26,0.35)]",
              isArabic
                ? "text-[clamp(2.35rem,5.4vw,4.35rem)] leading-[1.28]"
                : "text-[clamp(2.5rem,5.8vw,4.75rem)] leading-[1.06] tracking-[-0.025em]"
            )}
          >
            {dict.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "mt-6 max-w-xl text-slate-100 drop-shadow-[0_2px_12px_rgba(4,14,26,0.35)]",
              isArabic
                ? "text-lg leading-[1.85] sm:text-xl"
                : "text-lg leading-[1.65] sm:text-[1.2rem]"
            )}
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <ButtonLink
              href={localizePath(locale, "/projects")}
              variant="primary"
              size="lg"
              className="group"
            >
              <span>{dict.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>

            <ButtonLink
              href={localizePath(locale, "/contact")}
              variant="outlineLight"
              size="lg"
              className="backdrop-blur-md"
            >
              <span>{dict.hero.secondaryCta}</span>
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-7"
          >
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-100 transition-colors hover:text-rv-green"
              >
                <WhatsAppIcon variant="brand" className="h-5 w-5" />
                <span className="underline decoration-white/30 underline-offset-4">
                  {dict.hero.whatsappHint}
                </span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-200/75 cursor-default"
              >
                <WhatsAppIcon variant="brand" className="h-5 w-5 opacity-75" />
                <span>{dict.hero.whatsappHint}</span>
              </span>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom sleek iOS 27 Liquid Glass slide indicator + playback controls (WCAG 2.2.2) */}
      <div className="absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="rv-liquid-capsule-dark inline-flex flex-wrap items-center gap-3 rounded-full px-3 py-2 text-white">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label={dict.common.previous}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? dict.common.play : dict.common.pause}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-rv-green cursor-pointer"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 fill-current ms-0.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={dict.common.next}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={isArabic ? "اختر شريحة الخلفية" : "Choose background slide"}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${idx + 1} / ${HERO_SLIDES.length}: ${isArabic ? slide.labelAr : slide.labelEn}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative h-1.5 overflow-hidden rounded-full transition-all duration-300 cursor-pointer",
                    active ? "w-8 bg-white/30" : "w-2 bg-white/35 hover:bg-white/60"
                  )}
                >
                  {active ? (
                    <motion.span
                      key={`${activeIndex}-${paused}`}
                      aria-hidden="true"
                      className="block h-full w-full origin-left bg-rv-green rtl:origin-right"
                      initial={{ scaleX: paused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: paused ? 0 : SLIDE_INTERVAL_MS / 1000,
                        ease: "linear",
                      }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2 border-s border-white/15 ps-3 pe-1 text-xs">
            <span className="font-mono text-rv-green">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <span className="text-slate-200">{slideLabel}</span>
          </div>
        </div>

        {/* Scroll cue centered gently on desktop above fold, tucked away on mobile to avoid FAB overlap */}
        <a
          href="#about"
          aria-label={dict.common.scrollIndicator}
          className="rv-scroll-cue hidden lg:inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs text-white/80 transition-colors hover:text-rv-green"
        >
          <span className={cn(isArabic ? "tracking-normal" : "uppercase tracking-[0.2em]")}>
            {dict.common.scrollIndicator}
          </span>
          <ArrowDown className="h-4 w-4 text-rv-green" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
