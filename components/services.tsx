import {
  PanelsTopLeft,
  LayoutDashboard,
  Smartphone,
  Cable,
  BriefcaseBusiness,
  Plus,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { ContactLink, inquiryUrl } from "./contact";
import { Button } from "./ui/button";
import { email } from "@/content/contact";
import { projectSteps, services } from "@/content/services";
import { publishedWriteups } from "@/content/writeups";
import { projectPath } from "@/lib/paths";

const relatedWork = new Map([
  [
    "portfolio",
    {
      title: "This portfolio",
      href: "https://github.com/gvillaluz/my-portfolio",
    },
  ] as const,
  ...publishedWriteups.map(
    ({ project }) =>
      [
        project.id,
        { title: project.title, href: projectPath(project.id) },
      ] as const,
  ),
]);

const icons = [
  PanelsTopLeft,
  LayoutDashboard,
  Smartphone,
  Cable,
  BriefcaseBusiness,
];

export function Services() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Services</h2>
      <ul className="my-6 divide-y border-y">
        {services.map(({ title, description, example, projects }, index) => {
          const Icon = icons[index];
          return (
            <li
              key={title}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 sm:gap-5"
            >
              <details className="group">
                <summary className="grid min-h-16 cursor-pointer grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 py-4 md:grid-cols-[36%_1fr_auto] md:py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="flex items-start gap-2 text-lg font-medium tracking-tight">
                    <Icon aria-hidden size={20} className="mt-1 shrink-0" />
                    {title}
                  </h3>
                  <span className="col-span-2 row-start-2 leading-relaxed text-pretty text-muted-foreground md:col-span-1 md:row-start-auto">
                    {description}
                  </span>
                  <Plus
                    size={17}
                    aria-hidden
                    className="group-open:rotate-45 motion-safe:transition-transform"
                  />
                </summary>
                <p className="max-w-prose leading-relaxed text-pretty">
                  {example}
                </p>
                <ul className="mt-2 mb-3">
                  {projects.map((id) => {
                    const work = relatedWork.get(id);
                    return (
                      work && (
                        <li key={id}>
                          <a
                            href={work.href}
                            className="inline-flex min-h-11 items-center gap-1 text-sm"
                          >
                            {work.title}{" "}
                            {id === "portfolio" ? "source" : "case study"}
                            <ArrowUpRight
                              aria-hidden
                              size={15}
                              className="shrink-0"
                            />
                          </a>
                        </li>
                      )
                    );
                  })}
                </ul>
              </details>
              {email && (
                <Button
                  asChild
                  variant="outline"
                  className="mt-2.5 size-11 px-0 sm:w-auto sm:px-4 md:mt-4"
                >
                  <a
                    title={`Inquire by email about ${title}`}
                    href={inquiryUrl(email, title)}
                    data-event="Project inquiry"
                    aria-label={`Inquire by email about ${title}`}
                  >
                    <Mail aria-hidden size={16} />
                    <span className="hidden sm:inline">Inquire by email</span>
                  </a>
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mb-5 text-muted-foreground">
        I can also add features such as forecasting, text classification or a
        chat assistant.
      </p>
      <div className="border-t pt-6">
        <h3 className="text-xl font-medium tracking-tight">How I work</h3>
        <ol className="mt-4 mb-6 grid gap-5 md:grid-cols-3 md:gap-8">
          {projectSteps.map(({ title, description }, index) => (
            <li key={title} className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-1">
              <span aria-hidden className="font-mono text-sm text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4 className="font-medium tracking-tight">{title}</h4>
              <p className="col-start-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ol>
        <ContactLink>Discuss a Project</ContactLink>
      </div>
    </>
  );
}
