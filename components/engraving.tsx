// A fan of cubic curves crossing at the fold, drawn in the current ink color.
export function Engraving() {
  return (
    <svg
      aria-hidden
      preserveAspectRatio="none"
      viewBox="0 0 720 164"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="hero-wave absolute top-0 left-1/2 h-full -translate-x-1/2"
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
