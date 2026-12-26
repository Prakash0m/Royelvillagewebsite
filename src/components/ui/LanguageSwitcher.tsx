"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { cn, swapLocaleInPath } from "@/lib/utils";
import type { Locale } from "@/types";

interface LanguageSwitcherProps {
  locale: Locale;
  ariaLabel: string;
  tone?: "light" | "dark";
  variant?: "default" | "glass";
  className?: string;
}

export function LanguageSwitcher({
  locale,
  ariaLabel,
  tone = "dark",
  variant = "default",
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale: Locale = locale === "en" ? "ar" : "en";
  const targetHref = swapLocaleInPath(pathname, targetLocale);

  return (
    <Link
      href={targetHref}
      hrefLang={targetLocale}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-[0.84rem] font-medium transition-colors duration-200 whitespace-nowrap",
        variant === "glass"
          ? tone === "light"
            ? "rv-liquid-chip-light text-rv-navy hover:bg-white dark:text-white dark:hover:bg-white/14"
            : "rv-liquid-chip-dark text-white hover:bg-white/15"
          : tone === "light"
            ? "border border-rv-navy/20 text-rv-navy hover:border-rv-navy hover:bg-rv-navy/5 dark:border-white/20 dark:text-white dark:hover:border-rv-green"
            : "border border-white/25 text-white hover:border-rv-green hover:text-rv-green",
        className
      )}
    >
      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span lang={targetLocale}>{targetLocale === "ar" ? "العربية" : "EN"}</span>
    </Link>
  );
}
