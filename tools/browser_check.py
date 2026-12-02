"""Optional local-only browser checks, including links, image failures and footer navigation."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

def main():
    p=argparse.ArgumentParser()
    p.add_argument("html")
    p.add_argument("--output",default="browser-report")
    p.add_argument("--chromium",default=None)
    p.add_argument("--inline",action="store_true",help="Self-contained HTML only; relative images cannot load")
    a=p.parse_args()
    path=Path(a.html).resolve()
    if not path.is_file(): raise SystemExit("HTML file not found")
    out=Path(a.output)
    out.mkdir(parents=True,exist_ok=True)
    reports=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=a.chromium)
        for width,height in [(360,800),(390,844),(768,1024),(1024,768),(1440,900)]:
            context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda exc:errors.append(str(exc)))
            # No external network or form submissions. Restrict file requests to the HTML directory.
            def route_request(route):
                from urllib.parse import urlparse,unquote
                u=urlparse(route.request.url)
                if not a.inline and u.scheme=="file":
                    target=Path(unquote(u.path)).resolve()
                    if target.is_relative_to(path.parent):
                        return route.continue_()
                route.abort()
            page.route("**/*",route_request)
            if a.inline: page.set_content(path.read_text(encoding="utf-8"),wait_until="load")
            else: page.goto(path.as_uri(),wait_until="load")
            page.evaluate("Promise.all(Array.from(document.images).map(i=>{i.loading='eager';return i.decode().catch(()=>{});} ))")
            checks=page.evaluate("""() => {
              const visible=e=>!!(e.getClientRects().length && getComputedStyle(e).visibility!=='hidden');
              const imgs=Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src'));
              const links=Array.from(document.querySelectorAll('a[href^="#"]')).filter(a=>a.getAttribute('href').length>1);
              const broken=links.filter(a=>{try{return !document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))}catch{return true}}).map(a=>a.getAttribute('href'));
              const footer=Array.from(document.querySelectorAll('footer nav a'));
              const sticky=Array.from(document.querySelectorAll('header')).some(h=>['sticky','fixed'].includes(getComputedStyle(h).position));
              return {overflow:document.documentElement.scrollWidth>innerWidth,broken_images:imgs,broken_anchors:broken,hidden_footer_links:footer.filter(a=>!visible(a)).length,sticky_header:sticky};
            }""")
            page.screenshot(path=str(out/f"{width}.png"),full_page=True)
            page.keyboard.press("Tab")
            checks["first_focus"]=page.evaluate("document.activeElement.tagName")
            checks["errors"]=errors
            checks["width"]=width
            reports.append(checks)
            context.close()
        browser.close()
    result={"checks":reports,"scope":"Local browser smoke checks only; no form delivery, performance, accessibility certification or visual quality judgment. Inline mode cannot resolve local relative assets. Manually check sticky-header anchor offsets, mobile menu and keyboard navigation."}
    (out/"report.json").write_text(json.dumps(result,indent=2))
    print(json.dumps(result,indent=2))
    if any(r["overflow"] or r["errors"] or r["broken_images"] or r["broken_anchors"] or r["hidden_footer_links"] or r["first_focus"]=="BODY" for r in reports):raise SystemExit(1)

if __name__=="__main__":main()
