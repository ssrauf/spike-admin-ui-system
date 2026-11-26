"""
audit.py — batch visual audit of every reference screenshot vs the live build.
=============================================================================
For every route in docs/routes.json and every screenshot it claims, this
captures the page at the reference viewport size (scripts/dev/shot-geometry.json),
applies the optional per-shot state in reference/shot-states.json, and writes:

  .cache/audit/NNN.png      side-by-side sheet  (reference | ours), 50 % scale
  .cache/audit/report.csv   shot, route, size, mean-abs-diff

Usage:
  python3 scripts/dev/audit.py                 # all shots
  python3 scripts/dev/audit.py 018 019 063     # only these shots
  python3 scripts/dev/audit.py --module auth   # only one module
  python3 scripts/dev/audit.py --base http://localhost:5174

shot-states.json format (all keys optional):
  { "019": { "click": ["role=tab[name='Notifications']"], "scroll": 120,
             "mode": "dark", "dir": "rtl", "sidebar": "mini",
             "layout": "horizontal", "boxed": true, "theme": "AQUA_THEME",
             "hover": ["css selector"], "scrollEl": "css:Y", "wait": 2500 } }
  "scroll": "auto" finds the window scroll offset whose content area best
  matches the reference (slides the reference over a full-page capture).
  Per-module overrides live in reference/shot-states/<module>.json (same
  format) and are merged over the global file, so modules never collide.

Diff values are only a rough ranking signal (fonts anti-alias differently and
reference captures include live data); always inspect the sheets visually.
Requires: playwright, pillow, numpy; chromium at /usr/bin/chromium.
"""
import argparse
import csv
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from snap import STORAGE_KEY, ref_viewport, GEOMETRY  # noqa: E402

SHELL_ROUTES = {  # shell-only captures → the route they were taken on
    '144': '/', '145': '/', '146': '/', '147': '/', '148': '/', '149': '/', '150': '/', '151': '/',
}


