import { ContactLink } from "./contact";
import { services } from "@/content/services";

export function Services() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Services</h2>
      <ul className="mt-5 mb-6 divide-y border-y">
        {services.map(({ title, description }) => (
          <li key={title} className="grid gap-1 py-4 lg:grid-cols-[2fr_3fr] lg:gap-6">
            <h3 className="font-medium">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
      <ContactLink>Discuss a Project</ContactLink>
    </>
  );
}
