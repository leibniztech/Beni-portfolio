"use client";

import { useState } from "react";
import type { Project, ProjectTag, UiLabels } from "@/content/types";
import { site } from "@/content/site";
import { Card } from "@/components/ui/Card";
import { NotchCorner } from "@/components/ui/NotchCorner";
import { isPlaceholder } from "@/lib/content";
import { TextLink } from "@/components/ui/TextLink";

type Props = {
  projects: Project[];
  labels: UiLabels["projects"];
};

type Filter = ProjectTag | "all";

export function ProjectGrid({ projects, labels }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  // Only offer tags that at least one project actually uses.
  const tags = [...new Set(projects.map((project) => project.tag))];
  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: labels.all },
    ...tags.map((tag) => ({ value: tag, label: labels.tags[tag] })),
  ];
  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.tag === filter);

  return (
    <>
      {/* A filter with one choice is noise; it appears once projects span two tags. */}
      {tags.length > 1 && (
        <div
          role="group"
          aria-label={labels.filterLabel}
          className="mt-10 flex flex-wrap gap-2"
        >
          {filters.map((option) => {
            const active = option.value === filter;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.value)}
                className={`min-h-11 rounded-full border-2 px-5 text-sm font-semibold transition-[background-color,border-color,color,scale] duration-180 ease-out-soft active:scale-[0.96] ${
                  active
                    ? "border-foreground bg-(--tone) text-foreground"
                    : "border-foreground/20 bg-background text-muted hover:border-foreground hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="mt-8 text-muted">{labels.empty}</p>
      ) : (
        <ul className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => {
            // The corner arrow opens the demo when there is one, else the code.
            const hasDemo = !isPlaceholder(project.demoUrl);
            const cornerHref = hasDemo ? project.demoUrl : project.githubUrl;
            const cornerLabel = `${hasDemo ? labels.demo : labels.code}: ${project.name} (${site.labels.newTab})`;
            return (
              <Card
                key={project.name}
                variant="notched"
                className="flex flex-col"
              >
                <NotchCorner href={cornerHref} label={cornerLabel} />
                <p className="self-start rounded-full border-2 border-foreground bg-(--tone) px-2.5 py-0.5 text-xs font-semibold">
                  {labels.tags[project.tag]}
                </p>
                <h3 className="mt-4 text-xl font-bold tracking-tight">
                  {project.name}
                </h3>
                <p className="mt-2 text-muted">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-card px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                {(project.githubUrl || project.demoUrl || project.videoUrl) && (
                  <div className="mt-auto flex flex-wrap gap-x-5 pt-6 text-sm">
                    {project.githubUrl && (
                      <TextLink href={project.githubUrl}>
                        {labels.code}
                      </TextLink>
                    )}
                    {project.demoUrl && (
                      <TextLink href={project.demoUrl}>{labels.demo}</TextLink>
                    )}
                    {project.videoUrl && (
                      <TextLink href={project.videoUrl}>{labels.video}</TextLink>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </ul>
      )}
    </>
  );
}
