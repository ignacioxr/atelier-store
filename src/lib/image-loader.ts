"use client";

import type { ImageLoaderProps } from "next/image";

// Global next/image loader (see `images.loaderFile` in next.config.ts).
// Unsplash resizes on its CDN, so we ask it for the exact width instead of
// pulling multi-megabyte originals through the Next.js optimizer.
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    // Keep an explicit crop (e.g. detail close-ups); otherwise never upscale or crop.
    if (!url.searchParams.has("fit")) url.searchParams.set("fit", "max");
    return url.toString();
  }

  // Local / other sources are served as-is; the width param keeps srcset entries distinct.
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
