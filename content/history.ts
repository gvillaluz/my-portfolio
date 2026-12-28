import { testContent } from "./build";

type Job = {
  kind: "Employment" | "Internship" | "Freelance";
  organization: string;
  role: string;
  start: string;
  end: string | null;
  contribution: string;
};

// Publish only confirmed records. Use YYYY-MM and null for ongoing work.
const publishedJobs: Job[] = [];

const sampleJobs: Job[] = [
  {
    kind: "Internship",
    organization: "Example Lab",
    role: "Engineering intern",
    start: "2023-06",
    end: "2023-08",
    contribution: "Tested the reporting API.",
  },
  {
    kind: "Employment",
    organization: "Example Studio",
    role: "Web developer",
    start: "2025-01",
    end: null,
    contribution: "Built a booking form.",
  },
  {
    kind: "Freelance",
    organization: "Example Shop",
    role: "Mobile developer",
    start: "2024-03",
    end: "2024-11",
    contribution: "Added order tracking.",
  },
];

export const jobs = (testContent === "full" ? sampleJobs : publishedJobs)
  .slice()
  .sort((a, b) => b.start.localeCompare(a.start));

export type Credential = {
  title: string;
  issuer: string;
  year: number;
  expectedGraduation?: number;
  focus?: string;
  url?: string;
};

const publishedEducation: Credential[] = testContent
  ? []
  : [
      {
        title: "Bachelor of Science in Information Technology",
        issuer: "EARIST · Manila, Philippines",
        year: 2023,
        expectedGraduation: 2027,
        focus:
          "Focus areas include full-stack development, mobile applications, and applied AI.",
      },
    ];
const publishedCertifications: Credential[] = [];

const sampleCertificate: Credential = {
  title: "Web accessibility",
  issuer: "Example Institute",
  year: 2024,
  url: "https://example.org/credentials/123",
};

export const education: Credential[] =
  testContent === "full"
    ? [{ title: "BS Computing", issuer: "Example College", year: 2023 }]
    : publishedEducation;

export const certifications =
  testContent === "full"
    ? [sampleCertificate]
    : testContent === "partial"
      ? [
          { ...sampleCertificate, url: undefined },
          { ...sampleCertificate, title: "Mobile testing", url: "invalid" },
        ]
      : publishedCertifications;
