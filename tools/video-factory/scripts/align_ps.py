"""Word timings for a finished voice-over by forced alignment (PocketSphinx).

    python3 scripts/align_ps.py <voice.(mp3|wav)> <script.txt>

Prints {"duration": s, "words": [{"w": word, "t": start, "e": end}, ...]} with
one entry per whitespace token of the script, in order. Needs
`pip install pocketsphinx` (ships its own English model, no download).
"""
import json
import re
import subprocess
import sys

import pocketsphinx as ps

SR = 16000
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
SPELL = {"dropshipping": "drop shipping", "fba": "f b a", "fbm": "f b m", "ugc": "u g c",
         "ai": "a i", "mockup": "mock up", "shopify": "shop if i", "kdp": "k d p", "pod": "p o d", "io": "i o"}


def num(n: int) -> str:
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num(n % 100))
    return num(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num(n % 1000))


def spoken(tok: str) -> list[str]:
    t = tok.lower().replace("lanzo.io", "lanzo dot i o")
    out = []
    for part in re.findall(r"[a-z']+|\d[\d,]*", t):
        if part[0].isdigit():
            out += num(int(part.replace(",", ""))).split()
        else:
            part = part.strip("'")
            out += SPELL.get(part, part).split()
    return out


voice, script = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", voice, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                     check=True, capture_output=True).stdout
duration = len(raw) / 2 / SR
tokens = open(script).read().split()
spk = [spoken(t) for t in tokens]
cfg = ps.Config()
cfg["hmm"] = ps.get_model_path() + "/en-us/en-us"
cfg["dict"] = ps.get_model_path() + "/en-us/cmudict-en-us.dict"
cfg["loglevel"] = "FATAL"
dec = ps.Decoder(cfg)
flat = [w for s in spk for w in s]
for w in set(flat):
    if dec.lookup_word(w) is None:
        base = w[:-2] if w.endswith("'s") else w.rstrip("s")
        ph = dec.lookup_word(base)
        if ph:
            dec.add_word(w, ph + " Z", True)
        else:
            print(f"missing in dictionary: {w}", file=sys.stderr)
dec.set_align_text(" ".join(flat))
dec.start_utt()
dec.process_raw(raw, full_utt=True)
dec.end_utt()
segs = [s for s in dec.seg() if s.word not in ("<s>", "</s>", "<sil>") and not s.word.startswith("[")]
fr = 0.01
times = [(s.start_frame * fr, (s.end_frame + 1) * fr) for s in segs]
if len(times) != len(flat):
    sys.exit(f"alignment gave {len(times)} words, expected {len(flat)}")
words, i = [], 0
for tok, s in zip(tokens, spk):
    n = max(1, len(s))
    t0, e0 = times[i][0], times[i + n - 1][1]
    words.append({"w": tok, "t": round(t0, 3), "e": round(e0, 3)})
    i += len(s)
print(json.dumps({"duration": duration, "words": words}))
