// Builds videos from the script library: pick hook + meat + CTA by id.
//
//   npm run combo -- H07-M5-C2 H12-M3-C3      full videos (about 45-60 s)
//   npm run combo -- --short H07-M5-C2        hook + payoff + CTA (15-20 s)
//   npm run combo -- --only-specs H07-M5-C2   write specs, don't render
//
// Library: library/library.json (a copy of
// /mnt/project-files/marketing/video-scripts/library.json; refresh the copy
// when the library changes). Assembly rule from the library:
// hook.spoken + hook.payoff + meat.bridge[hook.level] + meat.body + cta.spoken
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const flags = process.argv.slice(2).filter((a) => a.startsWith("--"));
const ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const short = flags.includes("--short");
const libraryPath =
  flags.find((f) => f.startsWith("--library="))?.split("=")[1] ??
  path.join(root, "library/library.json");
const lib = JSON.parse(readFileSync(libraryPath, "utf8"));

const sentences = (text) =>
  text
    .replace(/\[OPTIONAL REAL QUOTE[^\]]*\]\s*/g, "") // rule: no quote unless approved
    .trim()
    .split(/(?<=[.?!])\s+/);

// Visuals for each meat's body. `n` = how many body sentences the scene speaks.
// If the library's body changes and the sentence count no longer matches,
// the body falls back to "Lanzo talks" scenes so the voice is never cut.
const MEAT_SCENES = {
  M1: [
    { n: 1, kind: "hook", text: "This is *Lanzo*", pose: "hello" },
    { n: 1, kind: "screen", text: "*Quiz*", image: "app/quiz-result.png" },
    { n: 1, kind: "screen", text: "*Roadmap*", image: "app/roadmap.png" },
    { n: 1, kind: "screen", text: "*Do it*", image: "app/action.png" },
    { n: 2, kind: "hook", text: "No feed. *Just the next step.*", pose: "go" },
  ],
  M2: [
    {
      n: 2,
      kind: "hook",
      text: "We asked friends to be *brutal*",
      pose: "oops",
    },
    { n: 1, kind: "screen", text: "*Before*", image: "app/old-home.png" },
    {
      n: 1,
      kind: "list",
      title: "They asked for",
      items: ["Colourful *badges*", "A *to-do* list"],
    },
    { n: 1, kind: "screen", text: "*After*", image: "app/today-home.png" },
    {
      n: 1,
      kind: "hook",
      text: "Still in *beta*. Testers shape what's next.",
      pose: "encouraging",
    },
  ],
  M3: [
    {
      n: 2,
      kind: "point",
      label: "1",
      text: "What can you spend *without stress*?",
    },
    {
      n: 1,
      kind: "point",
      label: "2",
      text: "How many *hours* a week, honestly?",
    },
    { n: 2, kind: "point", label: "3", text: "Would you show your *face*?" },
    {
      n: 1,
      kind: "hook",
      text: "Pick one. Do the *smallest* real action.",
      pose: "go",
    },
    { n: 1, kind: "screen", text: "*Quiz*", image: "app/quiz-result.png" },
  ],
  M4: [
    { n: 3, kind: "number", value: "50", text: "videos saved. *0* started." },
    {
      n: 1,
      kind: "hook",
      text: "You know every model. Your week looks the *same*.",
      pose: "thinking",
    },
    {
      n: 1,
      kind: "list",
      title: "One night, instead of saving:",
      items: [
        "Answer a few questions",
        "Pick *one* route",
        "Do one *15-minute* task",
      ],
    },
    {
      n: 2,
      kind: "hook",
      text: "Turn someday into a *next step*",
      pose: "win",
    },
  ],
  M5: [
    { n: 1, kind: "screen", text: "*Step 1*", image: "app/quiz-result.png" },
    { n: 1, kind: "screen", text: "*Step 2*", image: "app/roadmap.png" },
    { n: 2, kind: "screen", text: "*Step 3*", image: "app/medals.png" },
    {
      n: 2,
      kind: "hook",
      text: "Stop consuming. *Start building.*",
      pose: "win",
    },
  ],
};

const HOOK_POSE = { problem: "oops", solution: "thinking", product: "hello" };
// End screen per CTA: short line, button, Lanzo pose.
const CTA_SCREEN = {
  C1: {
    text: "Find your route in *2 minutes*",
    badge: "Free quiz · link in bio",
    pose: "go",
  },
  C2: {
    text: "Want a free *beta invite*?",
    badge: "Comment START",
    pose: "hello",
  },
  C3: {
    text: "One 15-minute win, *3x a week*",
    badge: "Save + follow",
    pose: "go",
  },
};

const bodyScenes = (meat) => {
  const parts = sentences(meat.body);
  const plan = MEAT_SCENES[meat.id];
  const planned = plan?.reduce((sum, s) => sum + s.n, 0);
  if (!plan || planned !== parts.length) {
    console.warn(
      `  ! ${meat.id}: body has ${parts.length} sentences, visuals expect ${planned}. Using talk scenes.`,
    );
    return parts.map((say, i) => ({
      kind: "talk",
      say,
      pose: ["go", "thinking", "win"][i % 3],
    }));
  }
  let at = 0;
  return plan.map(({ n, ...scene }) => {
    const say = parts.slice(at, at + n).join(" ");
    at += n;
    return { ...scene, say };
  });
};

const specs = [];
for (const id of ids) {
  const [hookId, meatId, ctaId] = id.split("-");
  const hook = lib.hooks.find((h) => h.id === hookId);
  const meat = lib.meats.find((m) => m.id === meatId);
  const cta = lib.ctas.find((c) => c.id === ctaId);
  if (!hook || !meat || !cta) {
    console.error(`${id}: unknown hook, meat or CTA id. Skipped.`);
    continue;
  }
  if (/^NEEDS/.test(cta.status ?? "")) {
    console.error(`${id}: ${cta.id} is not ready ("${cta.status}"). Skipped.`);
    continue;
  }
  if (hook.fact_check) console.warn(`  ! ${id} fact check: ${hook.fact_check}`);
  if (meat.fact_check) console.warn(`  ! ${id} fact check: ${meat.fact_check}`);

  const scenes = [
    {
      kind: "hook",
      text: hook.on_screen,
      say: hook.spoken,
      pose: HOOK_POSE[hook.level] ?? "thinking",
    },
    { kind: "talk", say: hook.payoff, pose: "thinking" },
  ];
  if (!short) {
    scenes.push({ kind: "talk", say: meat.bridge[hook.level], pose: "go" });
    scenes.push(...bodyScenes(meat));
  }
  scenes.push({
    kind: "cta",
    text: cta.on_screen,
    badge: "Free on Lanzo · link in bio",
    ...CTA_SCREEN[cta.id],
    say: cta.spoken,
  });

  const spec = {
    id: short ? `${id}-short` : id,
    voice: "am_michael",
    theme: hook.level === "product" ? "light" : "dark",
    scenes,
  };
  const file = path.join(root, "videos/combos", `${spec.id}.json`);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(spec, null, 2) + "\n");
  specs.push(file);
  console.log(`${spec.id}: spec written`);
}

if (specs.length && !flags.includes("--only-specs")) {
  execFileSync("node", [path.join(root, "scripts/make.mjs"), ...specs], {
    stdio: "inherit",
  });
}
