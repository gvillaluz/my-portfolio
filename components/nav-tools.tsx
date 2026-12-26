import { homeSections } from "./home-sections";
import { ThemeSwitcher } from "./theme-switcher";
import { publishedWriting } from "@/content/writing";
import { projects } from "@/content/projects";
import { publishedWriteups } from "@/content/writeups";
import { SearchDialog } from "./search-dialog";

export function NavTools() {
  const items = [
    { title: "Home", href: "/", kind: "Page" },
    ...homeSections.map(({ id, label }) => ({
      title: label,
      href: "/#" + id,
      kind: "Section",
    })),
    ...projects
      .filter(({ id }) => publishedWriteups.has(id))
      .map(({ id, title, description, technologies }) => ({
        title,
        href: `/projects/${id}`,
        kind: "Project write-up",
        keywords: [description, ...technologies].join(" "),
      })),
    ...publishedWriting.map(({ slug, title, type, summary }) => ({
      title,
      href: "/writing/" + slug,
      kind: type,
      keywords: summary,
    })),
  ];

  return (
    <div className="flex shrink-0 items-center gap-2">
      <SearchDialog items={items} />
      <ThemeSwitcher />
    </div>
  );
}
