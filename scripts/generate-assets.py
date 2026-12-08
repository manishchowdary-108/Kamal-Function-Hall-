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

from PIL import Image, ImageDraw, ImageFilter, ImageFont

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
):
    widths = [draw.textlength(char, font=font) for char in text]
    total = sum(widths) + tracking * max(0, len(text) - 1)
    x, y = xy
    if anchor_center:
        x -= total / 2
    for char, width in zip(text, widths):
        draw.text((x, y), char, font=font, fill=fill)
        x += width + tracking
    return total


def build_social_card(emblem: Image.Image) -> None:
    width, height = 1200, 630
    card = Image.new("RGB", (width, height), MAROON)

    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    for radius in range(520, 40, -14):
        alpha = int(16 * (1 - radius / 560))
        glow_draw.ellipse(
            (140 - radius, height // 2 - radius, 140 + radius, height // 2 + radius),
            fill=(196, 126, 52, alpha),
        )
    card = Image.alpha_composite(card.convert("RGBA"), glow)

    pattern = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    pattern_draw = ImageDraw.Draw(pattern)
    for y in range(0, height, 16):
        for x in range(0, width, 16):
            pattern_draw.ellipse((x, y, x + 1, y + 1), fill=(240, 199, 123, 22))
    card = Image.alpha_composite(card, pattern)

    draw = ImageDraw.Draw(card)
    draw.rectangle((34, 34, width - 35, height - 35), outline=(201, 156, 88, 110), width=2)
    draw.rectangle((46, 46, width - 47, height - 47), outline=(201, 156, 88, 45), width=1)

    art = emblem.copy()
    art.thumbnail((410, 410), Image.LANCZOS)
    card.alpha_composite(art, (112, (height - art.height) // 2))

    title_font = ImageFont.truetype(SERIF_BOLD, 86)
    sub_font = ImageFont.truetype(SANS_BOLD, 24)
    place_font = ImageFont.truetype(SANS_BOLD, 20)
    tag_font = ImageFont.truetype(SERIF, 27)

    text_x = 610
    tracked_text(draw, (text_x, 158), "KAMAL", title_font, (244, 226, 194), tracking=4)
    tracked_text(draw, (text_x + 2, 268), "FUNCTION HALL", sub_font, GOLD, tracking=8)

    draw.line((text_x + 2, 330, text_x + 330, 330), fill=(201, 156, 88, 170), width=2)
    draw.ellipse((text_x + 160, 324, text_x + 172, 336), fill=GOLD)

    tracked_text(draw, (text_x + 2, 368), "PIPLIYA KALA  ·  PALI, RAJASTHAN", place_font, (226, 203, 173), tracking=3)
    tracked_text(draw, (text_x + 2, 420), "Celebrate life's special moments", tag_font, (214, 177, 126))

    card.convert("RGB").save(PUBLIC / "og-image.jpg", "JPEG", quality=88, optimize=True, progressive=True)


def build_photos() -> dict[str, str]:
    """Create responsive WebP photography plus tiny blur-up placeholders."""
    sources = {
        "hero": ("hero.jpg", 2000),
        "feature": ("feature.jpg", 1500),
        "gallery-1": ("gallery-1.jpg", 1200),
        "gallery-2": ("gallery-2.jpg", 1200),
        "gallery-3": ("gallery-3.jpg", 1200),
        "gallery-4": ("gallery-4.jpg", 1200),
    }
    blurs: dict[str, str] = {}
    for name, (filename, target_width) in sources.items():
        image = Image.open(SOURCE / filename).convert("RGB")
        if image.width > target_width:
            image = image.resize(
                (target_width, round(image.height * target_width / image.width)),
                Image.LANCZOS,
            )
        image.save(IMAGES / f"{name}.webp", "WEBP", quality=82, method=6)

        tiny = image.copy()
        tiny.thumbnail((24, 24), Image.LANCZOS)
        tiny = tiny.filter(ImageFilter.GaussianBlur(1))
        buffer = io.BytesIO()
        tiny.save(buffer, "WEBP", quality=45, method=6)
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
