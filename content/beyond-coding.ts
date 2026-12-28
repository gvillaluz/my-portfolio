import { testContent } from "./build";

type Interest = {
  heading: string;
  icon: "gaming" | "basketball" | "technology" | "setup";
  text: string;
  detail?: string;
};

const published: Interest[] = [
  {
    heading: "Gaming",
    icon: "gaming",
    text: "I’m usually up for a game of League of Legends or Valorant.",
    detail: "I also play other shooters and like getting into a good RPG.",
  },
  {
    heading: "Basketball",
    icon: "basketball",
    text: "When I step away from the screen, I like to hit the court.",
    detail: "I’m part of a basketball club and play with the group.",
  },
  {
    heading: "Exploring Technology",
    icon: "technology",
    text: "I’m exploring game development, frontend design and AI agents.",
    detail:
      "I’m also learning about cloud infrastructure and system architecture, and studying networking and cybersecurity to better protect the apps I build.",
  },
];

const examples: Interest[] = [
  { heading: "Interests", icon: "gaming", text: "Photography" },
  { heading: "Development setup", icon: "setup", text: "VS Code on Linux" },
  { heading: "Current learning goals", icon: "technology", text: "Learn SQL" },
];

export const beyondCodingGroups =
  testContent === "full"
    ? examples
    : testContent === "partial"
      ? [examples[1]]
      : published;
