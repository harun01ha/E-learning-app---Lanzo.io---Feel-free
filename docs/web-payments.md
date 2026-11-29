# Website payments (Paddle)

Lanzo sells Premium on the website through Paddle. Paddle is the "merchant of
record": it sells to the customer, adds VAT or sales tax, takes the card,
sends receipts and handles refunds, then pays Lanzo. Card details never reach
our servers.

## How it works

1. A free member taps a plan on the paywall (`/learn/premium` or a locked
   lesson). Their account must be saved (with an email) first.
2. `POST /api/checkout` checks they are signed in and not already Premium, and
   answers with the Paddle price id and their member id (`lanzo_member`).
3. Paddle's checkout window opens over the page (Paddle.js, loaded only then).
4. When the payment is done, the page calls `POST /api/billing/refresh` with
   the transaction id. The server asks Paddle's API about it (it must belong to
   this member) and saves the subscription on the member row. Premium opens.
5. Paddle also calls `POST /api/billing/paddle` (signed webhook) on every
   change: renewals, cancellations, failed cards, refunds. We take only the
   subscription id from the event and ask Paddle's API for the current state.

The member row (admin: Beta > Members > Membership) holds Paid through = Web,
Status, Product (`web_yearly`, `web_monthly`, `web_founding`), Paid until and
the Paddle ids. RevenueCat (Apple) never removes a web membership, and an
ended web subscription never removes Apple or team Premium.

Inside the iPhone app the web checkout never shows (Apple's rules).

## Switches (Vercel environment variables)

| Name                              | What                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `PAYMENTS_LIVE`                   | `on` shows the web checkout                                                     |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` | Client-side token (`test_…` sandbox, `live_…` real). Redeploy after changing it |
| `PADDLE_API_KEY`                  | API key (secret)                                                                |
| `PADDLE_WEBHOOK_SECRET`           | The webhook's secret key, `pdl_ntfset_…` (secret)                               |
| `PADDLE_PRICE_YEARLY`             | Price id `pri_…` for $299.99/year with a 3-day trial                            |
| `PADDLE_PRICE_MONTHLY`            | Price id for $29.99/month                                                       |
| `PADDLE_PRICE_FOUNDING`           | Price id for $69.99/year (optional; hides founding when empty)                  |

The checkout stays hidden until `PAYMENTS_LIVE=on` and the first six are set.
Sandbox and live are separate Paddle accounts with separate keys and price ids:
swap all of them together.

## Setup steps for Harun

### A. Test account first (sandbox-vendors.paddle.com)

1. **Catalog > Products > New product**: "Lanzo Premium", tax category
   "Standard digital goods".
2. Add three prices in USD: Yearly $299.99 every 1 year with a 3-day trial;
   Monthly $29.99 every 1 month; Founding $69.99 every 1 year. Copy each
   price id (`pri_…`).
3. **Developer tools > Authentication**: create a client-side token and an
   API key (read and write).
4. **Developer tools > Notifications > New destination**: URL
   `https://lanzo.io/api/billing/paddle`, type Webhook, events: all
   `subscription.*` events and `transaction.completed`. Save, then copy its
   secret key.
5. **Checkout > Checkout settings**: Default payment link
   `https://lanzo.io/pay`.
6. In Vercel (Settings > Environment Variables, Production), add the seven
   values above with `PAYMENTS_LIVE=on`, then redeploy.
7. Test with Paddle's test card `4242 4242 4242 4242`, any future date, CVC
   `100`.

### B. Real account (vendors.paddle.com)

1. Fill in the business details as an individual, with your ID.
2. **Checkout > Website approval**: add `lanzo.io`. Paddle checks the home
   page, `/pricing`, `/terms`, `/refunds` and `/privacy`.
3. When approved, repeat steps A1–A5 in the live account and replace the
   Vercel values with the live ones (token starts with `live_`).
4. Move Vercel to Pro ($20/month): the free Hobby plan doesn't allow
   commercial use.

## Live catalog (created 2026-11-27)

Product `pro_01m8f52abpfmhz5xjp0mzbkkfn` "Lanzo Premium" (Standard digital goods).

| Plan     | Live price id                    | What                            |
| -------- | -------------------------------- | ------------------------------- |
| Monthly  | `pri_01m8f53mdg887x5sx88dax1p9h` | $29.99 every month              |
| Yearly   | `pri_01m8f55f6hyzy0c67nhw4kraah` | $299.99 every year, 3-day trial |
| Founding | `pri_01m8f56df470vs3y2nyv4kj98z` | $69.99 every year               |

Live webhook: `https://lanzo.io/api/billing/paddle`, `transaction.completed`
and all `subscription.*` events. Its secret goes into `PADDLE_WEBHOOK_SECRET`
only when the live keys replace the sandbox ones (never recreate the
destination: that changes the secret).

The webhook also refuses callers that aren't on Paddle's own list of sender
addresses (`/ips` on Paddle's API, fetched live and cached for an hour).

## Billing section in Settings (2026-11-29)

- Change plan: `POST /api/billing/change-plan {plan, confirm}`. Without
  `confirm` it asks Paddle for a preview (amount due today); with it, it
  updates the subscription (`prorated_immediately`, `prevent_change` if the
  payment fails) and saves the result. Only monthly and yearly swap, only
  on an active subscription that belongs to the member.
- `/api/billing/portal?to=payment` and `?to=cancel` open Paddle's card
  update and cancel steps directly; no `to` opens the overview (receipts).
