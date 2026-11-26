"""Make soft, original background music (no licence needed: we generate it).

Usage: python music.py <out_dir>
Writes a few 70-second cinematic tracks: slow pads, a gentle piano line and a
soft heartbeat pulse that builds. The video mixes them quietly under the voice.
Free tracks from Pixabay can also be dropped into assets/music/ and used by
name instead.
"""

import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 44100
SECONDS = 70


def note(name: str) -> float:
    names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
    pitch, octave = name[:-1], int(name[-1])
    return 440.0 * 2 ** ((names.index(pitch) - 9 + 12 * (octave - 4)) / 12)


def envelope(n: int, attack: float, release: float) -> np.ndarray:
    env = np.ones(n)
    a, r = int(attack * SR), int(release * SR)
    env[:a] = np.linspace(0, 1, a) ** 2
    env[-r:] *= np.linspace(1, 0, r) ** 2
    return env


def pad(freqs: list[float], seconds: float) -> np.ndarray:
    n = int(seconds * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for f in freqs:
        for detune in (-0.25, 0.0, 0.25):
            ff = f * 2 ** (detune / 12 / 4)
            phase = np.random.rand() * 2 * np.pi
            # Saw-ish but soft: a few harmonics with falling weight.
            for h, w in ((1, 1.0), (2, 0.35), (3, 0.12)):
                out += w * np.sin(2 * np.pi * ff * h * t + phase)
    return out * envelope(n, seconds * 0.45, seconds * 0.45) / (len(freqs) * 4)


def piano(f: float, seconds: float) -> np.ndarray:
    n = int(seconds * SR)
    t = np.arange(n) / SR
    tone = sum(
        w * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (2.2 + h))
        for h, w in ((1, 1.0), (2, 0.4), (3, 0.18), (4, 0.08))
    )
    return tone * envelope(n, 0.005, 0.2)


def pulse(seconds: float) -> np.ndarray:
    n = int(seconds * SR)
    t = np.arange(n) / SR
    f = 55 * np.exp(-t * 18) + 42
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def reverb(x: np.ndarray, seconds: float = 2.8, mix: float = 0.35) -> np.ndarray:
    n = int(seconds * SR)
    ir = np.random.randn(n) * np.exp(-np.arange(n) / SR * 3.2)
    ir /= np.sqrt((ir**2).sum())
    wet = np.fft.irfft(
        np.fft.rfft(x, len(x) + n) * np.fft.rfft(ir, len(x) + n)
    )[: len(x)]
    return (1 - mix) * x + mix * wet


def lowpass(x: np.ndarray, cutoff: float) -> np.ndarray:
    spec = np.fft.rfft(x)
    freqs = np.fft.rfftfreq(len(x), 1 / SR)
    spec *= 1 / (1 + (freqs / cutoff) ** 4)
    return np.fft.irfft(spec, len(x))


def track(chords: list[list[str]], melody: list[str], bpm: float, seed: int):
    np.random.seed(seed)
    n = SECONDS * SR
    mix = np.zeros(n + SR * 8)
    bar = 4 * 60 / bpm
    i = 0
    t = 0.0
    while t < SECONDS:
        chord = [note(c) for c in chords[i % len(chords)]]
        start = int(t * SR)
        p = pad(chord, bar * 1.5)
        mix[start : start + len(p)] += p * 0.55
        bass = pad([chord[0] / 2], bar * 1.3)
        mix[start : start + len(bass)] += bass * 0.5
        # Piano: one note per beat after the intro, quieter at the start.
        if t > bar * 2:
            for beat in range(4):
                m = note(melody[(i * 4 + beat) % len(melody)])
                s = start + int(beat * bar / 4 * SR)
                k = piano(m, 2.5)
                mix[s : s + len(k)] += k * 0.22
        # Heartbeat pulse builds from the middle.
        if t > SECONDS * 0.35:
            build = min(1.0, (t - SECONDS * 0.35) / (SECONDS * 0.3))
            for beat in (0, 2):
                s = start + int(beat * bar / 4 * SR)
                k = pulse(0.6)
                mix[s : s + len(k)] += k * 0.5 * build
        t += bar
        i += 1
    mix = lowpass(reverb(mix[:n]), 5200)
    mix *= envelope(n, 3.0, 4.0)
    mix /= np.abs(mix).max() / 0.8
    return np.stack([mix, np.roll(mix, int(0.012 * SR))], axis=1)


TRACKS = {
    "rise": (
        [["A2", "E3", "C4"], ["F2", "C3", "A3"], ["C3", "G3", "E4"], ["G2", "D3", "B3"]],
        ["E5", "C5", "A4", "C5", "C5", "A4", "F4", "A4", "E5", "C5", "G4", "C5", "D5", "B4", "G4", "B4"],
        66,
    ),
    "night": (
        [["D3", "A3", "F4"], ["A#2", "F3", "D4"], ["F2", "C3", "A3"], ["C3", "G3", "E4"]],
        ["A4", "F4", "D4", "F4", "F4", "D4", "A#3", "D4", "A4", "F4", "C4", "F4", "G4", "E4", "C4", "E4"],
        60,
    ),
    "focus": (
        [["E3", "B3", "G4"], ["C3", "G3", "E4"], ["G2", "D3", "B3"], ["D3", "A3", "F#4"]],
        ["B4", "G4", "E4", "G4", "G4", "E4", "C4", "E4", "D5", "B4", "G4", "B4", "A4", "F#4", "D4", "F#4"],
        72,
    ),
}


def main() -> None:
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    for seed, (name, (chords, melody, bpm)) in enumerate(TRACKS.items()):
        path = out / f"{name}.wav"
        if path.exists():
            continue
        sf.write(path, track(chords, melody, bpm, seed), SR)
        print(f"music: {path.name}")


if __name__ == "__main__":
    main()
