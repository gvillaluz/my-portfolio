import {
  trainingIndex as info,
  metadataFor,
  StructuredData,
} from "@/lib/discovery";
import { SiteNav } from "@/components/site-nav";
import { Training } from "@/components/credentials";
export const metadata = metadataFor(info);
export default function Index() {
  return (
    <>
      <SiteNav section="certifications" />
      <main className="site-content pt-6 pb-16 sm:pt-10">
        <StructuredData page={info} />
        <a href="/#certifications" className="inline-flex min-h-11 items-center font-mono text-sm">
          ← Back home
        </a>
        <h1 className="mt-5 mb-8 text-4xl font-medium tracking-[-0.05em] sm:text-6xl">
          {info.heading}
        </h1>
        <Training all />
      </main>
    </>
  );
}
