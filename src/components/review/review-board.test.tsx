import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ReviewBoard } from "./review-board";

const item = {
  id: 7,
  text: "Add an Etsy route",
  username: "Ana",
  votes: 2,
  reply: null,
  createdAt: new Date().toISOString(),
  mine: false,
  voted: false,
};

afterEach(() => vi.unstubAllGlobals());

describe("ReviewBoard", () => {
  it("asks signed-out visitors to open Lanzo, and can't vote", () => {
    render(<ReviewBoard initial={[item]} signedIn={false} suggestedName="" />);
    expect(screen.getByRole("link", { name: "Open Lanzo" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /agree/i })).toHaveProperty(
      "disabled",
      true,
    );
  });

  it("votes and shows the server's count", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ votes: 3, voted: true }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ReviewBoard initial={[item]} signedIn suggestedName="Ana" />);
    fireEvent.click(screen.getByRole("button", { name: /agree: 2 votes/i }));
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /remove your vote: 3 votes/i }),
      ).toBeTruthy(),
    );
    expect(fetchMock).toHaveBeenCalledWith("/api/reviews/7/vote", {
      method: "POST",
    });
  });

  it("fills the username from the account", () => {
    render(<ReviewBoard initial={[]} signedIn suggestedName="Ana" />);
    expect(screen.getByLabelText("Username")).toHaveProperty("value", "Ana");
    expect(screen.getByText(/no posts yet/i)).toBeTruthy();
  });
});
