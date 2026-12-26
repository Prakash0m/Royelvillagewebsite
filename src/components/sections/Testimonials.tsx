"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";
import { testimonials } from "@/data/testimonials";
import { cn, getText } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TestimonialsProps {
  locale: Locale;
  dict: Dictionary;
}

export function Testimonials({ locale, dict }: TestimonialsProps) {
  const [index, setIndex] = useState(0);

  if (!siteConfig.features.showTestimonials || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="bg-rv-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.testimonials.eyebrow}
          title={dict.testimonials.title}
          subtitle={dict.testimonials.subtitle}
          align="center"
          locale={locale}
        />

        <div className="rv-card-surface relative mt-12 overflow-hidden rounded-3xl p-8 sm:p-12">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-rv-green via-rv-green/45 to-transparent"
          />
          <Quote
            className="h-10 w-10 text-rv-green/80 rtl:scale-x-[-1]"
            aria-hidden="true"
          />

          <div className="mt-6 min-h-[9rem]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  className={cn(
                    "font-medium text-rv-navy dark:text-white",
                    locale === "ar"
                      ? "text-lg leading-[1.9] sm:text-xl"
                      : "text-lg leading-[1.65] sm:text-2xl"
                  )}
                >
                  {getText(current.quote, locale)}
                </p>
                <footer className="mt-6 flex flex-wrap items-center gap-3 border-t border-rv-border pt-5">
                  <div>
                    <div className="text-sm font-semibold text-rv-navy dark:text-white">
                      {getText(current.authorLabel, locale)}
                    </div>
                    <div className="text-xs text-rv-muted">
                      {getText(current.contextLabel, locale)}
                    </div>
                  </div>
                  {current.isPlaceholder ? (
                    <span className="ms-auto rounded-full bg-rv-cream px-3 py-1 text-[0.7rem] font-medium text-rv-muted">
                      {dict.common.placeholderTag}
                    </span>
                  ) : null}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label={dict.testimonials.eyebrow}>
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`${idx + 1} / ${testimonials.length}`}
                  onClick={() => setIndex(idx)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-200 cursor-pointer",
                    idx === index
                      ? "w-8 bg-rv-navy dark:bg-rv-green"
                      : "w-2.5 bg-rv-navy/25 hover:bg-rv-navy/50 dark:bg-white/25 dark:hover:bg-white/50"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={dict.common.previous}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rv-navy/25 text-rv-navy transition-colors hover:bg-rv-navy hover:text-white dark:border-white/25 dark:text-white dark:hover:bg-rv-green dark:hover:text-rv-navy-deep dark:hover:border-rv-green cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={dict.common.next}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rv-navy/25 text-rv-navy transition-colors hover:bg-rv-navy hover:text-white dark:border-white/25 dark:text-white dark:hover:bg-rv-green dark:hover:text-rv-navy-deep dark:hover:border-rv-green cursor-pointer"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-rv-muted">
          {dict.testimonials.disclaimer}
        </p>
      </div>
    </section>
  );
}
