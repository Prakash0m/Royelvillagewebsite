import { siteConfig } from "@/config/site";
import type { Locale, LocalizedText } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isValidLocale(value: string): value is Locale {
  return siteConfig.locales.includes(value as Locale);
}

export function getText(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.ar ?? text.en;
}

/**
 * Generates an official WhatsApp deep-link URL using centralized config.
 * Note: replace `siteConfig.contact.whatsappNumber` with real digits (no +/spaces).
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  // Keep exact requested URL pattern even when placeholder X digits are present
  const target = siteConfig.contact.isPlaceholderPhone
    ? siteConfig.contact.whatsappNumber
    : digits;
  return `https://wa.me/${target}?text=${encoded}`;
}

export function localizePath(locale: Locale, path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}

export function swapLocaleInPath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return `/${targetLocale}`;
  if (isValidLocale(segments[0])) {
    segments[0] = targetLocale;
    return `/${segments.join("/")}`;
  }
  return `/${targetLocale}/${segments.join("/")}`;
}

export function formatTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`
  );
}
