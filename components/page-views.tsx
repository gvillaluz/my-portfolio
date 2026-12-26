"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Props = { endpoint: string; origin: string; paths: string[] };

export function PageViews({ endpoint, origin, paths }: Props) {
  const path = usePathname();
  const published = paths.includes(path);

  useEffect(() => {
    if (!published) return;
    void fetch(endpoint, {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      body: JSON.stringify({
        name: "pageview",
        domain: new URL(origin).hostname,
        url: origin + path,
      }),
    }).catch(() => {
      // Delivery is optional, including when a visitor blocks analytics.
    });
  }, [endpoint, origin, path, published]);

  return null;
}
