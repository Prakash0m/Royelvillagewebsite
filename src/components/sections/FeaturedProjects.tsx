"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { cn, localizePath } from "@/lib/utils";
import type { Dictionary, Locale, ProjectCategory } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories: ProjectCategory[] = [
  "all",
  "residential",
  "villas",
  "interior-design",
  "commercial",
  "renovation",
];

interface FeaturedProjectsProps {
  locale: Locale;
  dict: Dictionary;
  showViewAll?: boolean;
  asHeading?: "h1" | "h2";
}

export function FeaturedProjects({
  locale,
  dict,
  showViewAll = true,
  asHeading = "h2",
}: FeaturedProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-rv-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dict.projects.eyebrow}
            title={dict.projects.title}
            subtitle={dict.projects.subtitle}
            locale={locale}
            as={asHeading}
          />
          {showViewAll ? (
            <ButtonLink
              href={localizePath(locale, "/projects")}
              variant="outline"
              className="group self-start lg:self-end shrink-0"
            >
              <span>{dict.projects.viewAll}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>
          ) : null}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label={dict.projects.eyebrow}
          className="mt-10 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                  isSelected
                    ? "border-rv-navy bg-rv-navy text-white dark:border-rv-green dark:bg-rv-green dark:text-rv-navy-deep"
                    : "border-rv-border bg-rv-bg text-rv-navy hover:border-rv-navy/40 hover:bg-rv-cream dark:text-slate-200 dark:hover:border-white/30"
                )}
              >
                {dict.projects.categories[cat]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} locale={locale} dict={dict} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-rv-border bg-rv-bg p-10 text-center text-sm text-rv-muted">
            {dict.projects.emptyCategory}
          </p>
        ) : null}

        <p className="mt-8 text-xs text-rv-muted">{dict.projects.editNote}</p>
      </div>
    </section>
  );
}
