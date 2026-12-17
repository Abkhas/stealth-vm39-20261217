#!/usr/bin/env python3
"""Render the four judge screenshots from the real game.
Headless Chromium opens game/index.html with ?shot=1..4
(frozen states in boot.js) and saves 1024x640 JPEGs."""
import glob
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = [
    ("1", "1-bank-or-carry-exit.jpg"),
    ("2", "2-seen-exit-sealed-recovery.jpg"),
    ("3", "3-second-wing-carrying.jpg"),
    ("4", "4-title-24-wings.jpg"),
]


def chrome():
    pats = [
        os.path.expanduser("~/.cache/ms-playwright/chromium-*/chrome-linux/chrome"),
        "/usr/bin/chromium", "/usr/bin/google-chrome",
    ]
    for pat in pats:
        hits = sorted(glob.glob(pat))
        if hits:
            return hits[-1]
    sys.exit("no chromium found")


def main():
    exe = chrome()
    out_dir = os.path.join(ROOT, "screenshots")
    os.makedirs(out_dir, exist_ok=True)
    for shot, name in SHOTS:
        png = os.path.join(out_dir, name.replace(".jpg", ".png"))
        url = "file://" + os.path.join(ROOT, "game", "index.html") + "?shot=" + shot
        subprocess.run(
            [exe, "--headless=new", "--disable-gpu", "--no-sandbox",
             "--hide-scrollbars", "--window-size=1024,720",
             "--virtual-time-budget=3000",
             "--screenshot=" + png, url],
            check=True, capture_output=True, timeout=60)
        from PIL import Image
        img = Image.open(png).convert("RGB").crop((0, 0, 1024, 640))
        img.save(os.path.join(out_dir, name), quality=88)
        os.remove(png)
        print(name, os.path.getsize(os.path.join(out_dir, name)))


if __name__ == "__main__":
    main()
