"""Turn presenter pose images into reel assets with lip-sync mouth patches.

    python3 scripts/presenter_assets.py <src_dir> <prefix-map.json|-> <out_dir>

For every pose we need three 1024 px images with the same pose and only the
mouth changed: <name>-closed.jpg, <name>-mid.jpg, <name>-open.jpg.
Output in <out_dir>:
  <pose>.png          closed mouth, background removed (transparent)
  <pose>-mid.png      only the changed mouth area of the half-open mouth
  <pose>-open.png     same for the open mouth
  mouths.json         {pose: {mid: [x, y, w, h], open: [...]}} patch boxes (1024 px)
Patches are feathered so swapping them never flickers the rest of the face.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

src, mapping, out = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
out.mkdir(parents=True, exist_ok=True)
poses = json.loads(Path(mapping).read_text())  # {"wave": "lzp2-wave", ...}


def load(p):
    return np.asarray(Image.open(p).convert("RGB")).astype(np.float32)


def cutout(img):
    """Alpha mask: background = pale pixels connected to the top/left/right edges."""
    h, w, _ = img.shape
    corners = np.concatenate([img[:20, :20].reshape(-1, 3), img[:20, -20:].reshape(-1, 3)])
    bg = np.median(corners, axis=0)
    dist = np.sqrt(((img - bg) ** 2).sum(2))
    pale = (dist < 26) & (img.mean(2) > 195)
    lab, _ = ndimage.label(pale)
    edge = set(np.unique(lab[0])) | set(np.unique(lab[:, 0])) | set(np.unique(lab[:, -1]))
    edge.discard(0)
    bgmask = np.isin(lab, list(edge))
    fg = ~bgmask
    fg = ndimage.binary_opening(fg, iterations=2)
    fg = ndimage.binary_fill_holes(fg)
    alpha = ndimage.gaussian_filter(fg.astype(np.float32), 1.2)
    # Soft edge, slightly inside so no pale fringe remains.
    alpha = np.clip((alpha - 0.35) / 0.5, 0, 1)
    return alpha


offsets = {}
for pose, stem in poses.items():
    closed = load(src / f"{stem}-closed.jpg")
    alpha = cutout(closed)
    rgba = np.dstack([closed, alpha * 255]).astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(out / f"{pose}.png", optimize=True)
    offsets[pose] = {}
    # Mouth centre: strongest change in the lower face between closed and open.
    opened = load(src / f"{stem}-open.jpg")
    d = np.abs(opened - closed).sum(2)
    region = np.zeros_like(d, bool)
    region[300:540, 400:624] = True
    strong = (d > 90) & region
    ys, xs = np.nonzero(strong)
    cy, cx = int(np.median(ys)), int(np.median(xs))
    yy, xx = np.mgrid[: d.shape[0], : d.shape[1]]
    for state in ("mid", "open"):
        img = load(src / f"{stem}-{state}.jpg")
        diff = np.abs(img - closed).sum(2)
        # Ellipse around the mouth (covers lips, teeth and the chin dropping).
        ell = ((xx - cx) / 92.0) ** 2 + ((yy - (cy + 12)) / 78.0) ** 2
        inside = np.clip((1.0 - ell) / 0.35, 0, 1)
        changed = ndimage.gaussian_filter((diff > 22).astype(np.float32), 6)
        changed = np.clip(changed * 3, 0, 1)
        m = ndimage.grey_dilation(changed, size=(9, 9))
        m = ndimage.gaussian_filter(m, 4) * inside
        m = np.minimum(m, alpha)
        ys2, xs2 = np.nonzero(m > 0.01)
        x0, x1, y0, y1 = xs2.min(), xs2.max() + 1, ys2.min(), ys2.max() + 1
        patch = np.dstack([img, m * 255])[y0:y1, x0:x1].astype(np.uint8)
        Image.fromarray(patch, "RGBA").save(out / f"{pose}-{state}.png", optimize=True)
        offsets[pose][state] = [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]
    print(pose, "mouth at", cx, cy, offsets[pose])

(out / "mouths.json").write_text(json.dumps(offsets, indent=1))
