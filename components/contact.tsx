import {
  ArrowUpRight,
  BriefcaseBusiness,
  Mail,
  MessageCircle,
} from "lucide-react";
import { email } from "@/content/contact";
import { profile } from "@/content/profile";
import { CopyEmail } from "./copy-email";
import { Button } from "./ui/button";

function emailDraft(address: string, subject: string, lines: string[]) {
  const body = ["Hi Kian,", "", ...lines].join("\r\n");
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function inquiryUrl(address: string, service?: string) {
  return emailDraft(
    address,
    service ? `Project Inquiry – ${service}` : "Project Inquiry",
    [
      "I’m interested in working with you on a project.",
      ...(service ? [`Service: ${service}`] : []),
      "",
      "Project overview: ",
      "Features needed: ",
      "Preferred timeline: ",
      "Estimated budget (optional): ",
      "",
      "Looking forward to hearing from you!",
    ],
  );
}

export function ContactLink({ children }: { children: string }) {
  if (!email) return null;
  return (
    <Button asChild>
      <a href="#contact">{children}</a>
    </Button>
  );
}

export function Contact() {
  if (!email) return null;
  const hiring = emailDraft(email, "Job Opportunity", [
    "I’d like to talk with you about a role on our team.",
    "",
    "Company: ",
    "Role: ",
    "Location or remote setup: ",
    "Job description or link: ",
    "Next steps: ",
  ]);
  const hello = emailDraft(email, "Hello from your portfolio", [
    "I came across your portfolio and wanted to get in touch about ",
  ]);

  return (
    <div className="border-t pt-9 text-center sm:pt-16">
      {profile.availability && (
        <p className="availability mb-4 text-sm">{profile.availability}</p>
      )}
      <h2 className="text-4xl font-medium tracking-[-0.055em] sm:text-6xl">
        Let’s work together
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
        Hiring for your team, planning a project or curious about something I
        built? I’d love to hear from you.
      </p>
      <div className="mx-auto mt-7 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
        <Button asChild>
          <a data-event="Project inquiry" href={inquiryUrl(email)}>
            <Mail aria-hidden size={17} /> Start a project inquiry
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={hiring}>
            <BriefcaseBusiness aria-hidden size={17} /> Discuss a role
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={hello}>
            <MessageCircle aria-hidden size={17} /> Say hello
          </a>
        </Button>
      </div>
      <p className="mx-auto mt-4 max-w-lg text-pretty text-sm text-muted-foreground">
        For a custom quote, tell me what you need, who will use it and when
        you’d like to launch.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a className="select-all wrap-anywhere" href={`mailto:${email}`}>
          {email}
        </a>
        <CopyEmail email={email} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm">
        {profile.location && (
          <span className="text-muted-foreground max-sm:w-full">
            {profile.location}
          </span>
        )}
        {profile.linkedin && (
          <a
            className="inline-flex min-h-11 items-center gap-1"
            href={profile.linkedin}
          >
            LinkedIn <ArrowUpRight aria-hidden size={15} />
          </a>
        )}
        <a
          className="inline-flex min-h-11 items-center gap-1"
          href={profile.github}
        >
          GitHub <ArrowUpRight aria-hidden size={15} />
        </a>
      </div>
    </div>
  );
}
