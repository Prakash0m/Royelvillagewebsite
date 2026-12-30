import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppButtonProps {
  label: string;
  message: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  showIcon?: boolean;
  ariaLabel?: string;
}

export function WhatsAppButton({
  label,
  message,
  variant = "whatsapp",
  size = "md",
  className,
  showIcon = true,
  ariaLabel,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);
  const classes = buttonClasses(
    variant,
    size,
    cn(
      "group transition-all duration-200",
      href ? "hover:-translate-y-0.5" : "cursor-default opacity-80",
      showIcon && variant === "whatsapp" && "ps-2.5 pe-5",
      className
    )
  );
  const inner = (
    <>
      {showIcon ? (
        variant === "whatsapp" ? (
          <WhatsAppIcon variant="badge" className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
        ) : (
          <WhatsAppIcon variant="brand" className="h-5 w-5" />
        )
      ) : null}
      <span>{label}</span>
    </>
  );

  if (!href) {
    return (
      <span aria-disabled="true" className={classes}>
        {inner}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || label}
      className={classes}
    >
      {inner}
    </a>
  );
}

interface FloatingWhatsAppProps {
  label: string;
  message: string;
  ariaLabel: string;
}

export function FloatingWhatsApp({
  label,
  message,
  ariaLabel,
}: FloatingWhatsAppProps) {
  const href = buildWhatsAppUrl(message);
  if (!href) return null;

  return (
    <div className="fixed bottom-4 end-4 z-40 sm:bottom-6 sm:end-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="group rv-wa-navy inline-flex h-[3.25rem] items-center gap-3 rounded-full ps-2 pe-4 sm:pe-5 text-white shadow-[0_18px_42px_-12px_rgba(12,35,57,0.6)] transition-all duration-200 hover:-translate-y-0.5"
      >
        <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center">
          <span
            aria-hidden="true"
            className="rv-wa-pulse-ring absolute inset-0 rounded-full bg-[#25D366]/55"
          />
          <WhatsAppIcon variant="badge" className="relative h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
        </span>

        <span className="text-sm font-semibold tracking-[0.01em]">{label}</span>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
