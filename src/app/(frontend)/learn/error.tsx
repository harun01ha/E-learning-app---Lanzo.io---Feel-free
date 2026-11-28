"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Shark } from "@/components/app/shark";
import { useT } from "@/components/app/i18n";

/** Something broke in the student app: say so plainly, offer a retry. */
export default function LearnError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useT();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-16 pb-10">
      <Shark moment="error" size="lg" layout="stack" />
      <h1 className="font-display mt-6 text-center text-2xl font-bold">
        {t("Something went wrong")}
      </h1>
      <p className="text-muted-foreground mt-2 text-center text-base">
        {t("Your progress is safe. Try again, or go back to Home.")}
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-8 inline-flex h-12 items-center justify-center rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px]"
      >
        {t("Try again")}
      </button>
      <Link
        href="/learn"
        className="bg-card focus-visible:ring-ring/50 mt-3 inline-flex h-12 items-center justify-center rounded-full border px-5 font-semibold outline-none focus-visible:ring-[3px]"
      >
        {t("Back to Home")}
      </Link>
    </div>
  );
}
