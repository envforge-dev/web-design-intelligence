"""Optional local-only browser checks. Requires Playwright and installed Chromium."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

def main():
    p=argparse.ArgumentParser()
    p.add_argument("html")
    p.add_argument("--output", default="browser-report")
    p.add_argument("--chromium", default=None)
    p.add_argument("--inline", action="store_true", help="Render self-contained HTML without file navigation; external and relative assets blocked")
    a=p.parse_args()
    path=Path(a.html).resolve()
    if not path.is_file():
        raise SystemExit("HTML file not found")
    out=Path(a.output)
    out.mkdir(parents=True,exist_ok=True)
    reports=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=a.chromium)
        for width,height in [(360,800),(390,844),(768,1024),(1440,900)]:
            context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda exc:errors.append(str(exc)))
            page.route("**/*",lambda route:route.continue_() if not a.inline and route.request.url.startswith("file:") else route.abort())
            if a.inline:
                page.set_content(path.read_text(encoding="utf-8"),wait_until="load")
            else:
                page.goto(path.as_uri(),wait_until="load")
            overflow=page.evaluate("document.documentElement.scrollWidth > innerWidth")
            page.screenshot(path=str(out / f"{width}.png"),full_page=True)
            page.keyboard.press("Tab")
            focus=page.evaluate("document.activeElement.textContent.trim()")
            reports.append(dict(width=width,overflow=overflow,first_focus=focus,errors=errors))
            context.close()
        browser.close()
    result={"checks":reports,"scope":"Local Chromium overflow, first focus, JS errors and screenshots only; not axe or Lighthouse."}
    (out/"report.json").write_text(json.dumps(result,indent=2))
    print(json.dumps(result,indent=2))
    if any(x["overflow"] or x["errors"] or not x["first_focus"] for x in reports):
        raise SystemExit(1)

if __name__=="__main__":
    main()
