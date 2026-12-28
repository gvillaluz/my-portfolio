import { StudyVisual } from "@/components/study-visual";
import { studies } from "@/content/studies";
import { projectPage, metadataFor, StructuredData } from "@/lib/discovery";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { NavTools } from "@/components/nav-tools";
import { publishedWriteups } from "@/content/writeups";
import { profile } from "@/content/profile";

export function generateStaticParams() {
  return publishedWriteups.map(({ project }) => ({ id: project.id }));
}

async function getWriteup({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const writeup = publishedWriteups.find(({ project }) => project.id === id);
  if (!writeup) notFound();
  return writeup;
}

export async function generateMetadata(props: PageProps<"/projects/[id]">) {
  const { project } = await getWriteup(props);
  return metadataFor(projectPage(project));
}

export default async function ProjectPage(props: PageProps<"/projects/[id]">) {
  const { project, Body } = await getWriteup(props);
  const study = studies[project.id];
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
        <NavTools />
      </nav>
      <article className="pt-12 sm:pt-20">
        <header className="mb-9">
          <p className="font-mono text-sm text-muted-foreground">
            {profile.name} / Projects
          </p>
          <h1 className="mt-5 mb-2 text-4xl font-medium tracking-[-0.05em] text-balance sm:text-6xl">
            {project.title}
          </h1>
          <p className="mb-5 text-xl font-medium tracking-tight">
            {project.subtitle}
          </p>
          <p className="font-mono text-sm leading-6">
            {project.technologies.join(" · ")}
          </p>
          <p className="my-5 text-muted-foreground">
            {study.role} · {study.status}
          </p>
          <StudyVisual id={project.id} />
          <p className="mt-8 text-lg leading-8">{study.story}</p>
        </header>
        <div className="space-y-5 text-lg leading-8 text-pretty">
          <Body />
        </div>
        {study.flow && (
          <details className="my-7 border-y py-5">
            <summary className="cursor-pointer font-medium">
              Technical details
            </summary>
            <p className="mt-4">{study.flow.join(" → ")}</p>
            <p className="mt-3 text-muted-foreground">
              {project.technologies.join(" · ")}
            </p>
          </details>
        )}
        {study.demo && <a href={study.demo}>Live demo ↗</a>}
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
