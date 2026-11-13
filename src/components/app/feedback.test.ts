import { afterEach, describe, expect, it, vi } from "vitest";

import { feedback, haptic, setSoundOn, soundOn } from "./feedback";

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.motion;
  vi.restoreAllMocks();
});

describe("sound setting", () => {
  it("is on by default and remembers when it's turned off", () => {
    expect(soundOn()).toBe(true);
    setSoundOn(false);
    expect(soundOn()).toBe(false);
    setSoundOn(true);
    expect(soundOn()).toBe(true);
  });

  it("plays nothing when sound is off", () => {
    setSoundOn(false);
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    feedback("complete");
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("vibration", () => {
  it("uses the cue's pattern", () => {
    const vibrate = vi.fn();
    Object.defineProperty(navigator, "vibrate", {
      value: vibrate,
      configurable: true,
    });
    haptic("correct");
    expect(vibrate).toHaveBeenCalledWith([10, 40, 10]);
  });

  it("never vibrates when the learner asked for less motion", () => {
    const vibrate = vi.fn();
    Object.defineProperty(navigator, "vibrate", {
      value: vibrate,
      configurable: true,
    });
    document.documentElement.dataset.motion = "reduce";
    haptic("milestone");
    expect(vibrate).not.toHaveBeenCalled();
  });
});
