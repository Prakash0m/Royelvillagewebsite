import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { DesignStudio } from "@/components/sections/DesignStudio";
import { Immersive3DSection } from "@/components/Immersive3D/Immersive3DSection";
import { Faq } from "@/components/sections/Faq";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { InstagramGallery } from "@/components/sections/InstagramGallery";
import { Process } from "@/components/sections/Process";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { PropertyShowcase } from "@/components/sections/PropertyShowcase";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "ar";
  const dict = getDictionary(locale);

  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: { "x-default": "/ar", ar: "/ar", en: "/en" },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Services locale={locale} dict={dict} />
      <Immersive3DSection locale={locale} />
      <DesignStudio locale={locale} dict={dict} />
      <FeaturedProjects locale={locale} dict={dict} />
      <PropertyShowcase locale={locale} dict={dict} />
      <InstagramGallery locale={locale} dict={dict} />
      <WhyChooseUs locale={locale} dict={dict} />
      <Process locale={locale} dict={dict} />
      <ProjectGallery locale={locale} dict={dict} />
      <Testimonials locale={locale} dict={dict} />
      <Faq locale={locale} />
      <Contact locale={locale} dict={dict} />
    </>
  );
}
