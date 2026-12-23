import Image from "next/image";
import lockup from "@/assets/logo-lockup.png";

/**
 * The clinic's own logo, as published on urbanphysio.pk (mark + "URBAN PHYSIO"), with the white
 * background removed and the tiny tagline left out so it stays readable at header size.
 * Its dark lettering needs a light surface, so on dark backgrounds it sits on a porcelain plate.
 * Replace with the client's vector once supplied (TODO_CLIENT logo-vector).
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const img = (
    <Image
      src={lockup}
      alt=""
      width={624}
      height={230}
      sizes="(min-width: 768px) 140px, 120px"
      className="block h-11 w-auto md:h-12"
    />
  );
  if (tone === "dark") return img;
  return <span className="inline-block rounded-[3px] bg-porcelain px-3.5 py-2.5">{img}</span>;
}
