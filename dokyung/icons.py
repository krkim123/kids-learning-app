#!/usr/bin/env python3
"""도경이 놀이 학습지 앱 아이콘 생성 (PWA / maskable / apple-touch / favicon)."""
from PIL import Image, ImageDraw, ImageFilter
import math, os

S = 1024          # 기본 크기
SS = 2            # 슈퍼샘플 배수
W = S * SS

GREEN = (92, 184, 92, 255)
GREEN_D = (47, 109, 51, 255)
GREEN_L = (132, 209, 132, 255)
SPIKE = (156, 204, 101, 255)
INK = (34, 51, 31, 255)
CREAM = (255, 253, 247, 255)
SUN = (255, 213, 79, 255)
SUN_D = (199, 154, 21, 255)
CORAL = (226, 87, 76, 255)
PENCIL = (255, 202, 40, 255)
PENCIL_D = (168, 126, 20, 255)


def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(len(a)))


def gradient(size, top, bottom):
    img = Image.new('RGB', (size, size), top)
    d = ImageDraw.Draw(img)
    for y in range(size):
        d.line([(0, y), (size, y)], fill=lerp(top, bottom, y / max(1, size - 1)))
    return img.convert('RGBA')


def rounded_mask(size, radius):
    m = Image.new('L', (size, size), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return m


def star(draw, cx, cy, r, fill, outline=None, width=0, points=5, inner=0.45):
    pts = []
    for i in range(points * 2):
        ang = -math.pi / 2 + i * math.pi / points
        rad = r if i % 2 == 0 else r * inner
        pts.append((cx + math.cos(ang) * rad, cy + math.sin(ang) * rad))
    draw.polygon(pts, fill=fill, outline=outline, width=width)


def draw_dino(img, scale=1.0, dx=0, dy=0):
    """공룡 머리 (앱 마스코트와 같은 모양)."""
    d = ImageDraw.Draw(img)
    cx, cy = W / 2 + dx, W / 2 + dy

    def P(x, y):
        return (cx + (x - 512) * scale * SS, cy + (y - 512) * scale * SS)

    def box(x0, y0, x1, y1):
        a = P(x0, y0); b = P(x1, y1)
        return [a[0], a[1], b[0], b[1]]

    lw = max(2, int(20 * scale * SS))

    # 가시 3개
    for tri in [((262, 372), (300, 214), (372, 360)),
                ((400, 330), (462, 150), (532, 330)),
                ((566, 356), (634, 196), (700, 372))]:
        d.polygon([P(*p) for p in tri], fill=SPIKE, outline=GREEN_D, width=lw)

    # 얼굴
    d.ellipse(box(222, 316, 802, 826), fill=GREEN, outline=GREEN_D, width=lw)
    # 주둥이
    d.ellipse(box(292, 548, 732, 838), fill=GREEN_L)

    # 눈
    for ex in (392, 632):
        d.ellipse(box(ex - 38, 452 - 38, ex + 38, 452 + 38), fill=INK)
        d.ellipse(box(ex - 52, 452 - 56, ex - 30, 452 - 34), fill=(255, 255, 255, 255))
    # 웃는 입
    d.arc(box(432, 628, 592, 706), start=12, end=168, fill=GREEN_D, width=lw)

    # 볼
    for bx in (318, 706):
        d.ellipse(box(bx - 30, 620 - 18, bx + 30, 620 + 18), fill=(255, 190, 160, 130))


def draw_pencil(layer):
    """오른쪽 아래에 놓는 짧은 연필."""
    pw, ph = int(96 * SS), int(360 * SS)
    p = Image.new('RGBA', (pw * 2, ph * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(p)
    x0, y0, x1, y1 = pw // 2, ph // 2, pw // 2 + pw, ph // 2 + ph
    # 몸통
    d.rounded_rectangle([x0, y0 + ph * 0.22, x1, y1 - ph * 0.16], radius=pw * 0.18, fill=PENCIL, outline=PENCIL_D, width=int(10 * SS))
    # 심
    d.polygon([(x0, y1 - ph * 0.16), (x1, y1 - ph * 0.16), ((x0 + x1) / 2, y1)], fill=(240, 224, 200, 255), outline=PENCIL_D, width=int(8 * SS))
    d.polygon([((x0 + x1) / 2 - pw * 0.12, y1 - ph * 0.03), ((x0 + x1) / 2 + pw * 0.12, y1 - ph * 0.03), ((x0 + x1) / 2, y1)], fill=INK)
    # 지우개
    d.rounded_rectangle([x0, y0, x1, y0 + ph * 0.26], radius=pw * 0.18, fill=CORAL, outline=PENCIL_D, width=int(10 * SS))
    # 띠
    d.rectangle([x0, y0 + ph * 0.26, x1, y0 + ph * 0.32], fill=(200, 200, 205, 255))
    p = p.rotate(-42, expand=True, resample=Image.BICUBIC)
    return p


def base_icon(maskable=False):
    bg = gradient(W, (130, 204, 88), (58, 148, 62))
    # 위쪽 은은한 빛
    glow = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([-W * 0.25, -W * 0.55, W * 0.85, W * 0.42], fill=(255, 255, 255, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(W * 0.06))
    bg = Image.alpha_composite(bg, glow)

    art = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    # 크림색 원 (아이콘 대비)
    ad = ImageDraw.Draw(art)
    r = W * 0.400
    ad.ellipse([W / 2 - r, W / 2 - r + W * 0.02, W / 2 + r, W / 2 + r + W * 0.02], fill=(255, 253, 242, 235))

    # 별
    star(ad, W * 0.150, W * 0.195, W * 0.062, SUN, SUN_D, int(9 * SS))
    star(ad, W * 0.862, W * 0.245, W * 0.050, SUN, SUN_D, int(8 * SS))
    star(ad, W * 0.175, W * 0.795, W * 0.046, SUN, SUN_D, int(8 * SS))

    draw_dino(art, scale=1.10 if not maskable else 0.90, dy=0)

    pencil = draw_pencil(art)
    px, py = int(W * 0.655), int(W * 0.575)
    art.alpha_composite(pencil, (px, py))

    out = Image.alpha_composite(bg, art)
    if maskable:
        # 안전 영역(중앙 80%) 밖은 배경만 남도록 축소 배치
        small = out.resize((int(W * 0.80), int(W * 0.80)), Image.LANCZOS)
        full = gradient(W, (130, 204, 88), (58, 148, 62))
        full = Image.alpha_composite(full, glow)
        off = (W - small.width) // 2
        full.alpha_composite(small, (off, off))
        out = full
        return out.resize((S, S), Image.LANCZOS)
    out.putalpha(rounded_mask(W, int(W * 0.22)))
    return out.resize((S, S), Image.LANCZOS)


def save(img, name, size):
    img.resize((size, size), Image.LANCZOS).save(name, optimize=True)
    print(name, os.path.getsize(name), 'bytes')


os.makedirs('icons', exist_ok=True)
any_icon = base_icon(False)
mask_icon = base_icon(True)

save(any_icon, 'icon-512.png', 512)
save(any_icon, 'icon-192.png', 192)
save(any_icon, 'apple-touch-icon.png', 180)
save(any_icon, 'favicon.png', 64)
save(mask_icon, 'icon-maskable-512.png', 512)
save(mask_icon, 'icon-maskable-192.png', 192)
any_icon.resize((1024, 1024), Image.LANCZOS).save('icon-1024.png', optimize=True)
print('icon-1024.png', os.path.getsize('icon-1024.png'))
