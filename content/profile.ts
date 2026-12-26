import { testContent } from "./build";

type Profile = {
  name: string;
  role: string;
  introduction: string;
  source?: string;
  github: `https://github.com/${string}`;
  linkedin?: `https://www.linkedin.com/in/${string}`;
  portrait?: string;
  location?: string;
  timeZone?: string;
  availability?: string;
  resume?: `/${string}.pdf`;
};

export const profile: Profile = {
  name: "Kian Salaysay",
  role: "Full-Stack Developer",
  introduction: "I build web and mobile applications.",
  source:
    testContent === "partial"
      ? undefined
      : "https://github.com/gvillaluz/enrollment-system",
  github: "https://github.com/gvillaluz",
  ...(testContent === "full" && {
    linkedin: "https://www.linkedin.com/in/profile-fixture/" as const,
    portrait: "/_next/static/profile/portrait.svg",
    resume: "/_next/static/profile/resume.pdf" as const,
    location: "Manila, Philippines",
    timeZone: "Asia/Manila",
    availability: "Open to work & freelance opportunities",
  }),
};
