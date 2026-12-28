import { StudyVisual } from "@/components/study-visual";
import { studies } from "@/content/studies";
import { projectPage, metadataFor, StructuredData } from "@/lib/discovery";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { publishedWriteups } from "@/content/writeups";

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
    <>
      <SiteNav section="projects" />
      <main className="site-content pt-6 pb-20 sm:pt-10">
        <StructuredData page={projectPage(project)} />
        <article className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 xl:gap-20">
          <header className="lg:[@media(min-height:36rem)]:sticky lg:top-28">
            <a
              href="/#projects"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-sm"
            >
              <ArrowLeft aria-hidden size={16} /> Back to projects
            </a>
            <h1 className="mt-5 mb-2 text-4xl font-medium tracking-[-0.05em] text-balance sm:text-5xl xl:text-6xl">
              {project.title}
            </h1>
            <p className="mb-5 text-xl font-medium tracking-tight">
              {project.subtitle}
            </p>
            <p className="font-mono text-sm leading-6 text-balance">
              {project.technologies.join("\u00a0· ")}
            </p>
            <p className="mt-5 text-balance text-muted-foreground">
              {study.role} · {study.status}
            </p>
          </header>
          <div className="min-w-0">
            <StudyVisual id={project.id} detail />
            <p className="mt-8 text-lg leading-8">{study.story}</p>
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
                  {project.technologies.join("\u00a0· ")}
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
          </div>
        </article>
      </main>
    </>
  );
}
