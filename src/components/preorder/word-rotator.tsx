"use client";

import { useEffect, useState } from "react";

const words = [
  "online store",
  "Amazon brand",
  "YouTube channel",
  "first book",
  "freelance career",
  "print shop",
  "digital product",
];

/**
 * Cycles through the kinds of business you can build. Screen readers hear
 * one steady phrase; reduced-motion devices see the first word only.
 */
export function WordRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.motion === "reduce") return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2200,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <span className="sr-only">your online business.</span>
      <span aria-hidden="true" className="block">
        <span
          key={index}
          className="text-primary animate-word-in inline-block whitespace-nowrap"
        >
          {words[index]}.
        </span>
      </span>
    </>
  );
}
