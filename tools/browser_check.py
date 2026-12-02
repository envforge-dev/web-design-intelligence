"""Optional local-only browser checks, including links, image failures and footer navigation."""
import argparse
import json
from pathlib import Path
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    raise SystemExit("NOT_RUN: install Playwright separately from a trusted source.")

def main():
    p=argparse.ArgumentParser()
    p.add_argument("html")
    p.add_argument("--output",default="browser-report")
    p.add_argument("--chromium",default=None)
    p.add_argument("--inline",action="store_true",help="Self-contained HTML only; relative images cannot load")
    p.add_argument("--engine",choices=["chromium","webkit"],default="chromium")
    a=p.parse_args()
    if a.chromium and a.engine!="chromium": raise SystemExit("--chromium requires chromium engine")
    path=Path(a.html).resolve()
    if not path.is_file(): raise SystemExit("HTML file not found")
    out=Path(a.output)
    out.mkdir(parents=True,exist_ok=True)
    reports=[]
    with sync_playwright() as pw:
        browser=getattr(pw,a.engine).launch(executable_path=a.chromium)
        for width,height in [(320,640),(360,800),(375,667),(390,844),(412,915),(430,932),(768,1024),(844,390),(1024,768),(1440,900)]:
            context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce",has_touch=width<=844,is_mobile=width<=844,service_workers="block")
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
              const name=e=>({tag:e.tagName.toLowerCase(),id:e.id||null,text:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,100)});
              const targets=Array.from(document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[role=button]')).filter(visible);
              const smallTargets=targets.filter(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44;}).slice(0,100).map(e=>({...name(e),width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)}));
              const smallInputs=Array.from(document.querySelectorAll('input:not([type=hidden]),textarea,select')).filter(e=>visible(e)&&parseFloat(getComputedStyle(e).fontSize)<16).slice(0,100).map(name);
              const overflowing=Array.from(document.querySelectorAll('body *')).filter(e=>{if(!visible(e))return false;const r=e.getBoundingClientRect();return r.right>innerWidth+1||r.left< -1;}).slice(0,100).map(name);
              return {small_touch_targets:smallTargets,small_input_text:smallInputs,overflow_candidates:overflowing,overflow:document.documentElement.scrollWidth>innerWidth,broken_images:imgs,broken_anchors:broken,hidden_footer_links:footer.filter(a=>!visible(a)).length,sticky_header:sticky};
            }""")
            page.screenshot(path=str(out/f"{a.engine}-{width}x{height}.png"),full_page=True)
            page.keyboard.press("Tab")
            checks["first_focus"]=page.evaluate("document.activeElement.tagName")
            checks["errors"]=errors
            checks["width"]=width
            checks["height"]=height
            reports.append(checks)
            context.close()
        browser.close()
    result={"engine":a.engine,"checks":reports,"scope":"Local browser smoke checks only; no form delivery, performance, accessibility certification or visual quality judgment. Inline mode cannot resolve local relative assets. Touch targets, small inputs and overflow candidates are advisory (inline links and intentionally clipped/scrollable regions may be valid). Manually check real-device behavior, sticky-header anchor offsets, mobile menu and keyboard navigation. Browser emulation is not physical-device testing."}
    (out/"report.json").write_text(json.dumps(result,indent=2))
    print(json.dumps(result,indent=2))
    if any(r["overflow"] or r["errors"] or r["broken_images"] or r["broken_anchors"] or r["hidden_footer_links"] or r["first_focus"]=="BODY" for r in reports):raise SystemExit(1)

if __name__=="__main__":main()
