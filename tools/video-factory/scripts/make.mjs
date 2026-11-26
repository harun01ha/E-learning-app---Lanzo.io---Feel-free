// Turns every video spec in videos/ into a finished vertical MP4 in out/.
//
//   npm run make                 -> all specs in videos/
//   npm run make -- videos/a.json videos/b.json
//
// Steps per video: record the voice (Kokoro, offline), time each scene to
// its voice line, then render with Remotion.
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  existsSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import {
  renderMedia,
  renderStill,
  selectComposition,
} from "@remotion/renderer";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const appPublic = path.resolve(root, "../../public");
const publicDir = path.join(root, "public");
const voiceDir = process.env.KOKORO_DIR ?? path.join(root, ".voice");
const python =
  process.env.KOKORO_PYTHON ?? path.join(voiceDir, "venv/bin/python");
const FPS = 30;

if (!existsSync(python)) {
  console.error("Voice not set up yet. Run: bash scripts/setup-voice.sh");
  process.exit(1);
}

// Brand assets come straight from the app, so videos always match it.
for (const dir of ["mascot", "sounds", "brand"]) {
  cpSync(path.join(appPublic, dir), path.join(publicDir, dir), {
    recursive: true,
  });
}
// Your own pictures for meme videos and slideshows.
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

// Original background music (generated once, no licence needed).
execFileSync(python, [
  path.join(root, "scripts/music.py"),
  path.join(publicDir, "music"),
]);

const slidesMode = process.argv.includes("--slides");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const specs = (
  args.length
    ? args
    : readdirSync(path.join(root, "videos"))
        .filter((f) => f.endsWith(".json"))
        .map((f) => path.join("videos", f))
).map((f) => path.resolve(root, f));

// 1. Record every voice first: Remotion copies public/ into the bundle.
const prepared = specs.map((file) => {
  const spec = JSON.parse(readFileSync(file, "utf8"));
  const genDir = path.join(publicDir, "gen", spec.id);
  console.log(`${spec.id}: recording voice...`);
  const lines = JSON.parse(
    execFileSync(
      python,
      [path.join(root, "scripts/voice.py"), file, genDir, voiceDir],
      {
        encoding: "utf8",
      },
    )
      .trim()
      .split("\n")
      .pop(),
  );
  spec.scenes = spec.scenes.map((scene, i) => {
    const { say, seconds, words } = lines[i];
    const min =
      scene.seconds ??
      { meme: 6, list: 3.5, outro: 4.5, figure: 4, timer: 4 }[scene.kind] ??
      2.5;
    return {
      ...scene,
      say,
      words,
      audio: seconds ? `gen/${spec.id}/scene-${i}.wav` : undefined,
      frames: Math.ceil(Math.max(seconds ? seconds + 0.45 : 0, min) * FPS),
    };
  });
  if (spec.voice === "none") spec.captions = false;
  return spec;
});

// 2. Bundle the templates once, 3. render each video.
console.log("Bundling templates...");
const serveUrl = await bundle({
  entryPoint: path.join(root, "src/index.ts"),
  publicDir,
});
mkdirSync(path.join(root, "out"), { recursive: true });

for (const spec of prepared) {
  const composition = await selectComposition({
    serveUrl,
    id: "Short",
    inputProps: spec,
    browserExecutable: process.env.BROWSER_PATH,
  });
  if (slidesMode) {
    // TikTok photo mode / Instagram carousel: one PNG per scene.
    let start = 0;
    for (const [i, scene] of spec.scenes.entries()) {
      const output = path.join(root, "out", spec.id, `slide-${i + 1}.png`);
      await renderStill({
        composition,
        serveUrl,
        output,
        inputProps: { ...spec, captions: false },
        frame: start + scene.frames - 2,
        browserExecutable: process.env.BROWSER_PATH,
      });
      start += scene.frames;
    }
    console.log(`${spec.id}: ${spec.scenes.length} slides -> out/${spec.id}/`);
    continue;
  }
  const outputLocation = path.join(root, "out", `${spec.id}.mp4`);
  console.log(
    `${spec.id}: rendering ${Math.round(composition.durationInFrames / FPS)}s...`,
  );
  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    outputLocation,
    inputProps: spec,
    browserExecutable: process.env.BROWSER_PATH,
    crf: 20,
  });
  console.log(`${spec.id}: done -> out/${spec.id}.mp4`);
}
