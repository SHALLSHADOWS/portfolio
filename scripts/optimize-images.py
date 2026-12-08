"""Regenerate WebP variants: python scripts/optimize-images.py (requires Pillow)."""
from pathlib import Path
from PIL import Image

assets = Path(__file__).resolve().parent.parent / "public" / "assets"
for source in assets.glob("*.png"):
    with Image.open(source) as image:
        image.save(source.with_suffix(".webp"), quality=88, method=6)
        image.thumbnail((800, 800), Image.Resampling.LANCZOS)
        image.save(assets / f"{source.stem}-800.webp", quality=88, method=6)
