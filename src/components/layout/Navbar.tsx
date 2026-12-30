"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, cn, localizePath } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { MobileMenu } from "./MobileMenu";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

const SECTION_KEYS = ["about", "services", "projects", "properties", "media", "contact"] as const;

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHomeKey, setActiveHomeKey] = useState<string>("home");
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [glint, setGlint] = useState<{ x: number; active: boolean }>({ x: 50, active: false });
  const capsuleRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isHome && window.scrollY < 260) {
        setActiveHomeKey("home");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  // Smooth scroll-spy syncing the sliding glass pill with visible homepage sections
  useEffect(() => {
    if (!isHome) return;

    const elements = SECTION_KEYS.map((id) => ({
      id,
      el: document.getElementById(id),
    })).filter((entry): entry is { id: (typeof SECTION_KEYS)[number]; el: HTMLElement } =>
      Boolean(entry.el)
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 220) {
          setActiveHomeKey("home");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHomeKey(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -48% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const item of elements) observer.observe(item.el);
    return () => observer.disconnect();
  }, [isHome]);

  const isSolid = !isHome || scrolled;

  const activeRouteKey = useMemo(() => {
    if (isHome) return activeHomeKey;
    if (pathname.startsWith(`/${locale}/about`)) return "about";
    if (pathname.startsWith(`/${locale}/services`)) return "services";
    if (pathname.startsWith(`/${locale}/projects`)) return "projects";
    if (pathname.startsWith(`/${locale}/contact`)) return "contact";
    return "home";
  }, [isHome, activeHomeKey, pathname, locale]);

  const navItems = useMemo(
    () => [
      {
        key: "home",
        label: dict.nav.home,
        href: localizePath(locale, "/"),
        isActive: activeRouteKey === "home",
      },
      {
        key: "about",
        label: dict.nav.about,
        href: isHome ? "#about" : localizePath(locale, "/about"),
        isActive: activeRouteKey === "about",
      },
      {
        key: "services",
        label: dict.nav.services,
        href: isHome ? "#services" : localizePath(locale, "/services"),
        isActive: activeRouteKey === "services",
      },
      {
        key: "projects",
        label: dict.nav.projects,
        href: isHome ? "#projects" : localizePath(locale, "/projects"),
        isActive: activeRouteKey === "projects",
      },
      ...(siteConfig.features.showPropertyShowcase
        ? [
            {
              key: "properties",
              label: dict.nav.properties,
              href: `${localizePath(locale, "/")}#properties`,
              isActive: activeRouteKey === "properties",
            },
          ]
        : []),
      {
        key: "media",
        label: dict.nav.media,
        href: `${localizePath(locale, "/")}#media`,
        isActive: activeRouteKey === "media",
      },
      {
        key: "contact",
        label: dict.nav.contact,
        href: isHome ? "#contact" : localizePath(locale, "/contact"),
        isActive: activeRouteKey === "contact",
      },
    ],
    [activeRouteKey, dict.nav, isHome, locale]
  );

  const handleCapsuleMove = (event: MouseEvent<HTMLUListElement>) => {
    const rect = capsuleRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const xPct = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    setGlint({ x: xPct, active: true });
  };

  const handleCapsuleLeave = () => {
    setHoveredKey(null);
    setGlint((prev) => ({ ...prev, active: false }));
  };

  const waHref = buildWhatsAppUrl(dict.whatsappMessages.general);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isSolid ? "rv-header-glass-light" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Clean borderless logo sitting directly on the hero / header */}
          <Link
            href={localizePath(locale, "/")}
            onClick={() => isHome && setActiveHomeKey("home")}
            className="inline-flex shrink-0 items-center py-1 transition-opacity duration-200 hover:opacity-90"
            aria-label={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
          >
            {isSolid ? (
              <>
                <Image
                  src={siteConfig.brand.logoDarkPath}
                  alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
                  width={940}
                  height={216}
                  priority
                  className="h-10 w-auto sm:h-11 dark:hidden"
                />
                <Image
                  src={siteConfig.brand.logoLightPath}
                  alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
                  width={940}
                  height={216}
                  priority
                  className="hidden h-10 w-auto sm:h-11 dark:block"
                />
              </>
            ) : (
              <Image
                src={siteConfig.brand.logoLightPath}
                alt={`${siteConfig.brand.nameEn} ${siteConfig.brand.nameAr}`}
                width={940}
                height={216}
                priority
                className="h-10 w-auto sm:h-11"
              />
            )}
          </Link>

          {/* Single floating Apple Liquid Glass capsule — no outer double border */}
          <nav aria-label={dict.common.navAriaLabel} className="hidden xl:block">
            <ul
              ref={capsuleRef}
              onMouseMove={handleCapsuleMove}
              onMouseLeave={handleCapsuleLeave}
              className={cn(
                "relative flex items-center gap-0.5 rounded-full p-1",
                isSolid ? "rv-liquid-capsule-light" : "rv-liquid-capsule-dark"
              )}
            >
              {/* Whisper-soft optical specular sheen following pointer */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
                style={{
                  opacity: glint.active ? 1 : 0,
                  background: isSolid
                    ? `radial-gradient(110px circle at ${glint.x}% 50%, rgba(255,255,255,0.65), transparent 70%)`
                    : `radial-gradient(110px circle at ${glint.x}% 50%, rgba(255,255,255,0.16), transparent 70%)`,
                }}
              />

              {navItems.map((item) => {
                const isSelected = item.isActive;
                const isHovered = hoveredKey === item.key && !isSelected;

                return (
                  <li key={item.key} className="relative z-10">
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (isHome) setActiveHomeKey(item.key);
                      }}
                      onMouseEnter={() => setHoveredKey(item.key)}
                      aria-current={isSelected ? "page" : undefined}
                      className={cn(
                        "relative flex h-9 items-center justify-center rounded-full px-4 text-[0.84rem] whitespace-nowrap transition-colors duration-200",
                        isSolid
                          ? isSelected
                            ? "font-semibold text-rv-navy dark:text-white"
                            : "font-medium text-rv-navy/70 hover:text-rv-navy dark:text-slate-300 dark:hover:text-white"
                          : isSelected
                            ? "font-semibold text-white"
                            : "font-medium text-white/80 hover:text-white"
                      )}
                    >
                      {isSelected ? (
                        <motion.span
                          layoutId="rv-nav-liquid-pill"
                          aria-hidden="true"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                            mass: 0.72,
                          }}
                          className={cn(
                            "absolute inset-0 -z-10 rounded-full",
                            isSolid
                              ? "rv-liquid-pill-active-light"
                              : "rv-liquid-pill-active-dark"
                          )}
                        />
                      ) : null}

                      {isHovered ? (
                        <motion.span
                          layoutId="rv-nav-liquid-hover"
                          aria-hidden="true"
                          transition={{
                            type: "spring",
                            stiffness: 480,
                            damping: 38,
                          }}
                          className={cn(
                            "absolute inset-0 -z-20 rounded-full",
                            isSolid ? "bg-rv-navy/[0.045]" : "bg-white/[0.08]"
                          )}
                        />
                      ) : null}

                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Compact matching right controls */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle locale={locale} tone={isSolid ? "auto" : "overlay"} />

            <LanguageSwitcher
              locale={locale}
              ariaLabel={dict.common.switchLanguage}
              tone={isSolid ? "light" : "dark"}
              variant="glass"
            />

            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group hidden sm:inline-flex h-10 items-center gap-2 rounded-full ps-1.5 pe-4 text-[0.84rem] font-semibold text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-[1px]",
                  isSolid ? "rv-wa-navy" : "rv-wa-glass-dark"
                )}
              >
                <WhatsAppIcon
                  variant="badge"
                  className="h-7 w-7 transition-transform duration-200 group-hover:scale-105"
                />
                <span>{dict.common.whatsappShort}</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className={cn(
                  "hidden sm:inline-flex h-10 items-center gap-2 rounded-full ps-1.5 pe-4 text-[0.84rem] font-semibold text-white/80 whitespace-nowrap opacity-75 cursor-default",
                  isSolid ? "rv-wa-navy" : "rv-wa-glass-dark"
                )}
              >
                <WhatsAppIcon variant="badge" className="h-7 w-7 opacity-80" />
                <span>{dict.common.whatsappShort}</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={dict.common.openMenu}
              aria-expanded={menuOpen}
              className={cn(
                "inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer",
                isSolid
                  ? "rv-liquid-chip-light text-rv-navy hover:bg-white dark:text-white dark:hover:bg-white/14"
                  : "rv-liquid-chip-dark text-white hover:bg-white/16"
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        locale={locale}
        dict={dict}
        navItems={navItems}
      />
    </>
  );
}
