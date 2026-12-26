import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "outline"
  | "outlineLight"
  | "whatsapp"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  // Brand green #91B900 paired with deep navy #0C2339 text yields > 6.2:1 contrast
  primary:
    "bg-rv-green text-rv-navy-deep hover:bg-rv-green-hover border border-rv-green shadow-sm",
  navy: "bg-rv-navy text-white hover:bg-rv-navy-soft border border-rv-navy shadow-sm",
  outline:
    "bg-transparent text-rv-navy border border-rv-navy/35 hover:border-rv-navy hover:bg-rv-navy/5 dark:text-slate-100 dark:border-white/25 dark:hover:border-rv-green dark:hover:text-rv-green dark:hover:bg-white/5",
  outlineLight:
    "bg-white/5 text-white border border-white/45 hover:bg-white hover:text-rv-navy-deep",
  whatsapp:
    "rv-wa-emerald text-white",
  ghost: "bg-transparent text-rv-navy hover:bg-rv-navy/5 border border-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm gap-2",
  md: "min-h-12 px-6 text-[0.9375rem] gap-2.5",
  lg: "min-h-[3.25rem] px-7 text-base gap-2.5",
};

export function buttonClasses(
  variant: ButtonVariant = "navy",
  size: ButtonSize = "md",
  className?: string
): string {
  return cn(
    "inline-flex items-center justify-center rounded-full font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "navy",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "navy",
  size = "md",
  className,
  external = false,
  children,
  ...props
}: BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses(variant, size, className)}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
