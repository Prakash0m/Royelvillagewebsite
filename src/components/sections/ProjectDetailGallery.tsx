"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import { getText } from "@/lib/utils";
import type { Dictionary, Locale, ProjectItem } from "@/types";
import { ImageLightbox } from "./ProjectGallery";

interface ProjectDetailGalleryProps {
  project: ProjectItem;
  locale: Locale;
  dict: Dictionary;
}

export function ProjectDetailGallery({
  project,
  locale,
  dict,
}: ProjectDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = project.gallery.map((item) => ({
    src: item.src,
    alt: getText(item.alt, locale),
    caption: item.caption ? getText(item.caption, locale) : undefined,
  }));

  if (images.length === 0) return null;

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-12">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`${dict.gallery.openLightbox}: ${images[0].alt}`}
          className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-rv-border bg-rv-cream md:col-span-8 cursor-pointer"
        >
          <Image
            src={images[0].src}
            alt={images[0].alt}
            fill
            priority
            fetchPriority="high"
            quality={92}
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute bottom-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-rv-navy/85 text-rv-green shadow-md backdrop-blur-xs transition-transform group-hover:scale-105">
            <Expand className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>

        <div className="grid gap-4 sm:grid-cols-2 md:col-span-4 md:grid-cols-1">
          {images.slice(1, 3).map((image, idx) => (
            <button
              key={`${image.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx + 1)}
              aria-label={`${dict.gallery.openLightbox}: ${image.alt}`}
              className="group relative aspect-[16/10] md:aspect-auto md:min-h-[11rem] w-full overflow-hidden rounded-2xl border border-rv-border bg-rv-cream cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-rv-navy/80 text-rv-green opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={images}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        dict={dict}
      />
    </div>
  );
}
