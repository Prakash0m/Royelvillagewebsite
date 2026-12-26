"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Compass, MessageSquareText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stepIcons = [MessageSquareText, Compass, CheckCircle2];

interface ProcessProps {
  locale: Locale;
  dict: Dictionary;
}

export function Process({ locale, dict }: ProcessProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "power2.out",
            duration: 1.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        ".rv-process-step",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-rv-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.process.eyebrow}
          title={dict.process.title}
          subtitle={dict.process.subtitle}
          align="center"
          locale={locale}
        />

        <div className="relative mt-16">
          {/* Desktop horizontal connecting architectural rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-9 start-[16.6%] end-[16.6%] h-[2px] bg-rv-border"
          >
            <div
              ref={lineRef}
              className={cn(
                "h-full w-full bg-rv-green",
                locale === "ar" ? "origin-right" : "origin-left"
              )}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-8">
            {dict.process.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Compass;
              return (
                <li
                  key={step.number}
                  className="rv-process-step flex flex-col items-center text-center"
                >
                  <div className="relative z-10 inline-flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl bg-rv-navy text-rv-green shadow-[0_14px_30px_-14px_rgba(18,52,84,0.45)] ring-8 ring-rv-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span className="absolute -top-2 -end-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-rv-green px-1.5 font-mono text-[0.7rem] font-bold text-rv-navy-deep">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-rv-navy dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-rv-muted">
                    {step.description}
                  </p>
                  <span className="mt-5 inline-flex items-center rounded-full border border-rv-border bg-rv-bg px-3.5 py-1 text-xs font-medium text-rv-navy dark:text-slate-200">
                    {step.deliverable}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
