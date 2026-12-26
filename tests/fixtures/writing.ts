import type { Writing } from "@/content/writing";
import ScrollPosition from "./scroll-position.mdx";
import KeyboardShortcut from "./keyboard-shortcut.mdx";

export const examples: Writing[] = [
  {
    published: true,
    title: "Testing scroll position",
    type: "Technical article",
    date: "2026-01-12",
    summary: "How to measure a long page.",
    slug: "scroll-position",
    Body: ScrollPosition,
  },
  {
    published: true,
    title: "A keyboard shortcut",
    type: "Learning note",
    date: "2026-01-10",
    summary: "Moving to the end of a page.",
    slug: "keyboard-shortcut",
    Body: KeyboardShortcut,
  },
];

export const draft = {
  ...examples[1],
  slug: "unfinished",
  title: "Private draft",
  published: false,
};
