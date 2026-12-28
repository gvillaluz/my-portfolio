"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type PublicEvent = {
  id: string;
  public: boolean;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: { action?: string };
};

function describe(event: PublicEvent) {
  if (event.type === "PushEvent") return "Pushed code";
  if (event.type === "PullRequestReviewEvent") return "Reviewed a pull request";
  if (event.payload?.action !== "opened") return;
  if (event.type === "PullRequestEvent") return "Opened a pull request";
  if (event.type === "IssuesEvent") return "Opened an issue";
}

const date = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function GitHubActivity({ handle }: { handle: string }) {
  const [events, setEvents] = useState<PublicEvent[]>([]);
  const feed = useRef<HTMLDivElement>(null);

  // Retarget an in-page jump if the feed grew above it during smooth scrolling.
  useLayoutEffect(() => {
    const target = document.querySelector("main > section:target:focus");
    if (!feed.current || !target) return;
    const activity = feed.current.getBoundingClientRect();
    const { top } = target.getBoundingClientRect();
    if (top >= activity.bottom && top > 0) target.scrollIntoView();
  }, [events]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await fetch(
        `https://api.github.com/users/${handle}/events/public`,
        {
          signal: controller.signal,
          credentials: "omit",
          referrerPolicy: "no-referrer",
        },
      );
      if (!response.ok) return;
      const data: PublicEvent[] = await response.json();
      setEvents(
        data
          .filter(
            (event) =>
              event.public &&
              event.repo?.name &&
              Number.isFinite(Date.parse(event.created_at)) &&
              describe(event),
          )
          .slice(0, 3),
      );
    }
    // Activity is optional. Keep the static stack and profile usable offline.
    load().catch(() => {});
    return () => controller.abort();
  }, [handle]);

  if (!events.length) return null;
  return (
    <div ref={feed} className="mt-8">
      <h3 className="text-lg font-medium">Recent GitHub activity</h3>
      <ul className="mt-3 space-y-3">
        {events.map((event) => (
          <li
            className="flex flex-wrap items-baseline justify-between gap-x-4"
            key={event.id}
          >
            <span className="wrap-anywhere">
              <span>{describe(event)}</span>{" "}
              <a href={`https://github.com/${event.repo.name}`}>
                {event.repo.name}
              </a>
            </span>
            <time
              className="font-mono text-sm text-muted-foreground"
              dateTime={event.created_at}
            >
              {date.format(new Date(event.created_at))}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}
