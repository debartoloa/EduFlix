#!/usr/bin/env python3
"""
Verify and generate 16:9 PNG poster thumbnails for every lesson in catalog.json.

Usage:
  python tools/verify_thumbnails.py            # Verify and auto-generate any missing/invalid
  python tools/verify_thumbnails.py --force    # Regenerate all thumbnails
"""
import argparse
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H = 640, 360


def draw_volcano_poster() -> Image.Image:
    img = Image.new("RGB", (W, H), (10, 7, 11))
    draw = ImageDraw.Draw(img)

    # Sky gradient
    for y in range(H):
        t = y / H
        if t < 0.45:
            u = t / 0.45
            r = int(10 + u * 48)
            g = int(7 + u * 16)
            b = int(12 + u * 8)
        elif t < 0.78:
            u = (t - 0.45) / 0.33
            r = int(58 + u * 86)
            g = int(23 + u * 16)
            b = int(20 - u * 4)
        else:
            u = (t - 0.78) / 0.22
            r = int(144 - u * 116)
            g = int(39 - u * 27)
            b = int(16 - u * 6)
        draw.line([(0, y), (W, y)], fill=(r, g, b))

    cx = int(W * 0.57)
    peak_y = int(H * 0.44)

    # Glowing Plinian plume backlight
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([cx - 190, peak_y - 165, cx + 190, peak_y + 65], fill=(255, 92, 24, 150))
    gd.ellipse([cx - 110, peak_y - 110, cx + 110, peak_y + 30], fill=(255, 165, 58, 170))
    glow = glow.filter(ImageFilter.GaussianBlur(28))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Plinian pine-tree ash column
    for i in range(10):
        prog = i / 9
        py = peak_y - int(prog * H * 0.36)
        spread = int((prog - 0.42) * W * 0.36) if prog > 0.48 else int(prog * 18)
        rx = int(28 + prog * 88)
        ry = int(18 + prog * 28)
        shade = (88, 36, 22) if i < 3 else (32, 25, 27)
        draw.ellipse([cx - spread - rx, py - ry, cx - spread + rx, py + ry], fill=shade)
        draw.ellipse([cx + spread - rx, py - ry, cx + spread + rx, py + ry], fill=shade)

    # Volcanic lightning bolt inside column
    bolt = [(cx - 18, peak_y - 108), (cx - 4, peak_y - 82), (cx - 16, peak_y - 60), (cx + 2, peak_y - 34)]
    draw.line(bolt, fill=(224, 242, 254), width=3)

    # Mount Vesuvius silhouette
    draw.polygon(
        [(cx - 310, H + 10), (cx - 52, peak_y), (cx + 52, peak_y), (cx + 310, H + 10)],
        fill=(20, 13, 14),
    )

    # Crater lava pool & rim glow
    lava = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lava)
    ld.ellipse([cx - 64, peak_y - 16, cx + 64, peak_y + 18], fill=(255, 84, 20, 220))
    ld.ellipse([cx - 36, peak_y - 8, cx + 36, peak_y + 8], fill=(255, 214, 102, 245))
    lava = lava.filter(ImageFilter.GaussianBlur(8))
    img = Image.alpha_composite(img.convert("RGBA"), lava).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Foreground Pompeii Roman temple columns
    draw.rectangle([42, H - 154, 146, H - 140], fill=(14, 10, 12))
    draw.polygon([(36, H - 154), (94, H - 184), (152, H - 154)], fill=(20, 13, 14))
    for x in (52, 82, 112):
        draw.rectangle([x, H - 140, x + 16, H], fill=(14, 10, 12))

    # Stylized fleeing Roman silhouettes on the right-center road
    for (px, py, s) in ((210, H - 22, 1.0), (242, H - 18, 0.9), (268, H - 24, 1.05)):
        r = int(5 * s)
        draw.ellipse([px - r, py - int(26 * s), px + r, py - int(16 * s)], fill=(12, 8, 9))
        draw.polygon(
            [(px - int(7 * s), py), (px - int(4 * s), py - int(17 * s)), (px + int(6 * s), py - int(17 * s)), (px + int(9 * s), py)],
            fill=(12, 8, 9),
        )

    # Glowing embers & falling lapilli
    for i in range(42):
        ex = int((i * 173 + 29) % W)
        ey = int((i * 97 + 41) % H)
        rad = 3 if i % 4 == 0 else 2
        col = (255, 168, 76) if i % 2 == 0 else (255, 86, 40)
        draw.ellipse([ex - rad, ey - rad, ex + rad, ey + rad], fill=col)

    return img


