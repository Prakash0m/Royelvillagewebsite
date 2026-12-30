"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { attachBackdropLightDismiss } from "@/lib/dialog";
import { buildWhatsAppUrl, cn, localizePath } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface NavItem {
  key: string;
  label: string;
  href: string;
  isActive: boolean;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
  navItems: NavItem[];
}

export function MobileMenu({ open, onClose, locale, dict, navItems }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const cleanupDismiss = attachBackdropLightDismiss(dialog);

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    return () => {
      cleanupDismiss();
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const waHref = buildWhatsAppUrl(dict.whatsappMessages.general);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label={dict.common.navAriaLabel}
      className="rv-liquid-sheet m-0 ms-auto me-0 h-dvh max-h-none w-[min(22rem,86vw)] max-w-none p-0 text-rv-ink"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-rv-navy/10 px-5 py-4">
          <Link
            href={localizePath(locale, "/")}
            onClick={onClose}
            className="inline-flex items-center"
          >
            <Image
              src={siteConfig.brand.logoDarkPath}
              alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
              width={940}
              height={216}
              className="h-10 w-auto dark:hidden"
            />
            <Image
              src={siteConfig.brand.logoLightPath}
              alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
              width={940}
              height={216}
              className="hidden h-10 w-auto dark:block"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label={dict.common.closeMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rv-border text-rv-navy transition-colors hover:bg-rv-cream cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label={dict.common.navAriaLabel}
          className="flex-1 overflow-y-auto px-5 py-6"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={item.isActive ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center rounded-full px-4 text-base font-medium transition-colors",
                    item.isActive
                      ? "rv-liquid-pill-active-light font-semibold text-rv-navy dark:text-white"
                      : "text-rv-ink/85 hover:bg-white/60 hover:text-rv-navy dark:hover:bg-white/10 dark:hover:text-white"
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-rv-border bg-rv-bg p-5">
          <div className="flex items-center justify-between gap-3">
            <ThemeToggle locale={locale} tone="auto" variant="labeled" />
            <LanguageSwitcher
              locale={locale}
              ariaLabel={dict.common.switchLanguage}
              tone="light"
              variant="glass"
            />
          </div>
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="rv-wa-navy inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full ps-2 pe-5 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon variant="badge" className="h-8 w-8" />
              <span>{dict.common.whatsappCta}</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="rv-wa-navy inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full ps-2 pe-5 text-sm font-semibold text-white/80 opacity-75 cursor-default"
            >
              <WhatsAppIcon variant="badge" className="h-8 w-8 opacity-80" />
              <span>{dict.common.whatsappCta}</span>
            </span>
          )}
        </div>
      </div>
    </dialog>
  );
}
