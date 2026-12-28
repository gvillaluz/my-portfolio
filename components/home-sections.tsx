import { Portrait } from "./portrait";
import { LocalTime } from "./local-time";
import { BeyondCoding } from "./beyond-coding";
import { beyondCodingGroups } from "@/content/beyond-coding";
import { publishedWriting } from "@/content/writing";
import { WritingList } from "./writing";
import { historySections } from "./history";
import { Button } from "./ui/button";
import { Engraving } from "./engraving";
import { FeaturedProjects } from "./featured-projects";
import { Stack } from "./stack";
import { Services } from "./services";
import { Contact } from "./contact";
import { email } from "@/content/contact";
import type { ComponentType } from "react";
import { profile } from "@/content/profile";
import { publishedWriteups } from "@/content/writeups";

export function Projects({ indexTitle }: { indexTitle?: string } = {}) {
  const writeupIds = publishedWriteups.map(({ project }) => project.id);
  return (
    <>
      <FeaturedProjects writeupIds={writeupIds} indexTitle={indexTitle} />
      {!indexTitle && (
        <a href="/projects" className="mt-6 inline-block">
          View all projects →
        </a>
      )}
    </>
  );
}

function About() {
  return (
    <header className="pt-6 text-center sm:pt-12">
      {profile.portrait && (
        <div className="relative grid place-items-center">
          <Engraving />
          <Portrait src={profile.portrait} name={profile.name} />
        </div>
      )}
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
        {profile.name}
      </h1>
      <p className="mt-1 font-mono text-sm text-muted-foreground">
        {profile.role}
      </p>
      {profile.availability && (
        <p className="availability mt-2 text-sm">{profile.availability}</p>
      )}
      <h2 className="mx-auto mt-5 sm:mt-7 max-w-[54rem] text-[clamp(1.9rem,5vw,3.65rem)] leading-[1.05] font-medium tracking-[-0.055em] text-balance">
        {profile.introduction}
      </h2>
      <p className="mx-auto mt-3 mb-5 max-w-2xl text-sm leading-relaxed text-balance text-muted-foreground sm:mt-4 sm:mb-6 sm:text-base">
        {profile.supportingText}
      </p>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        <Button asChild className="max-sm:w-full">
          <a href="#projects">View Projects ↓</a>
        </Button>
        {profile.resume && (
          <Button asChild variant="outline" className="px-3 sm:px-5">
            <a href={profile.resume} download="Kian Gabriel V. Salaysay.pdf">
              Download Résumé
            </a>
          </Button>
        )}
        {email && (
          <Button asChild variant="outline" className="px-3 sm:px-5">
            <a href="#contact">Get in Touch</a>
          </Button>
        )}
      </div>
      <a
        href="#services"
        className="mt-1 inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium sm:hidden"
      >
        Explore Services <span aria-hidden>↓</span>
      </a>
      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm sm:mt-5">
        {(profile.location || profile.timeZone) && (
          <span className="flex flex-wrap justify-center gap-x-2 text-muted-foreground max-sm:w-full">
            {profile.location && <span>{profile.location}</span>}
            {profile.timeZone && <LocalTime timeZone={profile.timeZone} />}
          </span>
        )}
        <a href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
        {profile.linkedin && <a href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>}
        {profile.resume && <a href={profile.resume}>View Résumé</a>}
      </div>
      <details className="mx-auto mt-4 max-w-2xl">
        <summary className="mx-auto w-fit cursor-pointer text-sm font-medium">
          More about me
        </summary>
        <div className="mt-4 text-left space-y-4 text-pretty leading-7 text-muted-foreground">
          <p>
            I wrote my first HTML in senior high school on the ICT track. Seeing
            a page I’d made appear in the browser made me want to build more.
            Today I work across the stack, from the screen a market inspector
            uses to the database that keeps each ticket on file.
          </p>
          <p>
            I start with a specification, break it into tickets and use AI tools
            to explore designs, write code and test changes. I review the
            results and make the engineering decisions.
          </p>
        </div>
      </details>
    </header>
  );
}

type HomeSection = { id: string; label: string; Content: ComponentType };

// Add a section only when its published data is available.
export const homeSections: HomeSection[] = [
  { id: "about", label: "About", Content: About },
  { id: "projects", label: "Projects", Content: Projects },
  { id: "stack", label: "Stack", Content: Stack },
  { id: "services", label: "Services", Content: Services },
  ...historySections,
  ...(beyondCodingGroups.length
    ? [{ id: "beyond-coding", label: "Beyond Coding", Content: BeyondCoding }]
    : []),
  ...(publishedWriting.length
    ? [{ id: "writing", label: "Writing", Content: WritingList }]
    : []),
  ...(email ? [{ id: "contact", label: "Contact", Content: Contact }] : []),
];
