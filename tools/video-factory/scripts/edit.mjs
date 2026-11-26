// Cut a finished voiceover over AI video clips (see src/Edit.tsx).
//
//   node scripts/edit.mjs edits/m20-ugly.json
//
// The spec names files in assets/ (voice, music, clips) and has a `script`
// with the words spoken. We time each word against the voiceover, then render.
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  existsSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const appPublic = path.resolve(root, "../../public");
const publicDir = path.join(root, "public");
const voiceDir = process.env.KOKORO_DIR ?? path.join(root, ".voice");
const python =
  process.env.KOKORO_PYTHON ?? path.join(voiceDir, "venv/bin/python");

for (const dir of ["mascot", "sounds", "brand"]) {
  cpSync(path.join(appPublic, dir), path.join(publicDir, dir), {
    recursive: true,
  });
}
cpSync(path.join(root, "assets"), path.join(publicDir, "assets"), {
  recursive: true,
});
const fonts = {
  "bricolage-grotesque":
    "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  geist: "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
};
mkdirSync(path.join(publicDir, "fonts"), { recursive: true });
for (const [name, file] of Object.entries(fonts)) {
  cpSync(
    path.join(root, "node_modules", file),
    path.join(publicDir, "fonts", `${name}.woff2`),
  );
}

const files = process.argv.slice(2).map((f) => path.resolve(root, f));
const specs = files.map((file) => {
  const spec = JSON.parse(readFileSync(file, "utf8"));
  const tmp = path.join(publicDir, `${spec.id}.script.txt`);
  writeFileSync(tmp, spec.script);
  const voice = path.join(root, "assets", spec.voice);
  if (!existsSync(voice))
    throw new Error(`Missing voice file: assets/${spec.voice}`);
  const { duration, words } = JSON.parse(
    execFileSync(python, [path.join(root, "scripts/align.py"), voice, tmp], {
      encoding: "utf8",
    }),
  );
  // The app ending starts when the call to action starts ("Stop watching", "Lanzo"...).
  const cue = (spec.outroCue ?? "stop").toLowerCase();
  const late = words.filter((w) => w.t > duration * 0.5);
  const hit = late.find(
    (w) => w.w.toLowerCase().replace(/[^a-z]/g, "") === cue,
  );
  // Named cues: "Stop" = first time the word is said, "Lanzo#2" = second.
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
  const times = {};
  for (const [name, cueWord] of Object.entries(spec.cues ?? {})) {
    const [word, nth = "1"] = cueWord.split("#");
    const found = words.filter((w) => norm(w.w) === norm(word))[
      Number(nth) - 1
    ];
    if (!found)
      throw new Error(`Cue ${name}: "${cueWord}" is not in the script`);
    times[name] = Math.max(0, found.t - 0.08);
  }
  // Phone screenshots scroll top to bottom: we need their shape.
  for (const screen of spec.showcase?.screens ?? []) {
    const [w, h] = execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "stream=width,height",
        "-of",
        "csv=p=0",
        path.join(root, "assets", screen.image),
      ],
      { encoding: "utf8" },
    )
      .trim()
      .split(",")
      .map(Number);
    screen.ratio = h / w;
  }
  return {
    ...spec,
    duration,
    words,
    times,
    outroAt: hit ? hit.t - 0.1 : duration - 3.5,
  };
});

const serveUrl = await bundle({
  entryPoint: path.join(root, "src/index.ts"),
  publicDir,
});
mkdirSync(path.join(root, "out"), { recursive: true });
for (const spec of specs) {
  const composition = await selectComposition({
    serveUrl,
    id: "Edit",
    inputProps: spec,
    browserExecutable: process.env.BROWSER_PATH,
  });
  const outputLocation = path.join(root, "out", `${spec.id}.mp4`);
  console.log(
    `${spec.id}: rendering ${Math.round(composition.durationInFrames / 30)}s...`,
  );
  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    outputLocation,
    inputProps: spec,
    browserExecutable: process.env.BROWSER_PATH,
    crf: 18,
  });
  console.log(`${spec.id}: done -> out/${spec.id}.mp4`);
}
