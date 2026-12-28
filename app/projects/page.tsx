import {
  projectIndex as info,
  metadataFor,
  StructuredData,
} from "@/lib/discovery";
import { SiteNav } from "@/components/site-nav";
import { Projects } from "@/components/home-sections";
export const metadata = metadataFor(info);
export default function Index() {
  return (
    <>
      <SiteNav section="projects" />
      <main className="site-content pt-6 pb-16 sm:pt-10">
        <StructuredData page={info} />
        <a href="/#projects" className="inline-flex min-h-11 items-center font-mono text-sm">
          ← Back home
        </a>
        <div className="mt-5">
          <Projects indexTitle={info.heading} />
        </div>
      </main>
    </>
  );
}
