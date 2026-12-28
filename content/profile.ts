import { testContent } from "./build";

type Profile = {
  name: string;
  role: string;
  introduction: string;
  supportingText: string;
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
  introduction:
    "I build websites, mobile apps, and software that simplify everyday work.",
  supportingText:
    "From managing market violations to organizing school enrollment, I design and develop applications around how people actually work.",
  source:
    testContent === "partial"
      ? undefined
      : "https://github.com/gvillaluz/enrollment-system",
  github: "https://github.com/gvillaluz",
  ...(!testContent && {
    linkedin:
      "https://www.linkedin.com/in/kian-gabriel-salaysay-87b4b032a/" as const,
    portrait: "/kian.webp",
    resume: "/Kian-Salaysay.pdf" as const,
    location: "Marilao, Bulacan, Philippines",
    timeZone: "Asia/Manila",
    availability: "Open to opportunities",
  }),
  ...(testContent === "full" && {
    linkedin: "https://www.linkedin.com/in/profile-fixture/" as const,
    portrait: "/_next/static/profile/portrait.svg",
    resume: "/_next/static/profile/resume.pdf" as const,
    location: "Manila, Philippines",
    timeZone: "Asia/Manila",
    availability: "Open to work & freelance opportunities",
  }),
};
