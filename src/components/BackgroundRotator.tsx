"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export const ROTATING_BACKGROUNDS = [
  "/images/hero-bg-3cd0b5.png",
  "/images/bg-rotation/bg-2-692d04.png",
  "/images/bg-rotation/bg-3-8d21a4.png",
  "/images/bg-rotation/bg-4-42c6a3.png",
  "/images/bg-rotation/bg-5-0cf463.png",
  "/images/bg-rotation/bg-6-1dda20.png",
  "/images/bg-rotation/bg-7-1a02a5.png",
];

type BackgroundRotatorProps = {
  wrapperClassName?: string;
  imageClassName?: string;
  intervalMs?: number;
};

export default function BackgroundRotator({
  wrapperClassName = "absolute inset-0 overflow-hidden",
  imageClassName = "object-cover object-top",
  intervalMs = 7000,
}: BackgroundRotatorProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % ROTATING_BACKGROUNDS.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return (
    <div className={wrapperClassName}>
      {ROTATING_BACKGROUNDS.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          className={`transition-opacity duration-[2000ms] ease-in-out ${imageClassName} ${
            i === index ? "opacity-[0.45]" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
