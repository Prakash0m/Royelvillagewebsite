import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Compass,
  Hammer,
  Home,
  Sofa,
} from "lucide-react";
import { buildWhatsAppUrl, cn, formatTemplate, getText, localizePath } from "@/lib/utils";
import type { Dictionary, Locale, ServiceIconName, ServiceItem } from "@/types";
import { WhatsAppIcon } from "./WhatsAppIcon";

const iconMap: Record<ServiceIconName, typeof Building2> = {
  "building-2": Building2,
  home: Home,
  sofa: Sofa,
  hammer: Hammer,
  compass: Compass,
  briefcase: Briefcase,
};

interface ServiceCardProps {
  service: ServiceItem;
  locale: Locale;
  dict: Dictionary;
  className?: string;
}

export function ServiceCard({ service, locale, dict, className }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Building2;
  const title = getText(service.title, locale);
  const shortDesc = getText(service.shortDescription, locale);
  const waHref = buildWhatsAppUrl(
    formatTemplate(dict.whatsappMessages.service, { title })
  );

  return (
    <article
      className={cn(
        "group rv-card-surface flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1",
        className
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-rv-cream">
        <Image
          src={service.image}
          alt={getText(service.imageAlt, locale)}
          fill
          quality={88}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-rv-navy-deep/55 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 start-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rv-navy text-rv-green shadow-md ring-1 ring-white/15">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3
          className={cn(
            "text-xl font-semibold text-rv-navy dark:text-white",
            locale === "ar" ? "leading-[1.4]" : "leading-[1.25]"
          )}
        >
          {title}
        </h3>

        <p
          className={cn(
            "mt-3 flex-1 text-[0.95rem] text-rv-muted",
            locale === "ar" ? "leading-[1.8]" : "leading-[1.65]"
          )}
        >
          {shortDesc}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rv-border/80 pt-4">
          <Link
            href={`${localizePath(locale, "/services")}#${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-rv-navy transition-colors hover:text-rv-green-text dark:text-slate-100"
          >
            <span>{dict.common.learnMore}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#166534]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:bg-[#25D366]/12 hover:border-[#25D366]/60 dark:border-[#25D366]/35 dark:bg-[#25D366]/10 dark:text-[#86efac]"
            >
              <WhatsAppIcon variant="brand" className="h-4 w-4" />
              <span>{dict.services.inquireService}</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1.5 rounded-full border border-rv-border bg-rv-cream/60 px-3 py-1.5 text-xs font-medium text-rv-muted cursor-default"
            >
              <WhatsAppIcon variant="brand" className="h-4 w-4 opacity-70" />
              <span>{dict.services.inquireService}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
