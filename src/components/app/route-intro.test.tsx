import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { introSeen, RouteIntro, type RouteIntroData } from "./route-intro";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

// What the account's saved copy holds, applied when it "arrives".
let fromAccount: Record<string, string> = {};
vi.mock("./progress-sync", () => ({
  accountLoaded: async () => {
    for (const [k, v] of Object.entries(fromAccount))
      localStorage.setItem(k, v);
  },
}));

const data: RouteIntroData = {
  slug: "kdp",
  name: "Amazon KDP",
  summary: "Publish a book on Amazon.",
  intro: [{ title: "Books", text: "You write, Amazon prints and ships." }],
  facts: ["24 phases · 161 lessons"],
  phases: [
    { title: "Quick win", outcome: "A first page", free: true, quickWin: true },
  ],
};

beforeAll(() => {
  // jsdom has no modal dialogs yet.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});

afterEach(() => {
  fromAccount = {};
  localStorage.clear();
  push.mockClear();
});

function toLastScreen() {
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
}

describe("route intro wall", () => {
  it("never opens by itself again once the account has seen it", async () => {
    fromAccount = { "obapp:intro:kdp": "2026-11-27" };
    const { container } = render(<RouteIntro data={data} />);
    await new Promise((r) => setTimeout(r, 20));
    expect(container.querySelector("dialog")!.open).toBe(false);
  });

  it("'Start the route' closes on the roadmap instead of opening a lesson", async () => {
    const { container } = render(<RouteIntro data={data} />);
    const dialog = container.querySelector("dialog")!;
    await waitFor(() => expect(dialog.open).toBe(true));

    toLastScreen();
    fireEvent.click(screen.getByRole("button", { name: /Start the route/ }));

    expect(dialog.open).toBe(false);
    expect(push).not.toHaveBeenCalled();
    expect(introSeen("kdp")).toBe(true);
  });

  it("hands 'Start the route' to the quiz result when it has its own", () => {
    const onStart = vi.fn();
    const { rerender } = render(
      <RouteIntro data={data} auto={false} onStart={onStart} />,
    );
    rerender(
      <RouteIntro data={data} auto={false} onStart={onStart} openCount={1} />,
    );

    toLastScreen();
    fireEvent.click(screen.getByRole("button", { name: /Start the route/ }));

    expect(onStart).toHaveBeenCalledOnce();
  });
});
