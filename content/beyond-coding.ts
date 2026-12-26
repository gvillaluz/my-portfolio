import { testContent } from "./build";

type Details = {
  interests?: string;
  setup?: string;
  goals?: string;
};

const published: Details = {};

const details: Details =
  testContent === "full"
    ? {
        interests: "Photography",
        setup: "VS Code on Linux",
        goals: "Learn SQL",
      }
    : testContent === "partial"
      ? { interests: "  ", setup: "VS Code on Linux" }
      : published;

export const beyondCodingGroups = [
  { heading: "Interests", text: details.interests },
  { heading: "Development setup", text: details.setup },
  { heading: "Current learning goals", text: details.goals },
].filter(({ text }) => text?.trim());
