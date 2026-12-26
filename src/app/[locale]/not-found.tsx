import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70dvh] items-center justify-center bg-rv-bg px-4 py-28 text-center">
      <div className="max-w-lg">
        <p className="font-mono text-sm font-semibold text-rv-green-text">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-rv-navy sm:text-4xl dark:text-white">
          Page not found / الصفحة غير موجودة
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-rv-muted">
          The page you requested could not be found. Return to the Royal Village Qatar homepage to continue browsing.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/ar"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-rv-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-rv-navy-soft"
          >
            <span>الرئيسية بالعربية</span>
          </Link>
          <Link
            href="/en"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rv-navy/30 px-6 text-sm font-semibold text-rv-navy transition-colors hover:bg-rv-cream dark:border-white/30 dark:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>English Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
