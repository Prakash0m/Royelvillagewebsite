import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { properties } from "@/data/properties";
import { cn, formatTemplate, getText } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

interface PropertyShowcaseProps {
  locale: Locale;
  dict: Dictionary;
}

export function PropertyShowcase({ locale, dict }: PropertyShowcaseProps) {
  if (!siteConfig.features.showPropertyShowcase) return null;

  return (
    <section
      id="properties"
      className="scroll-mt-20 border-t border-rv-border/70 bg-rv-bg py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.properties.eyebrow}
          title={dict.properties.title}
          subtitle={dict.properties.subtitle}
          locale={locale}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {properties.map((property, index) => {
            const title = getText(property.title, locale);
            const message = formatTemplate(dict.whatsappMessages.property, { title });

            return (
              <Reveal key={property.id} delay={index * 0.08}>
                <article className="rv-card-surface flex h-full flex-col overflow-hidden rounded-3xl sm:flex-row">
                  <div className="relative aspect-[4/3] w-full shrink-0 sm:aspect-auto sm:w-[44%] bg-rv-cream">
                    <Image
                      src={property.image}
                      alt={getText(property.imageAlt, locale)}
                      fill
                      quality={88}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 44vw, 24vw"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                    <span className="absolute top-3 start-3 rounded-full bg-rv-navy/90 px-3 py-1 text-xs font-medium text-white">
                      {getText(property.propertyType, locale)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rv-muted">
                        <MapPin
                          className="h-3.5 w-3.5 text-rv-green-text shrink-0"
                          aria-hidden="true"
                        />
                        <span>{getText(property.location, locale)}</span>
                      </span>
                      <span className="rounded-md bg-rv-cream px-2 py-0.5 text-[0.7rem] font-medium text-rv-navy dark:text-slate-200">
                        {getText(property.statusLabel, locale)}
                      </span>
                    </div>

                    <h3
                      className={cn(
                        "mt-3 text-xl font-semibold text-rv-navy dark:text-white",
                        locale === "ar" ? "leading-[1.4]" : "leading-[1.25]"
                      )}
                    >
                      {title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-rv-muted">
                      {getText(property.description, locale)}
                    </p>

                    <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-rv-border/80 py-3">
                      {property.specs.map((spec) => (
                        <div key={getText(spec.label, locale)}>
                          <dt className="text-[0.7rem] font-medium uppercase tracking-wide text-rv-muted">
                            {getText(spec.label, locale)}
                          </dt>
                          <dd className="mt-0.5 text-xs font-semibold text-rv-navy dark:text-white">
                            {getText(spec.value, locale)}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5">
                      <WhatsAppButton
                        label={dict.properties.inquireButton}
                        message={message}
                        variant="navy"
                        size="sm"
                        className="w-full sm:w-auto"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 rounded-xl border border-dashed border-rv-navy/20 bg-rv-white px-4 py-3 text-xs text-rv-muted dark:border-white/20">
          {dict.properties.disclaimer}
        </p>
      </div>
    </section>
  );
}
