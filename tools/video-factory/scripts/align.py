"""Time every word of a known script against a finished voiceover.

Fallback (no model). Usage: python align.py <voice.(mp3|wav)> <script text file>
Prints JSON: {"duration": seconds, "words": [{"w": word, "t": start}, ...]}

No speech-recognition model needed: we know the words, so we find the pauses
in the audio and snap each phrase boundary (after . , ! ? ...) to the nearest
pause, then spread the words inside a phrase by their syllables.
"""

import json
import os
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
    # Match phrase boundaries to pauses in order (dynamic programming):
    # cost = distance from the expected time; sentence ends prefer long pauses.
    guesses = [start + (end - start) * sum(weights[:b]) / total for b in bounds]
    strong = [bool(re.search(r"[.!?…]$", words[b - 1])) for b in bounds]
    nb, npz = len(bounds), len(pauses)
    INF = float("inf")
    skip = float(os.environ.get("ALIGN_SKIP", "2.0"))
    best = [[INF] * (npz + 1) for _ in range(nb + 1)]
    back = [[None] * (npz + 1) for _ in range(nb + 1)]
    for j in range(npz + 1):
        best[0][j] = 0.0
    for i in range(1, nb + 1):
        for j in range(npz + 1):
            # boundary i unmatched
            if best[i - 1][j] + skip < best[i][j]:
                best[i][j] = best[i - 1][j] + skip
                back[i][j] = (i - 1, j, None)
            # boundary i matched to pause j-1
            if j > 0:
                a0, z0 = pauses[j - 1]
                length = z0 - a0
                c = abs((a0 + z0) / 2 - guesses[i - 1]) - (min(length, 0.6) if strong[i - 1] else min(length, 0.3))
                for jj in range(j):
                    v = best[i - 1][jj] + c
                    if v < best[i][j]:
                        best[i][j] = v
                        back[i][j] = (i - 1, jj, j - 1)
    j = min(range(npz + 1), key=lambda k: best[nb][k])
    times = {}
    i = nb
    while i > 0 and back[i][j]:
        pi, pj, matched = back[i][j]
        if matched is not None:
            times[bounds[i - 1]] = pauses[matched][1]
        i, j = pi, pj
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
