"use client";

import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate } from "motion/mini";
import { Button } from "./ui/button";
import { Search, X } from "lucide-react";

type Destination = {
  title: string;
  href: string;
  kind: string;
  keywords?: string;
};

export function SearchDialog({ items }: { items: Destination[] }) {
  const input = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (input.current) input.current.focus({ preventScroll: true });
        else setOpen(true);
      }
    }
    document.addEventListener("keydown", shortcut);
    setReady(true);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <Button
        type="button"
        aria-label="Search portfolio"
        disabled={!ready}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        title="Search portfolio (Ctrl or ⌘ K)"
        variant="outline"
        className="min-w-11 cursor-pointer gap-2 rounded-full px-0 lg:px-4"
        onClick={() => setOpen(true)}
      >
        <Search size={18} aria-hidden />
        <span className="hidden font-mono text-sm lg:inline">Search</span>
      </Button>
      {open && <SearchModal items={items} input={input} onClose={() => setOpen(false)} />}
    </>
  );
}

function SearchModal({
  items,
  input,
  onClose,
}: {
  items: Destination[];
  input: RefObject<HTMLInputElement | null>;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const results = items.filter(({ title, kind, keywords = "" }) => {
    const text = `${title} ${kind} ${keywords}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    input.current?.focus({ preventScroll: true });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animate(element, { opacity: [0, 1] }, { duration: 0.12 });
    }
  }, [input]);

  function updateQuery(value: string) {
    setQuery(value);
    setActive(0);
  }

  useEffect(() => {
    if (dialog.current?.open) {
      document
        .getElementById(`result-${active}`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [active, query]);

  function navigate(href: string) {
    dialog.current?.close();
    window.location.assign(href);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Portfolio search"
      className="mx-auto mt-[10dvh] w-[min(36rem,92vw)] rounded-2xl border bg-background text-foreground shadow-xl backdrop:bg-black/50"
      onClose={onClose}
    >
      <div className="flex items-center gap-2 border-b p-2.5">
        <label className="flex min-w-0 flex-1 cursor-text items-center gap-3 rounded-lg px-3 focus-within:bg-muted focus-within:outline-2 focus-within:outline-muted-foreground">
          <Search size={18} aria-hidden />
          <input
            ref={input}
            role="combobox"
            aria-label="Search portfolio"
            aria-controls="results"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-activedescendant={
              results.length ? `result-${active}` : undefined
            }
            placeholder="Search portfolio"
            className="h-11 min-w-0 flex-1 placeholder:text-muted-foreground focus-visible:outline-none"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            onKeyDown={(event) => {
              if (!results.length || event.nativeEvent.isComposing) return;
              if (event.key === "Enter") navigate(results[active].href);
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const step = event.key === "ArrowDown" ? 1 : -1;
                const next = (active + step + results.length) % results.length;
                setActive(next);
              }
            }}
          />
        </label>
        <Button
          type="button"
          aria-label="Close search"
          variant="icon"
          className="cursor-pointer"
          onClick={() => dialog.current?.close()}
        >
          <X size={18} aria-hidden />
        </Button>
      </div>
      <ul
        role="listbox"
        aria-label="Results"
        id="results"
        className="max-h-[50dvh] overflow-y-auto overscroll-contain p-2 empty:p-0"
      >
        {results.map(({ href, title, kind }, index) => (
          <li
            key={href}
            role="option"
            id={`result-${index}`}
            aria-selected={active === index}
            className="flex min-h-12 cursor-pointer flex-wrap items-center justify-between gap-x-4 rounded-lg px-3 py-2 hover:underline aria-selected:bg-foreground aria-selected:text-background"
            onClick={() => navigate(href)}
          >
            <span className="wrap-anywhere font-medium">{title}</span>
            <span className="font-mono text-xs">{kind}</span>
          </li>
        ))}
      </ul>
      <p
        role="status"
        className={results.length ? "sr-only" : "px-6 pt-8 text-center"}
      >
        {results.length
          ? `${results.length} ${results.length === 1 ? "result" : "results"}`
          : "No results. Try a different title or technology."}
      </p>
      {!results.length && (
        <Button
          type="button"
          className="mx-auto mb-5 mt-3 flex cursor-pointer rounded-full"
          onClick={() => {
            updateQuery("");
            input.current?.focus();
          }}
        >
          Clear search
        </Button>
      )}
      <p className="hidden border-t px-5 py-3 font-mono text-xs text-muted-foreground sm:block">
        ↑ ↓ Move · Enter Open · Esc Close
      </p>
    </dialog>
  );
}
