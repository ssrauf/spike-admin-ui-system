"""fontsolve.py ITEMS.json [BASE_URL] — estimate font sizes in a reference screenshot by matching rendered text widths.

For each (ref, bbox, text, weight) the dark-pixel horizontal extent inside bbox is
measured, then the same string is measured in the live app's font at 16px; the
ratio gives the reference font size.

ITEMS.json: [{"ref": "/tmp/018-ref.png", "box": [x0, y0, x1, y1],
              "text": "Change Profile", "weight": 600}, ...]
Create a cropped reference with: python3 scripts/dev/snap.py --ref-only 018 --out /tmp/018-ref.png
Box must contain exactly that one line of text (nothing else dark).
"""
import json, sys
from PIL import Image
import numpy as np
from playwright.sync_api import sync_playwright

items = json.load(open(sys.argv[1]))

def extent(ref, box, thresh=170):
    im = Image.open(ref).convert('L').crop(tuple(box))
    a = np.asarray(im)
    cols = np.where((a < thresh).any(axis=0))[0]
    rows = np.where((a < thresh).any(axis=1))[0]
    if not len(cols):
        return None, None
    return int(cols[-1] - cols[0] + 1), int(rows[-1] - rows[0] + 1)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    pg = b.new_page()
    pg.goto((sys.argv[2] if len(sys.argv) > 2 else 'http://localhost:5173') + '/', wait_until='networkidle')
    pg.wait_for_timeout(800)
    fam = pg.evaluate("getComputedStyle(document.body).fontFamily")
    for it in items:
        w, h = extent(it['ref'], it['box'])
        mw = pg.evaluate(
            """([t, wt, fam]) => { const s = document.createElement('span');
            s.style.cssText = `font: ${wt} 16px ${fam}; position:absolute; white-space:nowrap; visibility:hidden`;
            s.textContent = t; document.body.appendChild(s);
            const r = s.getBoundingClientRect().width; s.remove(); return r; }""",
            [it['text'], it.get('weight', 400), fam],
        )
        # Ink width is slightly narrower than advance width; ~ -0.06em bearings.
        size = 16 * w / (mw - 0.9) if w else None
        print(f"{it['text'][:40]:40s} ink {w}x{h}px  -> ~{size:.2f}px (w{it.get('weight',400)})")
    b.close()
