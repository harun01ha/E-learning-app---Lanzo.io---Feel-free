import { render } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { PlanCommit } from "./plan-commit";

beforeAll(() => {
  // jsdom has no modal dialogs yet. A real close() fires "close" too.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

describe("plan commit", () => {
  it("closes when its screen goes away, without sending the learner Home", () => {
    const onLater = vi.fn();
    const { container, unmount } = render(
      <PlanCommit
        open
        routeName="Print on demand"
        firstLesson="my first lesson"
        onStart={() => {}}
        onLater={onLater}
      />,
    );
    const dialog = container.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    // "Start my first lesson" moves on to the lesson: this screen is hidden.
    unmount();
    expect(dialog.open).toBe(false);
    expect(onLater).not.toHaveBeenCalled();
  });

  it("still goes Home when the learner closes it", () => {
    const onLater = vi.fn();
    const { container } = render(
      <PlanCommit
        open
        routeName="Print on demand"
        firstLesson="my first lesson"
        onStart={() => {}}
        onLater={onLater}
      />,
    );
    // Escape key / back gesture: the browser closes the dialog itself.
    const dialog = container.querySelector("dialog")!;
    dialog.open = false;
    dialog.dispatchEvent(new Event("close"));
    expect(onLater).toHaveBeenCalledTimes(1);
  });
});
