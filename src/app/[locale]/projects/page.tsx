import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { PropertyShowcase } from "@/components/sections/PropertyShowcase";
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
    title: dict.meta.projectsTitle,
    description: dict.meta.projectsDescription,
    alternates: {
      canonical: `/${locale}/projects`,
      languages: { "x-default": "/ar/projects", ar: "/ar/projects", en: "/en/projects" },
    },
  };
}

export default async function ProjectsPage({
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
            eyebrow={dict.projects.eyebrow}
            title={dict.projects.title}
            subtitle={dict.projects.subtitle}
            tone="dark"
            locale={locale}
            as="h1"
          />
        </div>
      </div>

      <FeaturedProjects locale={locale} dict={dict} showViewAll={false} />
      <PropertyShowcase locale={locale} dict={dict} />
      <ProjectGallery locale={locale} dict={dict} />
    </div>
  );
}
