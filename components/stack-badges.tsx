"use client";

import Image from "next/image";
import { ArrowUpRight, ChartSpline, Network, Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { marks, type Tool } from "@/content/stack";

type Badge = {
  tool: Tool;
  examples: { title: string; subtitle: string; href: string }[];
};

function Mark({ tool }: { tool: Tool }) {
  const Symbol =
    tool === "Dio" ? Network : tool === "Prophet" ? ChartSpline : null;
  return (
    <span
      aria-hidden
      className="grid size-6 shrink-0 place-items-center rounded-md bg-[light-dark(#fff,#d4d4d4)] text-blue-600 grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-200"
    >
      {Symbol ? (
        <Symbol size={18} />
      ) : (
        <Image
          className="brightness-75 contrast-115 group-hover:filter-none group-focus-visible:filter-none"
          unoptimized
          alt=""
          width={18}
          height={18}
          src={`/stack/${marks[tool] ?? tool.toLowerCase()}.png`}
        />
      )}
    </span>
  );
}

export function StackBadges({
  groups,
}: {
  groups: { category: string; items: Badge[] }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Badge>();
  return (
    <div className="mt-6 divide-y border-y">
      {groups.map(({ category, items }) => {
        const id = "stack-" + category.toLowerCase().replaceAll(" ", "-");
        return (
          <div
            key={category}
            className="grid gap-3 py-3 sm:py-4 sm:grid-cols-[12rem_1fr]"
          >
            <h3 id={id} className="font-medium sm:pt-2.5">
              {category}
            </h3>
            <ul aria-labelledby={id} className="flex flex-wrap gap-2">
              {items.map((item) => {
                const content = (
                  <>
                    <Mark tool={item.tool} />
                    {item.tool}
                  </>
                );
                const base =
                  "group flex min-h-11 items-center gap-2 rounded-xl border py-1.5 pl-2 pr-3 text-sm font-medium";
                return (
                  <li key={item.tool}>
                    {item.examples.length ? (
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        className={
                          base +
                          " cursor-pointer hover:border-foreground/40 hover:bg-muted focus-visible:bg-muted motion-safe:transition-colors"
                        }
                        onClick={() => {
                          setActive(item);
                          dialog.current?.showModal();
                        }}
                      >
                        {content}
                        <Plus
                          aria-hidden
                          size={13}
                          className="text-muted-foreground"
                        />
                      </button>
                    ) : (
                      <span className={base}>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      <dialog
        ref={dialog}
        aria-labelledby="stack-title"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[min(28rem,90vw)] rounded-2xl border bg-background p-5 text-foreground backdrop:bg-black/50"
      >
        <header className="flex items-center justify-between gap-2">
          <h3 id="stack-title" className="text-xl font-medium tracking-tight">
            Projects using {active?.tool}
          </h3>
          <button
            type="button"
            aria-label="Close projects"
            onClick={() => dialog.current?.close()}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-muted"
          >
            <X aria-hidden size={20} />
          </button>
        </header>
        <ul className="mt-2 divide-y border-t">
          {active?.examples.map(({ title, subtitle, href }) => (
            <li key={href}>
              <a
                href={href}
                className="flex items-center justify-between gap-4 py-4 no-underline hover:underline"
              >
                <span className="font-medium">
                  {title}
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">
                    {subtitle} ·{" "}
                    {href.startsWith("/") ? "Case study" : "Source"}
                  </span>
                </span>
                <ArrowUpRight aria-hidden className="shrink-0" size={18} />
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </div>
  );
}
