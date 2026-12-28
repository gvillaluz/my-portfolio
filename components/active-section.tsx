"use client";
import { useEffect } from "react";
export function ActiveSection() {
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        'nav[aria-label="Primary"] a[href^="/#"]',
      ),
    );
    let current: HTMLAnchorElement | undefined;
    function mark() {
      const active =
        links
          .filter(
            (link) =>
              (document
                .getElementById(link.hash.slice(1))
                ?.getBoundingClientRect().top ?? Infinity) <
              innerHeight * 0.4,
          )
          .pop() ?? links[0];
      if (current === active) return;
      current?.removeAttribute("aria-current");
      active?.setAttribute("aria-current", "location");
      current = active;
    }
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, []);
  return null;
}
