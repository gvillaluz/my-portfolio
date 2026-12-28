import { home, metadataFor, StructuredData } from "@/lib/discovery";
import { homeSections } from "@/components/home-sections";
import { SiteNav } from "@/components/site-nav";

export const metadata = metadataFor(home);

export default function Home() {
  return (
    <div className="homepage">
      <StructuredData page={home} />
      <SiteNav />
      <main className="homepage-content space-y-10 sm:space-y-16 pb-16">
        {homeSections.map(({ id, label, Content }) => (
          <section
            key={id}
            id={id}
            aria-label={label}
            tabIndex={-1}
            className="scroll-mt-2 xl:scroll-mt-5"
          >
            <Content />
          </section>
        ))}
      </main>
    </div>
  );
}
