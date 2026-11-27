import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Privacy",
  description: "What Lanzo saves, and why.",
};

// Plain-language privacy notice for the friends beta. A full policy comes
// before the public launch (docs/decisions.md, 2026-11-13).
const sections: { title: string; points: string[] }[] = [
  {
    title: "If you join the list or reserve a founding spot",
    points: [
      "We save your email, which option you picked, your founding spot number, the date, the country your connection comes from, and the link you arrived from (for example a TikTok link).",
      "We use it only to email you about Lanzo's launch and, for founding members, to send your private launch-day link. No payment details are asked for or saved.",
      "To be removed, reply to any email from us or use the unsubscribe link in it. We delete you within 30 days.",
    ],
  },
  {
    title: "If you ask for a beta link",
    points: [
      "We save your email and create your Lanzo test account, then email you your personal link. The link is only ever emailed, never shown on the page.",
      "We use your email for your link and for Lanzo news. To be removed, reply to any email from us.",
    ],
  },
  {
    title: "What we save in your account",
    points: [
      "Your name, and your email if you gave it to the person who invited you.",
      'How you saved your account: your email (checked with a 6-digit code we email you), or the account id and, if they share them, the email and first name that Apple or Google send us when you choose "Continue with Apple" or "Continue with Google". We never get your Apple or Google password.',
      "Your progress: lessons finished, ticks, quick-check answers, actions you confirmed, your to-do list, your quiz answers, the route you chose, and the reason and weekly goal you set with your plan.",
      "When you last used the app.",
    ],
  },
  {
    title: "If you pay for Premium",
    points: [
      "On the website, Paddle (our reseller and Merchant of Record) takes the payment. Your card details go to Paddle only and never reach us. Paddle's privacy notice applies to what it collects for the payment, tax and fraud checks.",
      "Paddle tells us your Paddle customer and subscription numbers, which plan you chose, whether it is active, trialing or cancelled, and when it renews. We save these on your account so Premium opens on every device.",
      "In the iPhone app, Apple takes the payment and RevenueCat tells us the same kind of details. We never see your Apple ID password or card.",
    ],
  },
  {
    title: "If you post on Requests and reviews",
    points: [
      "We save what you write, the username you choose, the date, and which posts you vote for, linked to your Lanzo account so each person votes once.",
      "Your post and username are public on lanzo.io/review. Your email, name and account are never shown.",
      "We may hide posts that are spam or unkind. Deleting your account deletes your posts and votes.",
    ],
  },
  {
    title: "What stays on your phone only",
    points: [
      "Your notes in lessons. They are never sent to us, and signing out removes them from the phone.",
      "Your settings, like text size, sounds and Lanzo the shark.",
    ],
  },
  {
    title: "Cookies",
    points: [
      "One cookie keeps you signed in on your phone for up to a year. Signing out deletes it.",
      "No advertising cookies, and nothing that follows you to other websites.",
    ],
  },
  {
    title: "How we use it",
    points: [
      "To keep your progress when you change phone or browser.",
      "To see how far testers get, so we can improve the lessons and the app.",
      "We count page visits and the main steps people reach (like finishing the quiz or a lesson) without cookies and without saving who you are, and we collect error reports without your IP address, so we can fix bugs.",
      "We never sell your data and never show you ads.",
    ],
  },
  {
    title: "Where it's kept",
    points: [
      "On the services that run the app: Vercel (the website and lesson pictures), Supabase (the database, in the EU), Sentry (error reports) and PostHog (visit counts, in the EU). Payments: Paddle on the website, Apple and RevenueCat in the iPhone app.",
    ],
  },
  {
    title: "Your choices",
    points: [
      'To clear your progress, go to Profile and tap "Start over from zero". It clears it on your phone and in your account.',
      "To have your account deleted completely, use Delete account in Profile, or email lanzo.io.app@gmail.com to see what we saved. We answer within 30 days.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
      <Link
        href="/"
        className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm outline-none focus-visible:ring-[3px]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Lanzo
      </Link>
      <h1 className="font-display mt-4 text-3xl leading-tight font-bold">
        Privacy
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        This page says, in plain words, what Lanzo saves and why. Lanzo is run
        by Harun Hamed (lanzo.io.app@gmail.com).
      </p>
      {sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="font-display text-xl font-bold">{s.title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-muted-foreground mt-10 text-sm">
        Last updated 27 November 2026.
      </p>
    </main>
  );
}
