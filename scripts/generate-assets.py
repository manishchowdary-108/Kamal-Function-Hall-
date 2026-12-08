"""Generate the web-ready brand assets, icons and social image.

Run only when the source artwork in brand-source/ changes:
    python3 scripts/generate-assets.py
"""

from __future__ import annotations

import base64
import io
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "brand"
IMAGES = PUBLIC / "images"
SOURCE = ROOT / "brand-source"

CREAM = (255, 249, 239)
MAROON = (58, 21, 23)
GOLD = (228, 184, 95)
SERIF_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def content_bbox(image: Image.Image, threshold: int = 246) -> tuple[int, int, int, int]:
    """Bounding box of pixels that are not near-white."""
    grayscale = image.convert("L").point(lambda value: 255 if value < threshold else 0)
    return grayscale.getbbox()


def circular_crop(image: Image.Image, inset: int = 2) -> Image.Image:
    """Crop to the emblem circle and make everything outside it transparent."""
    bbox = content_bbox(image)
    square = image.crop(bbox).convert("RGBA")
    size = min(square.size)
    square = square.crop(
        (
            (square.width - size) // 2,
            (square.height - size) // 2,
            (square.width + size) // 2,
            (square.height + size) // 2,
        )
    )
    scale = 4
    mask = Image.new("L", (size * scale, size * scale), 0)
    ImageDraw.Draw(mask).ellipse(
        (inset * scale, inset * scale, (size - inset) * scale, (size - inset) * scale),
        fill=255,
    )
    mask = mask.resize((size, size), Image.LANCZOS)
    square.putalpha(mask)
    return square


