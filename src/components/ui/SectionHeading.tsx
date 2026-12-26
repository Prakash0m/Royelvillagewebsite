import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  tone?: "light" | "dark";
  locale?: Locale;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  tone = "light",
  locale = "en",
  className,
  as: HeadingTag = "h2",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";
  const isArabic = locale === "ar";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCenter ? "mx-auto text-center" : "text-start",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 text-xs font-semibold",
          isArabic ? "tracking-normal text-sm" : "uppercase tracking-[0.2em]",
          isDark ? "text-rv-green" : "text-rv-green-text"
        )}
      >
        <span
          aria-hidden="true"
          className="inline-block h-[2px] w-8 bg-rv-green shrink-0"
        />
        <span>{eyebrow}</span>
      </div>

      <HeadingTag
        className={cn(
          "mt-4 font-semibold text-balance",
          isArabic
            ? "text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.35]"
            : "text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.02em]",
          isDark ? "text-white" : "text-rv-navy dark:text-white"
        )}
      >
        {title}
      </HeadingTag>

      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-base sm:text-[1.0625rem] max-w-2xl",
            isCenter && "mx-auto",
            isArabic ? "leading-[1.85]" : "leading-[1.68]",
            isDark ? "text-slate-200" : "text-rv-muted"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
