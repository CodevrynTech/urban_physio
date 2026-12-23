/**
 * Designed, clearly labelled stand-in for a photo that has not been shot yet.
 * Shot numbers refer to the shot list in docs/phase-1-audit.md.
 */
export function PhotoPlaceholder({
  shot,
  label,
  ratio = "4/5",
  tone = "light",
  className = "",
}: {
  shot: number;
  label: string;
  ratio?: "4/5" | "3/2" | "16/9" | "1/1";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <figure
      className={`crop-marks relative flex w-full flex-col justify-between overflow-hidden p-5 sm:p-6 ${dark ? "bg-navy-deep text-fog" : "bg-mist text-ink-soft"} ${className}`}
      style={{ aspectRatio: ratio }}
      aria-label={`Photo placeholder: ${label}`}
    >
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <line x1="33.33" x2="33.33" y1="0" y2="100" stroke="currentColor" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" />
        <line x1="66.66" x2="66.66" y1="0" y2="100" stroke="currentColor" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" />
        <line y1="33.33" y2="33.33" x1="0" x2="100" stroke="currentColor" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" />
        <line y1="66.66" y2="66.66" x1="0" x2="100" stroke="currentColor" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="t-label relative">Photo {String(shot).padStart(2, "0")} — to be shot</span>
      <figcaption className="relative max-w-[24ch] text-[1rem] font-normal leading-snug">{label}</figcaption>
    </figure>
  );
}
