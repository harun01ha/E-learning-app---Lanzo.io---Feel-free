import { Check, Flag } from "lucide-react";

const steps = [
  "Pick 3 products from the list",
  "Check each supplier's delivery time",
  "Write down the real cost of each",
];

/**
 * A small phone that plays a lesson on a loop: three ticks, the bar fills,
 * the milestone pops. Drawn in code, so it is always sharp and up to date.
 * With reduced motion it shows the finished lesson, still.
 */
export function PhoneDemo() {
  return (
    <div
      aria-hidden="true"
      className="bg-foreground relative mx-auto w-[260px] rounded-[44px] p-2.5 shadow-[0_40px_80px_-30px_oklch(0.3_0.12_268/0.45)]"
    >
      <div className="bg-background relative overflow-hidden rounded-[36px] px-4 pt-9 pb-5">
        <div className="bg-foreground absolute top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full" />
        <p className="text-muted-foreground text-[10px] font-semibold tracking-wide uppercase">
          Shopify dropshipping · Phase 1
        </p>
        <p className="font-display mt-1 text-[17px] leading-tight font-bold">
          Quick win: find your first product
        </p>
        <div className="bg-muted mt-3 h-1.5 overflow-hidden rounded-full">
          <div className="bg-primary demo-bar h-full rounded-full" />
        </div>
        <ul className="mt-4 grid gap-2">
          {steps.map((step, i) => (
            <li
              key={step}
              className="bg-card flex items-center gap-2.5 rounded-2xl border p-2.5"
            >
              <span
                className={`demo-tick demo-tick-${i + 1} flex size-6 shrink-0 items-center justify-center rounded-full border-2`}
              >
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span className="text-[12.5px] leading-snug">{step}</span>
            </li>
          ))}
        </ul>
        <div className="demo-milestone bg-reward-soft text-reward-ink mt-4 flex items-center gap-2 rounded-2xl p-3 text-[12.5px] font-semibold">
          <span className="bg-reward text-reward-foreground flex size-7 items-center justify-center rounded-full">
            <Flag className="size-3.5" />
          </span>
          Milestone reached: product picked
        </div>
        <div className="bg-primary text-primary-foreground mt-4 flex h-10 items-center justify-center rounded-full text-[13px] font-semibold">
          Next lesson
        </div>
      </div>
    </div>
  );
}
