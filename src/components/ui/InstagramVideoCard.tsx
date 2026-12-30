"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ExternalLink, Play, Volume2, VolumeX } from "lucide-react";
import { cn, getText } from "@/lib/utils";
import type { Dictionary, InstagramReelItem, Locale } from "@/types";

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5 1.18-5s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.17-1.89 3.17-4.61 0-2.41-1.73-4.1-4.21-4.1-2.87 0-4.55 2.15-4.55 4.38 0 .87.33 1.8.75 2.31.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.19-.15.23-.34.14-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.11 6.67-6.11 3.5 0 6.22 2.5 6.22 5.83 0 3.48-2.19 6.28-5.24 6.28-1.02 0-1.98-.53-2.31-1.16l-.63 2.4c-.23.88-.84 1.98-1.26 2.65.95.29 1.96.45 3 .45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

interface InstagramVideoCardProps {
  reel: InstagramReelItem;
  locale: Locale;
  dict: Dictionary;
  onSelect: (reel: InstagramReelItem) => void;
  className?: string;
}

export function InstagramVideoCard({
  reel,
  locale,
  dict,
  onSelect,
  className,
}: InstagramVideoCardProps) {
  const title = getText(reel.title, locale);
  const category = getText(reel.categoryLabel, locale);
  const isPinterest = reel.source === "pinterest";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  // Fixed inline box: zero extra text, zero badges, zero footer bar, zero hover zoom
  if (reel.inlinePlayer && (reel.localVideoUrl || reel.embedUrl)) {
    return (
      <article
        className={cn(
          "relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/15 bg-rv-navy-deep",
          className
        )}
      >
        {reel.localVideoUrl ? (
          <>
            <video
              ref={videoRef}
              src={reel.localVideoUrl}
              poster={reel.thumbnail}
              autoPlay
              muted={muted}
              loop
              playsInline
              preload="metadata"
              aria-label={title}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={
                muted
                  ? locale === "ar"
                    ? "تشغيل الصوت"
                    : "Unmute video"
                  : locale === "ar"
                    ? "كتم الصوت"
                    : "Mute video"
              }
              className="absolute bottom-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70 cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </>
        ) : (
          <iframe
            src={reel.embedUrl}
            title={title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0 bg-rv-navy-deep"
          />
        )}
      </article>
    );
  }

  const watchLabel = isPinterest
    ? locale === "ar"
      ? "شاهد على بنترست"
      : "Watch on Pinterest"
    : dict.instagram.watchOnInstagram;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-rv-navy-deep/80",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(reel)}
        aria-label={`${dict.instagram.playPreview}: ${title}`}
        className="relative aspect-[9/16] w-full overflow-hidden text-start cursor-pointer"
      >
        <Image
          src={reel.thumbnail}
          alt={getText(reel.thumbnailAlt, locale)}
          fill
          quality={88}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-rv-navy-deep/90 via-rv-navy-deep/15 to-rv-navy-deep/35"
        />

        <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rv-navy-deep/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs ring-1 ring-white/15">
            {isPinterest ? (
              <PinterestIcon className="h-3.5 w-3.5 text-rv-green" />
            ) : (
              <InstagramIcon className="h-3.5 w-3.5 text-rv-green" />
            )}
            <span>{category}</span>
          </span>
          {reel.durationLabel ? (
            <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[0.7rem] font-medium text-white/90">
              {reel.durationLabel}
            </span>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-rv-green text-rv-navy-deep shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] transition-transform duration-200 group-hover:scale-110">
            <Play className="h-6 w-6 fill-current ms-0.5" />
          </span>
        </span>

        <div className="absolute bottom-0 inset-x-0 p-4">
          <h3
            className={cn(
              "text-base font-semibold text-white",
              locale === "ar" ? "leading-[1.45]" : "leading-[1.3]"
            )}
          >
            {title}
          </h3>
          {reel.isPlaceholder ? (
            <span className="mt-1.5 inline-block text-[0.7rem] text-rv-green/95">
              {dict.common.placeholderTag}
            </span>
          ) : null}
        </div>
      </button>

      <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3">
        <button
          type="button"
          onClick={() => onSelect(reel)}
          className="text-xs font-semibold text-white transition-colors hover:text-rv-green cursor-pointer"
        >
          {dict.instagram.playPreview}
        </button>
        {reel.instagramUrl ? (
          <a
            href={reel.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-200 transition-colors hover:text-rv-green"
          >
            <span>{watchLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center gap-1 text-xs font-medium text-white/50 cursor-default"
          >
            <span>{watchLabel}</span>
          </span>
        )}
      </div>
    </article>
  );
}
