export const stack = {
  Languages: ["TypeScript", "JavaScript", "Python", "C#", "Dart", "Java"],
  Frontend: ["React", "Next.js", "Tailwind CSS"],
  Mobile: ["Flutter", "React Native", "Expo"],
  Backend: ["ASP.NET Core", "FastAPI", "SQLAlchemy"],
  Databases: ["PostgreSQL", "MySQL"],
  "AI & Machine Learning": ["TensorFlow", "Prophet", "Gemini API"],
  "Desktop & Libraries": ["JavaFX", "Maven", "Dio", "flutter_bloc"],
  "Development Tools": [
    "Git",
    "GitHub",
    "VS Code",
    "Visual Studio",
    "Claude Code",
    "Codex",
    "GitHub Copilot",
  ],
} as const;

export type Tool = (typeof stack)[keyof typeof stack][number];

export const marks: Partial<Record<Tool, string>> = {
  "C#": "csharp",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  "Gemini API": "gemini",
  "VS Code": "vscode",
  "Visual Studio": "visualstudio",
  "Claude Code": "claude",
  "GitHub Copilot": "githubcopilot",
  "React Native": "reactnative",
  JavaFX: "java",
  "ASP.NET Core": "dotnetcore",
  flutter_bloc: "bloc",
};

export const portfolioTools: Tool[] = [
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "React",
  "Git",
  "GitHub",
  "Codex",
];
