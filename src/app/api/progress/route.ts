import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { loadCatalog } from "@/lib/learn/catalog";
import { cms } from "@/lib/learn/payload";
import { phaseLessons } from "@/lib/learn/route-math";
import {
  emptySync,
  isSyncedSeenKey,
  summarize,
  type SyncData,
} from "@/lib/learn/sync-merge";
import { getViewer } from "@/lib/learn/viewer";

// The signed-in learner's progress on their account. The phone reads it when
// the app opens and sends a fresh copy a few seconds after each change.

const MAX_BYTES = 512 * 1024;

// The shape a phone sends. Unknown extra fields are kept (older and newer
// app versions add some), but the parts the admin counts must look real:
// lesson names, plain dates and sensible numbers. The app has about 600
// lessons, so far bigger lists are refused.
const MAX_ITEMS = 3000;
const key = z.string().min(1).max(200);
const day = z.string().max(40);
const text = z.string().max(2000).optional();
const capped = <T extends z.ZodType>(value: T) =>
  z
    .record(key, value)
    .refine((r) => Object.keys(r).length <= MAX_ITEMS, "Too many items");

const body = z.object({
  progress: z
    .looseObject({
      done: capped(day),
      routes: capped(day).optional(),
      built: capped(
        z.looseObject({ route: text, title: text, outcome: text, day: text }),
      ).optional(),
      checks: capped(z.number().min(0).max(1000)).optional(),
      checkDays: capped(day).optional(),
      open: capped(z.record(z.string(), z.unknown())).optional(),
      todos: capped(z.record(z.string(), z.unknown())).optional(),
    })
    .nullable(),
  journey: z
    .looseObject({
      chosen: key.nullable().optional(),
      quizDone: day.nullable().optional(),
      weeklyGoal: z.number().int().min(1).max(50).optional(),
    })
    .nullable(),
  work: capped(z.record(z.string(), z.unknown())),
  resetAt: z.number().int().nonnegative().optional(),
  seen: capped(z.string().max(2000))
    .refine((r) => Object.keys(r).every(isSyncedSeenKey), "Unknown mark")
    .optional(),
});

/** The real lesson and route names, so admin counts only real progress. */
async function knownNames() {
  const catalog = await loadCatalog();
  const routes = [...catalog.routes, ...(catalog.setup ? [catalog.setup] : [])];
  return {
    routes: new Set(catalog.routes.map((r) => r.slug)),
    lessons: new Set(
      routes.flatMap((r) =>
        r.phases.flatMap((p) => phaseLessons(p).map((l) => l.slug)),
      ),
    ),
  };
}

async function current() {
  const viewer = await getViewer();
  if (!viewer) return null;
  const owner = `${viewer.kind}:${viewer.id}`;
  const payload = await cms();
  const found = await payload.find({
    collection: "learner-progress",
    where: { owner: { equals: owner } },
    limit: 1,
    depth: 0,
  });
  return { viewer, owner, payload, doc: found.docs[0] ?? null };
}

const noStore = { "Cache-Control": "no-store" };

export async function GET() {
  const me = await current();
  // Not signed in: nothing to sync. A quiet "no content" instead of an
  // error, so the locked screen doesn't log one in the browser.
  if (!me) return new Response(null, { status: 204, headers: noStore });
  return NextResponse.json(
    { owner: me.owner, data: (me.doc?.data as SyncData) ?? emptySync },
    { headers: noStore },
  );
}

export async function PUT(request: NextRequest) {
  const text = await request.text();
  if (text.length > MAX_BYTES)
    return NextResponse.json({ error: "Too large" }, { status: 413 });
  let parsed: SyncData;
  try {
    const result = body.safeParse(JSON.parse(text));
    if (!result.success) throw new Error();
    parsed = result.data as unknown as SyncData;
  } catch {
    return NextResponse.json({ error: "Bad data" }, { status: 400 });
  }
  // Notes are private: never keep them, even if a phone sends them.
  for (const w of Object.values(parsed.work)) w.notes = {};

  const me = await current();
  if (!me)
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  // Another phone chose "Start over" after this phone's copy was made: this
  // copy is old. The phone reads the account's copy and sends again.
  const storedReset = (me.doc?.data as SyncData | undefined)?.resetAt ?? 0;
  if ((parsed.resetAt ?? 0) < storedReset)
    return NextResponse.json(
      { error: "Started over on another phone" },
      { status: 409, headers: noStore },
    );
  const fields = {
    ...summarize(parsed, await knownNames().catch(() => undefined)),
    name: me.viewer.name ?? me.viewer.email ?? me.owner,
    lastActive: new Date().toISOString(),
    data: parsed as unknown as Record<string, unknown>,
  };
  const update = (id: number) =>
    me.payload.update({
      collection: "learner-progress",
      id,
      data: fields,
      depth: 0,
    });
  if (me.doc) await update(me.doc.id);
  else
    try {
      await me.payload.create({
        collection: "learner-progress",
        data: {
          ...fields,
          owner: me.owner,
          tester:
            me.viewer.kind === "tester" ? Number(me.viewer.id) : undefined,
        },
        depth: 0,
      });
    } catch (error) {
      // Two saves at once from a new learner: the other one created the
      // record first, so update it instead.
      const again = await current();
      if (!again?.doc) throw error;
      await update(again.doc.id);
    }
  return NextResponse.json({ ok: true }, { headers: noStore });
}