def draw_atom_poster() -> Image.Image:
    img = Image.new("RGB", (W, H), (8, 8, 12))
    cx, cy = W // 2, H // 2
    base_r = 122

    # Central crimson radial glow
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([cx - 210, cy - 160, cx + 210, cy + 160], fill=(229, 9, 20, 110))
    gd.ellipse([cx - 90, cy - 90, cx + 90, cy + 90], fill=(255, 65, 80, 160))
    glow = glow.filter(ImageFilter.GaussianBlur(34))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Stars
    for i in range(36):
        sx = (i * 197 + 43) % W
        sy = (i * 311 + 61) % H
        draw.ellipse([sx - 1, sy - 1, sx + 1, sy + 1], fill=(210, 220, 240))

    # Tilted orbital ellipses
    def draw_orbit(rx, ry, angle_deg, color, electrons):
        ang = math.radians(angle_deg)
        pts = []
        for k in range(121):
            th = (k / 120) * math.pi * 2
            x0, y0 = math.cos(th) * rx, math.sin(th) * ry
            x = cx + x0 * math.cos(ang) - y0 * math.sin(ang)
            y = cy + x0 * math.sin(ang) + y0 * math.cos(ang)
            pts.append((x, y))
        draw.line(pts, fill=color, width=3)
        for th in electrons:
            x0, y0 = math.cos(th) * rx, math.sin(th) * ry
            ex = cx + x0 * math.cos(ang) - y0 * math.sin(ang)
            ey = cy + x0 * math.sin(ang) + y0 * math.cos(ang)
            draw.ellipse([ex - 10, ey - 10, ex + 10, ey + 10], fill=(56, 189, 248))
            draw.ellipse([ex - 5, ey - 5, ex + 5, ey + 5], fill=(255, 255, 255))

    draw_orbit(base_r * 1.15, base_r * 0.42, -24, (56, 189, 248), [0.4, 3.55])
    draw_orbit(base_r * 1.32, base_r * 0.48, 32, (229, 9, 20), [1.2, 4.3])
    draw_orbit(base_r * 1.24, base_r * 0.56, 86, (229, 9, 20), [2.1, 5.2])

    # Nucleus cluster
    nucleons = [
        (-14, -8, (229, 9, 20)),
        (14, -6, (148, 163, 184)),
        (-4, 14, (229, 9, 20)),
        (-12, 10, (148, 163, 184)),
        (12, 12, (229, 9, 20)),
        (2, -14, (148, 163, 184)),
        (0, 0, (255, 77, 88)),
    ]
    for ox, oy, col in nucleons:
        draw.ellipse([cx + ox - 12, cy + oy - 12, cx + ox + 12, cy + oy + 12], fill=col)

    return img


