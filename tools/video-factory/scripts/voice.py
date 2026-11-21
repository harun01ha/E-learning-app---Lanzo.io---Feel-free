"""Record the voice-over for one video with Kokoro (free, runs offline).

Usage: python voice.py <spec.json> <out_dir> <model_dir>
Prints a JSON list with, per scene, the spoken text and its length in seconds.
"""

import json
import re
import sys
from pathlib import Path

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
    lang = "en-gb" if voice.startswith("b") else "en-us"
    lengths = []
    for i, scene in enumerate(spec["scenes"]):
        text = re.sub(r"\*", "", say_text(scene)).strip()
        if not text:
            lengths.append({"say": "", "seconds": 0})
            continue
        samples, rate = kokoro.create(text, voice=voice, speed=speed, lang=lang)
        sf.write(out / f"scene-{i}.wav", samples, rate)
        lengths.append({"say": text, "seconds": len(samples) / rate})
    print(json.dumps(lengths))


if __name__ == "__main__":
    main()
