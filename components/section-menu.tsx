"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function SectionMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="order-last xl:order-none xl:ml-auto"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label="Section menu"
        aria-expanded={open}
        aria-controls="section-links"
        onClick={() => setOpen(!open)}
        className="grid size-11 cursor-pointer place-items-center rounded-full border hover:bg-muted motion-safe:transition-colors xl:hidden"
      >
        {open ? <X aria-hidden size={19} /> : <Menu aria-hidden size={19} />}
      </button>
      <div
        id="section-links"
        onClick={() => setOpen(false)}
        className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full max-h-[75dvh] grid-cols-2 gap-x-2 overflow-y-auto rounded-xl border bg-background px-4 py-2 text-sm shadow-lg xl:static xl:flex xl:gap-x-4 xl:overflow-visible xl:rounded-none xl:border-0 xl:bg-transparent xl:px-1.5 xl:py-1 xl:font-mono xl:text-xs xl:shadow-none`}
      >
        {children}
      </div>
    </div>
  );
}
