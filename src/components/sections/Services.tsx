import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { localizePath } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";

interface ServicesProps {
  locale: Locale;
  dict: Dictionary;
  showViewAll?: boolean;
}

export function Services({ locale, dict, showViewAll = true }: ServicesProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-rv-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dict.services.eyebrow}
            title={dict.services.title}
            subtitle={dict.services.subtitle}
            locale={locale}
          />
          {showViewAll ? (
            <ButtonLink
              href={localizePath(locale, "/services")}
              variant="outline"
              className="group self-start lg:self-end shrink-0"
            >
              <span>{dict.services.viewAll}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>
          ) : null}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05} className="h-full">
              <ServiceCard service={service} locale={locale} dict={dict} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs text-rv-muted">{dict.services.editNote}</p>
      </div>
    </section>
  );
}
