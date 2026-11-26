#!/usr/bin/env python3
"""
icon_match.py — identify which Solar / Tabler icon appears in a screenshot crop.

WHY: The Spike template renders Iconify "Solar" icons (mostly *-line-duotone)
plus a few Tabler icons. Guessing icon names by eye is error-prone, so this
tool renders every candidate icon once, normalises it, and ranks the library
by cosine similarity against the cropped screenshot pixels.

USAGE
  # single crop (screenshot pixel coordinates, x y w h)
  python3 scripts/dev/icon_match.py --shot 002 --box 50 288 30 30
  # any PNG crop
  python3 scripts/dev/icon_match.py --image /tmp/crop.png
  # restrict the library: solar-duotone | solar-linear | solar-bold | tabler | tabler-filled | all
  python3 scripts/dev/icon_match.py --shot 002 --box 50 288 30 30 --sets solar-duotone,tabler

REQUIREMENTS: pip install cairosvg numpy pillow ; npm deps @iconify-json/solar, @tabler/icons
Screenshots are read from $SHOTS_DIR (default /home/ubuntu/ui-shots-srgb/NNN.png).
The rendered library is cached in .cache/icon-match/ (git-ignored).
"""
from __future__ import annotations

import argparse
import io
import json
import os
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / ".cache" / "icon-match"
SHOTS_DIR = Path(os.environ.get("SHOTS_DIR", "/home/ubuntu/ui-shots-srgb"))
N = 32  # normalised comparison size


def _norm(ink: np.ndarray) -> np.ndarray | None:
    """Crop to ink bounding box, pad to square, resize to N×N, zero-mean unit-norm."""
    mask = ink > 0.12
    if mask.sum() < 4:
        return None
    ys, xs = np.where(mask)
    ink = ink[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    h, w = ink.shape
    s = max(h, w)
    pad = np.zeros((s, s), dtype=np.float32)
    pad[(s - h) // 2 : (s - h) // 2 + h, (s - w) // 2 : (s - w) // 2 + w] = ink
    im = Image.fromarray((pad * 255).astype(np.uint8)).resize((N, N), Image.LANCZOS)
    v = np.asarray(im, dtype=np.float32).ravel() / 255.0
    v = v - v.mean()
    n = np.linalg.norm(v)
    return v / n if n else None


def _render(svg: str) -> np.ndarray:
    import cairosvg

    png = cairosvg.svg2png(bytestring=svg.encode(), output_width=72, output_height=72, background_color="white")
    g = np.asarray(Image.open(io.BytesIO(png)).convert("L"), dtype=np.float32) / 255.0
    return 1.0 - g


def _library(set_name: str):
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / f"{set_name}.npz"
    if f.exists():
        d = np.load(f, allow_pickle=True)
        return list(d["names"]), d["vecs"]
    names, vecs = [], []
    if set_name.startswith("solar"):
        data = json.loads((ROOT / "node_modules/@iconify-json/solar/icons.json").read_text())
        suffix = {"solar-duotone": "-line-duotone", "solar-linear": "-linear", "solar-bold": "-bold-duotone"}[set_name]
        for k, v in data["icons"].items():
            if not k.endswith(suffix):
                continue
            w, h = v.get("width", data.get("width", 24)), v.get("height", data.get("height", 24))
            body = v["body"].replace("currentColor", "#000")
            svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{body}</svg>'
            vec = _norm(_render(svg))
            if vec is not None:
                names.append(f"solar:{k}")
                vecs.append(vec)
    else:
        sub = "filled" if set_name == "tabler-filled" else "outline"
        for p in sorted((ROOT / f"node_modules/@tabler/icons/icons/{sub}").glob("*.svg")):
            svg = p.read_text().replace("currentColor", "#000")
            vec = _norm(_render(svg))
            if vec is not None:
                comp = "Icon" + "".join(part.capitalize() for part in p.stem.split("-")) + ("Filled" if sub == "filled" else "")
                names.append(f"tabler:{p.stem}  ({comp})")
                vecs.append(vec)
    arr = np.stack(vecs).astype(np.float32)
    np.savez_compressed(f, names=np.array(names, dtype=object), vecs=arr)
    return names, arr


def crop_ink(img: Image.Image) -> np.ndarray:
    """Convert a crop to an 'ink' map: distance from the dominant border colour."""
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255.0
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(border, axis=0)
    ink = np.abs(a - bg).max(axis=2)
    if ink.max() > 0:
        ink = ink / ink.max()
    return ink


def match(img: Image.Image, sets: list[str], top: int = 8):
    q = _norm(crop_ink(img.resize((img.width * 3, img.height * 3), Image.LANCZOS)))
    if q is None:
        return []
    out = []
    for s in sets:
        names, vecs = _library(s)
        sims = vecs @ q
        for i in np.argsort(-sims)[:top]:
            out.append((float(sims[i]), names[i]))
    return sorted(out, reverse=True)[:top]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--shot")
    ap.add_argument("--box", nargs=4, type=int, metavar=("X", "Y", "W", "H"))
    ap.add_argument("--image")
    ap.add_argument("--sets", default="solar-duotone,solar-linear,tabler")
    ap.add_argument("--top", type=int, default=8)
    ap.add_argument("--batch", help="JSON list of {label, shot, box:[x,y,w,h]}")
    a = ap.parse_args()
    sets = [s.strip() for s in a.sets.split(",") if s.strip()]
    if a.batch:
        for q in json.loads(Path(a.batch).read_text()):
            im = Image.open(SHOTS_DIR / f"{q['shot']}.png")
            x, y, w, h = q["box"]
            res = match(im.crop((x, y, x + w, y + h)), sets, 3)
            print(f"{q['label']:<24} " + " | ".join(f"{n} {s:.2f}" for s, n in res))
        return
    if a.image:
        im = Image.open(a.image)
    elif a.shot and a.box:
        x, y, w, h = a.box
        im = Image.open(SHOTS_DIR / f"{a.shot}.png").crop((x, y, x + w, y + h))
    else:
        ap.error("provide --image or --shot with --box")
        return
    for s, n in match(im, sets, a.top):
        print(f"{s:.3f}  {n}")


if __name__ == "__main__":
    sys.exit(main())
