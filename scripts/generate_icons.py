"""Generate PNG app icons that match public/favicon.svg.

Run with: python scripts/generate_icons.py
Requires Pillow. The generated PNG files are committed under public/.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
SCALE = 4


def lerp(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b, strict=True))


def make_icon(size: int, *, rounded: bool = True) -> Image.Image:
    big = size * SCALE
    c1, c2, c3 = (255, 227, 173), (246, 183, 75), (229, 103, 103)
    grad = Image.new("RGBA", (big, big))
    pixels = grad.load()
    assert pixels is not None
    for y in range(big):
        for x in range(big):
            t = max(0.0, min(1.0, (x + y) / (2 * (big - 1))))
            rgb = lerp(c1, c3, t) if t > 0.52 else lerp(c1, c2, t / 0.52)
            pixels[x, y] = (*rgb, 255)

    mask = Image.new("L", (big, big), 0)
    draw_mask = ImageDraw.Draw(mask)
    radius = round(big * 0.3) if rounded else 0
    draw_mask.rounded_rectangle((0, 0, big - 1, big - 1), radius=radius, fill=255)
    icon = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    icon.paste(grad, (0, 0), mask)

    # Soft highlight at the upper-left keeps the icon feeling like a warm physical tile.
    glow = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    draw_glow = ImageDraw.Draw(glow)
    draw_glow.ellipse(
        (-big * 0.25, -big * 0.35, big * 0.65, big * 0.45),
        fill=(255, 255, 255, 58),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(big * 0.09))
    clipped_glow = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    clipped_glow.paste(glow, (0, 0), mask)
    icon = Image.alpha_composite(icon, clipped_glow)

    star = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    draw = ImageDraw.Draw(star)
    cx, cy = big * 0.5, big * 0.5
    outer = big * 0.39
    inner = big * 0.075
    # Rebuild with smooth cubic-like sampling between the four tips and inner valleys.
    smooth_points: list[tuple[float, float]] = []
    tips = [
        (cx, cy - outer),
        (cx + outer, cy),
        (cx, cy + outer),
        (cx - outer, cy),
    ]
    valleys = [
        (cx + inner * 0.9, cy - inner * 0.9),
        (cx + inner * 0.9, cy + inner * 0.9),
        (cx - inner * 0.9, cy + inner * 0.9),
        (cx - inner * 0.9, cy - inner * 0.9),
    ]
    for index in range(4):
        start = valleys[index - 1]
        control = tips[index]
        end = valleys[index]
        for step in range(24):
            t = step / 24
            x = (1 - t) ** 2 * start[0] + 2 * (1 - t) * t * control[0] + t**2 * end[0]
            y = (1 - t) ** 2 * start[1] + 2 * (1 - t) * t * control[1] + t**2 * end[1]
            smooth_points.append((x, y))
    draw.polygon(smooth_points, fill=(42, 23, 5, 255))
    dot_r = big * 0.043
    dot_cx, dot_cy = big * 0.76, big * 0.24
    draw.ellipse(
        (dot_cx - dot_r, dot_cy - dot_r, dot_cx + dot_r, dot_cy + dot_r),
        fill=(42, 23, 5, 140),
    )
    icon = Image.alpha_composite(icon, star)
    return icon.resize((size, size), Image.Resampling.LANCZOS)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    make_icon(512).save(PUBLIC / "icon-512.png", optimize=True)
    make_icon(192).save(PUBLIC / "icon-192.png", optimize=True)
    # iOS applies its own mask, so the touch icon is a full square tile.
    make_icon(180, rounded=False).convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)
    print("Generated icon-512.png, icon-192.png and apple-touch-icon.png")


if __name__ == "__main__":
    main()
