import { beyondCodingGroups } from "@/content/beyond-coding";

export function BeyondCoding() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Beyond Coding</h2>
      <div className="mt-6 divide-y border-y">
        {beyondCodingGroups.map(({ heading, text }) => (
          <div key={heading} className="grid gap-1 py-4 lg:grid-cols-[12rem_1fr]">
            <h3 className="font-medium">{heading}</h3>
            <p className="text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
