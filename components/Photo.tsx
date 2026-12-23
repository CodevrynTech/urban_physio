import Image from "next/image";
import { photos, type PhotoId } from "@/content/photos";

/**
 * A cropped, responsive photo. The box keeps its aspect ratio before the image loads (no layout shift)
 * and shows a blurred preview from the static import.
 */
export function Photo({
  id,
  ratio = "4/3",
  sizes,
  preload = false,
  className = "",
}: {
  id: PhotoId;
  ratio?: string;
  /** Rendered width hints for next/image, e.g. "(min-width: 64rem) 40vw, 100vw". */
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const p = photos[id];
  return (
    <div className={`relative overflow-hidden rounded-[3px] bg-mist ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        className="object-cover"
        style={{ objectPosition: "focus" in p ? p.focus : "50% 50%" }}
      />
    </div>
  );
}
