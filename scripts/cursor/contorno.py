"""Contorno da seta, medido no modelo do Tripo (docs/cursor/mouse.glb), vira um campo de
distância 512x512 em sdf.bin. Uso: python contorno.py <pasta de saída>"""
import sys, json, numpy as np

# arestas (normal x, normal y, distância à origem), no sentido horário a partir da ponta
EDGES = [(.613, .790, .6046), (.122, -.992, -.3711), (.868, .496, .2987), (.511, -.860, .0859),
         (-.868, -.496, -.108), (.762, -.647, -.2239), (-.995, -.102, .2463)]
RADII = [.046, .046, .026, .040, .040, .022, .046]  # canto entre a aresta anterior e esta

E = [np.array(e[:2]) / np.hypot(*e[:2]) for e in EDGES]
C = [e[2] for e in EDGES]
n = len(E)
corner = [np.linalg.solve(np.array([E[i - 1], E[i]]), [C[i - 1], C[i]]) for i in range(n)]
pts = []
for i in range(n):
    p, a, b, r = corner[i], corner[i - 1], corner[(i + 1) % n], RADII[i]
    u, v = (a - p) / np.linalg.norm(a - p), (b - p) / np.linalg.norm(b - p)
    half = np.arccos(u @ v) / 2
    center = p + (u + v) / np.linalg.norm(u + v) * r / np.sin(half)
    s, e = p + u * r / np.tan(half) - center, p + v * r / np.tan(half) - center
    a0 = np.arctan2(s[1], s[0]); da = (np.arctan2(e[1], e[0]) - a0 + np.pi) % (2 * np.pi) - np.pi
    pts += [center + r * np.array([np.cos(a0 + da * t), np.sin(a0 + da * t)]) for t in np.linspace(0, 1, 24)]
P = np.array(pts)
P -= (P.min(0) + P.max(0)) / 2
N, SPAN = 512, 1.3
g = (np.arange(N) + .5) / N * SPAN - SPAN / 2
X, Y = np.meshgrid(g, g)
Q = np.c_[X.ravel(), Y.ravel()]
best, inside = np.full(len(Q), 9.), np.zeros(len(Q), bool)
for a, b in zip(P, np.roll(P, -1, 0)):
    ab = b - a
    if ab @ ab < 1e-12: continue
    t = np.clip(((Q - a) @ ab) / (ab @ ab), 0, 1)
    best = np.minimum(best, np.linalg.norm(Q - a - t[:, None] * ab, axis=1))
    inside ^= ((a[1] > Q[:, 1]) != (b[1] > Q[:, 1])) & (Q[:, 0] < (b[0] - a[0]) * (Q[:, 1] - a[1]) / (b[1] - a[1] + 1e-15) + a[0])
out = sys.argv[1]
np.where(inside, -best, best).astype('<f4').tofile(out + '/sdf.bin')
json.dump(P.round(5).tolist(), open(out + '/contorno.json', 'w'))
print('contorno', P.min(0), P.max(0))
