"use client";

import type { Locale } from "@/types";
import { getText } from "@/lib/utils";
import type { VillaStage } from "./config";

/**
 * Pure zero-image architectural fallback shown only if a device lacks WebGL hardware/software support.
 * Uses zero flat photos — keeps all room titles, descriptions, and actions cleanly accessible.
 */
export function NonWebGLNotice({
  stage,
  locale,
  errorDetail,
}: {
  stage: VillaStage;
  locale: Locale;
  errorDetail?: string | null;
}) {
  const isArabic = locale === "ar";
  return (
    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#1a3f63_0%,#0c2339_65%,#071525_100%)] px-6 text-center text-white">
      <div className="max-w-lg rounded-[2rem] border border-white/20 bg-[#0c2339]/80 p-8 shadow-2xl backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a9d516] rtl:tracking-normal">
          {isArabic ? "رويال فيليج · 3D" : "Royal Village · 3D Architecture"}
        </p>
        <h3 className="mt-3 text-2xl font-semibold">
          {getText(stage.label, locale)}
        </h3>
        <p className="mt-2 text-sm text-slate-200">
          {getText(stage.subtitle, locale)}
        </p>
        <p className="mt-5 text-xs leading-relaxed text-slate-300">
          {errorDetail
            ? errorDetail
            : isArabic
              ? "يتطلب العرض ثلاثي الأبعاد تفعيل WebGL في المتصفح. يمكنك استخدام أزرار الغرف أو التواصل معنا عبر واتساب."
              : "Interactive 3D rendering requires WebGL in your browser. Please enable hardware acceleration or use the consultation buttons to explore Royal Village interiors."}
        </p>
      </div>
    </div>
  );
}
