import { Basketball, Compass, Gamepad2, Monitor, Plus } from "lucide-react";
import { beyondCodingGroups } from "@/content/beyond-coding";

const icons = {
  gaming: Gamepad2,
  basketball: Basketball,
  technology: Compass,
  setup: Monitor,
};

export function BeyondCoding() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Beyond Coding</h2>
      <div className="mt-6 grid items-start gap-4 md:grid-cols-3">
        {beyondCodingGroups.map(({ heading, icon, text, detail }) => {
          const Icon = icons[icon];
          const body = (
            <>
              <span className="mb-5 flex items-center justify-between">
                <Icon
                  aria-hidden
                  size={28}
                  strokeWidth={1.6}
                  className="motion-safe:transition-transform motion-safe:group-hover:-rotate-12 motion-safe:group-focus-within:-rotate-12 motion-safe:group-open:-rotate-12"
                />
                {detail && (
                  <Plus
                    aria-hidden
                    size={18}
                    className="text-muted-foreground group-open:rotate-45 motion-safe:transition-transform"
                  />
                )}
              </span>
              <h3 className="text-lg font-medium tracking-tight">{heading}</h3>
              <span className="mt-2 block text-pretty leading-relaxed text-muted-foreground">
                {text}
              </span>
            </>
          );
          return detail ? (
            <details
              key={heading}
              className="group rounded-2xl border hover:bg-muted focus-within:bg-muted open:border-foreground/40 motion-safe:transition motion-safe:hover:-translate-y-1"
            >
              <summary className="cursor-pointer list-none rounded-2xl p-5 [&::-webkit-details-marker]:hidden">
                {body}
              </summary>
              <p className="mx-5 border-t py-4 text-pretty leading-relaxed">
                {detail}
              </p>
            </details>
          ) : (
            <div key={heading} className="rounded-2xl border p-5">
              {body}
            </div>
          );
        })}
      </div>
    </>
  );
}
