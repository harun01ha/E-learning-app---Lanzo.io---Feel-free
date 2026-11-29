// Make "AI-animated" reels (see REELS.md).
//
//   node scripts/reel.mjs reels/r01-stop-watching.json [more specs...]
//   node scripts/reel.mjs --sheet-only reels/r01.json   (re-make contact sheet)
//
// Steps: voice (Kokoro draft, or a finished ElevenLabs file timed with
// align.py) -> word timing -> scene timing -> Remotion render ->
// audio mastering (-14 LUFS, peak -1.5 dB) -> contact sheet for review.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const publicDir = path.join(root, "public");
const voiceDir = process.env.KOKORO_DIR ?? path.join(root, ".voice");
const python = process.env.KOKORO_PYTHON ?? path.join(voiceDir, "venv/bin/python");
const mascotDir =
  process.env.MASCOT_DIR ?? "/mnt/project-files/brand/mascot/app-2k";
const outDir = path.join(root, "out", "reels");
const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args]);

// ---------------------------------------------------------------- assets
function prepareAssets() {
  mkdirSync(path.join(publicDir, "fonts"), { recursive: true });
  const fonts = {
    "geist.woff2": "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
    "bricolage-grotesque.woff2":
      "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
    "instrument-serif-italic.woff2":
      "@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
    "jetbrains-mono.woff2":
      "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2",
  };
  for (const [name, file] of Object.entries(fonts))
    cpSync(path.join(root, "node_modules", file), path.join(publicDir, "fonts", name));
  // Lanzo poses (transparent PNG, 1024 px). Falls back to the app's webp copies.
  const appMascot = path.resolve(root, "../../public/mascot");
  mkdirSync(path.join(publicDir, "reel-mascot"), { recursive: true });
  for (const pose of ["main", "hello", "go", "win", "pack", "new-order", "encouraging", "oops", "thinking", "welcome-back", "rest"]) {
    const png = path.join(mascotDir, `shark-${pose}.png`);
    const target = path.join(publicDir, "reel-mascot", `${pose}.png`);
    if (existsSync(png)) cpSync(png, target);
    else ff(["-i", path.join(appMascot, `shark-${pose}.webp`), target]);
  }
  cpSync(path.join(root, "assets"), path.join(publicDir, "assets"), { recursive: true });
  cpSync(path.resolve(root, "../../public/brand"), path.join(publicDir, "brand"), { recursive: true });
  // Sound effects, synthesised (no third-party samples).
  const sfx = path.join(publicDir, "reel-sfx");
  mkdirSync(sfx, { recursive: true });
  if (!existsSync(path.join(sfx, "whoosh.wav")))
    ff(["-f", "lavfi", "-i", "anoisesrc=d=0.45:c=pink:a=0.9", "-af",
      "highpass=f=300,lowpass=f=4000,afade=t=in:d=0.3:curve=exp,afade=t=out:st=0.3:d=0.15,volume=1.4",
      path.join(sfx, "whoosh.wav")]);
  if (!existsSync(path.join(sfx, "pop.wav")))
    ff(["-f", "lavfi", "-i", "aevalsrc=0.8*sin(2*PI*(900-1400*t)*t)*exp(-28*t):d=0.16", path.join(sfx, "pop.wav")]);
  if (!existsSync(path.join(sfx, "thud.wav")))
    ff(["-f", "lavfi", "-i", "aevalsrc=0.9*sin(2*PI*(110-120*t)*t)*exp(-9*t)+0.25*(random(0)*2-1)*exp(-40*t):d=0.4",
      "-af", "lowpass=f=1800", path.join(sfx, "thud.wav")]);
}

// ---------------------------------------------------------------- timing
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");

function tokens(say) {
  // Words with key flags; *stars* may span several words.
  const out = [];
  let inStar = false;
  for (const raw of say.trim().split(/\s+/)) {
    const starts = raw.startsWith("*");
    const stars = (raw.match(/\*/g) ?? []).length;
    const key = inStar || starts;
    if (stars % 2 === 1) inStar = !inStar;
    out.push({ w: raw.replace(/\*/g, ""), key });
  }
  return out;
}

