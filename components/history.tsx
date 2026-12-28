import {
  certifications,
  education,
  jobs,
  type Credential,
} from "@/content/history";

import { credentials } from "@/content/credentials";
import { Training } from "./credentials";
import { testContent } from "@/content/build";

const month = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function Month({ value }: { value: string }) {
  return <time dateTime={value}>{month.format(new Date(value))}</time>;
}

function Experience() {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">Experience</h2>
      <ol className="mt-6 divide-y border-t">
        {jobs.map((job) => (
          <li key={job.organization + job.role + job.start} className="py-5">
            <h3 className="text-xl font-medium">{job.role}</h3>
            <p>
              {job.kind} &middot; {job.organization}
            </p>
            <p className="mt-1 font-mono text-sm text-muted-foreground">
              <Month value={job.start} /> &ndash;{" "}
              {job.end ? <Month value={job.end} /> : "Present"}
            </p>
            <p className="mt-3">{job.contribution}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

function Credentials({
  title,
  records,
}: {
  title: string;
  records: Credential[];
}) {
  return (
    <>
      <h2 className="text-3xl font-medium tracking-tight">{title}</h2>
      <ul className="mt-6 divide-y border-t">
        {records.map(
          ({ title, issuer, year, url, expectedGraduation, focus }) => (
            <li key={issuer + title + year} className="py-5">
              <h3 className="text-xl font-medium">
                {url && URL.canParse(url) && /^https?:\/\//i.test(url) ? (
                  <a href={url}>{title}</a>
                ) : (
                  title
                )}
              </h3>
              <p className="mt-1 text-muted-foreground">
                <span>{issuer}</span>
                {expectedGraduation ? (
                  <span className="mt-1 block font-mono text-sm">
                    {year}–{expectedGraduation} (Expected)
                  </span>
                ) : (
                  <> &middot; {year}</>
                )}
              </p>
              {focus && <p className="mt-3 text-pretty">{focus}</p>}
            </li>
          ),
        )}
      </ul>
    </>
  );
}

export const historySections = [
  {
    id: "experience",
    label: "Experience",
    Content: Experience,
    records: jobs,
  },
  {
    id: "education",
    label: "Education",
    Content: () => <Credentials title="Education" records={education} />,
    records: education,
  },
  {
    id: "certifications",
    label: "Certifications",
    Content: () =>
      testContent ? (
        <Credentials title="Certifications" records={certifications} />
      ) : (
        <Training />
      ),
    records: testContent ? certifications : credentials,
  },
].filter(({ records }) => records.length > 0);
