export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  source: string;
};

export const projects: Project[] = [
  {
    id: "marikina-market-ticketing",
    title: "Marikina Market Ticketing",
    description:
      "Market staff can record vendor violations and distinguish paid fines from completed service or donation obligations.",
    technologies: [
      "React",
      "TypeScript",
      "Flutter",
      "ASP.NET Core",
      "PostgreSQL",
    ],
    source: "https://github.com/gvillaluz/marikina-market-ticketing",
  },
  {
    id: "agri-agent",
    title: "Agri Agent",
    description:
      "Group broilers, layers and ducks into batches and track changes in weight in a separate log for each batch.",
    technologies: [
      "Flutter",
      "Dart",
      "Dio",
      "flutter_bloc",
      "Python",
      "FastAPI",
      "SQLAlchemy",
    ],
    source: "https://github.com/gvillaluz/agri_agent",
  },
  {
    id: "flood-monitoring",
    title: "Flood Monitoring",
    description:
      "Check local water levels, find evacuation centers and look up emergency contacts in one mobile app.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLAlchemy",
    ],
    source: "https://github.com/gvillaluz/flood-monitoring-app",
  },
  {
    id: "enrollment-system",
    title: "Enrollment System",
    description:
      "School staff can register Grade 11 and 12 students, check documents and assign students to sections in batches.",
    technologies: ["Java", "JavaFX", "MySQL", "Maven"],
    source: "https://github.com/gvillaluz/enrollment-system",
  },
];