def draw_accounting_poster() -> Image.Image:
    # Render at 2x resolution and LANCZOS-downsample for razor-sharp anti-aliased edges
    sw, sh = W * 2, H * 2
    img = Image.new("RGB", (sw, sh), (7, 10, 20))
    draw = ImageDraw.Draw(img)

    # Rich midnight-navy to deep-indigo backdrop
    for y in range(sh):
        t = y / sh
        r = int(7 + t * 13)
        g = int(11 + t * 17)
        b = int(22 + t * 24)
        draw.line([(0, y), (sw, y)], fill=(r, g, b))

    cx, cy = sw // 2, int(sh * 0.48)

    # Warm gold, cyan, and emerald ambient halos
    glow = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([cx - 440, cy - 310, cx + 440, cy + 290], fill=(245, 158, 11, 88))
    gd.ellipse([cx - 340, cy - 20, cx - 50, cy + 240], fill=(56, 189, 248, 128))
    gd.ellipse([cx + 50, cy - 20, cx + 340, cy + 240], fill=(245, 158, 11, 128))
    gd.ellipse([cx - 130, cy - 230, cx + 130, cy + 30], fill=(16, 185, 129, 165))
    glow = glow.filter(ImageFilter.GaussianBlur(56))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Concentric floor compass rings
    draw.ellipse([cx - 520, sh - 210, cx + 520, sh + 110], outline=(105, 82, 40), width=4)
    draw.ellipse([cx - 350, sh - 164, cx + 350, sh + 64], outline=(42, 96, 128), width=4)

    # Left translucent T-account card (clean breathing room from left pan)
    draw.rounded_rectangle([44, 156, 304, 494], radius=28, fill=(12, 20, 36), outline=(56, 189, 248), width=6)
    draw.line([(74, 240), (274, 240)], fill=(241, 245, 249), width=8)
    draw.line([(174, 240), (174, 454)], fill=(241, 245, 249), width=8)
    draw.rounded_rectangle([88, 280, 154, 316], radius=8, fill=(56, 189, 248))
    draw.rounded_rectangle([88, 340, 146, 376], radius=8, fill=(16, 185, 129))
    draw.rounded_rectangle([194, 280, 260, 316], radius=8, fill=(245, 158, 11))
    draw.rounded_rectangle([194, 340, 252, 376], radius=8, fill=(168, 85, 247))
    draw.rounded_rectangle([88, 412, 260, 442], radius=10, fill=(16, 185, 129))

    # Right translucent Bilancio crystal columns card (clean breathing room from right pan)
    draw.rounded_rectangle([sw - 304, 156, sw - 44, 494], radius=28, fill=(12, 20, 36), outline=(16, 185, 129), width=6)
    rx0 = sw - 266
    draw.rounded_rectangle([rx0, 326, rx0 + 56, 456], radius=8, fill=(244, 63, 94))
    draw.rounded_rectangle([rx0 + 70, 232, rx0 + 126, 456], radius=8, fill=(245, 158, 11))
    draw.rounded_rectangle([rx0 + 140, 282, rx0 + 196, 456], radius=8, fill=(16, 185, 129))
    draw.line([(rx0 - 6, 214), (rx0 + 202, 214)], fill=(253, 224, 71), width=6)

    # Central Monumental Golden Balance Scale
    base_y = sh - 102
    top_y = 186
    draw.ellipse([cx - 134, base_y - 34, cx + 134, base_y + 38], fill=(180, 120, 24), outline=(253, 230, 138), width=6)
    draw.rectangle([cx - 20, top_y, cx + 20, base_y - 12], fill=(217, 155, 38))
    draw.ellipse([cx - 32, top_y - 48, cx + 32, top_y + 16], fill=(253, 224, 71))

    # Level golden beam (perfect equilibrium!)
    lx, rx = cx - 210, cx + 210
    by = top_y + 36
    draw.line([(lx, by), (rx, by)], fill=(253, 224, 71), width=18)

    # Suspended DARE (left Cyan) & AVERE (right Gold) pans
    pan_y = by + 230
    for px, rim_col, coin_col in ((lx, (56, 189, 248), (125, 211, 252)), (rx, (245, 158, 11), (253, 224, 71))):
        draw.line([(px, by), (px - 78, pan_y)], fill=(235, 195, 95), width=4)
        draw.line([(px, by), (px + 78, pan_y)], fill=(235, 195, 95), width=4)
        draw.line([(px, by), (px, pan_y)], fill=(235, 195, 95), width=4)
        # Stacked glowing coins
        for c in range(4):
            cy_c = pan_y - 16 - c * 22
            draw.ellipse([px - 42, cy_c - 14, px + 42, cy_c + 14], fill=coin_col, outline=(255, 255, 255), width=2)
        # Pan bowl
        draw.ellipse([px - 90, pan_y - 24, px + 90, pan_y + 32], fill=(22, 32, 52), outline=rim_col, width=8)

    # Fulcrum emerald equilibrium diamond
    draw.polygon([(cx, by - 36), (cx + 32, by), (cx, by + 36), (cx - 32, by)], fill=(52, 211, 153), outline=(255, 255, 255), width=3)

    # Golden dust motes
    for i in range(44):
        sx = (i * 359 + 73) % sw
        sy = (i * 227 + 59) % sh
        rad = 4 if i % 4 == 0 else 2
        col = (253, 230, 138) if i % 2 == 0 else (125, 211, 252)
        draw.ellipse([sx - rad, sy - rad, sx + rad, sy + rad], fill=col)

    return img.resize((W, H), Image.Resampling.LANCZOS)


