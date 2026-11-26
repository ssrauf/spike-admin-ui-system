#!/usr/bin/env python3
"""
snap.py — screenshot a page of the running dev server and compare it with a
reference capture.

Usage
-----
  python3 scripts/dev/snap.py /                          -> .cache/snaps/root.png
  python3 scripts/dev/snap.py /apps/invoice/list --compare 013 --out /tmp/inv.png
  python3 scripts/dev/snap.py / --mode dark --compare 003
  python3 scripts/dev/snap.py / --click "[aria-label='open settings']" --compare 145
  python3 scripts/dev/snap.py /tables/basic --scroll 600 --compare 074
  python3 scripts/dev/snap.py --ref-only 074 --out /tmp/ref074.png   # just crop the reference

Options
  --base        dev server url (default http://localhost:5173)
  --width/--height  viewport. Default: the reference's viewport size when
                --compare is given (see shot-geometry.json), else 1920 x 962.
  --mode light|dark   --dir ltr|rtl   --sidebar full|mini
  --layout vertical|horizontal   --boxed / --full-width   --theme BLUE_THEME …
  --click / --hover   CSS or Playwright selector(s) to click / hover first (repeatable)
  --scroll      window.scrollTo(0, Y) before the shot (match scrolled references)
  --scroll-el   "SELECTOR:Y" scroll an inner element (e.g. ".simplebar-content-wrapper:400")
  --wait        extra ms to wait after load (default 800)
  --full-page   capture the whole page height
  --compare NNN writes <out>-ref.png (reference viewport crop) and
                <out>-compare.png (reference left | ours right) and prints a
                mean pixel difference (lower = closer; same-size only).

Reference geometry
  scripts/dev/shot-geometry.json maps every screenshot number to the pixel box
  of the browser viewport inside the capture (browser chrome / window shadow
  removed). Captures come in a few shapes:
    001–005          1920x1050, viewport 1920x928 (bookmarks bar)
    006–011, 055–157 1920x1050, viewport 1920x962
    012–054          macOS window captures, viewport 1823x941
    145–151          862x962 crops of the header area (dropdowns, customizer)
Requires: pip install playwright pillow numpy ; chromium at /usr/bin/chromium
"""
import argparse
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STORAGE_KEY = 'spike-ui-system:customizer:v1'
REF_DIRS = [os.path.join(ROOT, 'reference', 'screenshots'), '/home/ubuntu/ui-shots-srgb']
GEOMETRY = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shot-geometry.json')))


def find_ref(num: str):
    for d in REF_DIRS:
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if f.startswith(num) and f.lower().endswith(('.png', '.webp', '.jpg')):
                return os.path.join(d, f)
    return None


def ref_viewport(num: str):
    from PIL import Image
    path = find_ref(num)
    if not path:
        raise SystemExit(f'reference not found: {num}')
    im = Image.open(path).convert('RGB')
    g = GEOMETRY.get(num)
    if g and im.size[0] >= g['viewport'][2] and im.size[1] >= g['viewport'][3]:
        im = im.crop(tuple(g['viewport']))
    return im


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('path', nargs='?', default='/')
    ap.add_argument('--base', default='http://localhost:5173')
    ap.add_argument('--out')
    ap.add_argument('--width', type=int)
    ap.add_argument('--height', type=int)
    ap.add_argument('--mode', choices=['light', 'dark'])
    ap.add_argument('--dir', choices=['ltr', 'rtl'])
    ap.add_argument('--sidebar', choices=['full', 'mini'])
    ap.add_argument('--layout', choices=['vertical', 'horizontal'])
    ap.add_argument('--boxed', action='store_true')
    ap.add_argument('--full-width', action='store_true')
    ap.add_argument('--theme')
    ap.add_argument('--click', action='append', default=[])
    ap.add_argument('--hover', action='append', default=[])
    ap.add_argument('--scroll', type=int)
    ap.add_argument('--scroll-el')
    ap.add_argument('--wait', type=int, default=800)
    ap.add_argument('--full-page', action='store_true')
    ap.add_argument('--compare')
    ap.add_argument('--ref-only')
    a = ap.parse_args()

    if a.ref_only:
        out = a.out or f'/tmp/ref-{a.ref_only}.png'
        ref_viewport(a.ref_only).save(out)
        print('saved', out)
        return 0

    size = GEOMETRY.get(a.compare, {}).get('size') if a.compare else None
    width = a.width or (size[0] if size else 1920)
    height = a.height or (size[1] if size else 962)

    state = {}
    if a.mode: state['mode'] = a.mode
    if a.dir: state['direction'] = a.dir
    if a.sidebar: state['sidebarType'] = a.sidebar
    if a.layout: state['layout'] = a.layout
    if a.boxed: state['isBoxed'] = True
    if a.full_width: state['isBoxed'] = False
    if a.theme: state['activeTheme'] = a.theme

    out = a.out or os.path.join(ROOT, '.cache', 'snaps', (a.path.strip('/').replace('/', '_') or 'root') + '.png')
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)

    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        exe = '/usr/bin/chromium' if os.path.exists('/usr/bin/chromium') else None
        browser = p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
        ctx = browser.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1)
        # Seed customizer state + suppress the welcome snackbar for stable shots.
        ctx.add_init_script(
            f"""
            try {{
              const k = {json.dumps(STORAGE_KEY)};
              const extra = {json.dumps(state)};
              const cur = JSON.parse(localStorage.getItem(k) || '{{}}');
              localStorage.setItem(k, JSON.stringify(Object.assign(cur, extra)));
              sessionStorage.setItem('spike-ui-system:welcome-shown', '1');
            }} catch (e) {{}}
            """
        )
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.goto(a.base + a.path, wait_until='networkidle')
        page.wait_for_timeout(a.wait)
        for sel in a.hover:
            page.hover(sel)
            page.wait_for_timeout(400)
        for sel in a.click:
            page.click(sel)
            page.wait_for_timeout(600)
        if a.scroll is not None:
            page.evaluate(f'window.scrollTo(0, {a.scroll})')
            page.wait_for_timeout(400)
        if a.scroll_el:
            sel, _, y = a.scroll_el.rpartition(':')
            page.evaluate(f'(() => {{ const e = document.querySelector({json.dumps(sel)}); if (e) e.scrollTop = {int(y)}; }})()')
            page.wait_for_timeout(400)
        page.screenshot(path=out, full_page=a.full_page)
        browser.close()

    print('saved', out, f'({width}x{height})')
    if errors:
        print('console errors:')
        for e in errors[:20]:
            print('  ', e[:300])

    if a.compare:
        from PIL import Image
        import numpy as np
        r = ref_viewport(a.compare)
        ref_out = out.replace('.png', '-ref.png')
        r.save(ref_out)
        o = Image.open(out).convert('RGB')
        h = max(r.size[1], o.size[1])
        sheet = Image.new('RGB', (r.size[0] + o.size[0] + 10, h), (255, 0, 0))
        sheet.paste(r, (0, 0))
        sheet.paste(o, (r.size[0] + 10, 0))
        cmp_out = out.replace('.png', '-compare.png')
        sheet.save(cmp_out)
        print('reference', ref_out)
        print('compare', cmp_out)
        if r.size == o.size:
            d = np.abs(np.asarray(r, dtype=np.int16) - np.asarray(o, dtype=np.int16)).mean()
            print(f'mean abs diff {d:.2f} (0 = identical)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
