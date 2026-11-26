"""rows.py IMG x0 x1 [y0 y1] — print vertical segments inside a column band.

Each row in [y0, y1) is classified as:
  T  text   (any pixel darker than 150)
  L  line   (a horizontal run >= 60% of the band of light-grey border pixels)
  .  blank
Consecutive rows of the same class are merged and printed as y-ranges, which
gives exact text-line boxes, input borders and gaps for spacing measurements.
"""
import sys
import numpy as np
from PIL import Image

img = Image.open(sys.argv[1]).convert('L')
x0, x1 = int(sys.argv[2]), int(sys.argv[3])
y0 = int(sys.argv[4]) if len(sys.argv) > 4 else 0
y1 = int(sys.argv[5]) if len(sys.argv) > 5 else img.height
a = np.asarray(img).astype(int)[:, x0:x1]
band = x1 - x0
segs = []
for y in range(y0, y1):
    row = a[y]
    if (row < 150).any():
        c = 'T'
    elif ((row > 180) & (row < 240)).sum() >= 0.6 * band:
        c = 'L'
    else:
        c = '.'
    if segs and segs[-1][0] == c:
        segs[-1][2] = y
    else:
        segs.append([c, y, y])
for c, s, e in segs:
    if c != '.':
        print(f'{c} {s}-{e} ({e - s + 1}px)')
