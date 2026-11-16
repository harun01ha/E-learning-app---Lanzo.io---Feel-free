import type { LastLesson } from "@/components/app/progress";

import { cms } from "./payload";
import type { SyncData } from "./sync-merge";
import type { Viewer } from "./viewer";

/**
 * What Home can draw before the app's code has loaded: the account's saved
 * copy of where the learner is. On a slow connection this shows the real
 * "Continue building" card seconds earlier; once the code loads, this
 * phone's own copy takes over.
 */
export type FirstPaint = {
  done: Record<string, string>;
  routes: Record<string, string>;
  last: LastLesson | null;
  /** Has the learner picked a route or finished the quiz? */
  started: boolean;
};

export async function loadFirstPaint(viewer: Viewer): Promise<FirstPaint> {
  const empty = { done: {}, routes: {}, last: null, started: false };
  try {
    const payload = await cms();
    const found = await payload.find({
      collection: "learner-progress",
      where: { owner: { equals: `${viewer.kind}:${viewer.id}` } },
      limit: 1,
      depth: 0,
    });
    const data = found.docs[0]?.data as SyncData | undefined;
    if (!data) return empty;
    return {
      done: data.progress?.done ?? {},
      routes: data.progress?.routes ?? {},
      last: data.progress?.last ?? null,
      started: Boolean(data.journey?.chosen || data.journey?.quizDone),
    };
  } catch {
    return empty;
  }
}
