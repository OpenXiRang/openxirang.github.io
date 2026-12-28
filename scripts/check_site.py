"""Headless-Chromium verification of the static portal (no AI e2e, pure assertions)."""

from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "_shots"
VIEWS = 2


def main() -> int:
    from playwright.sync_api import sync_playwright

    SHOTS.mkdir(exist_ok=True)
    errors: list[str] = []
    preview = subprocess.Popen(
        [sys.executable, "-m", "http.server", "4175", "--bind", "127.0.0.1"],
        cwd=ROOT / "dist",
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(1.5)
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            for width, height in ((1440, 900), (390, 844)):
                page = browser.new_page(viewport={"width": width, "height": height})
                page.route(
                    "**/*",
                    lambda r: r.fulfill(status=200, content_type="text/css", body="/* offline */") if "fonts.g" in r.request.url else r.continue_(),
                )
                console: list[str] = []
                page.on("console", lambda m: console.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: console.append(str(e)))
                page.goto("http://127.0.0.1:4175/", wait_until="load", timeout=30000)
                page.wait_for_timeout(600)

                tags = page.locator("nav.ridge-nav .tag")
                for i in range(VIEWS):
                    tags.nth(i).click()
                    page.wait_for_timeout(350)
                tags.first.click()
                page.wait_for_timeout(250)

                sw = page.evaluate("document.documentElement.scrollWidth")
                iw = page.evaluate("window.innerWidth")
                if sw > iw:
                    errors.append(f"{width}px: horizontal scroll {sw} > {iw}")

                bad = page.evaluate(
                    """() => [...document.querySelectorAll('*')]
                        .filter(el => el.scrollHeight > el.clientHeight + 8 || el.scrollWidth > el.clientWidth + 8)
                        .filter(el => getComputedStyle(el).scrollbarWidth !== 'auto')
                        .map(el => el.tagName + '.' + el.className).slice(0, 5)"""
                )
                if bad:
                    errors.append(f"{width}px: scrollbarWidth not auto on {bad}")

                page.locator('button[aria-label=theme]').click()
                page.wait_for_timeout(250)
                theme = page.evaluate("document.documentElement.dataset.theme")
                if theme not in ("light", "dark"):
                    errors.append(f"theme toggle produced {theme!r}")

                page.locator('button[aria-label=language]').click()
                page.wait_for_timeout(200)
                lang = page.evaluate("document.documentElement.lang")
                if lang not in ("en", "zh-CN"):
                    errors.append(f"lang toggle produced {lang!r}")

                if width == 1440:
                    page.screenshot(path=str(SHOTS / f"desktop-{theme}.png"))
                else:
                    page.screenshot(path=str(SHOTS / f"mobile-{theme}.png"))

                if console:
                    errors.append(f"{width}px console errors: {console[:4]}")
                page.close()

            page = browser.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
            page.route(
                "**/*",
                lambda r: r.fulfill(status=200, content_type="text/css", body="/* offline */") if "fonts.g" in r.request.url else r.continue_(),
            )
            page.goto("http://127.0.0.1:4175/", wait_until="load", timeout=30000)
            page.wait_for_timeout(400)
            page.screenshot(path=str(SHOTS / "reduced-motion.png"))
            page.close()
            browser.close()
    finally:
        preview.terminate()
        try:
            preview.wait(timeout=5)
        except subprocess.TimeoutExpired:
            preview.kill()

    for f in sorted(SHOTS.glob("*.png")):
        print(f"shot: {f}")
    if not any(a == "--keep" for a in sys.argv):
        for f in SHOTS.glob("*.png"):
            f.unlink()
        SHOTS.rmdir()
        print("shots removed")
    if errors:
        print("FAIL")
        for e in errors:
            print(" -", e)
        return 1
    print("check_site: OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
