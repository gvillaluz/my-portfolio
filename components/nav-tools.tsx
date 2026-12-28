import { homeSections } from "./home-sections";
import { ThemeSwitcher } from "./theme-switcher";
import { publishedWriting } from "@/content/writing";
import { projectPath, writingPath } from "@/lib/paths";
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
    ...publishedWriteups.map(
      ({ project: { id, title, subtitle, description, technologies } }) => ({
        title,
        href: projectPath(id),
        kind: "Project write-up",
        keywords: [subtitle, description, ...technologies].join(" "),
      }),
    ),
    ...publishedWriting.map(({ slug, title, type, summary }) => ({
      title,
      href: writingPath(slug),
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
