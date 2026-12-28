import { SectionMenu } from "./section-menu";
import { ActiveSection } from "./active-section";
import { homeSections } from "@/components/home-sections";
import { NavTools } from "@/components/nav-tools";

export function SiteNav() {
  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur"
    >
      <div className="homepage-content relative flex items-center gap-1.5 py-2 xl:gap-4 xl:py-3">
        <a
          href="/"
          className="mr-auto flex h-11 xl:mr-0 shrink-0 items-center no-underline"
        >
          <span className="font-semibold tracking-tight max-[410px]:text-sm max-[360px]:text-xs">
            Kian Salaysay<span className="sr-only"> Home</span>
          </span>
        </a>
        <SectionMenu>
          {homeSections.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              className="py-3 no-underline hover:underline"
            >
              {label}
            </a>
          ))}
        </SectionMenu>
        <ActiveSection />
        <NavTools />
      </div>
    </nav>
  );
}
