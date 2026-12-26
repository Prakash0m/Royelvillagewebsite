import {
  Award,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Dictionary, Locale } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconRegistry = {
  "shield-check": ShieldCheck,
  layers: Layers,
  award: Award,
  "heart-handshake": HeartHandshake,
  sparkles: Sparkles,
  compass: Compass,
};

interface WhyChooseUsProps {
  locale: Locale;
  dict: Dictionary;
}

export function WhyChooseUs({ locale, dict }: WhyChooseUsProps) {
  return (
    <section className="bg-rv-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.whyChooseUs.eyebrow}
          title={dict.whyChooseUs.title}
          subtitle={dict.whyChooseUs.subtitle}
          align="center"
          locale={locale}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dict.whyChooseUs.items.map((item, idx) => {
            const Icon =
              iconRegistry[item.icon as keyof typeof iconRegistry] ?? ShieldCheck;
            return (
              <Reveal key={item.title} delay={idx * 0.05} className="h-full">
                <div className="rv-card-surface flex h-full flex-col rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-rv-navy text-rv-green">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-rv-muted/70">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-rv-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-rv-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
