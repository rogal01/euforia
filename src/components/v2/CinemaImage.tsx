"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

type Variant = "cover" | "frame";

export default function CinemaImage({
  alt,
  variant = "cover",
  className = "",
  wrapperClassName = "",
  ...imgProps
}: {
  alt: string;
  variant?: Variant;
  className?: string;
  wrapperClassName?: string;
} & Omit<ImageProps, "alt">) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span
      className={`relative block overflow-hidden bg-[#16120d] ${
        variant === "frame" ? "border border-[#d4af6a]/15" : ""
      } ${wrapperClassName}`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 z-[1] bg-gradient-to-br from-[#0c0a08] via-[#16120d] to-[#0c0a08] transition-opacity duration-700 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
      <Image
        alt={alt}
        className={`h-full w-full transition-all duration-[1200ms] ease-out ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
        } ${className}`}
        onLoad={() => setLoaded(true)}
        sizes="(max-width: 768px) 100vw, 50vw"
        {...imgProps}
      />
    </span>
  );
}