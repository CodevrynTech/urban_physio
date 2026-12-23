/**
 * Logo redrawn as SVG from the client's raster logo (Picture1.png, white background, 624 px).
 * Same parts and colours: diamond (navy → steel blue), white figure, spine green → teal,
 * "URBAN" in navy over "PHYSIO" in ink. Replace with the client's vector once supplied (TODO_CLIENT logo-vector).
 */
const SPINE = ["#a6cf4e", "#8cc85a", "#74c06a", "#63ba8a", "#55b096", "#4aa6a0", "#3f9ca8", "#3592ad", "#2c88b0", "#257fb2"];

export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id="um-diamond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#293170" />
          <stop offset="1" stopColor="#1590a8" />
        </linearGradient>
      </defs>
      <path d="M50 0 L98 60 L84 100 L16 100 L2 60 Z" fill="url(#um-diamond)" />
      {/* figure */}
      <path
        d="M50 12c6.4 0 10.2 5 10.2 11.4 0 4.6-1.7 8.4-4.6 10.4v4.4c0 1.6 1 2.6 2.6 3.1l9.2 2.8c5.6 1.8 8.4 5.6 8.4 11.6V100H24.2V55.7c0-6 2.8-9.8 8.4-11.6l9.2-2.8c1.6-.5 2.6-1.5 2.6-3.1v-4.4c-2.9-2-4.6-5.8-4.6-10.4C39.8 17 43.6 12 50 12Z"
        fill="#fff"
      />
      {SPINE.map((c, i) => (
        <rect key={c} x={46.6 + (i % 2) * 0.3} y={46 + i * 5.2} width={6.8 - i * 0.12} height={3.4} rx={1.4} fill={c} />
      ))}
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const urban = tone === "dark" ? "text-navy" : "text-porcelain";
  const physio = tone === "dark" ? "text-ink" : "text-fog";
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.3125rem] font-[800] tracking-[-0.02em] ${urban}`}>URBAN</span>
        <span className={`mt-[2px] text-[0.8125rem] font-[700] tracking-[0.18em] ${physio}`}>PHYSIO</span>
      </span>
    </span>
  );
}