def fit_square(image: Image.Image, canvas_size: int, fill=CREAM, ratio: float = 0.82) -> Image.Image:
    canvas = Image.new("RGBA", (canvas_size, canvas_size), fill + (255,))
    inner = int(canvas_size * ratio)
    art = image.copy()
    art.thumbnail((inner, inner), Image.LANCZOS)
    canvas.alpha_composite(art, ((canvas_size - art.width) // 2, (canvas_size - art.height) // 2))
    return canvas


def tracked_text(
    draw: ImageDraw.ImageDraw,
    xy: tuple[int, int],
    text: str,
    font: ImageFont.FreeTypeFont,
    fill,
    tracking: int = 0,
    anchor_center: bool = False,
    stroke_width: int = 0,
    stroke_fill=None,
):
    widths = [draw.textlength(char, font=font) for char in text]
    total = sum(widths) + tracking * max(0, len(text) - 1)
    x, y = xy
    if anchor_center:
        x -= total / 2
    for char, width in zip(text, widths):
        draw.text(
            (x, y),
            char,
            font=font,
            fill=fill,
            stroke_width=stroke_width,
            stroke_fill=stroke_fill,
        )
        x += width + tracking
    return total


def build_social_card(emblem: Image.Image) -> None:
    width, height = 1200, 630
    photo = Image.open(SOURCE / "rajasthan" / "palace-night.jpg").convert("RGB")
    photo = ImageOps.fit(photo, (width, height), method=Image.LANCZOS, centering=(0.5, 0.5))
    card = photo.convert("RGBA")

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)
    for x in range(width):
        alpha = int(232 * (1 - x / width) ** 0.65)
        overlay_draw.line([(x, 0), (x, height)], fill=(42, 15, 17, max(alpha, 40)))
    overlay_draw.rectangle((0, 0, width, height), fill=(42, 15, 17, 38))

    bottom = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    bottom_draw = ImageDraw.Draw(bottom)
    for y in range(360, height):
        alpha = int(105 * ((y - 360) / (height - 360)) ** 1.1)
        bottom_draw.line([(0, y), (width, y)], fill=(35, 12, 14, alpha))
    overlay = Image.alpha_composite(overlay, bottom)
    card = Image.alpha_composite(card, overlay)

    draw = ImageDraw.Draw(card)
    draw.rectangle((34, 34, width - 35, height - 35), outline=(201, 156, 88, 110), width=2)
    draw.rectangle((46, 46, width - 47, height - 47), outline=(201, 156, 88, 45), width=1)

    title_font = ImageFont.truetype(SERIF_BOLD, 58)
    sub_font = ImageFont.truetype(SERIF, 30)
    eyebrow_font = ImageFont.truetype(SANS_BOLD, 18)
    foot_font = ImageFont.truetype(SANS_BOLD, 17)

    draw.line((70, 118, 146, 118), fill=GOLD, width=2)
    tracked_text(draw, (164, 82), "PADHARO SA  ·  RAJASTHAN", eyebrow_font, GOLD, tracking=2)
    draw.text((68, 150), "Kamal", font=title_font, fill=CREAM)
    draw.text((68, 218), "Function Hall", font=title_font, fill=CREAM)
    draw.text((68, 320), "A royal welcome to your celebrations.", font=sub_font, fill=(244, 222, 187))
    draw.line((70, 392, 420, 392), fill=(197, 138, 56), width=2)
    tracked_text(
        draw,
        (70, 430),
        "PIPLIYA KALA  ·  PALI  ·  RAJASTHAN",
        foot_font,
        (244, 228, 200),
        tracking=2,
        stroke_width=2,
        stroke_fill=(35, 12, 14),
    )
    tracked_text(
        draw,
        (70, 466),
        "WEDDINGS  ·  SANGEET  ·  FAMILY CELEBRATIONS",
        foot_font,
        (240, 199, 123),
        tracking=2,
        stroke_width=2,
        stroke_fill=(35, 12, 14),
    )

    mark = emblem.copy()
    mark.thumbnail((120, 120), Image.LANCZOS)
    mx, my = 1000, 72
    draw.ellipse((mx - 8, my - 8, mx + 128, my + 128), fill=CREAM + (255,))
    draw.ellipse((mx - 2, my - 2, mx + 122, my + 122), outline=GOLD, width=2)
    card.alpha_composite(mark, (mx + (120 - mark.width) // 2, my + (120 - mark.height) // 2))

    card.convert("RGB").save(PUBLIC / "og-image.jpg", "JPEG", quality=88, optimize=True, progressive=True)


def build_photos() -> dict[str, str]:
    """Create the Rajasthani WebP photography plus tiny blur-up placeholders."""
    sources = {
        "hero": ("rajasthan/palace-night.jpg", (2000, 1292), (0.5, 0.5)),
        "feature": ("rajasthan/palace-facade.jpg", (1500, 1001), (0.5, 0.55)),
        "welcome": ("rajasthan/welcome-arch.jpg", (1200, 1600), (0.5, 0.5)),
        "bride": ("rajasthan/bride-portrait.jpg", (1200, 1600), (0.5, 0.32)),
        "groom": ("rajasthan/groom-portrait.jpg", (1200, 1600), (0.5, 0.28)),
        "couple": ("rajasthan/couple-varmala.jpg", (1800, 1100), (0.5, 0.5)),
        "gallery-1": ("rajasthan/palace-courtyard.jpg", (1200, 1800), (0.5, 0.45)),
        "gallery-2": ("rajasthan/bride-gallery.jpg", (1200, 800), (0.5, 0.16)),
        "gallery-3": ("rajasthan/groom-gallery.jpg", (1200, 800), (0.5, 0.18)),
        "gallery-4": ("rajasthan/couple-varmala.jpg", (1200, 800), (0.5, 0.5)),
    }
    blurs: dict[str, str] = {}
    for name, (filename, size, centering) in sources.items():
        image = Image.open(SOURCE / filename).convert("RGB")
        image = ImageOps.fit(image, size, method=Image.LANCZOS, centering=centering)
        image.save(IMAGES / f"{name}.webp", "WEBP", quality=82, method=6)

        tiny = image.copy()
        tiny.thumbnail((28, 28), Image.LANCZOS)
        buffer = io.BytesIO()
        tiny.save(buffer, "WEBP", quality=35, method=6)
        blurs[name] = "data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode()

    data_dir = ROOT / "src" / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    (data_dir / "photo-blurs.json").write_text(
        json.dumps(blurs, indent=2) + "\n", encoding="utf-8"
    )
    return blurs


def main() -> None:
    for directory in (BRAND, IMAGES):
        directory.mkdir(parents=True, exist_ok=True)

    emblem = circular_crop(Image.open(SOURCE / "emblem.png"))
    emblem.resize((900, 900), Image.LANCZOS).save(
        BRAND / "emblem.webp", "WEBP", quality=90, method=6
    )

    mark = Image.open(SOURCE / "mark.png").convert("RGBA")
    mark = mark.crop(mark.getchannel("A").getbbox())
    mark.thumbnail((900, 900), Image.LANCZOS)
    mark.save(BRAND / "mark.webp", "WEBP", quality=90, method=6)

    for size in (16, 32, 48, 96, 180, 192, 512):
        icon = fit_square(mark, size, ratio=0.72)
        if size <= 48:
            icon.save(PUBLIC / f"favicon-{size}x{size}.png", "PNG", optimize=True)
        if size == 180:
            icon.convert("RGB").save(PUBLIC / "apple-touch-icon.png", "PNG", optimize=True)
        if size in (192, 512):
            icon.convert("RGB").save(PUBLIC / f"android-chrome-{size}x{size}.png", "PNG", optimize=True)

    fit_square(mark, 150, ratio=0.72).convert("RGB").save(
        PUBLIC / "mstile-150x150.png", "PNG", optimize=True
    )

    ico_sizes = [16, 32, 48]
    ico_images = [fit_square(mark, size, ratio=0.72) for size in ico_sizes]
    ico_images[-1].save(
        PUBLIC / "favicon.ico",
        format="ICO",
        sizes=[(size, size) for size in ico_sizes],
        append_images=ico_images[:-1],
    )

    build_social_card(emblem)
    build_photos()
    print("Brand assets, favicons, social card and photography generated.")


if __name__ == "__main__":
    main()
