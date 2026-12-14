"""Junta os renders em public/cursor: seta.webp (49 inclinações, com sombra), lente.png (mapa de
distorção) e forma.webp (recorte da lente). Uso: python montar.py <pasta dos .rgba> <saída>"""
import sys, os, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)

def load(name, size):
    return np.flipud(np.fromfile(f'{src}/{name}.rgba', np.uint8).reshape(size, size, 4)).astype(float) / 255

def blur(a, r):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255

F, G = 384, 7  # o dobro do tamanho final, para o contorno sair sem degraus


def finish(f):
    """Acabamento de um quadro (altera no lugar): contorno e sombra. Medidas para 384 px."""
    q = f.shape[0] / 384
    sil = np.clip(f[..., 3] * 12, 0, 1)
    # contorno duplo: fio claro por dentro e violeta por fora, para a seta aparecer em qualquer fundo
    inner = np.clip(sil - blur(sil, 3 * q), 0, 1) * 2 * sil * .85
    f[:] = np.dstack([np.ones_like(sil)] * 4) * inner[..., None] + f * (1 - inner[..., None])
    outer = np.clip(blur(sil, 2.6 * q) * 1.6, 0, 1) * (1 - sil) * .75
    f[:] += np.array([.35, .24, .72, 1.]) * outer[..., None] * (1 - f[..., 3:])
    sh = np.roll(blur(sil, 14 * q), (round(18 * q), round(10 * q)), (0, 1)) * .30
    sh[:round(24 * q)] = 0; sh[:, :round(12 * q)] = 0
    sh *= 1 - sil * .8
    f[..., 3] = f[..., 3] + sh * (1 - f[..., 3])


def save(img, name):
    n = img.shape[0] // 2
    img = img.reshape(n, 2, n, 2, 4).mean((1, 3))
    a = img[..., 3:]
    rgb = np.where(a > .003, img[..., :3] / np.maximum(a, .003), 0)
    Image.fromarray((np.clip(np.concatenate([rgb, a], 2), 0, 1) * 255).round().astype('uint8')).save(f'{out}/{name}.webp', quality=74, alpha_quality=75, method=6)


atlas = load('atlas', F * G)
for y in range(G):
    for x in range(G):
        finish(atlas[y * F:(y + 1) * F, x * F:(x + 1) * F])
save(atlas, 'seta')

l = load('lente', 256); m = (l[..., 2] > .5).astype(float)
w = blur(m, 5)
d = [np.where(w > .02, blur(np.where(m > 0, l[..., k], 0), 5) / np.maximum(w, .02), .5) for k in (0, 1)]
Image.fromarray((np.clip(np.dstack([*d, np.zeros_like(m)]), 0, 1) * 255).round().astype('uint8')).resize((128, 128), Image.LANCZOS).save(f'{out}/lente.png', optimize=True)
k = np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8)))
Image.fromarray(np.dstack([np.zeros((256, 256, 3), 'uint8'), k])).save(f'{out}/forma.webp', quality=80, alpha_quality=90, method=6)
for n in os.listdir(out): print(n, os.path.getsize(f'{out}/{n}'))
