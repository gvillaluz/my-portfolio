import { ContactLink } from "./contact";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { LocalTime } from "./local-time";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/button";

export function ProfileSidebar() {
  return (
    <header className="md:sticky md:top-12">
      {profile.portrait && (
        <Image
          src={profile.portrait}
          alt={profile.name}
          width={80}
          height={80}
          className="mb-4 size-20 rounded-full object-cover"
        />
      )}
      <h1 className="text-[2rem] leading-tight font-semibold tracking-[-0.055em]">
        {profile.name}
      </h1>
      <p className="mt-1 font-mono text-sm tracking-tight text-muted-foreground">
        {profile.role}
      </p>
      {profile.availability && (
        <p className="mt-5 text-sm font-medium">{profile.availability}</p>
      )}
      {(profile.location || profile.timeZone) && (
        <p className="mt-2 flex flex-wrap gap-x-2 text-sm text-muted-foreground">
          {profile.location && <span>{profile.location}</span>}
          {profile.timeZone && <LocalTime timeZone={profile.timeZone} />}
        </p>
      )}
      <ContactLink>Let’s Talk</ContactLink>{" "}
      {profile.resume && (
        <Button asChild className="mt-6 w-full">
          <a href={profile.resume}>View Résumé</a>
        </Button>
      )}
      <Button
        asChild
        variant={profile.resume ? "outline" : "default"}
        className={profile.resume ? "mt-2 w-full" : "mt-6"}
      >
        <a href={profile.github}>
          GitHub <ArrowUpRight aria-hidden size={17} />
        </a>
      </Button>
      {profile.linkedin && (
        <Button asChild variant="outline" className="mt-2 w-full">
          <a href={profile.linkedin}>
            LinkedIn <ArrowUpRight aria-hidden size={17} />
          </a>
        </Button>
      )}
    </header>
  );
}
