"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, Play, Video, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { instagramReels } from "@/data/instagram";
import { attachBackdropLightDismiss } from "@/lib/dialog";
import { cn, getText } from "@/lib/utils";
import type { Dictionary, InstagramReelItem, Locale } from "@/types";
import {
  InstagramIcon,
  InstagramVideoCard,
  PinterestIcon,
} from "@/components/ui/InstagramVideoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FacebookIcon } from "@/components/ui/SocialIcons";

interface InstagramGalleryProps {
  locale: Locale;
  dict: Dictionary;
}

export function InstagramGallery({ locale, dict }: InstagramGalleryProps) {
  const [selectedReel, setSelectedReel] = useState<InstagramReelItem | null>(null);
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedFailed, setEmbedFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const cleanupDismiss = attachBackdropLightDismiss(dialog);
    const handleClose = () => {
      setSelectedReel(null);
      setEmbedLoaded(false);
      setEmbedFailed(false);
    };
    dialog.addEventListener("close", handleClose);

    return () => {
      cleanupDismiss();
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedReel && !dialog.open) {
      dialog.showModal();
    } else if (!selectedReel && dialog.open) {
      dialog.close();
    }
  }, [selectedReel]);

  const handleOpen = (reel: InstagramReelItem) => {
    // Load the official embed only after user clicks the card (keeps initial page load fast)
    setEmbedLoaded(Boolean(reel.embedUrl));
    setEmbedFailed(false);
    setSelectedReel(reel);
  };

  const handleClose = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      id="media"
      className="scroll-mt-20 bg-rv-navy py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dict.instagram.eyebrow}
            title={dict.instagram.title}
            subtitle={dict.instagram.subtitle}
            tone="dark"
            locale={locale}
          />

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end shrink-0">
            {siteConfig.social.facebookUrl ? (
              <a
                href={siteConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/18"
              >
                <FacebookIcon className="h-4 w-4 shrink-0" />
                <span>Facebook</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-medium text-white/60 cursor-default"
              >
                <FacebookIcon className="h-4 w-4 shrink-0 opacity-70" />
                <span>Facebook</span>
              </span>
            )}

            {siteConfig.social.instagramUrl ? (
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-rv-green px-6 text-sm font-semibold text-rv-navy-deep transition-colors hover:bg-rv-green-hover"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>{dict.instagram.viewProfile}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-white/60 cursor-default"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 opacity-70" />
                <span>{dict.instagram.viewProfile}</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instagramReels.map((reel, index) => (
            <Reveal key={reel.id} delay={index * 0.06}>
              <InstagramVideoCard
                reel={reel}
                locale={locale}
                dict={dict}
                onSelect={handleOpen}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.instagram.embedNotice}</p>
          <p className="text-slate-400">{dict.instagram.editNote}</p>
        </div>
      </div>

      {/* Native accessible modal viewer for Instagram Reels & local MP4/WebM */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="reel-modal-title"
        className="m-auto w-[min(28rem,92vw)] max-w-none overflow-hidden rounded-3xl border border-white/15 bg-rv-navy-deep p-0 text-white shadow-2xl"
      >
        {selectedReel ? (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-rv-green">
                  {getText(selectedReel.categoryLabel, locale)}
                </p>
                <h2
                  id="reel-modal-title"
                  className={cn(
                    "truncate text-base font-semibold text-white",
                    locale === "ar" && "tracking-normal"
                  )}
                >
                  {getText(selectedReel.title, locale)}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                autoFocus
                aria-label={dict.common.close}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-rv-green hover:text-rv-green cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[66dvh] w-full bg-black">
              {selectedReel.localVideoUrl ? (
                <video
                  src={selectedReel.localVideoUrl}
                  poster={selectedReel.thumbnail}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  {dict.instagram.unavailableBody}
                </video>
              ) : selectedReel.embedUrl && embedLoaded && !embedFailed ? (
                <iframe
                  src={selectedReel.embedUrl}
                  title={getText(selectedReel.title, locale)}
                  className="h-full w-full border-0 bg-white"
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onError={() => setEmbedFailed(true)}
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                  <Image
                    src={selectedReel.thumbnail}
                    alt={getText(selectedReel.thumbnailAlt, locale)}
                    fill
                    sizes="(max-width: 640px) 92vw, 448px"
                    className="object-cover opacity-55"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-rv-navy-deep/70 backdrop-blur-[2px]"
                  />
                  <div className="relative z-10 mx-auto max-w-xs px-6 text-center">
                    <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-rv-green/15 text-rv-green ring-1 ring-rv-green/40">
                      {embedFailed ? (
                        <Video className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <InstagramIcon className="h-6 w-6" />
                      )}
                    </span>
                    <h2 className="mt-4 text-lg font-semibold text-white">
                      {embedFailed
                        ? dict.instagram.unavailableTitle
                        : selectedReel.embedUrl
                          ? getText(selectedReel.title, locale)
                          : dict.instagram.embedPlaceholderTitle}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {embedFailed
                        ? dict.instagram.unavailableBody
                        : selectedReel.embedUrl
                          ? dict.instagram.embedNotice
                          : dict.instagram.embedPlaceholderBody}
                    </p>
                    {selectedReel.embedUrl && !embedFailed ? (
                      <button
                        type="button"
                        onClick={() => setEmbedLoaded(true)}
                        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-rv-green px-5 text-sm font-semibold text-rv-navy-deep transition-colors hover:bg-rv-green-hover cursor-pointer"
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>{dict.instagram.loadEmbed}</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 p-5">
              <p className="text-sm leading-relaxed text-slate-300">
                {getText(selectedReel.caption, locale)}
              </p>
              {selectedReel.instagramUrl ? (
                <a
                  href={selectedReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-rv-green px-5 text-sm font-semibold text-rv-navy-deep transition-colors hover:bg-rv-green-hover"
                >
                  {selectedReel.source === "pinterest" ? (
                    <PinterestIcon className="h-4 w-4" />
                  ) : (
                    <InstagramIcon className="h-4 w-4" />
                  )}
                  <span>
                    {selectedReel.source === "pinterest"
                      ? locale === "ar"
                        ? "شاهد على بنترست"
                        : "Watch on Pinterest"
                      : dict.instagram.watchOnInstagram}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
