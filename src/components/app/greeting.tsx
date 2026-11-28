"use client";

import { useEffect, useState } from "react";

import { greeting, greetingWord } from "@/lib/learn/greeting";

import { localDay, previousVisitOnce } from "./visits";
import { useT } from "./i18n";

/** "Good morning, Sara", "What's up, Sara"... in the learner's own time. */
export function Greeting({ name }: { name: string | null }) {
  const t = useT();
  const [word, setWord] = useState<string | null>(null);
  useEffect(() => {
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the local time is only known in the browser
    setWord(
      greetingWord({
        hour: now.getHours(),
        weekday: now.getDay(),
        today: localDay(now),
        previous: previousVisitOnce(),
      }),
    );
  }, []);
  return <>{greeting(word ?? "Hello", name, t)}</>;
}
