import Image from "next/image";

import type { Img } from "@/lib/catalog";

/**
 * Mobile/tablet: full-bleed swipe rail (next image peeks in to signal scroll).
 * Desktop: large images stacked in one column while the info panel stays sticky.
 */
export function ProductGallery({ images }: { images: Img[] }) {
  return (
    <ul
      aria-label="Product images"
      className="scroller gap-(--grid-gap-x) lg:flex-col lg:gap-(--grid-gap-x) lg:overflow-visible"
    >
      {images.map((image, i) => (
        <li key={image.src} className="w-[88%] sm:w-[60%] lg:w-full">
          <div className="media aspect-product">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload={i === 0}
              sizes="(min-width: 64rem) 58vw, (min-width: 40rem) 60vw, 88vw"
              className="object-cover"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
