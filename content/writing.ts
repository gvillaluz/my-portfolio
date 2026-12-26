import type { MDXContent } from "mdx/types";
import { draft, examples } from "@/tests/fixtures/writing";
import { testContent } from "./build";

export type Writing = {
  published: boolean;
  title: string;
  type: "Technical article" | "Learning note";
  date: string;
  summary: string;
  slug: string;
  Body: MDXContent;
};

const entries: Writing[] = [];
const collection =
  testContent === "full" ? [...examples, draft] :
  testContent === "partial" ? [draft] :
  entries;

export const publishedWriting = collection.filter((piece) => piece.published);
