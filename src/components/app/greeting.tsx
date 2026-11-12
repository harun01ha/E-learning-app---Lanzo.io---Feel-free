"use client";

import { useEffect, useState } from "react";

/** "Good morning, Harun" in the learner's own time zone. */
export function Greeting({ name }: { name: string | null }) {
  const [part, setPart] = useState<string | null>(null);
  useEffect(() => {
    const h = new Date().getHours();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the local hour is only known in the browser
    setPart(
      h < 5
        ? "Hi"
        : h < 12
          ? "Good morning"
          : h < 18
            ? "Good afternoon"
            : "Good evening",
    );
  }, []);
  const hello = part ?? "Hi";
  return <>{name ? `${hello}, ${name}` : hello === "Hi" ? "Welcome" : hello}</>;
}
