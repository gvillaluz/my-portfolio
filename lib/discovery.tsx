import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { projectPath, writingPath } from "./paths";
import type { Project } from "@/content/projects";
import { publishedWriting, type Writing } from "@/content/writing";
import { publishedWriteups } from "@/content/writeups";
import { origin } from "./origin";

export const home = {
  path: "/",
  heading: profile.name,
  title: `${profile.name} — ${profile.role}`,
  description: profile.introduction,
  label: profile.role,
  type: "ProfilePage",
};

export function projectPage(project: Project) {
  return {
    path: projectPath(project.id),
    heading: project.title,
    title: `${project.title} — ${profile.name}`,
    description: project.description,
    label: "Project write-up",
    type: "Article",
  };
}

export function writingPage(piece: Writing) {
  return {
    path: writingPath(piece.slug),
    heading: piece.title,
    title: piece.title,
    description: piece.summary,
    label: piece.type,
    type: piece.type === "Technical article" ? "TechArticle" : "BlogPosting",
    date: piece.date,
  };
}

export function collection(path: string, heading: string, description: string) {
  return {
    path,
    heading,
    description,
    title: heading + " — " + profile.name,
    label: "Portfolio",
    type: "CollectionPage",
  };
}
export const projectIndex = collection(
  "/projects",
  "All projects",
  "Explore Kian’s web, mobile and desktop projects.",
);
export const trainingIndex = collection(
  "/certifications",
  "Certifications & training",
  "Courses, badges and seminars in development and cybersecurity.",
);

export const publicPages = [
  projectIndex,
  trainingIndex,
  home,
  ...publishedWriteups.map(({ project }) => projectPage(project)),
  ...publishedWriting.map(writingPage),
];

type PageInfo = typeof home & { date?: string };

export function imageName(page: PageInfo) {
  return (page.path.slice(1).replace("/", "-") || "home") + ".png";
}

function imageUrl(page: PageInfo) {
  return `${origin}/share/${imageName(page)}`;
}

export function metadataFor(page: PageInfo): Metadata {
  const { title, description, path, date } = page;
  const url = origin + path;
  const image = { url: imageUrl(page), width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: profile.name,
      images: [image],
      ...(path === "/" || page.type === "CollectionPage"
        ? { type: "website" }
        : {
            type: "article",
            authors: [profile.name],
            publishedTime: date,
          }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function StructuredData({ page }: { page: PageInfo }) {
  const person = {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: origin + "/",
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
  };
  const data = {
    "@context": "https://schema.org",
    "@type": page.type,
    url: origin + page.path,
    description: page.description,
    image: imageUrl(page),
    ...(page.path === "/"
      ? { name: page.title, mainEntity: person }
      : {
          headline: page.heading,
          author: person,
          datePublished: page.date,
        }),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
