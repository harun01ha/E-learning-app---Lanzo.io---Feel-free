"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Play } from "lucide-react";

import { type Cue } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { feedback, setSoundOn, soundOn } from "./feedback";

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
  const router = useRouter();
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
          label="Sounds"
          hint="Short sounds for ticks, answers and finished lessons. On an iPhone they follow the silent switch."
          on={soundIsOn}
          onChange={(on) => {
            setSoundOn(on);
            setSound(on);
          }}
        />
        {soundIsOn && <SoundSamples />}
        <Toggle
          label="Show the shark"
          hint="Your shark guide cheers wins and helps when you're stuck. Turn it off for a plainer look."
          on={s?.mascot ?? true}
          onChange={(mascot) => updateSettings({ mascot })}
        />
      </section>

      <section aria-labelledby="data" className="space-y-3">
        <h2 id="data" className="font-display text-lg font-bold">
          Your progress
        </h2>
        <p className="text-muted-foreground text-sm">
          Finished lessons, ticks and quick checks are saved to your account, so
          they follow you to a new phone. Your notes stay on this phone only.
        </p>
        {resetDone ? (
          <p className="text-success-ink text-sm font-semibold" role="status">
            Progress cleared.
          </p>
        ) : confirmReset ? (
          <div className="bg-mistake-soft space-y-3 rounded-2xl p-4">
            <p className="text-mistake-ink text-sm font-semibold">
              Start over from zero? This clears finished lessons, ticks, notes
              and your quiz, on this phone and in your account, and shows the
              welcome again. It can&apos;t be undone.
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
                  // Back to Home, which now shows the first-visit welcome.
                  router.push("/learn");
                }}
                className="focus-visible:ring-ring/50 bg-destructive h-11 flex-1 rounded-full text-sm font-semibold text-white outline-none focus-visible:ring-[3px]"
              >
                Start over
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="focus-visible:ring-ring/50 h-11 rounded-full border px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
          >
            Start over from zero
          </button>
        )}
      </section>
    </div>
  );
}

const SAMPLES: { cue: Cue; label: string }[] = [
  { cue: "select", label: "Select" },
  { cue: "tick", label: "Tick" },
  { cue: "correct", label: "Right answer" },
  { cue: "wrong", label: "Not quite" },
  { cue: "complete", label: "Lesson done" },
  { cue: "unlock", label: "Pack unlocked" },
  { cue: "milestone", label: "Phase done" },
  { cue: "shark", label: "Shark" },
];

/** Hear each sound once. */
function SoundSamples() {
  return (
    <fieldset>
      <legend className="text-muted-foreground text-sm">Hear them</legend>
      <ul className="mt-2 flex flex-wrap gap-2">
        {SAMPLES.map(({ cue, label }) => (
          <li key={cue}>
            <button
              type="button"
              onClick={() => feedback(cue)}
              className="focus-visible:ring-ring/50 bg-card inline-flex h-11 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              <Play className="size-3.5" aria-hidden="true" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
