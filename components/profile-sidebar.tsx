import { ContactLink } from "./contact";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/button";

export function ProfileSidebar() {
  return (
    <header className="md:sticky md:top-12">
      <h1 className="text-[2rem] leading-tight font-semibold tracking-[-0.055em]">
        {profile.name}
      </h1>
      <p className="mt-1 font-mono text-sm tracking-tight text-muted-foreground">
        {profile.role}
      </p>
      <ContactLink>Let’s Talk</ContactLink>{" "}
      <Button asChild className="mt-6">
        <a href={profile.github}>
          GitHub <ArrowUpRight aria-hidden size={17} />
        </a>
      </Button>
    </header>
  );
}
