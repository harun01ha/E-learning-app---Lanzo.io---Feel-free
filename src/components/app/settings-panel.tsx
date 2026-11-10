"use client";

import { useState } from "react";

import { setSoundOn, soundOn } from "@/components/learn/celebrate";
import { cn } from "@/lib/utils";

import { resetAllProgress } from "./progress";
import { type Settings, updateSettings, useSettings } from "./settings";

function Choice<K extends keyof Settings>({
  name,
  label,
  hint,
  options,
  value,
}: {
  name: K;
  label: string;
  hint?: string;
  options: { value: Settings[K]; label: string }[];
  value: Settings[K] | undefined;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="font-semibold">{label}</legend>
      {hint && <p className="text-muted-foreground text-sm">{hint}</p>}
      <div className="bg-muted flex gap-1 rounded-full p-1">
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button
              key={String(o.value)}
              type="button"
              aria-pressed={on}
              onClick={() =>
                updateSettings({ [name]: o.value } as Partial<Settings>)
              }
              className={cn(
                "focus-visible:ring-ring/50 h-11 flex-1 rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]",
                on
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Toggle({
  label,
  hint,
  on,
  onChange,
}: {
  label: string;
  hint: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="focus-visible:ring-ring/50 flex w-full items-center gap-4 rounded-2xl py-1 text-left outline-none focus-visible:ring-[3px]"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{label}</span>
        <span className="text-muted-foreground block text-sm">{hint}</span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-200",
          on ? "bg-primary" : "bg-muted border",
        )}
      >
        <span
          className={cn(
            "size-6 rounded-full shadow-sm transition-transform duration-200",
            on ? "bg-primary-foreground translate-x-6" : "bg-muted-foreground",
          )}
        />
      </span>
    </button>
  );
}

/** Reading and comfort settings. They apply straight away and are remembered. */
export function SettingsPanel() {
  const s = useSettings();
  const [sound, setSound] = useState<boolean | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const soundIsOn = sound ?? (s ? soundOn() : false);

  return (
    <div className="space-y-8">
      <section aria-labelledby="reading" className="space-y-5">
        <h2 id="reading" className="font-display text-lg font-bold">
          Reading
        </h2>
        <Choice
          name="text"
          label="Text size"
          value={s?.text}
          options={[
            { value: "normal", label: "Standard" },
            { value: "large", label: "Large" },
            { value: "xl", label: "Larger" },
          ]}
        />
        <Toggle
          label="Easy-read font"
          hint="A font made for easier reading, with more space between letters. Many dyslexic readers find it helps."
          on={s?.font === "easy"}
          onChange={(on) => updateSettings({ font: on ? "easy" : "default" })}
        />
        <Toggle
          label="Focus mode in lessons"
          hint="Hides everything but the current step. You can also switch it in any lesson."
          on={s?.focus ?? false}
          onChange={(focus) => updateSettings({ focus })}
        />
      </section>

      <section aria-labelledby="look" className="space-y-5">
        <h2 id="look" className="font-display text-lg font-bold">
          Look and feel
        </h2>
        <Choice
          name="theme"
          label="Colours"
          hint="Auto follows your phone or computer's light or dark setting."
          value={s?.theme}
          options={[
            { value: "system", label: "Auto" },
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ]}
        />
        <Toggle
          label="Reduce motion"
          hint="Turns off animations and confetti. On automatically if your device asks for less motion."
          on={s?.motion === "reduce"}
          onChange={(on) =>
            updateSettings({ motion: on ? "reduce" : "system" })
          }
        />
        <Toggle
          label="Celebration sound"
          hint="A short chime when you finish a lesson. Off unless you switch it on."
          on={soundIsOn}
          onChange={(on) => {
            setSoundOn(on);
            setSound(on);
          }}
        />
      </section>

      <section aria-labelledby="data" className="space-y-3">
        <h2 id="data" className="font-display text-lg font-bold">
          Your progress
        </h2>
        <p className="text-muted-foreground text-sm">
          During the private beta your ticks, notes and finished lessons are
          saved in this browser only. Soon they&apos;ll be saved to your
          account.
        </p>
        {resetDone ? (
          <p className="text-success-ink text-sm font-semibold" role="status">
            Progress cleared on this device.
          </p>
        ) : confirmReset ? (
          <div className="bg-mistake-soft space-y-3 rounded-2xl p-4">
            <p className="text-mistake-ink text-sm font-semibold">
              Clear all finished lessons, ticks and notes on this device? This
              can&apos;t be undone.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
              >
                Keep it
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                  setResetDone(true);
                }}
                className="focus-visible:ring-ring/50 bg-destructive h-11 flex-1 rounded-full text-sm font-semibold text-white outline-none focus-visible:ring-[3px]"
              >
                Clear it
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="focus-visible:ring-ring/50 h-11 rounded-full border px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            Clear progress on this device
          </button>
        )}
      </section>
    </div>
  );
}
