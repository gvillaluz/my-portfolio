"use client";

import { StudyVisual } from "./study-visual";
import { studies } from "@/content/studies";
import { projectPath } from "@/lib/paths";
import { useRef, useState } from "react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";

const options = [
  ...new Set(projects.flatMap((project) => project.technologies)),
].sort();

export function FeaturedProjects({
  writeupIds,
  indexTitle,
}: {
  writeupIds: string[];
  indexTitle?: string;
}) {
  const ProjectHeading = indexTitle ? "h2" : "h3";
  const trigger = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const matches = projects.filter((project) =>
    selected.every((technology) => project.technologies.includes(technology)),
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        {indexTitle ? (
          <h1 className="text-4xl font-medium tracking-[-0.05em] sm:text-6xl">
            {indexTitle}
          </h1>
        ) : (
          <h2 className="text-3xl font-medium tracking-[-0.05em] sm:text-5xl">
            Featured projects
          </h2>
        )}
        <Button
          ref={trigger}
          variant="outline"
          aria-expanded={expanded}
          aria-controls="technology-options"
          onClick={() => setExpanded(!expanded)}
        >
          <SlidersHorizontal aria-hidden size={16} />
          Filter by technology
        </Button>
      </div>
      <fieldset hidden={!expanded} id="technology-options" className="mt-5">
        <legend className="mb-3 text-sm text-muted-foreground">
          Show projects that use all selected technologies.
        </legend>
        <div className="flex flex-wrap gap-2">
          {options.map((technology) => {
            const active = selected.includes(technology);
            return (
              <Button
                key={technology}
                aria-pressed={active}
                variant={active ? "default" : "outline"}
                className="px-3 font-mono"
                onClick={() =>
                  setSelected(
                    active
                      ? selected.filter((item) => item !== technology)
                      : [...selected, technology],
                  )
                }
              >
                {technology}
              </Button>
            );
          })}
        </div>
      </fieldset>
      <p role="status" className="mt-4 text-sm text-muted-foreground">
        {selected.length > 0 &&
          (matches.length === 0
            ? `No projects match ${selected.join(" + ")}.`
            : `${matches.length} of ${projects.length} projects use ${selected.join(" + ")}.`)}
      </p>
      {selected.length > 0 && (
        <Button
          variant="outline"
          className="mt-3"
          onClick={() => {
            setSelected([]);
            setExpanded(false);
            trigger.current?.focus();
          }}
        >
          Clear filters
        </Button>
      )}
      <ol className="mt-4 grid gap-x-9 gap-y-7 border-y py-5 sm:mt-6 sm:gap-y-10 sm:py-8 md:grid-cols-2">
        {matches.map(
          (
            { id, title, subtitle, description, technologies, source },
            index,
          ) => {
            const flagship = id === "marikina-market-ticketing";
            const hasStudy = writeupIds.includes(id);
            return (
              <li
                key={id}
                id={id}
                className={
                  flagship
                    ? "study grid min-w-0 gap-3.5 sm:gap-5 border-b pb-8 md:col-span-2 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-9"
                    : "study flex min-w-0 flex-col gap-3.5 sm:gap-5"
                }
              >
                <StudyVisual id={id} />
                <div className="flex flex-1 flex-col">
                  <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-3">
                    <span
                      aria-hidden
                      className="font-mono text-sm text-muted-foreground"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ProjectHeading
                      className={
                        flagship
                          ? "text-2xl sm:text-3xl font-semibold tracking-[-0.045em] lg:text-4xl"
                          : "text-2xl font-semibold tracking-tight"
                      }
                    >
                      {hasStudy ? (
                        <a
                          href={projectPath(id)}
                          className="no-underline hover:underline"
                        >
                          {title}
                        </a>
                      ) : (
                        title
                      )}
                    </ProjectHeading>
                    <p className="col-start-2 mt-1 text-base font-medium tracking-tight">
                      {subtitle}
                    </p>
                    <p className="col-start-2 mt-1 text-sm text-muted-foreground">
                      {studies[id].role}
                    </p>
                  </div>
                  <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
                    {description}
                  </p>
                  <p className="mt-3 mb-2 font-mono text-sm leading-6 text-muted-foreground">
                    {technologies.join(" · ")}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 text-sm font-medium [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:gap-1">
                    {hasStudy && (
                      <a
                        href={projectPath(id)}
                        aria-label={`Case study for ${title}`}
                      >
                        Case study →
                      </a>
                    )}
                    <a href={source} aria-label={`Source for ${title}`}>
                      Source <ArrowUpRight aria-hidden size={15} />
                    </a>
                    {studies[id].demo && (
                      <a href={studies[id].demo}>Live demo ↗</a>
                    )}
                  </div>
                </div>
              </li>
            );
          },
        )}
      </ol>
    </>
  );
}
