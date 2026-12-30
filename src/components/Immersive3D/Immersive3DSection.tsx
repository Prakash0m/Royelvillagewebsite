"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import type { Locale } from "@/types";
import { buildWhatsAppUrl, cn, getText } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  IMMERSIVE_SCRUB_SECONDS,
  IMMERSIVE_SCROLL_HEIGHT_VH,
  VILLA_STAGES,
  type VillaHotspot,
} from "./config";
import { ExperienceControls } from "./ExperienceControls";
import type { LightingMode } from "./LightingRig";
import { NonWebGLNotice } from "./LoadingFallback";
import { RoomLabels } from "./RoomLabels";

const VillaCanvas = dynamic(
  () => import("./VillaCanvas").then((mod) => mod.VillaCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#0c2339] text-sm font-medium text-slate-200">
        Initializing 3D Interior…
      </div>
    ),
  }
);

// Module-level cached WebGL probe — NEVER allocates a context on re-renders!
// Previous uncached probe hit Chrome's ~16-context limit mid-scroll (~49%) and killed the real Canvas.
let cachedWebGLSupport: boolean | null = null;

function detectWebGL(): boolean {
  if (typeof document === "undefined") return true;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    cachedWebGLSupport = Boolean(window.WebGLRenderingContext && gl);
    // Immediately release the probe context so it uses 0 GPU context slots
    if (gl && "getExtension" in gl) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

const noopUnsub = () => () => {};

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getTouchSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

function findStageIndex(progress: number): number {
  for (let i = 0; i < VILLA_STAGES.length; i++) {
    const [start, end] = VILLA_STAGES[i].range;
    if (progress >= start && (progress < end || i === VILLA_STAGES.length - 1)) {
      return i;
    }
  }
  return 0;
}

interface Immersive3DSectionProps {
  locale: Locale;
}

/**
 * PURE 3D ARCHITECTURAL VISUALIZATION — ZERO flat images.
 * Native sticky top-0 viewport inside an 850vh scroll runway synced with GSAP ScrollTrigger.
 * Even with reduced-motion enabled, users tour the REAL 3D villa stepping cleanly room to room.
 */
export function Immersive3DSection({ locale }: Immersive3DSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const lookOffsetRef = useRef({ yaw: 0, pitch: 0 });
  const mouseParallaxRef = useRef({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    lastX: number;
    lastY: number;
  }>({ active: false, pointerId: null, lastX: 0, lastY: 0 });

  const [isInView, setIsInView] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [exploreMode, setExploreMode] = useState(false);
  const [lightingMode, setLightingMode] = useState<LightingMode>("day");
  const [selectedHotspot, setSelectedHotspot] = useState<VillaHotspot | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const isTouch = useSyncExternalStore(noopUnsub, getTouchSnapshot, () => false);
  const hasWebGL = useSyncExternalStore(noopUnsub, detectWebGL, () => true);

  const canRender3D = hasWebGL && !webglFailed;
  const activeStage = VILLA_STAGES[activeStageIdx] ?? VILLA_STAGES[0];
  const isArabic = locale === "ar";
  const isEvening = lightingMode === "evening";

  // Pause continuous 60fps loop only when completely scrolled off screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setIsInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: "300px 0px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // ScrollTrigger + direct passive scroll sync for zero-lag forward & reverse 3D room tour
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    let lastStage = -1;
    let lastPct = -1;

    const applyProgress = (rawProgress: number) => {
      const clamped = Math.max(0, Math.min(1, rawProgress));
      const nextStage = findStageIndex(clamped);
      // Reduced motion jumps straight to each room's crisp 3D viewpoint without flying between rooms
      progressRef.current = reducedMotion
        ? VILLA_STAGES[nextStage].focusProgress
        : clamped;
      const nextPct = Math.round(clamped * 100);
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setActiveStageIdx(nextStage);
        setSelectedHotspot(null);
      }
      if (nextPct !== lastPct) {
        lastPct = nextPct;
        setProgressPct(nextPct);
      }
    };

    const syncFromScroll = () => {
      const rect = sectionEl.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      applyProgress(-rect.top / maxScroll);
    };

    syncFromScroll();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top top",
        end: "bottom bottom",
        scrub: IMMERSIVE_SCRUB_SECONDS,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, sectionRef);

    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll, { passive: true });
    document.fonts?.ready
      .then(() => {
        ScrollTrigger.refresh();
        syncFromScroll();
      })
      .catch(() => {});

    return () => {
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
      ctx.revert();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedHotspot) setSelectedHotspot(null);
        else if (exploreMode) {
          lookOffsetRef.current = { yaw: 0, pitch: 0 };
          setExploreMode(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedHotspot, exploreMode]);

  const jumpToStage = useCallback((idx: number) => {
    const stage = VILLA_STAGES[idx];
    if (!stage) return;
    progressRef.current = stage.focusProgress;
    setActiveStageIdx(idx);
    setProgressPct(Math.round(stage.focusProgress * 100));
    setSelectedHotspot(null);

    const sectionEl = sectionRef.current;
    if (sectionEl) {
      const rect = sectionEl.getBoundingClientRect();
      const startY = window.scrollY + rect.top;
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      window.scrollTo({
        top: startY + stage.focusProgress * maxScroll,
        behavior: "smooth",
      });
    }
  }, []);

  const handleRestart = useCallback(() => jumpToStage(0), [jumpToStage]);
  const handleNext = useCallback(
    () => jumpToStage(Math.min(VILLA_STAGES.length - 1, activeStageIdx + 1)),
    [activeStageIdx, jumpToStage]
  );

  const handleSkip = useCallback(() => {
    const sectionEl = sectionRef.current;
    if (sectionEl) {
      const rect = sectionEl.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.bottom + 8, behavior: "smooth" });
      return;
    }
    sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!exploreMode) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (
      exploreMode &&
      dragStateRef.current.active &&
      dragStateRef.current.pointerId === e.pointerId
    ) {
      const dx = e.clientX - dragStateRef.current.lastX;
      const dy = e.clientY - dragStateRef.current.lastY;
      dragStateRef.current.lastX = e.clientX;
      dragStateRef.current.lastY = e.clientY;
      lookOffsetRef.current.yaw = Math.max(
        -1.22,
        Math.min(1.22, lookOffsetRef.current.yaw - dx * 0.0045)
      );
      lookOffsetRef.current.pitch = Math.max(
        -0.52,
        Math.min(0.52, lookOffsetRef.current.pitch - dy * 0.0038)
      );
      return;
    }

    if (isTouch || reducedMotion || exploreMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseParallaxRef.current.x = -(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseParallaxRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current.pointerId === e.pointerId) {
      dragStateRef.current = { active: false, pointerId: null, lastX: 0, lastY: 0 };
    }
  };

  const handlePointerLeave = () => {
    dragStateRef.current = { active: false, pointerId: null, lastX: 0, lastY: 0 };
    mouseParallaxRef.current.x = 0;
    mouseParallaxRef.current.y = 0;
  };

  const toggleExplore = useCallback(() => {
    setExploreMode((prev) => {
      if (prev) lookOffsetRef.current = { yaw: 0, pitch: 0 };
      else setSelectedHotspot(null);
      return !prev;
    });
  }, []);

  const handleWebGLFail = useCallback((message?: string) => {
    if (message) setRuntimeError(message);
    setWebglFailed(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience-3d"
      aria-label={
        isArabic
          ? "جولة معمارية ثلاثية الأبعاد داخل فيلا قطرية"
          : "3D Architectural Villa Walkthrough"
      }
      style={{ height: `${IMMERSIVE_SCROLL_HEIGHT_VH}vh` }}
      className={cn(
        "relative w-full transition-colors duration-500",
        isEvening ? "bg-[#0d1c30]" : "bg-[#dbe5ec]"
      )}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "sticky top-0 h-[100dvh] w-full overflow-hidden select-none",
          exploreMode ? "cursor-grab active:cursor-grabbing" : "cursor-default"
        )}
      >
        {/* 100% PURE LIVE 3D WEBGL SCENE — ZERO flat images, immediately visible */}
        {canRender3D ? (
          <div className="absolute inset-0 z-10">
            <VillaCanvas
              locale={locale}
              activeStageId={activeStage.id}
              lightingMode={lightingMode}
              selectedHotspotId={selectedHotspot?.id ?? null}
              onSelectHotspot={setSelectedHotspot}
              progressRef={progressRef}
              exploreMode={exploreMode}
              lookOffsetRef={lookOffsetRef}
              mouseParallaxRef={mouseParallaxRef}
              reducedMotion={reducedMotion}
              active={isInView}
              onWebGLUnavailable={handleWebGLFail}
            />
          </div>
        ) : (
          <div className="absolute inset-0 z-10">
            <NonWebGLNotice
              stage={activeStage}
              locale={locale}
              errorDetail={runtimeError}
            />
          </div>
        )}

        {/* Whisper-soft legibility scrims top/bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[12] h-28 bg-gradient-to-b from-[#0c2339]/48 via-[#0c2339]/16 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-32 bg-gradient-to-t from-[#0c2339]/52 via-[#0c2339]/14 to-transparent"
        />

        <RoomLabels
          locale={locale}
          stage={activeStage}
          progressPct={progressPct}
          lightingMode={lightingMode}
          exploreMode={exploreMode}
          onExploreStart={handleNext}
        />

        <ExperienceControls
          locale={locale}
          lightingMode={lightingMode}
          exploreMode={exploreMode}
          canExplore={canRender3D}
          onToggleLighting={() => setLightingMode((m) => (m === "day" ? "evening" : "day"))}
          onToggleExplore={toggleExplore}
          onRestart={handleRestart}
          onSkip={handleSkip}
        />

        {selectedHotspot ? (
          <div
            role="dialog"
            aria-label={getText(selectedHotspot.name, locale)}
            className="pointer-events-auto absolute bottom-20 end-4 z-30 w-[min(22rem,calc(100vw-2rem))] rounded-3xl border border-white/25 bg-[#0c2339]/88 p-5 text-white shadow-2xl backdrop-blur-2xl sm:end-6 lg:end-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#a9d516] rtl:tracking-normal">
                  {getText(selectedHotspot.material, locale)}
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  {getText(selectedHotspot.name, locale)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotspot(null)}
                aria-label={isArabic ? "إغلاق" : "Close"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-200">
              {getText(selectedHotspot.detail, locale)}
            </p>
            {(() => {
              const spotWa = buildWhatsAppUrl(
                isArabic
                  ? `مرحباً رويال فيليج قطر، أود الاستفسار عن تفاصيل: ${selectedHotspot.name.ar} (${selectedHotspot.material.ar}).`
                  : `Hello Royal Village Qatar, I would like to ask about: ${selectedHotspot.name.en} (${selectedHotspot.material.en}).`
              );
              const label = isArabic ? "استشارة عبر واتساب" : "Ask About This Finish";
              return spotWa ? (
                <a
                  href={spotWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[#15803d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#169044]"
                >
                  <WhatsAppIcon variant="mono" className="h-4 w-4" />
                  <span>{label}</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="mt-4 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-white/12 px-4 text-xs font-medium text-white/70 cursor-default"
                >
                  <WhatsAppIcon variant="mono" className="h-4 w-4 opacity-75" />
                  <span>{label}</span>
                </span>
              );
            })()}
          </div>
        ) : null}
      </div>
    </section>
  );
}
