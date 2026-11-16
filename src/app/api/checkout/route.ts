import { NextResponse } from "next/server";

import { accessFlags } from "@/lib/learn/access";

// The payment step. Switched off until PAYMENTS_LIVE=on, and even then it
// answers "not connected" until Stripe Checkout is wired in (needs the trade
// licence first). Nothing is ever charged from here today.
export function POST() {
  if (!accessFlags(process.env).payments)
    return NextResponse.json({ error: "payments-off" }, { status: 404 });
  return NextResponse.json({ error: "not-connected" }, { status: 501 });
}