function timeVoice(spec, id) {
  const dir = path.join(publicDir, "reels", id);
  mkdirSync(dir, { recursive: true });
  const text = spec.scenes.map((s) => s.say.replace(/\*/g, "")).join(" ");
  if (spec.voiceFile) {
    // A finished voice-over (ElevenLabs "Frank"): copy it and time the words.
    const src = path.join(root, "assets", spec.voiceFile);
    const wav = path.join(dir, "voice.wav");
    ff(["-i", src, "-ac", "1", "-ar", "44100", wav]);
    const txt = path.join(dir, "script.txt");
    writeFileSync(txt, text);
    // Forced alignment (PocketSphinx) gives real start/end per word.
    const { words } = JSON.parse(
      execFileSync("python3", [path.join(root, "scripts/align_ps.py"), wav, txt], { encoding: "utf8" }),
    );
    return { voice: `reels/${id}/voice.wav`, words };
  }
  const tmpSpec = path.join(dir, "spec.json");
  writeFileSync(tmpSpec, JSON.stringify(spec));
  const wav = path.join(dir, "voice.wav");
  const { words } = JSON.parse(
    execFileSync(python, [path.join(root, "scripts/reel_voice.py"), tmpSpec, wav, voiceDir], { encoding: "utf8" }),
  );
  return { voice: `reels/${id}/voice.wav`, words };
}

function lipSync(presenter, voice, words, duration) {
  if (!presenter) return {};
  const file = path.join(root, "assets", "presenters", presenter, "mouths.json");
  if (!existsSync(file)) return {};
  return {
    mouths: JSON.parse(readFileSync(file, "utf8")),
    mouth: mouthTrack(path.join(publicDir, voice), words, duration),
  };
}

function build(spec) {
  const { voice, words: timed } = timeVoice(spec, spec.id);
  const words = [];
  spec.scenes.forEach((scene, i) => {
    for (const tok of tokens(scene.say)) {
      const w = timed[words.length];
      if (!w) throw new Error(`Timing ran out of words at "${tok.w}"`);
      words.push({ w: tok.w, t: w.t, e: w.e, key: tok.key, scene: i });
    }
  });
  const warnings = [];
  const scenes = spec.scenes.map((scene, i) => {
    const sw = words.filter((w) => w.scene === i);
    return { scene, sw, start: i === 0 ? 0 : sw[0].t - 0.12 };
  });
  const tail = spec.tail ?? 2.2;
  const duration = words.at(-1).e + tail;
  const at = (sw, cue) => {
    if (typeof cue === "number") return cue;
    const [word, nth = "1"] = String(cue).split("#");
    const hit = sw.filter((w) => norm(w.w) === norm(word))[Number(nth) - 1];
    if (!hit) throw new Error(`Cue "${cue}" is not in: ${sw.map((w) => w.w).join(" ")}`);
    return hit.t;
  };
  const out = scenes.map(({ scene, sw, start }, i) => {
    const end = scenes[i + 1]?.start ?? duration;
    const prop = { ...scene.prop };
    for (const k of ["youAt", "rightAt", "burstAt", "proAt"])
      if (prop[k] !== undefined) prop[k] = at(sw, prop[k]) - start;
    for (const k of ["zoomAt", "numberAt"])
      if (prop[k] !== undefined) prop[k] = at(sw, prop[k]) - start;
    if (prop.kind === "lanes")
      prop.lanes = prop.lanes.map((l) => (l.at !== undefined ? { ...l, at: at(sw, l.at) - start } : l));
    if (prop.kind === "proof") {
      const [w, h] = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", path.join(root, "assets", prop.image.replace(/^assets\//, ""))], { encoding: "utf8" }).trim().split(",").map(Number);
      prop.imageWidth = w;
      prop.ratio = h / w;
    }
    if (prop.kind === "phone") {
      const [w, h] = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", path.join(root, "assets", prop.image.replace(/^assets\//, ""))], { encoding: "utf8" }).trim().split(",").map(Number);
      prop.ratio = h / w;
    }
    const poses = [{ t: start, pose: scene.pose ?? "main" }];
    for (const p of scene.poses ?? []) poses.push({ t: at(sw, p.at) - 0.05, pose: p.pose });
    if (end - start > 4.6 && i < scenes.length - 1) warnings.push(`scene ${i + 1} lasts ${(end - start).toFixed(1)} s (aim for <= 4.5 s)`);
    return {
      start,
      end,
      hud: scene.hud,
      stat: scene.stat,
      prop,
      poses,
      stamp: scene.stamp ? { ...scene.stamp, t: at(sw, scene.stamp.at) } : undefined,
      transition: scene.transition,
      bg: scene.bg,
    };
  });
  const firstKey = words.find((w) => w.key);
  if (!firstKey || firstKey.t > 1.6) warnings.push("hook: no key word in the first 1.5 s");
  return {
    props: {
      id: spec.id,
      voice,
      duration,
      words,
      scenes: out,
      accent: spec.accent,
      presenter: spec.presenter,
      ...lipSync(spec.presenter, voice, words, duration),
      music: spec.music,
      musicVolume: spec.musicVolume,
    },
    warnings,
  };
}

