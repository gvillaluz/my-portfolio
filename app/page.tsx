import { home, metadataFor, StructuredData } from "@/lib/discovery";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { homeSections } from "@/components/home-sections";
import { SiteNav } from "@/components/site-nav";

export const metadata = metadataFor(home);

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
      <StructuredData page={home} />
      <SiteNav />
      <main className="grid items-start gap-12 py-12 md:grid-cols-[14rem_minmax(0,1fr)] md:py-24 lg:gap-24">
        <ProfileSidebar />
        <div className="space-y-16">
          {homeSections.map(({ id, label, Content }) => (
            <section
              key={id}
              id={id}
              aria-label={label}
              tabIndex={-1}
              className="scroll-mt-10"
            >
              <Content />
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