def best_scroll(page, ref, size):
    """Return the scrollY whose content area best matches the reference."""
    import io
    import numpy as np
    from PIL import Image
    full = Image.open(io.BytesIO(page.screenshot(full_page=True))).convert('L')
    if full.height <= size[1] + 4:
        return 0
    # Compare only the content column (skip header strip, sidebar, gear FAB).
    x0, x1, y0, y1 = 330, size[0] - 110, 110, size[1] - 20
    r = np.asarray(ref.convert('L'), dtype=np.float32)[y0:y1:2, x0:x1:2]
    f = np.asarray(full, dtype=np.float32)
    best, best_y = None, 0
    for y in range(0, full.height - size[1] + 1, 8):
        d = np.abs(f[y + y0:y + y1:2, x0:x1:2] - r).mean()
        if best is None or d < best:
            best, best_y = d, y
    for y in range(max(0, best_y - 8), min(full.height - size[1], best_y + 8) + 1):
        d = np.abs(f[y + y0:y + y1:2, x0:x1:2] - r).mean()
        if d < best:
            best, best_y = d, y
    return best_y


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('shots', nargs='*')
    ap.add_argument('--module')
    ap.add_argument('--base', default='http://localhost:5173')
    ap.add_argument('--out', default=os.path.join(ROOT, '.cache', 'audit'))
    ap.add_argument('--scale', type=float, default=0.5)
    a = ap.parse_args()

    routes = json.load(open(os.path.join(ROOT, 'docs', 'routes.json')))['routes']
    states_path = os.path.join(ROOT, 'reference', 'shot-states.json')
    states = json.load(open(states_path)) if os.path.exists(states_path) else {}
    states_dir = os.path.join(ROOT, 'reference', 'shot-states')
    if os.path.isdir(states_dir):
        for name in sorted(os.listdir(states_dir)):
            if name.endswith('.json'):
                states.update(json.load(open(os.path.join(states_dir, name))))

    jobs = []
    for r in routes:
        if a.module and r['module'] != a.module:
            continue
        for s in r['screenshots']:
            jobs.append((s, r['path'], r['module']))
    if not a.module:
        jobs += [(s, p, 'shell') for s, p in SHELL_ROUTES.items()]
    if a.shots:
        jobs = [j for j in jobs if j[0] in a.shots]
    jobs.sort()
    os.makedirs(a.out, exist_ok=True)

    from PIL import Image
    import numpy as np
    from playwright.sync_api import sync_playwright

    rows = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
        for shot, path, module in jobs:
            st = states.get(shot, {})
            size = GEOMETRY.get(shot, {}).get('size', [1920, 962])
            state = {}
            for k_in, k_out in (('mode', 'mode'), ('dir', 'direction'), ('sidebar', 'sidebarType'),
                                ('layout', 'layout'), ('theme', 'activeTheme')):
                if k_in in st:
                    state[k_out] = st[k_in]
            if 'boxed' in st:
                state['isBoxed'] = bool(st['boxed'])
            ctx = browser.new_context(viewport={'width': size[0], 'height': size[1]}, device_scale_factor=1)
            ctx.add_init_script(
                "try{const k=%s;const c=JSON.parse(localStorage.getItem(k)||'{}');"
                "localStorage.setItem(k,JSON.stringify(Object.assign(c,%s)));"
                "sessionStorage.setItem('spike-ui-system:welcome-shown','1')}catch(e){}"
                % (json.dumps(STORAGE_KEY), json.dumps(state))
            )
            page = ctx.new_page()
            out = os.path.join(a.out, f'{shot}-ours.png')
            try:
                page.goto(a.base + st.get('path', path), wait_until='networkidle', timeout=60000)
                page.wait_for_timeout(st.get('wait', 1800))
                for sel in st.get('hover', []):
                    page.hover(sel); page.wait_for_timeout(400)
                for sel in st.get('click', []):
                    page.click(sel, timeout=8000); page.wait_for_timeout(700)
                if st.get('scroll') == 'auto':
                    y = best_scroll(page, ref_viewport(shot), size)
                    page.evaluate(f'window.scrollTo(0, {y})'); page.wait_for_timeout(500)
                    err = f'autoscroll={y}'
                elif 'scroll' in st:
                    page.evaluate(f"window.scrollTo(0, {int(st['scroll'])})"); page.wait_for_timeout(400)
                if 'scrollEl' in st:
                    sel, _, y = st['scrollEl'].rpartition(':')
                    page.evaluate("([s,y])=>{const e=document.querySelector(s); if(e) e.scrollTop=y}", [sel, int(y)])
                    page.wait_for_timeout(400)
                page.screenshot(path=out)
                err = err if st.get('scroll') == 'auto' else ''
            except Exception as e:  # keep going; note the failure in the report
                err = str(e).splitlines()[0][:120]
            ctx.close()
            try:
                ref = ref_viewport(shot)
            except SystemExit:
                rows.append([shot, path, module, '', 'no reference']); continue
            ours = Image.open(out).convert('RGB') if os.path.exists(out) else Image.new('RGB', ref.size, (255, 0, 255))
            diff = ''
            if ours.size == ref.size:
                diff = f"{np.abs(np.asarray(ref, dtype=np.int16) - np.asarray(ours, dtype=np.int16)).mean():.2f}"
            h = max(ref.size[1], ours.size[1])
            sheet = Image.new('RGB', (ref.size[0] + ours.size[0] + 12, h), (230, 0, 0))
            sheet.paste(ref, (0, 0)); sheet.paste(ours, (ref.size[0] + 12, 0))
            sheet = sheet.resize((int(sheet.width * a.scale), int(sheet.height * a.scale)), Image.LANCZOS)
            sheet.save(os.path.join(a.out, f'{shot}.png'))
            rows.append([shot, path, module, diff, err])
            print(shot, path, diff, err, flush=True)
        browser.close()

    report = os.path.join(a.out, 'report.csv')
    exists = {}
    if os.path.exists(report) and (a.shots or a.module):
        for r in csv.reader(open(report)):
            if r and r[0] != 'shot':
                exists[r[0]] = r
    for r in rows:
        exists[r[0]] = r
    with open(report, 'w', newline='') as f:
        w = csv.writer(f); w.writerow(['shot', 'route', 'module', 'diff', 'error'])
        for k in sorted(exists):
            w.writerow(exists[k])
    print('report', report)
    return 0


if __name__ == '__main__':
    sys.exit(main())
