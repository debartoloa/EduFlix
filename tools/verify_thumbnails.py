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


RENDERERS = {
    "volcano": draw_volcano_poster,
    "atom": draw_atom_poster,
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
            renderer = RENDERERS.get(theme)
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
