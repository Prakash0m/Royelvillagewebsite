import { cn } from "@/lib/utils";

interface WhatsAppIconProps {
  className?: string;
  /**
   * "badge" renders the glossy circular official WhatsApp green orb with white mark.
   * "brand" renders the #25D366 WhatsApp speech bubble with white handset.
   * "mono" renders a single-color cutout inheriting currentColor.
   */
  variant?: "badge" | "brand" | "mono";
}

const BUBBLE_PATH =
  "M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2Z";

const HANDSET_PATH =
  "M17.47 14.38C17.17 14.23 15.7 13.5 15.43 13.4C15.16 13.3 14.96 13.25 14.76 13.55C14.56 13.85 13.99 14.52 13.81 14.72C13.64 14.92 13.46 14.95 13.16 14.8C12.86 14.65 11.9 14.33 10.76 13.32C9.87 12.53 9.27 11.55 9.1 11.25C8.92 10.95 9.08 10.79 9.23 10.64C9.37 10.5 9.53 10.29 9.68 10.12C9.83 9.95 9.88 9.82 9.98 9.62C10.08 9.42 10.03 9.25 9.96 9.1C9.88 8.95 9.29 7.49 9.04 6.89C8.8 6.31 8.55 6.39 8.37 6.38C8.19 6.37 8 6.37 7.8 6.37C7.6 6.37 7.28 6.44 7.01 6.74C6.74 7.04 5.97 7.76 5.97 9.22C5.97 10.68 7.03 12.09 7.18 12.29C7.33 12.49 9.27 15.49 12.25 16.77C12.96 17.08 13.51 17.26 13.94 17.4C14.65 17.63 15.3 17.59 15.81 17.52C16.38 17.43 17.57 16.8 17.82 16.1C18.07 15.4 18.07 14.8 17.99 14.68C17.92 14.55 17.77 14.53 17.47 14.38Z";

export function WhatsAppIcon({ className, variant = "brand" }: WhatsAppIconProps) {
  if (variant === "badge") {
    return (
      <span
        className={cn(
          "relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#43EA80_0%,#25D366_52%,#12A34C_100%)] ring-1 ring-white/35 shadow-[0_3px_10px_-2px_rgba(37,211,102,0.58),inset_0_1px_0.5px_rgba(255,255,255,0.6)]",
          className
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-[58%] w-[58%]">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d={`${BUBBLE_PATH} ${HANDSET_PATH}`}
            fill="#FFFFFF"
          />
        </svg>
      </span>
    );
  }

  if (variant === "mono") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={cn("h-4 w-4 shrink-0", className)}
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d={`${BUBBLE_PATH} ${HANDSET_PATH}`}
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-4 w-4 shrink-0", className)}
      aria-hidden="true"
    >
      <path d={BUBBLE_PATH} fill="#25D366" />
      <path d={HANDSET_PATH} fill="#FFFFFF" />
    </svg>
  );
}
