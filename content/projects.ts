export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  source: string;
};

export const projects: Project[] = [
  {
    id: "marikina-market-ticketing",
    title: "Marikina Market Ticketing",
    subtitle: "Violation Tracking & Penalty Management",
    description:
      "A web and mobile platform developed for the Marikina City Public Market Office, combining digital violation ticketing, penalty management, and AI-assisted classification.",
    technologies: [
      "React",
      "TypeScript",
      "Flutter",
      "Dart",
      "C#",
      "ASP.NET Core",
      "PostgreSQL",
    ],
    source: "https://github.com/gvillaluz/marikina-market-ticketing",
  },
  {
    id: "flood-monitoring",
    title: "LigtasCheckAI",
    subtitle: "Flood Monitoring & Prediction",
    description:
      "An AI-powered mobile application that monitors Marikina River levels, forecasts water levels an hour ahead, and provides access to evacuation centers and emergency contacts.",
    technologies: [
      "React Native",
      "Expo",
      "TensorFlow",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLAlchemy",
    ],
    source: "https://github.com/gvillaluz/flood-monitoring-app",
  },
  {
    id: "agri-agent",
    title: "PoultryPilot",
    subtitle: "Flock Management & Price Forecasting",
    description:
      "An AI-powered mobile application that helps poultry farmers track flock growth, compare feed costs, and anticipate market changes with 14-day price forecasts and an AI assistant.",
    technologies: [
      "Flutter",
      "Dart",
      "Dio",
      "flutter_bloc",
      "Gemini API",
      "Prophet",
      "Python",
      "FastAPI",
      "SQLAlchemy",
    ],
    source: "https://github.com/gvillaluz/agri_agent",
  },
  {
    id: "crimson",
    title: "Crimson",
    subtitle: "Movie & TV Streaming",
    description:
      "A responsive movie and TV web application featuring personalized recommendations, watch history, favorites, and seamless playback through embedded video players.",
    technologies: ["React", "JavaScript", "React Router", "Axios", "CSS"],
    source: "https://github.com/gvillaluz/crimson",
  },
  {
    id: "enrollment-system",
    title: "ACSHS Enrollment System",
    subtitle: "Student Registration & Class Assignment",
    description:
      "A desktop enrollment system developed for Antipolo City Senior High School, featuring student registration, document verification, and automated class section assignments across a local network.",
    technologies: ["Java", "JavaFX", "MySQL", "Maven"],
    source: "https://github.com/gvillaluz/enrollment-system",
  },
];
