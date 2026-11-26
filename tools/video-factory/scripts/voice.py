"""Record the voice-over for one video with Kokoro (free, runs offline).

Usage: python voice.py <spec.json> <out_dir> <model_dir>
Prints a JSON list with, per scene, the spoken text and its length in seconds.
"""

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro


def say_text(scene: dict) -> str:
    if scene.get("say"):
        return scene["say"]
    if scene["kind"] == "list":
        return ". ".join([scene["title"], *scene["items"]])
    if scene["kind"] == "myth":
        return f"Myth: {scene['myth']}. Reality: {scene['truth']}"
    if scene["kind"] == "number":
        return f"{scene['value']}. {scene['text']}"
    if scene["kind"] == "point":
        return scene["text"]
    return scene.get("text", "")


def syllables(word: str) -> float:
    """Rough speaking weight of a word: vowel groups, plus a pause after punctuation."""
    w = re.sub(r"[^a-z]", "", word.lower())
    n = max(1, len(re.findall(r"[aeiouy]+", w)) - (1 if w.endswith("e") and len(w) > 3 else 0))
    return n + (0.8 if re.search(r"[,.;:!?]$", word) else 0) + 0.35


def trim(samples: np.ndarray, floor: float = 0.01) -> np.ndarray:
    """Cut the silence Kokoro leaves before and after a sentence."""
    loud = np.where(np.abs(samples) > floor)[0]
    if not len(loud):
        return samples
    return samples[max(0, loud[0] - 600) : loud[-1] + 1200]


# "deep" = an authoritative narrator: a blend of Kokoro's two deepest male
# voices, then a slight pitch drop, warmth and compression with ffmpeg.
DEEP_BLEND = {"am_onyx": 0.6, "am_michael": 0.4}


def deepen(path: Path) -> None:
    if not shutil.which("ffmpeg"):
        return
    tmp = path.with_suffix(".tmp.wav")
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error", "-i", str(path), "-af",
            "asetrate=24000*0.94,aresample=24000,atempo=1/0.94,"
            "bass=g=4:f=110,treble=g=-2:f=7000,"
            "acompressor=threshold=-18dB:ratio=3:attack=5:release=120,"
            "volume=1.6,alimiter=limit=0.95",
            str(tmp),
        ],
        check=True,
    )
    tmp.replace(path)


def main() -> None:
    spec_path, out_dir, model_dir = sys.argv[1:4]
    spec = json.loads(Path(spec_path).read_text())
    model = Path(model_dir)
    kokoro = Kokoro(
        str(model / "kokoro-v1.0.int8.onnx"), str(model / "voices-v1.0.bin")
    )
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    voice = spec.get("voice", "am_michael")
    if voice == "none":
        print(json.dumps([{"say": "", "seconds": 0} for _ in spec["scenes"]]))
        return
    speed = spec.get("speed", 1.08)
    deep = voice == "deep"
    lang = "en-gb" if voice.startswith("b") else "en-us"
    if deep:
        voice = sum(kokoro.get_voice_style(v) * w for v, w in DEEP_BLEND.items())
        speed = spec.get("speed", 0.92)
    lengths = []
    for i, scene in enumerate(spec["scenes"]):
        text = re.sub(r"\*", "", say_text(scene)).strip()
        if not text:
            lengths.append({"say": "", "seconds": 0})
            continue
        # One sentence at a time, so subtitles follow the real voice timing.
        parts, words, t = [], [], 0.0
        rate = 24000
        for sentence in re.split(r"(?<=[.!?])\s+", text):
            if not sentence.strip():
                continue
            samples, rate = kokoro.create(
                sentence, voice=voice, speed=speed, lang=lang
            )
            samples = trim(samples)
            dur = len(samples) / rate
            ws = sentence.split()
            weights = [syllables(w) for w in ws]
            acc = 0.0
            for w, k in zip(ws, weights):
                words.append({"w": w, "t": round(t + dur * acc / sum(weights), 3)})
                acc += k
            gap = np.zeros(int(rate * 0.28), dtype=samples.dtype)
            parts += [samples, gap]
            t += dur + 0.28
        samples = np.concatenate(parts)
        sf.write(out / f"scene-{i}.wav", samples, rate)
        if deep:
            deepen(out / f"scene-{i}.wav")
        lengths.append(
            {"say": text, "seconds": len(samples) / rate, "words": words}
        )
    print(json.dumps(lengths))


if __name__ == "__main__":
    main()
