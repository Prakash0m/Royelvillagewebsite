"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { attachBackdropLightDismiss } from "@/lib/dialog";
import { cn, formatTemplate, getText } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
  dict: Dictionary;
}

export function ImageLightbox({
  images,
  activeIndex,
  onChangeIndex,
  dict,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const cleanupDismiss = attachBackdropLightDismiss(dialog);
    const handleClose = () => onChangeIndex(null);
    dialog.addEventListener("close", handleClose);

    return () => {
      cleanupDismiss();
      dialog.removeEventListener("close", handleClose);
    };
  }, [onChangeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, goNext, goPrev]);

  const current = activeIndex !== null ? images[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label={current?.caption || dict.gallery.title}
      className="m-auto w-[min(70rem,94vw)] max-w-none overflow-hidden rounded-3xl border border-white/15 bg-rv-navy-deep p-0 text-white shadow-2xl"
    >
      {current && activeIndex !== null ? (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
            <span className="font-mono text-xs text-slate-300">
              {formatTemplate(dict.gallery.counterTemplate, {
                current: activeIndex + 1,
                total: images.length,
              })}
            </span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              aria-label={dict.common.close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-rv-green hover:text-rv-green cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative aspect-[16/10] max-h-[72dvh] w-full bg-black">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              quality={92}
              sizes="94vw"
              className="object-contain"
            />
            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={dict.common.previous}
                  className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-rv-navy-deep/80 text-white ring-1 ring-white/20 transition-colors hover:bg-rv-green hover:text-rv-navy-deep cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={dict.common.next}
                  className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-rv-navy-deep/80 text-white ring-1 ring-white/20 transition-colors hover:bg-rv-green hover:text-rv-navy-deep cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {current.caption ? (
            <p className="border-t border-white/10 px-6 py-4 text-sm text-slate-200">
              {current.caption}
            </p>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}

interface ProjectGalleryProps {
  locale: Locale;
  dict: Dictionary;
}

export function ProjectGallery({ locale, dict }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = galleryItems.map((item) => ({
    src: item.src,
    alt: getText(item.alt, locale),
    caption: getText(item.caption, locale),
  }));

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-t border-rv-border/70 bg-rv-bg py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.gallery.eyebrow}
          title={dict.gallery.title}
          subtitle={dict.gallery.subtitle}
          locale={locale}
        />

        {/* Responsive editorial masonry layout via CSS columns */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${dict.gallery.openLightbox}: ${getText(item.caption, locale)}`}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-rv-border bg-rv-cream text-start cursor-pointer"
            >
                <div
                  className={cn(
                    "relative w-full",
                    item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                  )}
                >
                <Image
                  src={item.src}
                  alt={getText(item.alt, locale)}
                  fill
                  quality={88}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-rv-navy-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-xs font-medium">
                    {getText(item.caption, locale)}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rv-green text-rv-navy-deep">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={lightboxImages}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        dict={dict}
      />
    </section>
  );
}
