"use client";

import { Analytics } from "@vercel/analytics/react";
import { track as eventTrack } from "@vercel/analytics";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Props = { endpoint: string; origin: string; paths: string[] };

export function PageViews({ endpoint, origin, paths }: Props) {
  const path = usePathname();
  const published = paths.includes(path);

  useEffect(() => {
    if (!published) return;
    function send(name: string) {
      if (endpoint === "vercel") {
        if (name !== "pageview") eventTrack(name);
        return;
      }
      void fetch(endpoint, {
        keepalive: true,
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        body: JSON.stringify({
          name,
          domain: new URL(origin).hostname,
          url: origin + path,
        }),
      }).catch(() => {
        // Delivery is optional, including when a visitor blocks analytics.
      });
    }
    send("pageview");
    function track(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      if (link.hasAttribute("download")) send("Resume download");
      else if (link.dataset.event === "Project inquiry")
        send("Project inquiry");
      else if (link.protocol === "mailto:") send("Email click");
      else if (link.hostname === "github.com") send("GitHub click");
      else if (link.hostname === "www.linkedin.com") send("LinkedIn click");
      else if (link.hostname === "movie-streamer-six.vercel.app")
        send("Demo click");
      else if (
        link.origin === location.origin &&
        paths.includes(link.pathname) &&
        link.pathname.startsWith("/projects/")
      )
        send("Project click");
    }
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, [endpoint, origin, path, published]);

  if (endpoint !== "vercel" || !published) return null;
  return (
    <Analytics beforeSend={(event) => ({ ...event, url: origin + path })} />
  );
}
