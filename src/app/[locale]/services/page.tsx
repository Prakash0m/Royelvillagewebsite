import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import { getDictionary } from "@/lib/i18n";
import { cn, formatTemplate, getText, isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types";
import { DesignStudio } from "@/components/sections/DesignStudio";
import { Process } from "@/components/sections/Process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "ar";
  const dict = getDictionary(locale);
  return {
    title: dict.meta.servicesTitle,
    description: dict.meta.servicesDescription,
    alternates: {
      canonical: `/${locale}/services`,
      languages: { "x-default": "/ar/services", ar: "/ar/services", en: "/en/services" },
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <div className="pt-20">
      <div className="bg-rv-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.services.eyebrow}
            title={dict.services.title}
            subtitle={dict.services.subtitle}
            tone="dark"
            locale={locale}
            as="h1"
          />
        </div>
      </div>

      <div className="bg-rv-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => {
            const title = getText(service.title, locale);
            const isEven = index % 2 === 1;
            const waMessage = formatTemplate(dict.whatsappMessages.service, { title });

            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-28 rv-card-surface overflow-hidden rounded-3xl"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <div
                    className={cn(
                      "relative aspect-[4/3] lg:aspect-auto lg:col-span-5 bg-rv-cream",
                      isEven && "lg:order-2"
                    )}
                  >
                    <Image
                      src={service.image}
                      alt={getText(service.imageAlt, locale)}
                      fill
                      quality={88}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={cn(
                      "flex flex-col justify-center p-7 sm:p-10 lg:col-span-7",
                      isEven && "lg:order-1"
                    )}
                  >
                    <span className="font-mono text-xs font-semibold text-rv-green-text">
                      0{index + 1}
                    </span>
                    <h2 className="mt-2 text-2xl font-semibold text-rv-navy sm:text-3xl dark:text-white">
                      {title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-rv-ink">
                      {getText(service.shortDescription, locale)}
                    </p>
                    <p className="mt-4 rounded-xl border border-dashed border-rv-navy/20 bg-rv-bg px-4 py-3 text-sm leading-relaxed text-rv-muted">
                      {getText(service.fullDescription, locale)}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-rv-muted">
                        {dict.services.scopeTitle}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.scopePoints[locale].map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-rv-ink">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rv-cream text-rv-green-text">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <WhatsAppButton
                        label={dict.services.inquireService}
                        message={waMessage}
                        variant="navy"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          <p className="text-xs text-rv-muted">{dict.services.editNote}</p>
        </div>
      </div>

      <DesignStudio locale={locale} dict={dict} />
      <Process locale={locale} dict={dict} />
    </div>
  );
}
