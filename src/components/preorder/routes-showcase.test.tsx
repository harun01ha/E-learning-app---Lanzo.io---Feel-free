import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { showcaseRoutes } from "./routes";
import { RoutesShowcase } from "./routes-showcase";

describe("RoutesShowcase", () => {
  it("shows all 9 routes, then only one type when picked", () => {
    render(<RoutesShowcase />);
    const list = screen.getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(
      showcaseRoutes.length,
    );
    fireEvent.click(screen.getByRole("button", { name: /content creation/i }));
    const names = within(screen.getByRole("list"))
      .getAllByRole("heading")
      .map((h) => h.textContent);
    expect(names).toEqual(["Faceless YouTube", "UGC creator"]);
    expect(
      screen.getByRole("button", { name: /content creation/i }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("opens the app from every route card, like Start free", () => {
    render(<RoutesShowcase />);
    const links = within(screen.getByRole("list")).getAllByRole("link");
    expect(links).toHaveLength(showcaseRoutes.length);
    for (const link of links) expect(link).toHaveAttribute("href", "/learn");
    expect(
      screen.getByRole("link", { name: /faceless youtube: start free/i }),
    ).toBeInTheDocument();
  });
});
