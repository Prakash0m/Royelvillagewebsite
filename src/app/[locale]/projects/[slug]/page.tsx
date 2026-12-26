import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjectBySlug, projects } from "@/data/projects";
import { getDictionary } from "@/lib/i18n";
import { cn, formatTemplate, getText, isValidLocale, localizePath } from "@/lib/utils";
import type { Locale } from "@/types";
import { ProjectDetailGallery } from "@/components/sections/ProjectDetailGallery";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function generateStaticParams() {
  const params: Array<{ locale: Locale; slug: string }> = [];
  for (const locale of siteConfig.locales) {
    for (const project of projects) {
      params.push({ locale, slug: project.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "ar";
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: getText(project.title, locale),
    description: getText(project.summary, locale),
    alternates: {
      canonical: `/${locale}/projects/${project.slug}`,
      languages: {
        "x-default": `/ar/projects/${project.slug}`,
        ar: `/ar/projects/${project.slug}`,
        en: `/en/projects/${project.slug}`,
      },
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isValidLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const title = getText(project.title, locale);
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const waMessage = formatTemplate(dict.whatsappMessages.project, { title });

  return (
    <div className="bg-rv-bg pt-20">
      {/* Header band */}
      <div className="bg-rv-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={localizePath(locale, "/projects")}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-rv-green"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{dict.common.backToProjects}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-rv-green px-3.5 py-1 text-xs font-semibold text-rv-navy-deep">
              {dict.projects.categories[project.category]}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-200">
              <MapPin className="h-4 w-4 text-rv-green" aria-hidden="true" />
              <span>{getText(project.location, locale)}</span>
            </span>
            {project.isPlaceholder ? (
              <span className="rounded-full border border-white/25 px-3 py-1 text-xs text-slate-200">
                {dict.common.placeholderTag}
              </span>
            ) : null}
          </div>

          <h1
            className={cn(
              "mt-5 max-w-4xl font-semibold text-white text-balance",
              locale === "ar"
                ? "text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.32]"
                : "text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] tracking-[-0.02em]"
            )}
          >
            {title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {getText(project.summary, locale)}
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ProjectDetailGallery project={project} locale={locale} dict={dict} />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="rv-card-surface rounded-3xl p-7 sm:p-9">
              <h2 className="text-2xl font-semibold text-rv-navy dark:text-white">
                {dict.projects.overviewTitle}
              </h2>
              <p className="mt-4 rounded-xl border border-dashed border-rv-navy/20 bg-rv-bg p-4 text-sm leading-relaxed text-rv-muted sm:text-base dark:border-white/20">
                {getText(project.overview, locale)}
              </p>

              <h3 className="mt-8 text-lg font-semibold text-rv-navy dark:text-white">
                {dict.projects.highlightsTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {project.highlights[locale].map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm text-rv-ink sm:text-base">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rv-cream text-rv-green-text">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rv-card-surface rounded-3xl p-7">
              <h2 className="text-xl font-semibold text-rv-navy dark:text-white">
                {dict.projects.specsTitle}
              </h2>
              <dl className="mt-5 divide-y divide-rv-border text-sm">
                {project.specifications.map((spec) => (
                  <div
                    key={getText(spec.label, locale)}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="font-medium text-rv-muted">
                      {getText(spec.label, locale)}
                    </dt>
                    <dd className="text-end font-semibold text-rv-navy dark:text-white">
                      {getText(spec.value, locale)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-3xl bg-rv-navy p-7 text-white">
              <h2 className="text-xl font-semibold">{dict.projects.ctaTitle}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                {dict.projects.ctaBody}
              </p>
              <div className="mt-6">
                <WhatsAppButton
                  label={dict.common.inquireWhatsapp}
                  message={waMessage}
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>
          </aside>
        </div>

        {/* Related Showcases */}
        <section className="mt-20 border-t border-rv-border pt-14">
          <h2 className="text-2xl font-semibold text-rv-navy dark:text-white">
            {dict.projects.relatedTitle}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.id} project={item} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
