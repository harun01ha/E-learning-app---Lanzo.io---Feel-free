import Link from "next/link";

import { Contact, LegalPage } from "@/components/legal/legal-page";
import { FOUNDING, PLANS } from "@/lib/billing/plans";
import { legalInfo } from "@/lib/legal";

export const metadata = {
  title: "Terms",
  description: "The terms for using Lanzo and paying for Lanzo Premium.",
};

export default function TermsPage() {
  const { owner, email, country } = legalInfo(process.env);
  return (
    <LegalPage
      title="Terms of service"
      updated="27 November 2026"
      intro={
        <p>
          These terms apply when you use Lanzo on lanzo.io or in the Lanzo app.
          We kept them short and in plain words. By creating an account or
          paying, you agree to them.
        </p>
      }
      sections={[
        {
          title: "Who we are",
          points: [
            <>
              Lanzo (lanzo.io) is run by {owner}, based in {country}. To reach
              us, email <Contact email={email} />.
            </>,
            <>
              Our order process is conducted by our online reseller Paddle.com.
              Paddle.com is the Merchant of Record for all our website orders.
              Paddle provides all customer service inquiries and handles
              returns. Paddle&apos;s own buyer terms apply to the payment.
            </>,
            "In the iPhone app, Apple sells the subscription and Apple's terms apply to that payment.",
          ],
        },
        {
          title: "What Lanzo is",
          points: [
            "Lanzo is an online course: step-by-step lessons, quizzes, checklists and templates that help you start an online business.",
            "It is education, not financial, legal or tax advice. Every business carries risk. We don't promise any income or result, and examples in lessons are examples, not predictions.",
            "Some lessons link to other companies' tools. Those companies set their own prices and terms. Where a link earns us a commission, it is labelled.",
          ],
        },
        {
          title: "Your account",
          points: [
            "One account is for one person. Keep your sign-in to yourself.",
            "You must be at least 16 to use Lanzo, and 18 (or have a parent's permission) to pay.",
            "You can delete your account any time in Profile. Deleting it does not cancel a running subscription: cancel that first.",
          ],
        },
        {
          title: "Free and Premium",
          points: [
            "The first part of every route is free, with no time limit.",
            `Lanzo Premium opens every route, lesson and toolkit. It costs ${PLANS.monthly.price} a month or ${PLANS.yearly.price} a year (US dollars). The first ${FOUNDING.seats} founding members pay ${FOUNDING.price} a year for as long as their subscription keeps running without a break.`,
            "Sales tax or VAT is added where the law requires it, and shown before you pay.",
            `The yearly plan starts with a ${PLANS.yearly.trialDays}-day free trial. You give a card at the start, and you are charged when the trial ends unless you cancel before then.`,
            "Subscriptions renew automatically at the end of each month or year until you cancel. You can cancel any time: on the website in Profile > Manage or cancel; in the iPhone app in your Apple ID settings. Premium stays open until the end of the period you paid for.",
            "If we ever change a price, we tell you at least 30 days before it applies to you, and you can cancel before then.",
          ],
        },
        {
          title: "Refunds",
          points: [
            <>
              Website payments come with a 14-day money-back guarantee. See the{" "}
              <Link href="/refunds" className="font-medium underline">
                refund policy
              </Link>
              .
            </>,
          ],
        },
        {
          title: "Using the lessons fairly",
          points: [
            "The lessons, pictures and templates belong to Lanzo. Use them to build your own business. Don't copy, resell, share or publish them.",
            "What you write in Lanzo (notes, plans, answers) is yours.",
            "Don't try to break, overload or scrape the site, or get into other people's accounts. We may switch off accounts that do.",
          ],
        },
        {
          title: "Responsibility",
          points: [
            "We work hard to keep the lessons correct and up to date, but rules, platforms and prices change. Check before you spend money.",
            "As far as the law allows, we are not responsible for losses from decisions you make in your business, and our total responsibility is limited to what you paid us in the last 12 months.",
            "Nothing in these terms takes away rights you have as a consumer where you live.",
          ],
        },
        {
          title: "Changes and law",
          points: [
            "We may update these terms. If a change matters for you, we tell you by email or in the app before it applies.",
            `These terms are governed by the laws of ${country}, without taking away the consumer protections of the country you live in.`,
          ],
        },
      ]}
    />
  );
}
