import Image from "next/image";
import type { Photo } from "@/content/types";

type Props = {
  photos: Photo[] | undefined;
  /** Rendered width of a photo at each breakpoint, passed to next/image. */
  sizes: string;
  className?: string;
};

/** Photos at their own shape, one under the other. Renders nothing without photos. */
export function PhotoStack({ photos, sizes, className = "" }: Props) {
  if (!photos || photos.length === 0) return null;

  return (
    <div className={`space-y-4 ${className}`}>
      {photos.map((photo) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          className="h-auto w-full rounded-2xl"
        />
      ))}
    </div>
  );
}
