"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Product image with a graceful failure state.
 *
 * If the image is missing or fails to decode, we render a labelled placeholder
 * rather than a broken image icon. This matters on demo sites where a client
 * may replace an image file and forget the extension.
 */
export function ProductImage({
  src,
  alt,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
  className = "",
  imgClassName = "object-cover",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Override the default `object-cover` to control cropping. */
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-cream px-4 text-center ${className}`}
        role="img"
        aria-label={`Image unavailable: ${alt}`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-sand"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="1.5" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 16l-5-5-9 9" />
        </svg>
        <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
          Image unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`${imgClassName} ${className}`}
    />
  );
}
