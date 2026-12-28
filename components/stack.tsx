import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { publishedWriteups } from "@/content/writeups";
import { portfolioTools, stack, type Tool } from "@/content/stack";
import { projectPath } from "@/lib/paths";
import { GitHubActivity } from "./github-activity";
import { StackBadges } from "./stack-badges";

function examplesFor(tool: Tool) {
  const examples = projects
    .filter(
      (project) =>
        tool === "Git" ||
        tool === "GitHub" ||
        project.technologies.includes(tool),
    )
    .map((project) => {
      const published = publishedWriteups.some(
        (item) => item.project.id === project.id,
      );
      return {
        title: project.title,
        subtitle: project.subtitle,
        href: published ? projectPath(project.id) : project.source,
      };
    });
  if (portfolioTools.includes(tool)) {
    examples.push({
      title: "This portfolio",
      subtitle: "Personal developer website",
      href: "https://github.com/gvillaluz/my-portfolio",
    });
  }
  return examples;
}

export function Stack() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Technology stack</h2>
      <p className="mt-2 text-muted-foreground">
        Select a tool marked with a plus to see where I’ve used it.
      </p>
      <StackBadges
        groups={Object.entries(stack).map(([category, tools]) => ({
          category,
          items: tools.map((tool) => ({ tool, examples: examplesFor(tool) })),
        }))}
      />
      <GitHubActivity handle={new URL(profile.github).pathname.slice(1)} />
    </>
  );
}
