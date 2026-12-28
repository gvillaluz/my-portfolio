"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

const choices = [
  { label: "Light", Icon: Sun },
  { label: "Dark", Icon: Moon },
  { label: "System", Icon: Monitor },
];

export function ThemeSwitcher() {
  const [appearance, setAppearance] = useState("system");
  const [hasSelected, setHasSelected] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("appearance");
      if (saved === "light" || saved === "dark") setAppearance(saved);
    } catch {
      // Keep the device theme when storage is unavailable.
    }
  }, []);

  function select(value: string) {
    setHasSelected(true);
    setAppearance(value);
    try {
      localStorage.setItem("appearance", value);
    } catch {
      // The selection still works on this page.
    }
  }

  const current = Math.max(
    0,
    choices.findIndex((choice) => choice.label.toLowerCase() === appearance),
  );
  const next = choices[(current + 1) % choices.length];
  const Current = choices[current].Icon;
  return (
    <>
      <button
        type="button"
        className="theme-toggle grid size-11 cursor-pointer place-items-center rounded-full border hover:bg-muted motion-safe:transition-colors sm:hidden"
        aria-label={`Appearance: ${choices[current].label}. Switch to ${next.label}`}
        onClick={() => select(next.label.toLowerCase())}
      >
        <Current aria-hidden size={17} />
      </button>
      <fieldset className="relative hidden sm:flex shrink-0 rounded-full border bg-muted p-1">
        <legend className="sr-only">Appearance</legend>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1 top-1 size-9 rounded-full bg-foreground forced-colors:hidden ${
            hasSelected ? "motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-out" : ""
          }`}
          style={{ transform: `translateX(${current * 100}%)` }}
        />
        {choices.map(({ label, Icon }) => (
          <label
            key={label}
            title={label}
            className="relative grid size-9 place-items-center"
          >
            <input
              type="radio"
              name="appearance"
              value={label.toLowerCase()}
              aria-label={label}
              checked={appearance === label.toLowerCase()}
              onChange={(event) => select(event.target.value)}
              className="peer absolute inset-0 cursor-pointer appearance-none rounded-full focus-visible:outline-offset-2 forced-colors:checked:border-2"
            />
            <Icon
              aria-hidden
              size={17}
              className="pointer-events-none relative text-muted-foreground peer-hover:peer-not-checked:text-foreground peer-checked:text-background motion-safe:transition-[color,scale] motion-safe:peer-hover:scale-110"
            />
          </label>
        ))}
      </fieldset>
    </>
  );
}
