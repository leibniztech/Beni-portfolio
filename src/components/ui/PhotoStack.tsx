import Image from "next/image";
import type { Photo } from "@/content/types";

type Props = {
  photos: Photo[] | undefined;
  /** Rendered width of a photo at each breakpoint, passed to next/image. */
  sizes: string;
  className?: string;
};

/** Framed, captioned photos at their own shape, one under the other. The offset shadow takes the section tone. Renders nothing without photos. */
export function PhotoStack({ photos, sizes, className = "" }: Props) {
  if (!photos || photos.length === 0) return null;

  return (
    <div className={`space-y-8 ${className}`}>
      {photos.map((photo) => (
        <figure key={photo.src}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            className="h-auto w-full rounded-2xl border-3 border-foreground shadow-[8px_8px_0_var(--tone)]"
          />
          <figcaption className="mt-5 font-display text-xl leading-snug text-muted italic">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
