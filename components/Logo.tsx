import Image from "next/image";
import mark from "@/assets/logo-mark.png";

/**
 * The client's own logo mark (public/logo.jfif, cut out to a transparent PNG in assets/logo-mark.png),
 * with the wordmark set in the site font: "URBAN" in navy over "PHYSIO" in ink.
 * Replace with the client's vector once supplied (TODO_CLIENT logo-vector).
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return <Image src={mark} alt="" width={48} height={48} className={className} />;
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const urban = tone === "dark" ? "text-navy" : "text-porcelain";
  const physio = tone === "dark" ? "text-ink" : "text-fog";
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.3125rem] font-[800] tracking-[-0.02em] ${urban}`}>URBAN</span>
        <span className={`mt-[2px] text-[0.8125rem] font-[700] tracking-[0.18em] ${physio}`}>PHYSIO</span>
      </span>
    </span>
  );
}
