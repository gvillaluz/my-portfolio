import { homeSections } from "@/components/home-sections";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteNav() {
  return (
    <nav aria-label="Primary" className="grid grid-cols-[1fr_auto] items-center gap-3 border-b py-5 sm:flex sm:gap-6">
      <a aria-label="Home" href="/" className="flex h-11 shrink-0 items-center">
        <svg aria-hidden viewBox="0 0 56 32" className="w-12 fill-current">
          <path d="M0 0h8v13L20 0h10L15 16l15 16H19L8 19v13H0z" />
          <path d="M56 0l-7 7H36l-2 2 22 12v3l-8 8H32l-7-7h20L23 13v-3L33 0z" />
        </svg>
      </a>
      <div className="col-span-2 row-start-2 flex flex-wrap gap-x-6 font-mono text-sm sm:ml-auto sm:justify-end">
        {homeSections.map(({ id, label }) => (
          <a
            key={id}
            href={`/#${id}`}
            className="py-3 no-underline hover:underline"
          >
            {label}
          </a>
        ))}
      </div>
      <ThemeSwitcher />
    </nav>
  );
}
