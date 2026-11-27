import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { JOURNEY_KEY } from "@/components/app/journey";
import { QUIZ, rankRoutes } from "@/lib/learn/quiz";

import { APP_ORDER, HeroQuiz, startHref } from "./hero-quiz";
import { showcaseRoutes } from "./routes";

const assign = vi.fn();

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("{}")),
  );
  Object.defineProperty(window, "location", {
    configurable: true,
    value: { ...window.location, assign },
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  assign.mockClear();
  localStorage.clear();
});

const journey = () => JSON.parse(localStorage.getItem(JOURNEY_KEY) ?? "{}");

async function answerAll() {
  for (const q of QUIZ) {
    const heading = await screen.findByRole("heading", { name: q.question });
    expect(heading).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: q.options[0].label }));
    await act(async () => {
      vi.advanceTimersByTime(300);
    });
  }
}

describe("home page quiz", () => {
  it("knows every route the app ranks", () => {
    expect([...APP_ORDER].sort()).toEqual(
      showcaseRoutes.map((r) => r.slug).sort(),
    );
  });

  it("asks every question on the page, without leaving it", async () => {
    render(<HeroQuiz />);
    await answerAll();
    expect(assign).not.toHaveBeenCalled();
    // No account is made yet: the only request warms up the roadmap page.
    expect(fetch).not.toHaveBeenCalledWith("/api/start", expect.anything());
    expect(vi.mocked(fetch).mock.calls.map((c) => c[0])).toEqual([
      expect.stringMatching(/^\/learn\/routes\/[\w-]+\?signin$/),
    ]);
    expect(Object.keys(journey().answers)).toHaveLength(QUIZ.length);
    expect(journey().quizDone).toBeTruthy();
  });

  it("shows the matched route, then Get started opens log in for it", async () => {
    render(<HeroQuiz />);
    await answerAll();
    const answers = Object.fromEntries(
      QUIZ.map((q) => [q.id, q.options[0].id]),
    );
    const [best] = rankRoutes(answers, APP_ORDER);
    const name = showcaseRoutes.find((r) => r.slug === best.slug)!.name;
    expect(screen.getByRole("heading", { name })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Get started/ }));
    expect(assign).toHaveBeenCalledWith(startHref(best.slug));
    expect(startHref(best.slug)).toBe(`/learn/routes/${best.slug}?signin`);
    expect(journey().chosen).toBe(best.slug);
  });

  it("goes back a question", async () => {
    render(<HeroQuiz />);
    await screen.findByRole("heading", { name: QUIZ[0].question });
    fireEvent.click(
      screen.getByRole("button", { name: QUIZ[0].options[1].label }),
    );
    await act(async () => {
      vi.advanceTimersByTime(300);
    });
    expect(
      screen.getByRole("heading", { name: QUIZ[1].question }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Back/ }));
    expect(
      screen.getByRole("heading", { name: QUIZ[0].question }),
    ).toBeInTheDocument();
  });

  it("lets someone who knows their route skip the quiz", async () => {
    render(<HeroQuiz />);
    await screen.findByRole("heading", { name: QUIZ[0].question });
    fireEvent.click(
      screen.getByRole("button", { name: /I already know my route/ }),
    );
    const route = showcaseRoutes[2];
    fireEvent.click(
      screen.getByRole("button", { name: new RegExp(route.name) }),
    );
    expect(assign).toHaveBeenCalledWith(startHref(route.slug));
    expect(journey().chosen).toBe(route.slug);
  });
});
