import { profile } from "@/content/profile";
import { GitHubActivity } from "./github-activity";
import { stack } from "@/content/stack";

export function Stack() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Technology stack</h2>
      <p className="mt-2 text-muted-foreground">
        Languages and tools used across my web and mobile projects.
      </p>
      <div className="mt-6 divide-y border-y">
        {Object.entries(stack).map(([category, tools]) => {
          const id = "stack-" + category.toLowerCase().replaceAll(" ", "-");
          return (
            <div
              key={category}
              className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]"
            >
              <h3 id={id} className="font-medium">
                {category}
              </h3>
              <ul
                aria-labelledby={id}
                className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground"
              >
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <GitHubActivity handle={new URL(profile.github).pathname.slice(1)} />
    </>
  );
}
