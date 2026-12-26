import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cn, getText, localizePath } from "@/lib/utils";
import type { Dictionary, Locale, ProjectItem } from "@/types";

interface ProjectCardProps {
  project: ProjectItem;
  locale: Locale;
  dict: Dictionary;
  className?: string;
}

export function ProjectCard({ project, locale, dict, className }: ProjectCardProps) {
  const title = getText(project.title, locale);
  const summary = getText(project.summary, locale);
  const location = getText(project.location, locale);
  const categoryLabel = dict.projects.categories[project.category];
  const href = localizePath(locale, `/projects/${project.slug}`);

  return (
    <article
      className={cn(
        "group rv-card-surface flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1",
        className
      )}
    >
      <Link
        href={href}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-rv-cream"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={project.coverImage}
          alt={getText(project.coverAlt, locale)}
          fill
          quality={88}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-rv-navy-deep/45 via-transparent to-transparent"
        />
        <div className="absolute top-3 start-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-rv-navy/92 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
            {categoryLabel}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-rv-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-rv-green-text" aria-hidden="true" />
          <span>{location}</span>
        </div>

        <h3
          className={cn(
            "mt-2.5 text-xl font-semibold text-rv-navy dark:text-white",
            locale === "ar" ? "leading-[1.4]" : "leading-[1.25]"
          )}
        >
          <Link href={href} className="transition-colors hover:text-rv-green-text">
            {title}
          </Link>
        </h3>

        <p
          className={cn(
            "mt-2.5 flex-1 text-[0.9375rem] text-rv-muted",
            locale === "ar" ? "leading-[1.8]" : "leading-[1.65]"
          )}
        >
          {summary}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-rv-border/80 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-rv-navy transition-colors hover:text-rv-green-text dark:text-slate-100"
          >
            <span>{dict.common.viewDetails}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </Link>
          {project.isPlaceholder ? (
            <span className="rounded-md bg-rv-cream px-2 py-0.5 text-[0.7rem] font-medium text-rv-muted">
              {dict.common.placeholderTag}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
