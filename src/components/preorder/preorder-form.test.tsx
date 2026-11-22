import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PreorderForm } from "./preorder-form";

function mockApi(post: unknown, left = 87) {
  const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
    const body = init?.method === "POST" ? post : { spotsLeft: left };
    return new Response(JSON.stringify(body), { status: 200 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe("PreorderForm", () => {
  it("offers the two ways to join, with the real number of spots left", async () => {
    mockApi({});
    render(<PreorderForm />);
    expect(
      screen.getByRole("radio", { name: /founding member/i }),
    ).toBeChecked();
    expect(
      screen.getByRole("radio", { name: /early access list/i }),
    ).toBeInTheDocument();
    expect(await screen.findByText("87 of 100 left")).toBeInTheDocument();
    expect(screen.getByText(/nothing to pay today/i)).toBeInTheDocument();
  });

  it("changes the button to match the choice", () => {
    mockApi({});
    render(<PreorderForm />);
    expect(
      screen.getByRole("button", { name: "Reserve my founding spot" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /early access list/i }));
    expect(
      screen.getByRole("button", { name: "Join the list" }),
    ).toBeInTheDocument();
  });

  it("reserves a founding spot and shows its number", async () => {
    const fetchMock = mockApi({ kind: "founding", spot: 14, spotsLeft: 86 });
    render(<PreorderForm />);
    fireEvent.change(screen.getByLabelText("Your email"), {
      target: { value: "ana@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /reserve/i }));
    expect(
      await screen.findByRole("heading", {
        name: "Founding spot #14 is yours",
      }),
    ).toBeInTheDocument();
    const post = fetchMock.mock.calls.find(
      ([, init]) => init?.method === "POST",
    );
    expect(JSON.parse(String(post?.[1]?.body))).toMatchObject({
      email: "ana@example.com",
      kind: "founding",
    });
  });

  it("only offers the list once founding spots are gone", async () => {
    mockApi({}, 0);
    render(<PreorderForm />);
    expect(await screen.findByText("All taken")).toBeInTheDocument();
    expect(
      screen.getByRole("radio", { name: /founding member/i }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Join the list" }),
    ).toBeInTheDocument();
  });
});
