import Link from "next/link";
import { connection } from "next/server";
import type { Payload } from "payload";

const DAY_MS = 86_400_000;

/** The last `days` days (UTC dates, oldest first) with sign-ups per day. */
export function signupsByDay(
  created: string[],
  days: number,
  now = Date.now(),
) {
  const out: { day: string; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--)
    out.push({
      day: new Date(now - i * DAY_MS).toISOString().slice(0, 10),
      count: 0,
    });
  for (const c of created) {
    const hit = out.find((d) => d.day === c.slice(0, 10));
    if (hit) hit.count++;
  }
  return out;
}

async function activeSince(payload: Payload, since: Date) {
  const { docs } = await payload.find({
    collection: "learner-progress",
    where: {
      and: [
        { updatedAt: { greater_than: since.toISOString() } },
        { owner: { like: "tester:" } },
      ],
    },
    limit: 5000,
    depth: 0,
    pagination: false,
    select: { owner: true },
    overrideAccess: true,
  });
  return new Set(docs.map((d) => d.owner)).size;
}

/**
 * Dashboard card: how many people have an account, how many use the app,
 * and how many pay. Members are the "Members" (testers) collection; "active"
 * means their progress was saved in that window (a lesson, tick or to-do).
 */
async function loadStats(payload: Payload) {
  const now = Date.now();
  const ago = (days: number) => new Date(now - days * DAY_MS);
  const [{ docs: members }, active1, active7, active30] = await Promise.all([
    payload.find({
      collection: "testers",
      limit: 10000,
      depth: 0,
      pagination: false,
      select: { createdAt: true, email: true, plan: true },
      overrideAccess: true,
    }),
    activeSince(payload, ago(1)),
    activeSince(payload, ago(7)),
    activeSince(payload, ago(30)),
  ]);
  const created = members.map((m) => String(m.createdAt));
  const since = (days: number) =>
    created.filter((c) => Date.parse(c) > now - days * DAY_MS).length;
  const days = signupsByDay(created, 14, now);
  const stats = [
    { label: "Accounts", value: members.length },
    { label: "New today (24 h)", value: since(1) },
    { label: "New this week", value: since(7) },
    { label: "Saved with email", value: members.filter((m) => m.email).length },
    { label: "Active today", value: active1 },
    { label: "Active this week", value: active7 },
    { label: "Active this month", value: active30 },
    {
      label: "Premium",
      value: members.filter((m) => m.plan === "premium").length,
    },
  ];
  return { days, stats };
}

export async function UsersOverview({ payload }: { payload: Payload }) {
  // Counts are live: render at request time, never prerendered.
  await connection();
  const { days, stats } = await loadStats(payload);
  const max = Math.max(1, ...days.map((d) => d.count));
  const cell = {
    border: "1px solid var(--theme-elevation-150)",
    borderRadius: 8,
    padding: "12px 14px",
  } as const;
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 style={{ margin: "0 0 4px" }}>Users</h2>
      <p style={{ margin: "0 0 16px", color: "var(--theme-elevation-500)" }}>
        Accounts in the app. &quot;Active&quot; means progress was saved (a
        lesson, tick or to-do). Includes your own test accounts.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 12,
        }}
      >
        {stats.map((s) => (
          <div key={s.label} style={cell}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{s.value}</div>
            <div style={{ color: "var(--theme-elevation-500)" }}>{s.label}</div>
          </div>
        ))}
      </div>
      <h3 style={{ margin: "20px 0 8px" }}>Sign-ups, last 14 days</h3>
      <div
        role="img"
        aria-label={days.map((d) => `${d.day}: ${d.count}`).join(", ")}
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 6,
          height: 120,
          ...cell,
        }}
      >
        {days.map((d) => (
          <div
            key={d.day}
            title={`${d.day}: ${d.count}`}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              height: "100%",
              gap: 4,
            }}
          >
            <span style={{ fontSize: 12 }}>{d.count || ""}</span>
            <div
              style={{
                width: "100%",
                height: `${(d.count / max) * 70}%`,
                minHeight: 2,
                borderRadius: 3,
                background: "var(--theme-success-500, #4f46e5)",
              }}
            />
            <span style={{ fontSize: 11, color: "var(--theme-elevation-500)" }}>
              {d.day.slice(8)}
            </span>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 8 }}>
        <Link href="/admin/collections/testers?sort=-createdAt">
          See every member, newest first →
        </Link>
      </p>
    </section>
  );
}
