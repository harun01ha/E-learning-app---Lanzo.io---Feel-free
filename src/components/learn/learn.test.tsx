import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Checklist } from "./checklist";
import {
  dropshippingPhases,
  phasesToTest,
  routeProgress,
  weeksToTestPhase,
} from "./preview-data";

describe("route progress", () => {
  it("counts all 65 lessons and starts with the 5% head start", () => {
    const fresh = dropshippingPhases.map((p) => ({ ...p, lessonsDone: 0 }));
    expect(routeProgress(fresh)).toEqual({ total: 65, done: 0, percent: 5 });
  });

  it("estimates weeks to the test phase from lessons left", () => {
    // Phases 1-7 have 53 lessons; the sample learner has done 6.
    expect(weeksToTestPhase(dropshippingPhases, 5)).toBe(10);
    expect(phasesToTest(dropshippingPhases)).toBe(6);
  });
});

describe("Checklist", () => {
  it("ticks an item and updates the counter", () => {
    const onChange = vi.fn();
    render(
      <Checklist
        title="My list"
        items={["One", "Two"]}
        checked={[false, false]}
        onChange={onChange}
      />,
    );
    expect(screen.getByText("0/2 done")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "One" }));
    expect(onChange).toHaveBeenCalledWith([true, false]);
  });
});
