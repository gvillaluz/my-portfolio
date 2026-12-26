// A fan of cubic curves crossing at the fold, drawn in the current ink color.
export function Engraving() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 720 164"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="mt-10 w-full"
    >
      {Array.from({ length: 41 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${126 - i * 1.8} C170 ${126 - i * 1.8} 164 ${-125 + i * 8} 360 82 S550 ${38 + i * 1.8} 720 ${38 + i * 1.8}`}
        />
      ))}
    </svg>
  );
}
