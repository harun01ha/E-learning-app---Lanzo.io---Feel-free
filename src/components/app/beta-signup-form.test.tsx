import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BetaSignupForm } from "./beta-signup-form";

afterEach(() => vi.unstubAllGlobals());

describe("BetaSignupForm", () => {
  it("sends the email and says to check the inbox", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);
    render(<BetaSignupForm />);
    fireEvent.change(screen.getByLabelText("Your email"), {
      target: { value: "ana@example.com" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Send me my beta link" }),
    );
    await waitFor(() =>
      expect(screen.getByText("Check your email")).toBeTruthy(),
    );
    expect(fetchMock).toHaveBeenCalledWith("/api/beta", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "ana@example.com" }),
    });
  });

  it("explains a wrong email", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 400 }),
    );
    render(<BetaSignupForm />);
    fireEvent.change(screen.getByLabelText("Your email"), {
      target: { value: "a@b.co" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Send me my beta link" }),
    );
    await waitFor(() =>
      expect(screen.getByText(/doesn't look right/)).toBeTruthy(),
    );
  });
});
