import { projectPage, metadataFor, StructuredData } from "@/lib/discovery";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { projects } from "@/content/projects";
import { publishedWriteups } from "@/content/writeups";
import { profile } from "@/content/profile";

export function generateStaticParams() {
  return projects
    .filter(({ id }) => publishedWriteups.has(id))
    .map(({ id }) => ({ id }));
}

async function getWriteup({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  const Body = publishedWriteups.get(id);
  if (!project || !Body) notFound();
  return { project, Body };
}

export async function generateMetadata(props: PageProps<"/projects/[id]">) {
  const { project } = await getWriteup(props);
  return metadataFor(projectPage(project));
}

export default async function ProjectPage(props: PageProps<"/projects/[id]">) {
  const { project, Body } = await getWriteup(props);
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 sm:px-10">
      <StructuredData page={projectPage(project)} />
      <nav className="flex flex-wrap items-center justify-between gap-2 border-b py-5">
        <a
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-sm"
        >
          <ArrowLeft aria-hidden size={16} /> Back to projects
        </a>
        <ThemeSwitcher />
      </nav>
      <article className="pt-12 sm:pt-20">
        <header className="mb-9">
          <p className="font-mono text-sm text-muted-foreground">
            {profile.name} / Projects
          </p>
          <h1 className="my-5 text-4xl font-medium tracking-[-0.05em] text-balance sm:text-6xl">
            {project.title}
          </h1>
          <p className="font-mono text-sm leading-6">
            {project.technologies.join(" · ")}
          </p>
        </header>
        <div className="space-y-5 text-lg leading-8 text-pretty">
          <Body />
        </div>
        <footer className="mt-10 border-t pt-5">
          <a
            href={project.source}
            className="inline-flex min-h-11 items-center gap-2 font-mono text-sm"
          >
            View source on GitHub <ArrowUpRight aria-hidden size={16} />
          </a>
        </footer>
      </article>
    </main>
  );
}
