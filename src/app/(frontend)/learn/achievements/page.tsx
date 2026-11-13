import { redirect } from "next/navigation";

/** Rewards now live in Progress; old links still work. */
export default function AchievementsPage() {
  redirect("/learn/progress");
}
