import { testContent } from "./build";

type Profile = {
  name: string;
  role: string;
  introduction: string;
  source?: string;
  github: `https://github.com/${string}`;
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
};
