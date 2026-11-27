import { Contact, LegalPage } from "@/components/legal/legal-page";
import { PLANS } from "@/lib/billing/plans";
import { legalInfo } from "@/lib/legal";

export const metadata = {
  title: "Refunds",
  description: "Lanzo's 14-day money-back guarantee and how to cancel.",
};

export default function RefundsPage() {
  const { email } = legalInfo(process.env);
  return (
    <LegalPage
      title="Refund policy"
      updated="27 November 2026"
      intro={
        <p>
          If Lanzo Premium isn&apos;t right for you, you get your money back. No
          forms to argue with.
        </p>
      }
      sections={[
        {
          title: "14-day money-back guarantee",
          points: [
            "For any website payment (monthly, yearly or founding), ask within 14 days of the charge and you get a full refund.",
            `On the yearly plan's ${PLANS.yearly.trialDays}-day free trial you pay nothing if you cancel before it ends, so there is nothing to refund.`,
            "After a refund, Premium closes. Your account, your progress and the free part of every route stay yours.",
          ],
        },
        {
          title: "How to ask",
          points: [
            <>
              Reply to the receipt email from Paddle, or find your order at
              paddle.net. Paddle is our reseller and handles refunds.
            </>,
            <>
              Or email us at <Contact email={email} /> with the email you paid
              with. We answer within 2 working days.
            </>,
            "Refunds go back to the card or account you paid with. Your bank may take 5 to 10 days to show it.",
          ],
        },
        {
          title: "Cancelling",
          points: [
            "Cancel any time in Profile > Manage or cancel. You won't be charged again, and Premium stays open until the end of the period you paid for.",
            "Cancelling after the 14 days doesn't refund the current month or year, but nothing more is ever charged.",
          ],
        },
        {
          title: "Bought in the iPhone app?",
          points: [
            "Apple takes payments in the app, so Apple handles those refunds. Ask at reportaproblem.apple.com.",
          ],
        },
      ]}
    />
  );
}
