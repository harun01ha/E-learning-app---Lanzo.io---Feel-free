import { PrivateBeta } from "@/components/app/gate";

export const metadata = { title: "Invite link" };

// Where an invite link that no longer works lands.
export default function JoinPage() {
  return <PrivateBeta expired />;
}
