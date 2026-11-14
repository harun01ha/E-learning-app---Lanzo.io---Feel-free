import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Landing } from "./landing";
import { firstRoute, tracks } from "./content";

describe("Landing", () => {
  it("shows the main promise as the only top-level heading", () => {
    render(<Landing />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "Stop consuming content. Start building.",
    );
  });

  it("lists every planned route", () => {
    render(<Landing />);
    for (const route of tracks.flatMap((track) => track.routes)) {
      expect(screen.getAllByText(route).length).toBeGreaterThan(0);
    }
  });

  it("lets invited friends open the app, and explains the rest", () => {
    render(<Landing />);
    for (const link of screen.getAllByRole("link", { name: /open the app/i }))
      expect(link).toHaveAttribute("href", "/learn");
    expect(
      screen.getByRole("link", { name: /see how it works/i }),
    ).toHaveAttribute("href", "#how-it-works");
  });

  it("no longer lists dropped routes", () => {
    render(<Landing />);
    expect(screen.queryByText(/social media management/i)).toBeNull();
  });

  it("uses the real course size for the first route", () => {
    expect(firstRoute.phases).toHaveLength(9);
    expect(firstRoute.lessons).toBe(65);
    expect(firstRoute.hours).toBe(28);
  });

  it("shows every phase of the first route", () => {
    render(<Landing />);
    for (const p of firstRoute.phases) {
      expect(
        screen.getByRole("heading", { level: 3, name: p.title }),
      ).toBeInTheDocument();
    }
  });
});
