"use client";

import { projectPath } from "@/lib/paths";
import { useRef, useState } from "react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";

const options = [
  ...new Set(projects.flatMap((project) => project.technologies)),
].sort();

export function FeaturedProjects({ writeupIds }: { writeupIds: string[] }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const matches = projects.filter((project) =>
    selected.every((technology) => project.technologies.includes(technology)),
  );

  return (
    <>
      <h2 className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
        Featured projects
      </h2>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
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
      <ol className="mt-6 divide-y border-y">
        {matches.map(
          ({ id, title, description, technologies, source }, index) => (
            <li key={id} id={id} className="scroll-mt-8 py-8 sm:flex sm:gap-6">
              <span
                aria-hidden
                className="font-mono text-sm text-muted-foreground sm:pt-2"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                    {writeupIds.includes(id) ? (
                      <a
                        href={projectPath(id)}
                        className="decoration-1 hover:text-muted-foreground"
                      >
                        {title}
                      </a>
                    ) : (
                      title
                    )}
                  </h3>
                  <a
                    href={source}
                    aria-label={`Source for ${title}`}
                    className="inline-flex min-h-11 items-center gap-1 font-mono text-sm hover:text-muted-foreground"
                  >
                    Source <ArrowUpRight aria-hidden size={16} />
                  </a>
                </div>
                <p className="mt-2 max-w-lg leading-relaxed text-pretty text-muted-foreground">
                  {description}
                </p>
                <p className="mt-4 font-mono text-sm leading-6">
                  {technologies.join(" · ")}
                </p>
              </div>
            </li>
          ),
        )}
      </ol>
    </>
  );
}
