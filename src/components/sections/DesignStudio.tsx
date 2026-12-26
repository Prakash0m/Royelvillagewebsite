"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Box, DoorOpen, Expand, LayoutGrid, PanelTop, Tv2 } from "lucide-react";
import {
  designStudioItems,
  type DesignCategory,
  type DesignOption,
} from "@/data/designStudio";
import { cn, getText } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { ImageLightbox } from "@/components/sections/ProjectGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

interface DesignStudioProps {
  locale: Locale;
  dict: Dictionary;
}

const categoryTabs: Array<{
  key: DesignCategory;
  icon: typeof LayoutGrid;
  labelEn: string;
  labelAr: string;
}> = [
  { key: "all", icon: LayoutGrid, labelEn: "All Designs", labelAr: "الكل" },
  { key: "3d-modeling", icon: Box, labelEn: "3D Modeling", labelAr: "تصميم 3D" },
  { key: "tv-cabinets", icon: Tv2, labelEn: "TV Cabinets", labelAr: "خزائن التلفاز" },
  { key: "doors", icon: DoorOpen, labelEn: "Doors", labelAr: "الأبواب" },
  { key: "windows", icon: PanelTop, labelEn: "Windows", labelAr: "النوافذ" },
];

export function DesignStudio({ locale, dict }: DesignStudioProps) {
  const [activeCat, setActiveCat] = useState<DesignCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pillId = useId();
  const isArabic = locale === "ar";

  const filtered = useMemo<DesignOption[]>(() => {
    if (activeCat === "all") return designStudioItems;
    return designStudioItems.filter((item) => item.category === activeCat);
  }, [activeCat]);

  const lightboxImages = useMemo(
    () =>
      filtered.map((item) => ({
        src: item.image,
        alt: getText(item.imageAlt, locale),
        caption: `${item.code} — ${getText(item.title, locale)}`,
      })),
    [filtered, locale]
  );

  return (
    <section
      id="designs"
      className="scroll-mt-20 border-t border-rv-border/70 bg-rv-bg py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={isArabic ? "استوديو اختيار التصاميم" : "Design Selection Studio"}
            title={
              isArabic
                ? "اختر تصميمك من النمذجة 3D وخزائن التلفاز والأبواب والنوافذ"
                : "Choose Your Style: 3D Models, TV Cabinets, Doors & Windows"
            }
            subtitle={
              isArabic
                ? "تصفّح خيارات مصممة بعناية، استعرضها بجودة Full HD، ثم اضغط لاختيار التصميم مباشرة عبر واتساب."
                : "Browse curated interior options, preview every detail in Full HD, and tap your favorite design to send it directly to Royal Village on WhatsApp."
            }
            locale={locale}
          />
        </div>

        {/* Sleek iOS 27 Liquid Glass category segmented tabs */}
        <div
          role="group"
          aria-label={isArabic ? "تصفية التصاميم" : "Filter designs"}
          className="mt-10 flex flex-wrap gap-1.5 rounded-3xl p-1.5 w-fit max-w-full rv-liquid-capsule-light"
        >
          {categoryTabs.map(({ key, icon: Icon, labelEn, labelAr }) => {
            const selected = activeCat === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActiveCat(key);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors cursor-pointer",
                  selected
                    ? "font-semibold text-rv-navy dark:text-white"
                    : "font-medium text-rv-muted hover:text-rv-navy dark:text-slate-300 dark:hover:text-white"
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId={`rv-studio-pill-${pillId}`}
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                    className="rv-liquid-pill-active-light absolute inset-0 -z-10 rounded-full"
                  />
                ) : null}
                <Icon className="h-4 w-4 shrink-0 text-rv-green-text" aria-hidden="true" />
                <span>{isArabic ? labelAr : labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Pinterest-inspired clean editorial grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const title = getText(item.title, locale);
              const waMsg = isArabic
                ? `مرحباً رويال فيليج قطر، أعجبني هذا التصميم وأرغب في الاستفسار عنه: [${item.code}] ${title}.`
                : `Hello Royal Village Qatar, I would like to choose this design: [${item.code}] ${title}.`;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="group rv-card-surface flex h-full flex-col overflow-hidden rounded-[1.5rem]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${dict.gallery.openLightbox}: ${title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-rv-cream text-start cursor-pointer"
                  >
                    <Image
                      src={item.image}
                      alt={getText(item.imageAlt, locale)}
                      fill
                      quality={88}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-rv-navy-deep/55 via-transparent to-transparent"
                    />
                    <span className="absolute top-3 start-3 inline-flex items-center rounded-full border border-white/25 bg-rv-navy-deep/70 px-3 py-1 font-mono text-[0.7rem] font-semibold text-white backdrop-blur-md">
                      {item.code}
                    </span>
                    <span className="absolute bottom-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-rv-navy-deep/70 text-rv-green backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <h3
                      className={cn(
                        "text-lg font-semibold text-rv-navy dark:text-white",
                        isArabic ? "leading-[1.45]" : "leading-[1.3]"
                      )}
                    >
                      {title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 flex-1 text-sm text-rv-muted",
                        isArabic ? "leading-[1.8]" : "leading-[1.62]"
                      )}
                    >
                      {getText(item.description, locale)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.finishes[locale].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-rv-cream px-2.5 py-1 text-[0.72rem] font-medium text-rv-navy dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-rv-border/80 pt-4">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="text-xs font-semibold text-rv-navy transition-colors hover:text-rv-green-text dark:text-slate-100 cursor-pointer"
                      >
                        {isArabic ? "معاينة Full HD" : "Full HD View"}
                      </button>

                      <WhatsAppButton
                        label={isArabic ? "اختر التصميم" : "Choose Design"}
                        message={waMsg}
                        variant="whatsapp"
                        size="sm"
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        dict={dict}
      />
    </section>
  );
}
