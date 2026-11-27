"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { initPaddle } from "@/components/app/paddle";

export function PaddleLink({ token }: { token: string }) {
  const [failed, setFailed] = useState(!token);
  useEffect(() => {
    if (!token) return;
    initPaddle(
      token,
      token.startsWith("live_") ? "production" : "sandbox",
    ).catch(() => setFailed(true));
  }, [token]);
  return (
    <>
      {failed && (
        <p role="alert" className="text-mistake-ink mt-4 text-sm">
          Payments aren&apos;t available right now. Please try again later.
        </p>
      )}
      <Link
        href="/learn"
        className="text-muted-foreground mt-6 inline-flex h-11 items-center text-sm underline"
      >
        Back to Lanzo
      </Link>
    </>
  );
}
