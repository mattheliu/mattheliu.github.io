"""Re-render transparent stills with Playwright and a local installation of Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,sys

site = Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page(viewport={"width": 1600, "height": 1057},
                            device_scale_factor=2, reduced_motion="reduce")
    page.goto((site / "zh/index.html").as_uri())
    page.wait_for_selector("body.ready")
    if page.locator("body.flat").count():
        raise RuntimeError("Chrome needs WebGL 2 to render the model.")
    page.add_style_tag(content="#model{position:fixed!important;inset:0!important;width:992px!important;height:916px!important;display:block!important}")
    page.evaluate("document.fonts.ready")
    def record(key,quality=.92):
        page.evaluate("() => new Promise(resolve => requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))")
        image = page.locator("#model").evaluate("((canvas,q)=>canvas.toDataURL('image/webp',q))",quality)
        if not image.startswith("data:image/webp;base64,"):
            raise RuntimeError("WebP encoder unavailable.")
        (site / "img" / (key + ".webp")).write_bytes(base64.b64decode(image.split(",")[1]))
        print("rendered", key)
    def disks(lang):
        page.locator('.index [data-open="jam"]').evaluate('btn=>btn.click()')
        record(f"jam-{lang}-all")
        for i,btn in enumerate(page.locator(".disk-slots button").all()):
            btn.evaluate('btn=>btn.click()')
            record(f"jam-{lang}-{i}")
    def mic(lang):
        page.locator('.index [data-open="mic"]').evaluate('btn=>btn.click()')
        record(f"mic-{lang}-all")
        for i,btn in enumerate(page.locator(".questions button").all()):
            btn.evaluate("btn=>btn.click()")
            record(f"mic-{lang}-{i}")
    def chapters(lang):
        page.locator("header .to-dial").evaluate("btn=>btn.click()")
        for btn in page.locator(".trackbar button").all():
            btn.evaluate("btn=>btn.click()")
            chapter=page.url.split("/")[-1]
            record(f"moment-{lang}-{chapter}-0",.9)
            page.locator("#playMoment").evaluate("btn=>btn.click()")
            record(f"moment-{lang}-{chapter}-1",.9)
    chapters_only="--chapters" in sys.argv
    if not chapters_only:
        for key in ("studio", "about", "code", "code-all", "photos"):
            if key == "code-all":
                page.locator("#creditsToggle").evaluate("btn=>btn.click()")
            elif key != "studio":
                page.locator(f'.index [data-open="{key}"]').evaluate('btn=>btn.click()')
            if key == "photos":
                page.wait_for_timeout(320)
                record(key)
                for i in (1,2,0):
                    page.locator('#nextPic').click()
                    record(f"photo-{i}")
            else:
                record(key)
        mic("zh")
        disks("zh")
    chapters("zh")
    page.goto((site / "index.html").as_uri())
    page.wait_for_selector("body.ready:not(.flat)")
    page.add_style_tag(content="#model{position:fixed!important;inset:0!important;width:992px!important;height:916px!important;display:block!important}")
    page.evaluate("document.fonts.ready")
    if not chapters_only:
        mic("en")
        disks("en")
    chapters("en")
    browser.close()
