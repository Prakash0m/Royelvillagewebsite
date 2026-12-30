import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl, formatTemplate, getText, localizePath } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { InstagramIcon } from "@/components/ui/InstagramVideoCard";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { FacebookIcon, LinkHubIcon } from "@/components/ui/SocialIcons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(dict.whatsappMessages.general);

  const quickLinks = [
    { label: dict.nav.home, href: localizePath(locale, "/") },
    { label: dict.nav.about, href: localizePath(locale, "/about") },
    { label: dict.nav.services, href: localizePath(locale, "/services") },
    { label: dict.nav.projects, href: localizePath(locale, "/projects") },
    { label: dict.nav.media, href: `${localizePath(locale, "/")}#media` },
    { label: dict.nav.contact, href: localizePath(locale, "/contact") },
  ];

  return (
    <footer className="bg-rv-navy-deep text-white">
      <div className="h-[3px] w-full bg-gradient-to-r from-rv-navy via-rv-green to-rv-navy" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={localizePath(locale, "/")} className="inline-block">
              <Image
                src={siteConfig.brand.logoLightPath}
                alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
                width={940}
                height={216}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              {dict.footer.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rv-wa-glass-dark inline-flex min-h-11 items-center gap-2.5 rounded-full ps-1.5 pe-4 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <WhatsAppIcon variant="badge" className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
                  <span>{dict.common.whatsappShort}</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="rv-wa-glass-dark inline-flex min-h-11 items-center gap-2.5 rounded-full ps-1.5 pe-4 text-sm font-semibold text-white/75 opacity-75 cursor-default"
                >
                  <WhatsAppIcon variant="badge" className="h-8 w-8 opacity-75" />
                  <span>{dict.common.whatsappShort}</span>
                </span>
              )}
              {siteConfig.social.instagramUrl ? (
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:border-rv-green hover:text-rv-green"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Instagram</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/60 cursor-default"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 opacity-70" />
                  <span>Instagram</span>
                </span>
              )}
              {siteConfig.social.facebookUrl ? (
                <a
                  href={siteConfig.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:border-rv-green hover:text-rv-green"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0" />
                  <span>Facebook</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/60 cursor-default"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0 opacity-70" />
                  <span>Facebook</span>
                </span>
              )}
              {siteConfig.social.linktreeUrl ? (
                <a
                  href={siteConfig.social.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:border-rv-green hover:text-rv-green"
                >
                  <LinkHubIcon className="h-4 w-4 shrink-0" />
                  <span>{locale === "ar" ? "جميع الروابط" : "All Links"}</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/60 cursor-default"
                >
                  <LinkHubIcon className="h-4 w-4 shrink-0 opacity-70" />
                  <span>{locale === "ar" ? "جميع الروابط" : "All Links"}</span>
                </span>
              )}
            </div>
          </div>

          <nav
            aria-label={dict.footer.quickLinks}
            className="lg:col-span-2"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-rv-green">
              {dict.footer.quickLinks}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-rv-green">
              {dict.footer.servicesHeading}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`${localizePath(locale, "/services")}#${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {getText(service.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-rv-green">
              {dict.footer.contactHeading}
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rv-green" aria-hidden="true" />
                <span dir="ltr">{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-rv-green" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all transition-colors hover:text-white"
                  dir="ltr"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rv-green" aria-hidden="true" />
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {getText(siteConfig.contact.address, locale)}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ThemeToggle locale={locale} tone="overlay" variant="labeled" />
              <LanguageSwitcher
                locale={locale}
                ariaLabel={dict.common.switchLanguage}
                tone="dark"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{formatTemplate(dict.footer.rights, { year })}</p>
          {siteConfig.features.showPlaceholderNotices ? (
            <p className="max-w-xl sm:text-end">{dict.footer.placeholderFootnote}</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