def draw_dialogue_poster() -> Image.Image:
    # Render at 2x resolution and LANCZOS-downsample for razor-sharp storybook look
    sw, sh = W * 2, H * 2
    img = Image.new("RGB", (sw, sh), (86, 190, 255))
    draw = ImageDraw.Draw(img)

    # Sunny storybook sky gradient
    for y in range(sh):
        t = y / sh
        if t < 0.72:
            u = t / 0.72
            r = int(52 + u * 88)
            g = int(172 + u * 54)
            b = int(252 - u * 6)
        else:
            r, g, b = 52, 211, 120
        draw.line([(0, y), (sw, y)], fill=(r, g, b))

    # Warm sun glow in upper right
    glow = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([sw - 290, -70, sw + 50, 270], fill=(254, 240, 138, 195))
    glow = glow.filter(ImageFilter.GaussianBlur(42))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)
    draw.ellipse([sw - 200, 20, sw - 40, 180], fill=(253, 224, 71), outline=(254, 249, 195), width=6)

    # Fluffy white clouds
    for (cx_c, cy_c, s) in ((190, 118, 1.0), (630, 86, 0.85), (950, 138, 0.75)):
        r = int(42 * s)
        draw.ellipse([cx_c - r * 2, cy_c - r, cx_c, cy_c + r], fill=(255, 255, 255))
        draw.ellipse([cx_c - r, cy_c - int(r * 1.4), cx_c + r, cy_c + r], fill=(255, 255, 255))
        draw.ellipse([cx_c, cy_c - r, cx_c + r * 2, cy_c + r], fill=(255, 255, 255))

    # Rolling emerald meadow hills
    draw.ellipse([-140, sh - 280, 760, sh + 220], fill=(34, 197, 94))
    draw.ellipse([480, sh - 260, sw + 180, sh + 240], fill=(22, 163, 74))
    draw.ellipse([180, sh - 210, sw - 180, sh + 180], fill=(74, 222, 128))

    # Rainbow Bridge arch across center!
    cx = sw // 2
    cy_arc = sh - 135
    rainbow = [(239, 68, 68), (249, 115, 22), (250, 204, 21), (34, 197, 94), (56, 189, 248)]
    for i, col in enumerate(rainbow):
        rad = 320 - i * 20
        draw.arc([cx - rad, cy_arc - rad, cx + rad, cy_arc + rad], start=180, end=360, fill=col, width=18)

    # Left Direct Speech Bubble (white + sky-blue border + pink : « » badges!)
    draw.rounded_rectangle([84, 184, 520, 424], radius=48, fill=(255, 253, 247), outline=(14, 165, 233), width=10)
    draw.polygon([(200, 422), (170, 488), (264, 422)], fill=(255, 253, 247), outline=(14, 165, 233))
    draw.rectangle([196, 412, 266, 428], fill=(255, 253, 247))
    # Big stylized colon & guillemets pills inside left bubble
    draw.ellipse([142, 260, 174, 292], fill=(236, 72, 153))
    draw.ellipse([142, 316, 174, 348], fill=(236, 72, 153))
    draw.rounded_rectangle([204, 252, 466, 356], radius=24, fill=(224, 242, 254), outline=(236, 72, 153), width=6)
    draw.line([(248, 282), (226, 304), (248, 326)], fill=(190, 24, 93), width=9)
    draw.line([(270, 282), (248, 304), (270, 326)], fill=(190, 24, 93), width=9)
    draw.rounded_rectangle([292, 288, 378, 320], radius=12, fill=(14, 165, 233))
    draw.line([(402, 282), (424, 304), (402, 326)], fill=(190, 24, 93), width=9)
    draw.line([(424, 282), (446, 304), (424, 326)], fill=(190, 24, 93), width=9)

    # Right Indirect Speech Bubble (soft mint + emerald border + golden bridge pill!)
    draw.rounded_rectangle([sw - 520, 184, sw - 84, 424], radius=48, fill=(236, 253, 245), outline=(16, 185, 129), width=10)
    draw.polygon([(sw - 264, 422), (sw - 170, 488), (sw - 200, 422)], fill=(236, 253, 245), outline=(16, 185, 129))
    draw.rectangle([sw - 266, 412, sw - 196, 428], fill=(236, 253, 245))
    draw.rounded_rectangle([sw - 472, 254, sw - 332, 354], radius=24, fill=(254, 243, 199), outline=(245, 158, 11), width=7)
    draw.rounded_rectangle([sw - 310, 270, sw - 134, 302], radius=12, fill=(16, 185, 129))
    draw.rounded_rectangle([sw - 310, 316, sw - 180, 344], radius=12, fill=(52, 211, 153))

    # Central Golden Bridge Circle ("→")
    draw.ellipse([cx - 64, 240, cx + 64, 368], fill=(254, 243, 199), outline=(245, 158, 11), width=10)
    draw.line([(cx - 28, 304), (cx + 26, 304)], fill=(180, 83, 9), width=12)
    draw.line([(cx + 6, 280), (cx + 30, 304), (cx + 6, 328)], fill=(180, 83, 9), width=12)

    # Cute stylized Leo (left, red cap + blue shirt) & Mia (right, golden hair + yellow shirt)
    # Leo
    lx, ly = 215, sh - 102
    draw.rounded_rectangle([lx - 44, ly - 58, lx + 44, ly + 42], radius=22, fill=(14, 165, 233))
    draw.ellipse([lx - 42, ly - 134, lx + 42, ly - 50], fill=(250, 210, 180))
    draw.pieslice([lx - 46, ly - 144, lx + 46, ly - 64], start=180, end=360, fill=(239, 68, 68))
    draw.rounded_rectangle([lx - 10, ly - 114, lx + 64, ly - 98], radius=8, fill=(220, 38, 38))
    draw.ellipse([lx - 18, ly - 98, lx - 6, ly - 86], fill=(17, 24, 39))
    draw.ellipse([lx + 8, ly - 98, lx + 20, ly - 86], fill=(17, 24, 39))

    # Mia
    mx, my = sw - 215, sh - 102
    draw.rounded_rectangle([mx - 44, my - 58, mx + 44, my + 42], radius=22, fill=(250, 204, 21))
    draw.ellipse([mx - 74, my - 114, mx - 30, my - 60], fill=(217, 119, 6))
    draw.ellipse([mx + 30, my - 114, mx + 74, my - 60], fill=(217, 119, 6))
    draw.ellipse([mx - 42, my - 134, mx + 42, my - 50], fill=(250, 210, 180))
    draw.pieslice([mx - 44, my - 142, mx + 44, my - 68], start=180, end=360, fill=(217, 119, 6))
    draw.ellipse([mx - 20, my - 98, mx - 8, my - 86], fill=(17, 24, 39))
    draw.ellipse([mx + 6, my - 98, mx + 18, my - 86], fill=(17, 24, 39))

    # Playful confetti sparkles
    conf_cols = [(236, 72, 153), (250, 204, 21), (16, 185, 129), (168, 85, 247), (249, 115, 22)]
    for i in range(28):
        sx = (i * 293 + 91) % sw
        sy = (i * 157 + 47) % int(sh * 0.72)
        draw.ellipse([sx - 6, sy - 6, sx + 6, sy + 6], fill=conf_cols[i % len(conf_cols)])

    return img.resize((W, H), Image.Resampling.LANCZOS)