// ---------------------------------------------------------------- lip sync
// One mouth state per video frame from the voice loudness:
// "0" closed (pauses), "1" half open, "2" open. Words gate it, so the
// mouth is shut between sentences even if there is breath noise.
function mouthTrack(voiceWav, words, duration, fps = 30) {
  const rate = 16000;
  const raw = execFileSync("ffmpeg", ["-loglevel", "error", "-i", voiceWav, "-ac", "1", "-ar", String(rate), "-f", "s16le", "-"], { maxBuffer: 1 << 28 });
  const pcm = new Int16Array(raw.buffer, raw.byteOffset, Math.floor(raw.length / 2));
  const frames = Math.ceil(duration * fps);
  const win = Math.round(rate / fps);
  const rms = [];
  for (let f = 0; f < frames; f++) {
    // Mouth shapes lead the sound a little: look 1/3 frame ahead.
    const a = Math.round((f + 0.33) * win - win / 2);
    let sum = 0;
    let n = 0;
    for (let i = Math.max(0, a); i < Math.min(pcm.length, a + win); i++, n++) sum += pcm[i] * pcm[i];
    rms.push(n ? Math.sqrt(sum / n) : 0);
  }
  const loud = rms.filter((r) => r > 0).sort((x, y) => x - y);
  const ref = loud[Math.floor(loud.length * 0.95)] || 1;
  const speaking = (t) => words.some((w) => t >= w.t - 0.04 && t <= w.e + 0.02);
  let states = rms.map((r, f) => {
    if (!speaking(f / fps)) return 0;
    const v = r / ref;
    return v < 0.1 ? 0 : v < 0.42 ? 1 : 2;
  });
  // No one-frame flickers: median of 3.
  states = states.map((s, i) => [states[i - 1] ?? s, s, states[i + 1] ?? s].sort()[1]);
  // A long open vowel still moves a little, like a real mouth.
  let run = 0;
  states = states.map((s, i) => {
    run = i > 0 && states[i - 1] === s ? run + 1 : 0;
    return s === 2 && run > 0 && run % 5 === 4 ? 1 : s;
  });
  return states.join("");
}

// ---------------------------------------------------------------- render
function sheet(mp4, jpg) {
  ff(["-i", mp4, "-vf", "fps=2,scale=216:-1,tile=10x8", "-frames:v", "1", jpg]);
}

const args = process.argv.slice(2);
const sheetOnly = args[0] === "--sheet-only";
const files = (sheetOnly ? args.slice(1) : args).map((f) => path.resolve(root, f));
mkdirSync(outDir, { recursive: true });
if (sheetOnly) {
  for (const f of files) {
    const id = JSON.parse(readFileSync(f, "utf8")).id;
    sheet(path.join(outDir, `${id}.mp4`), path.join(outDir, `${id}.sheet.jpg`));
  }
  process.exit(0);
}
prepareAssets();
// Voices first: the bundle copies public/ once, so they must exist before it.
const jobs = files.map((file) => {
  const spec = JSON.parse(readFileSync(file, "utf8"));
  const { props, warnings } = build(spec);
  for (const w of warnings) console.warn(`${spec.id}: WARNING ${w}`);
  writeFileSync(path.join(outDir, `${spec.id}.timed.json`), JSON.stringify(props, null, 1));
  return { spec, props };
});
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir });
for (const { spec, props } of jobs) {
  const composition = await selectComposition({ serveUrl, id: "Reel", inputProps: props, browserExecutable: process.env.BROWSER_PATH });
  const raw = path.join(outDir, `${spec.id}.raw.mp4`);
  console.log(`${spec.id}: rendering ${props.duration.toFixed(1)} s...`);
  await renderMedia({ composition, serveUrl, codec: "h264", outputLocation: raw, inputProps: props, browserExecutable: process.env.BROWSER_PATH, crf: 18, concurrency: Number(process.env.CONCURRENCY ?? 4) });
  // Audio chain: loudness for Instagram/TikTok (-14 LUFS), peaks at -1.5 dB.
  const final = path.join(outDir, `${spec.id}.mp4`);
  ff(["-i", raw, "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", final]);
  sheet(final, path.join(outDir, `${spec.id}.sheet.jpg`));
  console.log(`${spec.id}: done -> out/reels/${spec.id}.mp4`);
}
