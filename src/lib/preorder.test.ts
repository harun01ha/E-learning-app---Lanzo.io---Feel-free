import type { Payload } from "payload";
import { describe, expect, it } from "vitest";

import { FOUNDING_SPOTS, preorderInput, savePreorder } from "./preorder";

type Row = {
  id: number;
  email: string;
  kind: "list" | "founding";
  foundingSpot?: number | null;
  source?: string;
  country?: string;
};

/** Just enough of Payload's local API for the pre-order table, in memory. */
function fakePayload(rows: Row[] = []) {
  let nextId = rows.length + 1;
  const match = (r: Row, where: Record<string, Record<string, unknown>>) =>
    Object.entries(where).every(([field, cond]) => {
      const value = r[field as keyof Row];
      if ("equals" in cond) return value === cond.equals;
      if ("exists" in cond) return (value != null) === cond.exists;
      return true;
    });
  const api = {
    find: async ({ where }: { where: Record<string, never> }) => {
      const docs = rows
        .filter((r) => match(r, where))
        .sort((a, b) => (b.foundingSpot ?? 0) - (a.foundingSpot ?? 0));
      return { docs };
    },
    count: async ({ where }: { where: Record<string, never> }) => ({
      totalDocs: rows.filter((r) => match(r, where)).length,
    }),
    create: async ({ data }: { data: Omit<Row, "id"> }) => {
      if (rows.some((r) => r.email === data.email))
        throw new Error("duplicate email");
      const row = { id: nextId++, ...data };
      rows.push(row);
      return row;
    },
    update: async ({ id, data }: { id: number; data: Partial<Row> }) => {
      const row = rows.find((r) => r.id === id)!;
      Object.assign(row, data);
      return row;
    },
  };
  return { payload: api as unknown as Payload, rows };
}

const input = (email: string, kind: "list" | "founding") =>
  preorderInput.parse({ email, kind });

describe("pre-order sign-ups", () => {
  it("cleans up the email and refuses nonsense", () => {
    expect(input("  Ana@Example.COM ", "list").email).toBe("ana@example.com");
    expect(
      preorderInput.safeParse({ email: "nope", kind: "list" }).success,
    ).toBe(false);
    expect(
      preorderInput.parse({ email: "a@b.co", kind: "list", source: "<x>" })
        .source,
    ).toBeUndefined();
  });

  it("adds someone to the free list once, however often they sign up", async () => {
    const { payload, rows } = fakePayload();
    await savePreorder(payload, input("a@b.co", "list"), "US");
    const again = await savePreorder(payload, input("a@b.co", "list"), "US");
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ kind: "list", country: "US" });
    expect(again).toEqual({ kind: "list", spotsLeft: FOUNDING_SPOTS });
  });

  it("numbers founding spots in order and keeps each person's spot", async () => {
    const { payload } = fakePayload();
    const first = await savePreorder(
      payload,
      input("a@b.co", "founding"),
      null,
    );
    const second = await savePreorder(
      payload,
      input("c@d.co", "founding"),
      null,
    );
    const firstAgain = await savePreorder(
      payload,
      input("a@b.co", "list"),
      null,
    );
    expect(first).toMatchObject({ kind: "founding", spot: 1 });
    expect(second).toEqual({
      kind: "founding",
      spot: 2,
      spotsLeft: FOUNDING_SPOTS - 2,
    });
    expect(firstAgain).toMatchObject({ kind: "founding", spot: 1 });
  });

  it("lets someone on the free list move up to a founding spot", async () => {
    const { payload, rows } = fakePayload();
    await savePreorder(payload, input("a@b.co", "list"), null);
    const result = await savePreorder(
      payload,
      input("a@b.co", "founding"),
      null,
    );
    expect(result).toMatchObject({ kind: "founding", spot: 1 });
    expect(rows).toHaveLength(1);
  });

  it("puts people on the free list once all founding spots are gone", async () => {
    const full: Row[] = Array.from({ length: FOUNDING_SPOTS }, (_, i) => ({
      id: i + 1,
      email: `p${i}@x.co`,
      kind: "founding",
      foundingSpot: i + 1,
    }));
    const { payload, rows } = fakePayload(full);
    const result = await savePreorder(
      payload,
      input("late@x.co", "founding"),
      null,
    );
    expect(result).toEqual({ kind: "full", spotsLeft: 0 });
    expect(rows.at(-1)).toMatchObject({ email: "late@x.co", kind: "list" });
  });

  it("asks for one confirmation email per new sign-up or new spot", async () => {
    const { payload } = fakePayload();
    const sent: string[] = [];
    const note = (r: { kind: string }) => sent.push(r.kind);
    await savePreorder(payload, input("a@b.co", "list"), null, note);
    await savePreorder(payload, input("a@b.co", "list"), null, note);
    await savePreorder(payload, input("a@b.co", "founding"), null, note);
    await savePreorder(payload, input("a@b.co", "founding"), null, note);
    expect(sent).toEqual(["list", "founding"]);
  });
});
