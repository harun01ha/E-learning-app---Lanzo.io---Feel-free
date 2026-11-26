"""Time every word of a known script against a finished voiceover.

Usage: python align.py <voice.(mp3|wav)> <script text file>
Prints JSON: {"duration": seconds, "words": [{"w": word, "t": start}, ...]}

No speech-recognition model needed: we know the words, so we find the pauses
in the audio and snap each phrase boundary (after . , ! ? ...) to the nearest
pause, then spread the words inside a phrase by their syllables.
"""

import json
import re
import subprocess
import sys

import numpy as np

SR = 16000


def load(path: str) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR),
         "-f", "s16le", "-"],
        check=True,
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768


def syllables(word: str) -> float:
    w = re.sub(r"[^a-z]", "", word.lower())
    n = max(1, len(re.findall(r"[aeiouy]+", w)) - (1 if w.endswith("e") and len(w) > 3 else 0))
    return n + 0.35


def main() -> None:
    audio = load(sys.argv[1])
    text = re.sub(r"\[[^\]]*\]", " ", open(sys.argv[2]).read())  # drop [tags]
    words = text.split()
    hop = int(SR * 0.01)
    rms = np.array([
        np.sqrt((audio[i : i + hop] ** 2).mean()) for i in range(0, len(audio) - hop, hop)
    ])
    voiced = rms > max(0.012, np.percentile(rms, 95) * 0.08)
    idx = np.where(voiced)[0]
    start, end = idx[0] / 100, idx[-1] / 100
    # Pauses: runs of silence of 120 ms or more inside the speech.
    pauses = []
    run = 0
    for i in range(idx[0], idx[-1]):
        if not voiced[i]:
            run += 1
        else:
            if run >= 12:
                pauses.append(((i - run) / 100, i / 100))
            run = 0

    weights = [syllables(w) for w in words]
    total = sum(weights)
    # Phrase boundaries: after punctuation.
    bounds = [i + 1 for i, w in enumerate(words[:-1]) if re.search(r"[.,!?;:…]$", w)]
    times = {}
    used = set()
    for b in bounds:
        guess = start + (end - start) * sum(weights[:b]) / total
        best = None
        for k, (a, z) in enumerate(pauses):
            if k in used:
                continue
            d = abs((a + z) / 2 - guess)
            if best is None or d < best[0]:
                best = (d, k)
        if best and best[0] < 1.2:
            used.add(best[1])
            times[b] = pauses[best[1]][1]  # next phrase starts when speech resumes
    anchors = [(0, start)]
    for b, t in sorted(times.items()):
        if t > anchors[-1][1] + 0.1:
            anchors.append((b, t))
    anchors.append((len(words), end))
    out = []
    for (i0, t0), (i1, t1) in zip(anchors, anchors[1:]):
        seg = weights[i0:i1]
        acc = 0.0
        for j, k in enumerate(seg):
            out.append({"w": words[i0 + j], "t": round(t0 + (t1 - t0) * acc / max(sum(seg), 1e-6), 3)})
            acc += k
    print(json.dumps({"duration": len(audio) / SR, "words": out}))


if __name__ == "__main__":
    main()
