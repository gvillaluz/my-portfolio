"use client";

import { useEffect, useState } from "react";

export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
    });
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const now = Date.now();
      setTime(formatter.format(now));
      timer = setTimeout(tick, 60_000 - (now % 60_000));
    }
    tick();
    return () => clearTimeout(timer);
  }, [timeZone]);

  return time && (
    <span role="timer" aria-label="Local time" className="tabular-nums">
      {time}
    </span>
  );
}
