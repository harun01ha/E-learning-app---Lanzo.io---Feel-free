"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";

import type { LiveStats, Money } from "@/lib/admin/live-stats";
import { stopCountingThisBrowser } from "@/lib/analytics";

const EVERY_MS = 30_000;
const HIDE_UAE_KEY = "lanzo:admin-hide-uae";

/** "$29.99", or "$29.99 + €10.00" when there are several currencies. */
export function formatMoney(m: Money | undefined) {
  const parts = Object.entries(m ?? {}).filter(([, v]) => v !== 0);
  if (parts.length === 0) return "$0";
  return parts
    .map(([currency, v]) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        minimumFractionDigits: v % 100 === 0 ? 0 : 2,
      }).format(v / 100),
    )
    .join(" + ");
}

/** "just now", "3 min ago", "2 h ago". */
export function ago(iso: string, now = Date.now()) {
  const s = Math.max(0, Math.round((now - Date.parse(iso)) / 1000));
  if (!Number.isFinite(s)) return "";
  if (s < 45) return "just now";
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86_400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86_400)} d ago`;
}

function dubaiTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    timeZone: "Asia/Dubai",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const muted = { color: "var(--theme-elevation-500)" } as const;
const card: CSSProperties = {
  border: "1px solid var(--theme-elevation-150)",
  borderRadius: 8,
  padding: "12px 14px",
  minWidth: 0,
};
const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))",
  gap: 12,
};

function Tile({
  value,
  label,
  big,
}: {
  value: string | number;
  label: string;
  big?: boolean;
}) {
  return (
    <div
      style={big ? { ...card, borderColor: "var(--theme-success-500)" } : card}
    >
      <div
        style={{
          fontSize: big ? 32 : 24,
          fontWeight: 700,
          lineHeight: 1.15,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </div>
      <div style={muted}>{label}</div>
    </div>
  );
}

function Panel({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ marginBottom: 28 }}>
      <h3 style={{ margin: "0 0 4px" }}>{title}</h3>
      {note && <p style={{ margin: "0 0 12px", ...muted }}>{note}</p>}
      {children}
    </section>
  );
}

function Problem({ text }: { text: string }) {
  return (
    <p
      style={{
        ...card,
        margin: 0,
        borderColor: "var(--theme-warning-500, #d97706)",
      }}
    >
      {text}
    </p>
  );
}

function List({
  title,
  rows,
  empty,
}: {
  title: string;
  rows: { label: string; value: string | number; sub?: string }[];
  empty: string;
}) {
  return (
    <div style={card}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{title}</div>
      {rows.length === 0 ? (
        <div style={muted}>{empty}</div>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {rows.map((r, i) => (
            <li
              key={`${r.label}-${i}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                padding: "4px 0",
                borderTop: i ? "1px solid var(--theme-elevation-100)" : "none",
              }}
            >
              <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                {r.label}
                {r.sub && (
                  <span style={{ ...muted, fontSize: 12 }}> · {r.sub}</span>
                )}
              </span>
              <span style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                {r.value}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Dashboard card at the top of the admin: who is on lanzo.io right now, who
 * is signed in to the app, and the money from website payments. Refreshes
 * itself every 30 seconds while the tab is open. The team's own visits,
 * accounts and test payments are left out.
 */
