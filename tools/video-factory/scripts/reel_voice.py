"""Draft voice-over for a reel with Kokoro (free, offline), timed word by word.

Usage: python reel_voice.py <spec.json> <out.wav> <model_dir>
Prints JSON {"duration": s, "words": [{"w": word, "t": start, "e": end}]}.

Each phrase (split at . , ! ? ; :) is spoken separately, so we know exactly
where it starts and ends; words inside a phrase are spread by syllables.
Pauses between phrases are short on purpose: the reference style is fast.
"""

import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro


def syllables(word: str) -> float:
    w = re.sub(r"[^a-z0-9]", "", word.lower())
    if w.isdigit():
        return 1.2 * len(w)
    n = max(1, len(re.findall(r"[aeiouy]+", w)) - (1 if w.endswith("e") and len(w) > 3 else 0))
    return n + 0.35


def trim(samples: np.ndarray, floor: float = 0.01) -> np.ndarray:
    loud = np.where(np.abs(samples) > floor)[0]
    if not len(loud):
        return samples
    return samples[max(0, loud[0] - 240) : loud[-1] + 600]


def main() -> None:
    spec_path, out_path, model_dir = sys.argv[1:4]
    spec = json.loads(Path(spec_path).read_text())
    model = Path(model_dir)
    kokoro = Kokoro(str(model / "kokoro-v1.0.int8.onnx"), str(model / "voices-v1.0.bin"))
    voice = spec.get("draftVoice", "am_michael")
    speed = spec.get("speed", 1.12)
    lang = "en-gb" if voice.startswith("b") else "en-us"
    rate = 24000
    parts, words, t = [], [], 0.0
    for scene in spec["scenes"]:
        text = re.sub(r"\*", "", scene["say"]).strip()
        phrases = [p for p in re.split(r"(?<=[.,!?;:])\s+", text) if p.strip()]
        for phrase in phrases:
            spoken = phrase.replace("lanzo.io", "Lanzo dot I O")
            samples, rate = kokoro.create(spoken, voice=voice, speed=speed, lang=lang)
            samples = trim(samples)
            dur = len(samples) / rate
            ws = phrase.split()
            weights = [syllables(w) for w in ws]
            acc = 0.0
            for w, k in zip(ws, weights):
                words.append({
                    "w": w,
                    "t": round(t + dur * acc / sum(weights), 3),
                    "e": round(t + dur * (acc + k) / sum(weights), 3),
                })
                acc += k
            gap = 0.22 if re.search(r"[.!?]$", phrase) else 0.08
            parts += [samples, np.zeros(int(rate * gap), dtype=samples.dtype)]
            t += dur + gap
    audio = np.concatenate(parts)
    sf.write(out_path, audio, rate)
    print(json.dumps({"duration": len(audio) / rate, "words": words}))


if __name__ == "__main__":
    main()
