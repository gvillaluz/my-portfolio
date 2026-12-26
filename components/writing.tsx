import { writingPath } from "@/lib/paths";
import { publishedWriting, type Writing } from "@/content/writing";

export function WritingDetails({ piece }: { piece: Writing }) {
  return (
    <p className="flex flex-wrap gap-x-4 font-mono text-sm text-muted-foreground">
      <span>{piece.type}</span>
      <time dateTime={piece.date}>{piece.date}</time>
    </p>
  );
}

export function WritingList() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Writing</h2>
      <ul className="mt-6 divide-y border-y">
        {publishedWriting.map((piece) => (
          <li key={piece.slug} className="space-y-2 py-6">
            <WritingDetails piece={piece} />
            <h3 className="text-xl font-medium tracking-tight">
              <a href={writingPath(piece.slug)}>{piece.title}</a>
            </h3>
            <p className="text-muted-foreground">{piece.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
