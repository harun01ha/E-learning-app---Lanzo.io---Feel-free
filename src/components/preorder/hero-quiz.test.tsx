import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { JOURNEY_KEY } from "@/components/app/journey";
import { QUIZ } from "@/lib/learn/quiz";

import { HeroQuiz, QUIZ_HREF } from "./hero-quiz";

const assign = vi.fn();

function setup(status: number) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("{}", { status })),
  );
  Object.defineProperty(window, "location", {
    configurable: true,
    value: { ...window.location, assign },
  });
  render(<HeroQuiz />);
}

afterEach(() => {
  vi.unstubAllGlobals();
  assign.mockClear();
  localStorage.clear();
});

describe("home page quiz", () => {
  it("shows the quiz's real first question", () => {
    setup(200);
    expect(
      screen.getByRole("heading", { name: QUIZ[0].question }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(QUIZ[0].options.length);
  });

  it("keeps the answer, starts the account and continues at question 2", async () => {
    setup(200);
    fireEvent.click(screen.getByRole("button", { name: /Up to \$300/ }));
    await waitFor(() => expect(assign).toHaveBeenCalledWith(QUIZ_HREF));
    expect(fetch).toHaveBeenCalledWith("/api/start", { method: "POST" });
    const journey = JSON.parse(localStorage.getItem(JOURNEY_KEY) ?? "{}");
    expect(journey.answers).toEqual({ [QUIZ[0].id]: "low" });
  });

  it("explains a busy network instead of moving on", async () => {
    setup(429);
    fireEvent.click(screen.getByRole("button", { name: /Almost nothing/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /Lots of people/,
    );
    expect(assign).not.toHaveBeenCalled();
  });
});
