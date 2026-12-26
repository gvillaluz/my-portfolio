import { writingPage, metadataFor, StructuredData } from "@/lib/discovery";
import { notFound } from "next/navigation";
import { ReadingProgress } from "@/components/reading-progress";
import { SiteNav } from "@/components/site-nav";
import { WritingDetails } from "@/components/writing";
import { publishedWriting } from "@/content/writing";

type Props = { params: Promise<{ slug: string }> };

async function getPiece({ params }: Props) {
  const { slug } = await params;
  return publishedWriting.find((piece) => piece.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return publishedWriting.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props) {
  const piece = await getPiece(props);
  return metadataFor(writingPage(piece));
}

export default async function WritingPage(props: Props) {
  const piece = await getPiece(props);
  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
      <StructuredData page={writingPage(piece)} />
      <SiteNav />
      <main className="mx-auto max-w-2xl py-12 wrap-anywhere md:py-20">
        <ReadingProgress />
        <article>
          <WritingDetails piece={piece} />
          <h1 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
            {piece.title}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">{piece.summary}</p>
          <div className="mt-8 space-y-5 border-t pt-8 text-lg leading-relaxed">
            <piece.Body />
          </div>
        </article>
      </main>
    </div>
  );
}
