import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Landing } from "./landing";
import { tracks } from "./content";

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
      expect(screen.getByText(route)).toBeInTheDocument();
    }
  });

  it("links the main button to the how-it-works section", () => {
    render(<Landing />);
    expect(
      screen.getByRole("link", { name: /see how it works/i }),
    ).toHaveAttribute("href", "#how-it-works");
  });
});
