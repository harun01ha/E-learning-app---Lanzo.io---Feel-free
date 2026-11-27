import { PaddleLink } from "@/components/legal/paddle-link";

export const metadata = { title: "Payment", robots: { index: false } };

// Paddle's "default payment link": Paddle sends people here (with
// ?_ptxn=…) to pay an invoice or update their card. Paddle.js opens its
// window by itself once it starts on this page.
export default function PayPage() {
  const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ?? "";
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="font-display text-2xl font-bold">Secure payment</h1>
      <p className="text-muted-foreground mt-2">
        The payment window opens in a moment. Payments are handled by Paddle,
        Lanzo&apos;s reseller.
      </p>
      <PaddleLink token={token} />
    </main>
  );
}
