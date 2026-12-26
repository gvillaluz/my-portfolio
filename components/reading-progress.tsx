"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [position, setPosition] = useState<number | null>(null);

  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setPosition(distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : null);
    }

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (position === null) return null;
  return (
    <progress
      aria-label="Reading progress"
      value={position}
      max={1}
      className="fixed inset-x-0 top-0 z-10 h-1 w-full appearance-none border-0 bg-muted [&::-moz-progress-bar]:bg-foreground [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-foreground"
    />
  );
}
