import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "ar";
  const dict = getDictionary(locale);
  return {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { "x-default": "/ar/about", ar: "/ar/about", en: "/en/about" },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <div className="pt-20">
      <div className="bg-rv-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.eyebrow}
            title={dict.about.title}
            subtitle={dict.about.body}
            tone="dark"
            locale={locale}
            as="h1"
          />
        </div>
      </div>

      <About locale={locale} dict={dict} showCta={false} />
      <WhyChooseUs locale={locale} dict={dict} />
      <Process locale={locale} dict={dict} />
      <Faq locale={locale} />
    </div>
  );
}
