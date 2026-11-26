// Server only. The automatic emails Lanzo sends (besides the sign-in code):
// a confirmation for the pre-order page and a welcome for new accounts.
//
// They go out through the same mail account as the sign-in codes (SMTP_* in
// Vercel). Without those settings Payload only writes them to the server log.
import type { Payload } from "payload";

import { FOUNDING_PRICE, LAUNCH_WHEN } from "@/components/preorder/offer";

export type Email = { subject: string; text: string; html: string };

function site() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://lanzo.io").replace(
    /\/$/,
    "",
  );
}

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

/** One simple, phone-friendly layout for every email. */
function layout(
  title: string,
  paragraphs: string[],
  button?: { label: string; href: string },
) {
  const url = site();
  const body = paragraphs
    .map(
      (p) =>
        `<p style="font-size:16px;line-height:1.5;margin:0 0 14px;overflow-wrap:anywhere">${escape(p)}</p>`,
    )
    .join("\n");
  const cta = button
    ? `<p style="margin:22px 0"><a href="${button.href}" style="background:#2f3bd6;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px;display:inline-block">${escape(button.label)}</a></p>`
    : "";
  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:460px;margin:auto;padding:24px;color:#16181a">
<img src="${url}/brand/lanzo-icon-192.png" width="56" height="56" alt="Lanzo" style="border-radius:14px;display:block;margin-bottom:18px">
<h1 style="font-size:22px;line-height:1.3;margin:0 0 16px">${escape(title)}</h1>
${body}
${cta}
<p style="font-size:13px;color:#666;margin-top:28px">Stop watching. Start building.<br><a href="${url}" style="color:#666">${url.replace(/^https?:\/\//, "")}</a></p>
</div>`;
}

function email(
  subject: string,
  title: string,
  paragraphs: string[],
  button?: { label: string; href: string },
): Email {
  const text = [
    title,
    "",
    ...paragraphs.flatMap((p) => [p, ""]),
    ...(button ? [`${button.label}: ${button.href}`, ""] : []),
    "Stop watching. Start building.",
    site(),
  ].join("\n");
  return { subject, text, html: layout(title, paragraphs, button) };
}

/** Joined the free early-access list on the pre-order page. */
export function listEmail(): Email {
  return email("You're on the Lanzo list", "You're on the list.", [
    "Thanks for joining. Lanzo shows you how to start a real online business, step by step: what to do, how to do it, and what it costs.",
    `The iPhone app opens in ${LAUNCH_WHEN}. We'll email you the day it does, so you can be one of the first in.`,
    "Nothing to pay, and no spam. Just the launch news.",
  ]);
}

/** Reserved a founding spot on the pre-order page. */
export function foundingEmail(spot: number): Email {
  return email(
    `Founding spot #${spot} is yours`,
    `Founding spot #${spot} is yours.`,
    [
      `You've reserved one of Lanzo's founding member spots: ${FOUNDING_PRICE}/year, locked in for as long as you stay a member.`,
      "Nothing to pay today.",
      `The iPhone app opens in ${LAUNCH_WHEN}. On launch day we'll email you a private link to claim your founding price. Use this same email address when you sign up, so we can find your spot.`,
    ],
  );
}

/** A new Lanzo account was just saved in the app. */
export function welcomeEmail(name?: string | null): Email {
  const first = name?.trim().split(/\s+/)[0];
  return email(
    "Welcome to Lanzo",
    first ? `Welcome to Lanzo, ${first}.` : "Welcome to Lanzo.",
    [
      "Your account is saved, so your plan and progress are safe on any phone.",
      "Here's the idea: pick one business, follow the steps in order, and do a little every day. Each lesson ends with a real task, not more theory.",
      "Start with your quick win. It takes a few minutes and gets you moving today.",
    ],
    { label: "Open Lanzo", href: `${site()}/learn` },
  );
}

/** Asked for the beta on lanzo.io/learn: their personal link. */
export function betaLinkEmail(link: string): Email {
  return email(
    "Your Lanzo beta link",
    "You're in the Lanzo beta.",
    [
      "Tap the button to open Lanzo. It signs you in on this phone, no password needed.",
      "Using Lanzo from your home screen? Copy this link and paste it into the box on the Lanzo screen:",
      link,
      "Keep this email: the link is personal and works on any phone you use. Please don't share it.",
    ],
    { label: "Start testing Lanzo", href: link },
  );
}

/**
 * Sends an email and never throws: a mail problem must not break a sign-up.
 * Call it inside `after()` so the person isn't kept waiting.
 */
export async function sendQuietly(
  payload: Payload,
  to: string,
  message: Email,
) {
  try {
    await payload.sendEmail({ to, ...message });
  } catch (error) {
    console.error("email failed:", message.subject, error);
  }
}
