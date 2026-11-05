import { Callout } from "@/components/learn/callout";
import {
  LessonPlayer,
  type LessonStep,
} from "@/components/learn/lesson-player";
import { PROFIT_SHEET_KEY } from "@/components/learn/plan-so-far";
import {
  currentLesson,
  learner,
  nextLesson,
} from "@/components/learn/preview-data";

export const metadata = { title: "The profit sheet" };

// Lesson text from content/lessons/ecommerce-foundations/03-the-profit-sheet.md,
// split into short steps. In M2 this comes from the CMS instead.

const columns: [string, string][] = [
  ["A. Product", "Its name"],
  [
    "B. Selling price",
    'What the customer pays, including shipping if shipping is "free"',
  ],
  [
    "C. Tax inside the price",
    "Only if your prices include VAT (EU). Otherwise 0",
  ],
  ["D. Revenue", "B − C. The money that is really yours"],
  ["E. Product cost", "What the supplier charges for the item"],
  ["F. Shipping cost", "What the supplier charges to ship to your customer"],
  [
    "G. Duties and import fees",
    "If you or your supplier pay them for your country (Phase 4 covers this)",
  ],
  ["H. Payment fee", "Your provider's percentage × B, plus its fixed fee"],
  ["I. Apps per order", "Monthly app costs ÷ the orders you expect per month"],
  [
    "J. Refund allowance",
    "A share of the price you expect to lose to refunds and problems",
  ],
  ["K. Total cost before ads", "E + F + G + H + I + J"],
  ["L. Profit before ads", "D − K"],
  ["M. Margin before ads", "L ÷ D, as a percentage"],
];

const example: [string, string, boolean?][] = [
  ["Selling price (B)", "$39.99"],
  ["Tax inside the price (C)", "$0 (US sales tax is added on top)"],
  ["Revenue (D)", "$39.99"],
  ["Product cost (E)", "$9.00"],
  ["Shipping cost (F)", "$6.00"],
  ["Duties (G)", "$0 in this example"],
  ["Payment fee (H)", "2.9% × 39.99 + $0.30 = $1.46"],
  ["Apps per order (I)", "$0.50"],
  ["Refund allowance (J)", "5% × 39.99 = $2.00"],
  ["Total before ads (K)", "$18.96", true],
  ["Profit before ads (L)", "$21.03", true],
  ["Margin (M)", "53%", true],
];

function Table({
  head,
  rows,
}: {
  head: [string, string];
  rows: [string, string, boolean?][];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border">
      <table className="w-full text-left text-[15px]">
        <thead className="bg-muted text-muted-foreground text-xs">
          <tr>
            <th scope="col" className="px-3 py-2 font-semibold">
              {head[0]}
            </th>
            <th scope="col" className="px-3 py-2 font-semibold">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map(([a, b, strong]) => (
            <tr
              key={a}
              className={strong ? "bg-success-soft font-semibold" : undefined}
            >
              <th scope="row" className="px-3 py-2.5 align-top font-medium">
                {a}
              </th>
              <td className="px-3 py-2.5 align-top">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const steps: LessonStep[] = [
  {
    kind: "content",
    title: "Why this sheet matters",
    minutes: 2,
    body: (
      <>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Build the one sheet that tells you what each sale really leaves you,
          before any ads.
        </p>
        <p>
          Most beginner stores that fail never knew their real profit per sale.
          They counted the product price and forgot fees, refunds and tax.
        </p>
        <p>
          This sheet makes every cost visible, so you only test products that
          can actually make money.
        </p>
        <Callout kind="tip">
          By the end, your profit sheet works with a sample product.
        </Callout>
      </>
    ),
  },
  {
    kind: "content",
    title: "Set up the sheet",
    minutes: 5,
    body: (
      <>
        <p>
          Open a new Google Sheet or Excel file and name it &quot;Profit
          sheet&quot;. Make one row per product and these 13 columns:
        </p>
        <Table head={["Column", "What goes in it"]} rows={columns} />
      </>
    ),
  },
  {
    kind: "content",
    title: "Try it with an example",
    minutes: 5,
    body: (
      <>
        <p>
          These are <strong>example figures</strong> to show how the sheet
          works. Only the payment fee is a real rate: Shopify&apos;s Basic plan
          rate for online card payments, as shown on Shopify&apos;s US pricing
          page on 26 October 2026.
        </p>
        <Table head={["Item", "Example (US store)"]} rows={example} />
        <p>
          This product leaves about $21 per sale <strong>before</strong> you pay
          to find the customer. The next lesson shows how much of that you can
          spend on ads.
        </p>
      </>
    ),
  },
  {
    kind: "content",
    title: "Three things to watch",
    minutes: 3,
    body: (
      <>
        <Callout kind="warning">
          In the EU, prices shown to consumers must include taxes and delivery
          charges. If you sell for €39.99 with VAT included, part of that is the
          government&apos;s. Put it in column C.
        </Callout>
        <Callout kind="tip">
          Selling to customers abroad usually costs more in card fees. On
          Shopify&apos;s US pricing page, international cards add 1% to the
          rate. Use the rate for <strong>your</strong> provider and country.
        </Callout>
        <Callout kind="mistake">
          Don&apos;t leave the refund allowance at zero. Some parcels get lost,
          some customers change their mind and some products break. Plan for it,
          or every problem eats into profit you thought you had.
        </Callout>
      </>
    ),
  },
  {
    kind: "checklist",
    title: "Check your sheet",
    minutes: 2,
    listTitle: "My profit sheet",
    items: [
      "The sheet has all 13 columns",
      "I filled one row with the example and got the same result",
      "I added a second row with a product I like, using my best guesses",
    ],
  },
  {
    kind: "task",
    title: "Your task: test your sheet",
    minutes: 3,
    body: (
      <p>
        Copy in the worked example and check you get <strong>$21.03</strong>{" "}
        profit before ads. Then add one row with any product you find
        interesting and write its margin here. Guesses are fine for now.
      </p>
    ),
    placeholder: "Example check: $21.03 ✓\nMy product: … Margin: …%",
  },
];

export default function LessonPreview() {
  return (
    <LessonPlayer
      storageKey={PROFIT_SHEET_KEY}
      backHref="/preview/dropshipping"
      phaseLabel={`Phase ${currentLesson.phase} · Lesson ${currentLesson.number} of 8`}
      title={currentLesson.title}
      doneHeadline="You know your real profit per sale"
      steps={steps}
      xp={50}
      streakDays={learner.streakDays}
      next={nextLesson}
      continueHref="/preview/dropshipping"
      startStep={4}
    />
  );
}
