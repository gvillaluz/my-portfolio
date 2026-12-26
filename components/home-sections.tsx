import { BeyondCoding } from "./beyond-coding";
import { beyondCodingGroups } from "@/content/beyond-coding";
import { publishedWriting } from "@/content/writing";
import { WritingList } from "./writing";
import { historySections } from "./history";
import { Engraving } from "./engraving";
import { FeaturedProjects } from "./featured-projects";
import { Stack } from "./stack";
import { Services } from "./services";
import { Contact } from "./contact";
import { email } from "@/content/contact";
import type { ComponentType } from "react";
import { profile } from "@/content/profile";
import { publishedWriteups } from "@/content/writeups";

function Projects() {
  const writeupIds = publishedWriteups.map(({ project }) => project.id);
  return <FeaturedProjects writeupIds={writeupIds} />;
}

function About() {
  return (
    <>
      <h2 className="text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.06em] text-balance">
        {profile.introduction}
      </h2>
      <p className="mt-6 max-w-lg text-lg text-pretty leading-relaxed tracking-tight text-muted-foreground">
        My work spans market ticketing, flood monitoring and student enrollment.
        {profile.source && (
          <>
            {" "}
            You can explore the{" "}
            <a
              className="text-foreground"
              href={profile.source}
            >
              Enrollment System source code
            </a>
            .
          </>
        )}
      </p>
      {profile.resume && (
        <a
          className="mt-4 inline-block text-sm"
          href={profile.resume}
          download="Kian Gabriel V. Salaysay.pdf"
        >
          Download Résumé
        </a>
      )}
      <Engraving />
    </>
  );
}

type HomeSection = { id: string; label: string; Content: ComponentType };

// Add a section only when its published data is available.
export const homeSections: HomeSection[] = [
  { id: "about", label: "About", Content: About },
  { id: "projects", label: "Projects", Content: Projects },
  ...historySections,
  ...(beyondCodingGroups.length
    ? [{ id: "beyond-coding", label: "Beyond Coding", Content: BeyondCoding }]
    : []),
  { id: "stack", label: "Stack", Content: Stack },
  { id: "services", label: "Services", Content: Services },
  ...(publishedWriting.length
    ? [{ id: "writing", label: "Writing", Content: WritingList }]
    : []),
  ...(email ? [{ id: "contact", label: "Contact", Content: Contact }] : []),
];
