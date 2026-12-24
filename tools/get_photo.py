"""Download Fragrantica bottle photos that already have no background.

Usage:  get_photo.py 31861 1825 ...
Saves:  images/31861.png
"""
import io
import random
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from PIL import Image

IMAGES = Path(__file__).resolve().parent.parent / "images"
# The version Fragrantica shows in its own dark theme.
URL = "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.{}.webp"


def main(args):
    ids = re.findall(r"\d+(?=\.html)|\b\d+\b(?!\S*\.html)", " ".join(args))
    if not ids:
        sys.exit("Give me at least one Fragrantica number, for example 31861")
    IMAGES.mkdir(exist_ok=True)
    failed = False
    for n, i in enumerate(ids):
        if n:
            # Go easy on Fragrantica: a long pause between photos
            time.sleep(random.uniform(15, 30))
        try:
            request = urllib.request.Request(URL.format(i), headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(request, timeout=30) as r:
                img = Image.open(io.BytesIO(r.read()))
            img = img.convert("RGBA")
            # Trim the empty margins, so bottles line up with their names
            visible = img.getchannel("A").point(lambda a: 255 if a > 24 else 0)
            img.crop(visible.getbbox()).save(IMAGES / f"{i}.png", optimize=True)
            print(f"Saved images/{i}.png")
        except urllib.error.HTTPError as e:
            failed = True
            print(f"Could not get {i}: {e}")
            if e.code in (403, 429):
                print("Fragrantica is refusing requests. Stopping here, try again another day.")
                break
        except Exception as e:
            failed = True
            print(f"Could not get {i}: {e}")
    sys.exit(failed)


if __name__ == "__main__":
    main(sys.argv[1:])
