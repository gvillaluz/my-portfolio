"use client";
import Image from "next/image";
import { useState } from "react";
export function Portrait({ src, name }: { src: string; name: string }) {
  const [color, setColor] = useState(false);
  return (
    <button
      className="portrait"
      aria-label="Show portrait in color"
      aria-pressed={color}
      onClick={() => setColor(!color)}
    >
      <Image
        priority
        src={src}
        width={168}
        height={168}
        alt={name}
        className="rounded-full"
      />
    </button>
  );
}
