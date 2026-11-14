import { describe, expect, it } from "vitest";

import { greeting, greetingWord } from "./greeting";

const base = {
  hour: 9,
  weekday: 6,
  today: "2026-11-14",
  previous: "2026-11-13",
};

describe("greetingWord", () => {
  it("welcomes new and returning learners", () => {
    expect(greetingWord({ ...base, previous: null })).toBe("Welcome");
    expect(greetingWord({ ...base, previous: "2026-11-01" })).toBe(
      "Welcome back",
    );
  });
  it("fits the time of day", () => {
    expect(greetingWord({ ...base, hour: 2 })).toBe("Up late");
    expect(["Good morning", "Morning", "Hello", "Happy Saturday"]).toContain(
      greetingWord(base),
    );
    expect(["Good evening", "Hi", "What's up", "Evening"]).toContain(
      greetingWord({ ...base, hour: 20 }),
    );
  });
  it("stays the same all day", () => {
    expect(greetingWord({ ...base, hour: 13 })).toBe(
      greetingWord({ ...base, hour: 15 }),
    );
  });
});

describe("greeting", () => {
  it("adds the name", () => {
    expect(greeting("Hello", "Sara")).toBe("Hello, Sara");
    expect(greeting("Up late", "Sara")).toBe("Up late, Sara?");
    expect(greeting("Hello", null)).toBe("Hello");
  });
});
