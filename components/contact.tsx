import { email } from "@/content/contact";
import { CopyEmail } from "./copy-email";
import { Button } from "./ui/button";

export function ContactLink({ children }: { children: string }) {
  if (!email) return null;
  return (
    <Button asChild className="mt-6">
      <a href="#contact">{children}</a>
    </Button>
  );
}

export function Contact() {
  if (!email) return null;
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Contact</h2>
      <p className="mt-4 text-muted-foreground">
        For a custom quote, email me what you need, who will use it and your
        target launch date.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a className="select-all wrap-anywhere" href={`mailto:${email}`}>
          {email}
        </a>
        <CopyEmail email={email} />
      </div>
    </>
  );
}
