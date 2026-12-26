import { Monitor, Moon, Sun } from "lucide-react";

const choices = [
  { label: "Light", Icon: Sun },
  { label: "Dark", Icon: Moon },
  { label: "System", Icon: Monitor },
];

export function ThemeSwitcher() {
  return (
    <fieldset className="flex shrink-0 rounded-full border bg-muted p-1">
      <legend className="sr-only">Appearance</legend>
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
            defaultChecked={label === "System"}
            className="peer absolute inset-0 cursor-pointer appearance-none rounded-full checked:bg-foreground focus-visible:outline-offset-2 forced-colors:checked:border-2"
          />
          <Icon
            aria-hidden
            size={17}
            className="pointer-events-none relative text-muted-foreground peer-hover:peer-not-checked:text-foreground peer-checked:text-background"
          />
        </label>
      ))}
    </fieldset>
  );
}
