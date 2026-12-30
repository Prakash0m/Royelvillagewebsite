import Image from "next/image";
import {
  ArrowRight,
  Compass,
  Eye,
  MapPin,
  Target,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn, localizePath } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

interface AboutProps {
  locale: Locale;
  dict: Dictionary;
  showCta?: boolean;
}

export function About({ locale, dict, showCta = true }: AboutProps) {
  const isArabic = locale === "ar";

  const focusPillars = isArabic
    ? ["التشطيبات الداخلية", "الواجهات الخارجية", "المجالس والديكور", "الترميم"]
    : ["Interior Finishes", "Exterior Facades", "Majlis & Decor", "Renovation"];

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-rv-bg py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial portrait photo matched cleanly to 1200×1460 aspect */}
          <Reveal className="lg:col-span-5">
            <figure className="group relative overflow-hidden rounded-[2rem] bg-rv-cream shadow-[0_24px_60px_-28px_rgba(12,35,57,0.34)] ring-1 ring-rv-navy/10 dark:ring-white/12">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/interiors/rv-bedroom-olive.jpg"
                  alt={dict.about.imageCaption}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-rv-navy-deep/85 via-rv-navy-deep/35 to-transparent"
                />
              </div>

              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-rv-navy-deep/55 px-4 py-3 text-white backdrop-blur-xl">
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.04em] text-rv-green">
                    {isArabic ? "تفاصيل تصنع الفرق" : "Details That Make the Difference"}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-200">
                    {siteConfig.brand.nameEn} · Doha, Qatar
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/12 text-rv-green ring-1 ring-white/20">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Compact executive story with tight logo-to-heading lockup */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="shrink-0">
                <Image
                  src={siteConfig.brand.logoStackedDarkPath}
                  alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
                  width={737}
                  height={591}
                  className="h-16 w-auto sm:h-[5.25rem] dark:hidden"
                />
                <Image
                  src={siteConfig.brand.logoStackedLightPath}
                  alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
                  width={737}
                  height={591}
                  className="hidden h-16 w-auto sm:h-[5.25rem] dark:block"
                />
              </div>

              <span
                aria-hidden="true"
                className="hidden h-16 w-px shrink-0 bg-rv-border sm:block"
              />

              <div className="min-w-0">
                <div
                  className={cn(
                    "inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-rv-green-text",
                    isArabic ? "text-sm tracking-normal" : "uppercase tracking-[0.18em]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-6 shrink-0 bg-rv-green"
                  />
                  <span>{dict.about.eyebrow}</span>
                  <span aria-hidden="true" className="text-rv-border">
                    ·
                  </span>
                  {siteConfig.social.instagramUrl ? (
                    <a
                      href={siteConfig.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="lowercase tracking-normal text-rv-muted transition-colors hover:text-rv-green-text"
                    >
                      {siteConfig.social.instagramHandle}
                    </a>
                  ) : (
                    <span dir="ltr" className="lowercase tracking-normal text-rv-muted">
                      {siteConfig.social.instagramHandle}
                    </span>
                  )}
                </div>

                <h2
                  className={cn(
                    "mt-2 font-semibold text-balance text-rv-navy dark:text-white",
                    isArabic
                      ? "text-[clamp(1.65rem,2.6vw,2.3rem)] leading-[1.35]"
                      : "text-[clamp(1.7rem,2.8vw,2.55rem)] leading-[1.12] tracking-[-0.02em]"
                  )}
                >
                  {dict.about.title}
                </h2>
              </div>
            </div>

            <p
              className={cn(
                "mt-6 max-w-2xl text-[1.03rem] text-rv-ink/90 dark:text-slate-200",
                isArabic ? "leading-[1.9]" : "leading-[1.68]"
              )}
            >
              {dict.about.intro}
            </p>

            {/* Clean single-line specialization strip (no chunky boxed chips) */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-rv-navy dark:text-slate-100">
              {focusPillars.map((label, idx) => (
                <li key={label} className="inline-flex items-center gap-3 whitespace-nowrap">
                  {idx > 0 ? (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-rv-green"
                    />
                  ) : null}
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            {/* Minimal hairline Mission & Vision split */}
            <div className="mt-7 grid gap-6 border-t border-rv-border pt-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-rv-navy dark:text-white">
                  <Target className="h-4 w-4 shrink-0 text-rv-green-text" aria-hidden="true" />
                  <h3 className="text-sm font-semibold">{dict.about.missionTitle}</h3>
                </div>
                <p
                  className={cn(
                    "mt-2 text-sm text-rv-muted",
                    isArabic ? "leading-[1.8]" : "leading-[1.62]"
                  )}
                >
                  {dict.about.missionBody}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-rv-navy dark:text-white">
                  <Eye className="h-4 w-4 shrink-0 text-rv-green-text" aria-hidden="true" />
                  <h3 className="text-sm font-semibold">{dict.about.visionTitle}</h3>
                </div>
                <p
                  className={cn(
                    "mt-2 text-sm text-rv-muted",
                    isArabic ? "leading-[1.8]" : "leading-[1.62]"
                  )}
                >
                  {dict.about.visionBody}
                </p>
              </div>
            </div>

            {/* Dual conversion CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <WhatsAppButton
                label={
                  isArabic
                    ? "احجز استشارتك عبر واتساب"
                    : "Start Your Consultation"
                }
                message={dict.whatsappMessages.general}
                variant="whatsapp"
              />
              {showCta ? (
                <ButtonLink
                  href={localizePath(locale, "/about")}
                  variant="outline"
                  className="group"
                >
                  <span>{dict.about.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              ) : (
                <ButtonLink
                  href={localizePath(locale, "/services")}
                  variant="outline"
                  className="group"
                >
                  <span>{dict.services.viewAll}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              )}
            </div>
          </Reveal>
        </div>

        {/* Minimal borderless Core Values strip */}
        <div className="mt-14 border-t border-rv-border pt-10">
          <div className="mb-6 flex items-center gap-2">
            <Compass className="h-4 w-4 text-rv-green-text" aria-hidden="true" />
            <h3
              className={cn(
                "text-sm font-semibold text-rv-navy dark:text-white",
                isArabic ? "tracking-normal" : "uppercase tracking-[0.14em]"
              )}
            >
              {dict.about.valuesTitle}
            </h3>
          </div>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.about.values.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.05}>
                <div className="border-t border-rv-border/90 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="h-[2px] w-6 bg-rv-green" aria-hidden="true" />
                    <span className="font-mono text-xs text-rv-muted/70">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="mt-3 text-[0.95rem] font-semibold text-rv-navy dark:text-white">
                    {value.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-rv-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