def draw_nouns_poster() -> Image.Image:
    # 2x supersampled golden-hour storybook atelier poster for "I Nomi"
    sw, sh = W * 2, H * 2
    img = Image.new("RGB", (sw, sh), (30, 78, 140))
    draw = ImageDraw.Draw(img)

    # Golden-hour sky gradient (sapphire top -> warm peach horizon)
    for y in range(sh):
        t = y / sh
        if t < 0.72:
            u = t / 0.72
            r = int(28 + u * 218)
            g = int(76 + u * 134)
            b = int(146 + u * 28)
        else:
            r, g, b = 59, 122, 71
        draw.line([(0, y), (sw, y)], fill=(r, g, b))

    # Warm sun & crown golden halo
    cx = sw // 2
    glow = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([cx - 320, 40, cx + 320, 560], fill=(253, 224, 71, 130))
    gd.ellipse([cx - 170, 110, cx + 170, 390], fill=(245, 158, 11, 150))
    gd.ellipse([90, 260, 400, 560], fill=(168, 85, 247, 105))
    glow = glow.filter(ImageFilter.GaussianBlur(48))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Rolling hills + circular golden-rimmed Atelier terrace
    draw.ellipse([-180, sh - 270, 740, sh + 220], fill=(47, 107, 62))
    draw.ellipse([540, sh - 260, sw + 180, sh + 240], fill=(37, 94, 52))
    draw.ellipse([140, sh - 205, sw - 140, sh + 165], fill=(214, 174, 122), outline=(217, 155, 38), width=10)

    # Left card: NOMI COMUNI (Emerald — apple & book icons)
    draw.rounded_rectangle([68, 154, 412, 476], radius=34, fill=(236, 253, 245), outline=(5, 150, 105), width=9)
    draw.rounded_rectangle([108, 184, 372, 248], radius=18, fill=(5, 150, 105))
    # Organic red apple icon inside left card
    draw.ellipse([172, 286, 308, 418], fill=(220, 38, 38), outline=(153, 27, 27), width=4)
    draw.ellipse([204, 308, 242, 344], fill=(252, 165, 165))
    draw.rectangle([234, 258, 248, 294], fill=(120, 53, 15))
    draw.ellipse([246, 262, 294, 292], fill=(34, 197, 94))

    # Right card: NOMI ASTRATTI & COLLETTIVI (Violet translucent orb + golden sparkles)
    draw.rounded_rectangle([sw - 412, 154, sw - 68, 476], radius=34, fill=(245, 243, 255), outline=(124, 58, 237), width=9)
    draw.rounded_rectangle([sw - 372, 184, sw - 108, 248], radius=18, fill=(124, 58, 237))
    # Crystal sphere with glowing ruby heart/diamond
    ox, oy = sw - 240, 356
    draw.ellipse([ox - 78, oy - 78, ox + 78, oy + 78], fill=(196, 181, 253), outline=(139, 92, 246), width=6)
    draw.polygon([(ox, oy - 42), (ox + 36, oy), (ox, oy + 42), (ox - 36, oy)], fill=(244, 63, 94), outline=(255, 255, 255), width=3)

    # Centerpiece: Cute Ginger Tabby Cat "MILO" + Floating Golden Capital Crown!
    # Golden Crown above Milo
    draw.polygon(
        [
            (cx - 88, 210), (cx - 102, 122), (cx - 44, 168), (cx, 102),
            (cx + 44, 168), (cx + 102, 122), (cx + 88, 210),
        ],
        fill=(251, 191, 36),
        outline=(180, 83, 9),
        width=7,
    )
    for gx, gy in ((cx - 102, 118), (cx, 98), (cx + 102, 118)):
        draw.ellipse([gx - 12, gy - 12, gx + 12, gy + 12], fill=(225, 29, 72), outline=(255, 255, 255), width=2)

    # Milo body & head
    my = sh - 175
    draw.ellipse([cx - 86, my - 26, cx + 86, my + 106], fill=(234, 140, 26), outline=(154, 52, 18), width=5)
    # Ears
    draw.polygon([(cx - 84, my - 110), (cx - 98, my - 196), (cx - 28, my - 146)], fill=(245, 158, 11), outline=(154, 52, 18), width=5)
    draw.polygon([(cx + 84, my - 110), (cx + 98, my - 196), (cx + 28, my - 146)], fill=(245, 158, 11), outline=(154, 52, 18), width=5)
    # Head
    draw.ellipse([cx - 96, my - 166, cx + 96, my - 4], fill=(245, 158, 11), outline=(154, 52, 18), width=5)
    # Emerald eyes & cute pink nose
    draw.ellipse([cx - 46, my - 104, cx - 18, my - 76], fill=(5, 150, 105))
    draw.ellipse([cx + 18, my - 104, cx + 46, my - 76], fill=(5, 150, 105))
    draw.ellipse([cx - 36, my - 98, cx - 26, my - 88], fill=(17, 24, 39))
    draw.ellipse([cx + 28, my - 98, cx + 38, my - 88], fill=(17, 24, 39))
    draw.polygon([(cx - 14, my - 66), (cx + 14, my - 66), (cx, my - 50)], fill=(244, 114, 182))
    # Red collar + gold medal
    draw.rounded_rectangle([cx - 64, my - 14, cx + 64, my + 12], radius=12, fill=(220, 38, 38))
    draw.ellipse([cx - 22, my + 2, cx + 22, my + 46], fill=(251, 191, 36), outline=(180, 83, 9), width=4)

    # Floating golden fireflies
    for i in range(34):
        sx = (i * 317 + 67) % sw
        sy = (i * 193 + 51) % int(sh * 0.8)
        rad = 6 if i % 4 == 0 else 4
        col = (254, 240, 138) if i % 2 == 0 else (255, 255, 255)
        draw.ellipse([sx - rad, sy - rad, sx + rad, sy + rad], fill=col)

    return img.resize((W, H), Image.Resampling.LANCZOS)


