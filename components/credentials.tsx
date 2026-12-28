import { credentials } from "@/content/credentials";
import Image from "next/image";

const issuerMarks: Record<string, string> = {
  Fortinet: "fortinet",
  "Cisco Networking Academy": "cisco",
  "Saylor Academy": "saylor",
  TESDA: "tesda",
  "Tech Academy": "techacademy",
  "UP ISC": "upisc",
  "DICT Region IV-A": "dict",
  "DOST Rizal": "dost",
  "West Visayas State University · BSIT 4-B": "wvsu",
  BeMyApp: "bemyapp",
  "BlackStride Cyber": "blackstride",
};

export function Training({ all = false }: { all?: boolean }) {
  return (
    <>
      {!all && (
        <h2 className="text-3xl font-medium tracking-tight">
          Certifications &amp; training
        </h2>
      )}
      <div className="my-6 divide-y border-y">
        {credentials
          .slice(0, all ? credentials.length : 5)
          .map(([name, issuer, type, date, link]) => {
            const mark = issuerMarks[issuer];
            return (
              <details key={name} className="group">
                <summary className="flex cursor-pointer items-center gap-4 py-5">
                  {mark && (
                    <Image
                      alt=""
                      src={`/issuers/${mark}.png`}
                      width={44}
                      height={44}
                      unoptimized
                      className="size-11 shrink-0 rounded-xl border bg-white p-1.5 grayscale group-open:grayscale-0 group-hover:grayscale-0 group-focus-within:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-200"
                    />
                  )}
                  <span className="grow font-medium">
                    {name}
                    <span className="mt-1 block text-sm font-normal text-muted-foreground">
                      {issuer}
                    </span>
                  </span>
                  <span aria-hidden className="text-xl group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-5 pl-15 text-sm">
                  {[type, date].filter(Boolean).join(" · ")}{" "}
                  {link && <a href={link}>Verify with issuer ↗</a>}
                </div>
              </details>
            );
          })}
      </div>
      {!all && <a href="/certifications">View all credentials →</a>}
    </>
  );
}