export function LiveDashboard() {
  const [stats, setStats] = useState<LiveStats | null>(null);
  const [failed, setFailed] = useState(false);
  const [hideUae, setHideUae] = useState(true);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    // Opening the admin means this is the team's browser: never count it
    // as a visitor again.
    stopCountingThisBrowser();
    // Read after the first render, so the page matches the server's copy.
    const t = setTimeout(() => {
      try {
        if (localStorage.getItem(HIDE_UAE_KEY) === "0") setHideUae(false);
      } catch {
        // Storage blocked: keep the default.
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/live-stats?hideUae=${hideUae ? 1 : 0}`, {
        credentials: "include",
        cache: "no-store",
      });
      if (!res.ok) throw new Error();
      setStats((await res.json()) as LiveStats);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [hideUae]);

  useEffect(() => {
    const first = setTimeout(() => void load(), 0);
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, EVERY_MS);
    const tick = setInterval(() => setNow(Date.now()), 5_000);
    const onShow = () => {
      if (document.visibilityState === "visible") void load();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      clearInterval(tick);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, [load]);

  const toggleUae = () => {
    const next = !hideUae;
    setHideUae(next);
    try {
      localStorage.setItem(HIDE_UAE_KEY, next ? "1" : "0");
    } catch {
      // Storage blocked: works for this visit only.
    }
  };

  const v = stats?.visitors;
  const s = stats?.signedIn;
  const r = stats?.revenue;

  return (
    <section style={{ marginBottom: 40 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0 }}>
          <span
            aria-hidden
            style={{
              display: "inline-block",
              width: 10,
              height: 10,
              borderRadius: 99,
              marginRight: 8,
              background: failed
                ? "var(--theme-error-500, #dc2626)"
                : "var(--theme-success-500, #16a34a)",
            }}
          />
          Live
        </h2>
        <span style={muted}>
          {failed
            ? "Couldn't refresh. Trying again in 30 seconds."
            : stats
              ? `Updated ${ago(stats.at, now)} · refreshes every 30 seconds · times in Dubai`
              : "Loading…"}
        </span>
      </div>

      <Panel
        title="On the website now"
        note="People with lanzo.io open (seen in the last 5 minutes). Your own browsers are left out once you open this admin or sign in with your account on them, or open lanzo.io/?notrack."
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
            cursor: "pointer",
          }}
        >
          <input type="checkbox" checked={hideUae} onChange={toggleUae} />
          Hide visitors from the UAE (most likely you or your team)
        </label>
        {!v ? (
          <p style={muted}>Loading…</p>
        ) : !v.ok ? (
          <Problem text={v.reason} />
        ) : (
          <>
            <div style={grid}>
              <Tile big value={v.now} label="Right now" />
              <Tile value={v.last30min} label="Last 30 minutes" />
              <Tile value={v.today} label="Today" />
              <Tile value={v.week} label="Last 7 days" />
            </div>
            {hideUae && (v.hiddenUae.now > 0 || v.hiddenUae.today > 0) && (
              <p style={{ margin: "8px 0 0", ...muted }}>
                Hidden from the UAE: {v.hiddenUae.now} now, {v.hiddenUae.today}{" "}
                today.
              </p>
            )}
            <div
              style={{
                ...grid,
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                marginTop: 12,
              }}
            >
              <List
                title="Who is on the site now"
                empty="Nobody right now."
                rows={v.people.map((p) => ({
                  label: p.page,
                  sub: [p.country, p.from].filter(Boolean).join(", "),
                  value: ago(p.lastSeen, now),
                }))}
              />
              <List
                title="Where they came from today"
                empty="No visits yet today."
                rows={v.sources.map((x) => ({
                  label: x.source,
                  value: x.visitors,
                }))}
              />
              <List
                title="Top pages today"
                empty="No visits yet today."
                rows={v.topPages.map((x) => ({
                  label: x.page,
                  value: x.visitors,
                }))}
              />
              <List
                title="Countries today"
                empty="No visits yet today."
                rows={v.countries.map((x) => ({
                  label: x.country,
                  value: x.visitors,
                }))}
              />
            </div>
          </>
        )}
      </Panel>

      <Panel
        title="Signed in to the app"
        note="Members with the app open (it checks in once a minute while it is on screen). Your own accounts are left out."
      >
        {!s ? (
          <p style={muted}>Loading…</p>
        ) : (
          <>
            <div style={grid}>
              <Tile big value={s.now} label="Right now" />
              <Tile value={s.last30min} label="Last 30 minutes" />
              <Tile value={s.today} label="Today" />
              <Tile value={s.week} label="Last 7 days" />
            </div>
            {s.people.length > 0 && (
              <div style={{ marginTop: 12, maxWidth: 520 }}>
                <List
                  title="Signed in, last 30 minutes"
                  empty=""
                  rows={s.people.map((p) => ({
                    label: p.name,
                    sub: p.plan,
                    value: ago(p.lastSeen, now),
                  }))}
                />
              </div>
            )}
          </>
        )}
      </Panel>

      <Panel
        title="Revenue (website payments)"
        note="From Paddle. Amounts are what customers paid, tax included. Your own test payments are not counted. iPhone (Apple) sales will show here once the app is in the App Store."
      >
        {!r ? (
          <p style={muted}>Loading…</p>
        ) : !r.ok ? (
          <Problem text={r.reason} />
        ) : (
          <>
            <div style={grid}>
              <Tile
                big
                value={formatMoney(r.mrr)}
                label="Monthly recurring (MRR)"
              />
              <Tile value={r.paying} label="Paying subscribers" />
              <Tile
                value={r.trialing}
                label={`In free trial${r.trialing ? ` (+${formatMoney(r.trialMrr)}/mo if they stay)` : ""}`}
              />
              <Tile value={formatMoney(r.today)} label="Sales today" />
              <Tile value={formatMoney(r.week)} label="Sales, last 7 days" />
              <Tile value={formatMoney(r.month)} label="Sales this month" />
              <Tile value={formatMoney(r.allTime)} label="Sales, all time" />
              <Tile
                value={formatMoney(r.youKeep)}
                label="You keep (after Paddle fee and tax)"
              />
              <Tile
                value={formatMoney(r.refunds)}
                label={`Refunded (${r.refundCount})`}
              />
            </div>
            {r.tests.count > 0 && (
              <p style={{ margin: "8px 0 0", ...muted }}>
                Not counted: {r.tests.count} test payment
                {r.tests.count === 1 ? "" : "s"} by you (
                {formatMoney(r.tests.amount)}).
              </p>
            )}
            <div style={{ marginTop: 12, maxWidth: 720 }}>
              <List
                title="Latest payments"
                empty="No payments yet."
                rows={r.sales.map((x) => ({
                  label: x.email ?? "Unknown customer",
                  sub: [
                    x.plan,
                    dubaiTime(x.when),
                    x.refunded ? "refunded" : null,
                    x.test ? "your test, not counted" : null,
                  ]
                    .filter(Boolean)
                    .join(", "),
                  value: formatMoney(x.amount),
                }))}
              />
            </div>
          </>
        )}
      </Panel>
    </section>
  );
}