def draw_articles_poster() -> Image.Image:
    # 2x supersampled Mechanical Library of Keys poster for "Gli Articoli"
    sw, sh = W * 2, H * 2
    img = Image.new("RGB", (sw, sh), (18, 26, 46))
    draw = ImageDraw.Draw(img)

    # Twilight library backdrop gradient
    for y in range(sh):
        t = y / sh
        r = int(16 + t * 56)
        g = int(24 + t * 34)
        b = int(48 + t * 18)
        draw.line([(0, y), (sw, y)], fill=(r, g, b))

    # Warm golden clockwork glow behind center
    cx, cy = sw // 2, sh // 2
    glow = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([cx - 380, cy - 300, cx + 380, cy + 300], fill=(245, 158, 11, 130))
    gd.ellipse([120, 140, 480, 500], fill=(56, 189, 248, 115))
    gd.ellipse([sw - 480, 140, sw - 120, 500], fill=(244, 63, 94, 110))
    glow = glow.filter(ImageFilter.GaussianBlur(52))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Background brass clockwork gears
    for gx, gy, gr in ((260, 210, 145), (sw - 240, 230, 165), (cx, 180, 120)):
        draw.ellipse([gx - gr, gy - gr, gx + gr, gy + gr], outline=(180, 130, 40), width=14)
        draw.ellipse([gx - gr // 2, gy - gr // 2, gx + gr // 2, gy + gr // 2], outline=(146, 102, 26), width=8)
        for k in range(12):
            ang = k * math.pi * 2 / 12
            x1 = gx + math.cos(ang) * (gr - 6)
            y1 = gy + math.sin(ang) * (gr - 6)
            x2 = gx + math.cos(ang) * (gr + 22)
            y2 = gy + math.sin(ang) * (gr + 22)
            draw.line([(x1, y1), (x2, y2)], fill=(217, 165, 52), width=16)

    # Polished walnut floor ellipse with brass ring
    draw.ellipse([90, sh - 210, sw - 90, sh + 150], fill=(82, 49, 28), outline=(234, 179, 8), width=10)

    # Left glass showcase: IL / LO / LA (Sapphire)
    draw.rounded_rectangle([88, 220, 408, 520], radius=34, fill=(224, 242, 254), outline=(2, 132, 199), width=10)
    draw.rounded_rectangle([124, 256, 372, 326], radius=18, fill=(2, 132, 199))
    draw.rounded_rectangle([156, 366, 340, 476], radius=16, fill=(37, 99, 235), outline=(254, 243, 199), width=6)
    draw.rectangle([176, 386, 320, 404], fill=(250, 204, 21))

    # Right glass showcase: UN / UN' (Ruby-Gold)
    draw.rounded_rectangle([sw - 408, 220, sw - 88, 520], radius=34, fill=(255, 228, 230), outline=(225, 29, 72), width=10)
    draw.rounded_rectangle([sw - 372, 256, sw - 124, 326], radius=18, fill=(225, 29, 72))
    # Golden apostrophe crystal inside right showcase
    ax, ay = sw - 248, 412
    draw.polygon([(ax, ay - 52), (ax + 34, ay - 10), (ax + 12, ay + 54), (ax - 22, ay + 46), (ax - 30, ay - 10)], fill=(250, 204, 21), outline=(180, 83, 9), width=6)

    # Centerpiece: Giant Golden & Crystal Key (horizontal)
    ky = cy + 28
    # Key bow ring
    draw.ellipse([cx - 210, ky - 96, cx - 18, ky + 96], fill=(250, 204, 21), outline=(146, 64, 14), width=12)
    draw.ellipse([cx - 166, ky - 52, cx - 62, ky + 52], fill=(56, 189, 248), outline=(255, 255, 255), width=6)
    # Key shaft & crystal teeth
    draw.rounded_rectangle([cx - 28, ky - 22, cx + 224, ky + 22], radius=14, fill=(234, 179, 8), outline=(146, 64, 14), width=8)
    draw.rounded_rectangle([cx + 110, ky + 16, cx + 150, ky + 88], radius=10, fill=(56, 189, 248), outline=(255, 255, 255), width=5)
    draw.rounded_rectangle([cx + 168, ky + 16, cx + 206, ky + 72], radius=10, fill=(16, 185, 129), outline=(255, 255, 255), width=5)

    # Floating golden dust motes
    for i in range(42):
        sx = (i * 277 + 83) % sw
        sy = (i * 163 + 41) % int(sh * 0.86)
        rad = 7 if i % 4 == 0 else 4
        col = (254, 240, 138) if i % 2 == 0 else (186, 230, 253)
        draw.ellipse([sx - rad, sy - rad, sx + rad, sy + rad], fill=col)

    return img.resize((W, H), Image.Resampling.LANCZOS)


def draw_cosmos_poster() -> Image.Image:
    # 2x supersampled CGI deep-space poster: Milky Way + Saturn + Interstellar Black Hole
    sw, sh = W * 2, H * 2
    img = Image.new("RGB", (sw, sh), (6, 10, 24))
    draw = ImageDraw.Draw(img)

    # Deep cosmos indigo-violet gradient
    for y in range(sh):
        t = y / sh
        r = int(8 + 26 * math.sin(t * math.pi))
        g = int(12 + 22 * math.sin(t * math.pi))
        b = int(32 + 44 * math.sin(t * math.pi))
        draw.line([(0, y), (sw, y)], fill=(r, g, b))

    cx, cy = sw // 2, sh // 2
    glow = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    # Galactic nebula diagonal wash + fiery black hole glow
    gd.ellipse([cx - 460, cy - 160, cx + 460, cy + 160], fill=(56, 189, 248, 70))
    gd.ellipse([cx - 260, cy - 220, cx + 260, cy + 220], fill=(245, 158, 11, 150))
    gd.ellipse([120, 140, 440, 460], fill=(251, 191, 36, 120))
    glow = glow.filter(ImageFilter.GaussianBlur(46))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Starfield + Milky Way band dots
    for i in range(180):
        sx = (i * 293 + 71) % sw
        sy = (i * 179 + 37) % sh
        rad = 4 if i % 9 == 0 else 2
        col = (255, 255, 255) if i % 3 else (186, 230, 253)
        draw.ellipse([sx - rad, sy - rad, sx + rad, sy + rad], fill=col)

    # Centerpiece: Interstellar-style Black Hole + Accretion Disk + Lensing Halo
    draw.ellipse([cx - 190, cy - 190, cx + 190, cy + 190], outline=(251, 146, 60), width=18)
    draw.ellipse([cx - 166, cy - 166, cx + 166, cy + 166], outline=(254, 240, 138), width=8)
    draw.ellipse([cx - 340, cy - 58, cx + 340, cy + 58], fill=(245, 158, 11), outline=(254, 240, 138), width=8)
    draw.ellipse([cx - 152, cy - 152, cx + 152, cy + 152], fill=(4, 5, 10), outline=(255, 247, 237), width=6)

    # Left foreground: Ringed Saturn
    sx, sy = 250, 430
    draw.ellipse([sx - 155, sy - 42, sx + 155, sy + 42], outline=(238, 220, 176), width=16)
    draw.ellipse([sx - 78, sy - 78, sx + 78, sy + 78], fill=(220, 195, 140), outline=(180, 145, 90), width=5)

    # Right foreground: Blue Earth
    ex, ey = sw - 230, 260
    draw.ellipse([ex - 72, ey - 72, ex + 72, ey + 72], fill=(29, 110, 194), outline=(125, 211, 252), width=6)
    draw.ellipse([ex - 36, ey - 32, ex + 18, ey + 14], fill=(59, 161, 88))
    draw.ellipse([ex + 4, ey + 8, ex + 44, ey + 42], fill=(59, 161, 88))

    return img.resize((W, H), Image.Resampling.LANCZOS)


RENDERERS = {
    "volcano": draw_volcano_poster,
    "atom": draw_atom_poster,
    "accounting": draw_accounting_poster,
    "dialogue": draw_dialogue_poster,
    "nouns": draw_nouns_poster,
    "gli-articoli": draw_articles_poster,
    "articles": draw_articles_poster,
    "viaggio-nel-cosmo": draw_cosmos_poster,
    "cosmos": draw_cosmos_poster,
}


def main():
    parser = argparse.ArgumentParser(description="Verify and generate EduFlix lesson thumbnails")
    parser.add_argument("--force", action="store_true", help="Regenerate all thumbnails")
    args = parser.parse_args()

    catalog_path = ROOT / "catalog.json"
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    out_dir = ROOT / "assets" / "thumbnails"
    out_dir.mkdir(parents=True, exist_ok=True)

    changed = 0
    for lesson in catalog.get("lessons", []):
        slug = lesson["id"]
        theme = lesson.get("previewTheme", "atom")
        out_path = out_dir / f"{slug}.png"

        needs_gen = args.force or not out_path.exists()
        if not needs_gen:
            try:
                im = Image.open(out_path)
                if im.size != (W, H):
                    needs_gen = True
            except Exception:
                needs_gen = True

        if needs_gen:
            renderer = RENDERERS.get(slug) or RENDERERS.get(theme)
            if renderer is None:
                print(f"  [WARN] Unknown previewTheme '{theme}' for '{slug}', using 'atom'")
                renderer = draw_atom_poster
            img = renderer()
            img.save(out_path, "PNG", optimize=True)
            changed += 1
            print(f"  [GEN] {out_path.relative_to(ROOT)} ({W}x{H}, theme={theme})")
        else:
            print(f"  [OK]  {out_path.relative_to(ROOT)} ({W}x{H}, theme={theme})")

    print(f"Thumbnails verified: {len(catalog.get('lessons', []))} lessons ({changed} generated).")


if __name__ == "__main__":
    main()
