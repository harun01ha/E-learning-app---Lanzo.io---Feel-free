import { describe, expect, it } from "vitest";

import { mergeTodos, todoItems, topTodos, type TodoRecord } from "./todos";

const open = {
  niche: {
    route: "kdp",
    title: "Pick your niche",
    action: "Make your niche table",
    day: "2026-11-10",
  },
};

describe("todoItems", () => {
  it("lists open lesson actions and own to-dos, open first", () => {
    const todos: Record<string, TodoRecord> = {
      "own:a": {
        title: "Buy the domain",
        when: "later",
        created: "2026-11-12",
        updated: 1,
      },
      "own:b": {
        title: "Call the accountant",
        done: "2026-11-13",
        created: "2026-11-09",
        updated: 2,
      },
      "own:c": {
        title: "Gone",
        created: "2026-11-01",
        updated: 3,
        deleted: true,
      },
    };
    const items = todoItems({ open, built: {}, todos });
    expect(items.map((i) => i.id)).toEqual(["lesson:niche", "own:a", "own:b"]);
    expect(items[0]).toMatchObject({
      kind: "lesson",
      title: "Make your niche table",
      when: "today",
      done: null,
    });
    expect(topTodos(items).map((i) => i.id)).toEqual(["lesson:niche", "own:a"]);
  });

  it("keeps a lesson action done from the list, not every built one", () => {
    const built = {
      niche: {
        route: "kdp",
        title: "Pick your niche",
        outcome: "Your niche",
        day: "2026-11-14",
      },
      other: { route: "kdp", title: "x", outcome: "y", day: "2026-11-14" },
    };
    const todos = {
      "lesson:niche": {
        created: "2026-11-10",
        updated: 1,
        steps: [{ id: "1", text: "List 10 ideas", done: true }],
      },
    };
    const items = todoItems({ open, built, todos });
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      done: "2026-11-14",
      steps: [{ done: true }],
    });
  });
});

describe("mergeTodos", () => {
  it("keeps the newest change of each to-do", () => {
    const local = {
      "own:a": { title: "new", created: "d", updated: 5 },
      "own:b": { title: "old", created: "d", updated: 1 },
    };
    const remote = {
      "own:a": { title: "older", created: "d", updated: 2 },
      "own:b": { title: "deleted", created: "d", updated: 3, deleted: true },
      "own:c": { title: "other phone", created: "d", updated: 1 },
    };
    const merged = mergeTodos(local, remote)!;
    expect(merged["own:a"].title).toBe("new");
    expect(merged["own:b"].deleted).toBe(true);
    expect(merged["own:c"].title).toBe("other phone");
    expect(mergeTodos(undefined, remote)).toBe(remote);
  });
});
