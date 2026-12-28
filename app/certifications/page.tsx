import {
  trainingIndex as info,
  metadataFor,
  StructuredData,
} from "@/lib/discovery";
import { NavTools } from "@/components/nav-tools";
import { Training } from "@/components/credentials";
export const metadata = metadataFor(info);
export default function Index() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-6">
      <StructuredData page={info} />
      <nav className="flex flex-wrap items-center justify-between gap-2 border-b pb-5">
        <a href="/#certifications">← Back home</a>
        <NavTools />
      </nav>
      <h1 className="mt-12 mb-6 text-4xl font-semibold tracking-tight">
        {info.heading}
      </h1>
      <Training all />
    </main>
  );
}
