const themes = {
  "editorial": {
    "name": "Editorial composition",
    "font": "Georgia, 'Times New Roman', serif",
    "background": "#f8f4eb",
    "ink": "#23271f",
    "accent": "#365638",
    "onAccent": "#ffffff",
    "line": "#a8a99b",
    "layout": "editorial",
    "rationale": "Long-form storytelling, expressive type, quiet visual rhythm."
  },
  "precision": {
    "name": "Precision composition",
    "font": "system-ui, sans-serif",
    "background": "#f4f6f8",
    "ink": "#172534",
    "accent": "#12457a",
    "onAccent": "#ffffff",
    "line": "#8b9aaa",
    "layout": "precision",
    "rationale": "Structured navigation, compact hierarchy, operational clarity."
  },
  "market": {
    "name": "Market composition",
    "font": "Arial, sans-serif",
    "background": "#fff9ef",
    "ink": "#242520",
    "accent": "#a03620",
    "onAccent": "#ffffff",
    "line": "#ad9c8e",
    "layout": "market",
    "rationale": "Immediate offer, browsable content and direct action."
  }
};

function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function contrast(a,b){function l(x){if(!/^#[0-9a-f]{6}$/i.test(x))throw Error("Expected six-digit hex");return [1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);}let x=l(a),y=l(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}

function validate(b){if(!b||typeof b!=="object"||Array.isArray(b))throw Error("Brief must be an object");for(const k of ["name","offer","audience","goal","contact"]){if(typeof b[k]!=="string"||!b[k].trim()||b[k].length>400)throw Error("Invalid "+k);}if(!/^mailto:[^\s@]+@[^\s@]+$/.test(b.contact)&&!/^https:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[^\s]*)?$/i.test(b.contact))throw Error("Contact must be an HTTPS URL or mailto address");if(!Array.isArray(b.sections)||b.sections.length<1||b.sections.length>8||b.sections.some(s=>!s||typeof s.title!=="string"||!s.title.trim()||s.title.length>120||typeof s.body!=="string"||!s.body.trim()||s.body.length>1200))throw Error("Supply 1–8 content sections with title and body");return b;}

function plan(b){validate(b);const context=(b.offer+" "+b.audience+" "+b.goal).toLowerCase();const rank={editorial:0,precision:0,market:0};for(const w of ["studio","portfolio","architecture","craft","editorial","luxury","gallery"])if(context.includes(w))rank.editorial++;for(const w of ["software","enterprise","technical","consulting","dashboard","business","services"])if(context.includes(w))rank.precision++;for(const w of ["shop","book","events","restaurant","food","retail","market","tickets"])if(context.includes(w))rank.market++;return Object.keys(themes).sort((a,b)=>rank[b]-rank[a]||a.localeCompare(b)).map(id=>({id,...themes[id],fitSignals:rank[id],textContrast:contrast(themes[id].ink,themes[id].background),actionContrast:contrast(themes[id].onAccent,themes[id].accent),decision:"Heuristic option; choose after reviewing content and audience."}));}

function render(b,id){validate(b);const t=themes[id];if(!t)throw Error("Unknown direction");const css=`:root{--bg:${t.background};--ink:${t.ink};--accent:${t.accent};--on:${t.onAccent};--line:${t.line};--heading:${t.font};}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 system-ui,sans-serif}a{color:inherit}a:focus-visible{outline:3px solid var(--accent);outline-offset:4px}header,main,footer{max-width:1160px;margin:auto;padding-inline:clamp(20px,5vw,64px)}header{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:76px;border-bottom:1px solid var(--line)}header strong{font-size:1.15rem}nav{display:flex;flex-wrap:wrap;gap:20px}nav a{padding:10px 0}h1,h2,h3{font-family:var(--heading);line-height:1.12;overflow-wrap:anywhere}h1{font-size:clamp(2.5rem,6vw,5rem);letter-spacing:-.04em;margin:0 0 24px}h2{font-size:clamp(1.6rem,3vw,2.5rem);margin:0 0 18px}h3{font-size:1.35rem;margin:0}p{max-width:68ch}section{padding-block:clamp(42px,7vw,90px);border-bottom:1px solid var(--line)}.hero p{font-size:1.15rem;margin:0 0 24px}.cta{display:inline-flex;min-height:48px;align-items:center;background:var(--accent);color:var(--on);padding:12px 22px;text-decoration:none;font-weight:650}.kicker{font-size:.82rem;letter-spacing:.08em;text-transform:uppercase}.items{display:grid;gap:0}.item{padding:24px 0;border-bottom:1px solid var(--line)}.item:last-child{border:0}.item p{margin:8px 0 0}.editorial .hero{max-width:850px}.editorial .item{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:32px}.precision .hero{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:40px;align-items:end}.precision .items{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:40px}.market .hero{border-bottom:4px solid var(--accent)}.market .items{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.market .item{border-top:2px solid var(--accent);border-bottom:0}.skip{position:absolute;left:-9999px}.skip:focus{left:12px;top:12px;background:var(--bg);z-index:2;padding:12px}footer{padding-block:24px} @media(max-width:720px){header{align-items:flex-start;flex-direction:column;gap:0;padding-block:14px}.precision .hero,.editorial .item,.precision .items,.market .items{grid-template-columns:1fr;gap:12px}h1{font-size:clamp(2.3rem,8vw,3.6rem)}nav{gap:16px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(b.name)} — ${esc(b.offer)}</title><meta name="description" content="${esc(b.offer)}"><style>${css}</style></head><body class="${id}"><a class="skip" href="#main">Skip to content</a><header><strong>${esc(b.name)}</strong><nav aria-label="Primary"><a href="#details">Details</a><a href="#contact">Contact</a></nav></header><main id="main"><section class="hero"><div><p class="kicker">${esc(b.name)}</p><h1>${esc(b.offer)}</h1></div><div><p>${esc(b.audience)}</p><a class="cta" href="#contact">${esc(b.goal)}</a></div></section><section id="details"><h2>What we offer</h2><div class="items">${b.sections.map(s=>`<article class="item"><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></article>`).join("")}</div></section><section id="contact"><h2>Get in touch</h2><a class="cta" href="${esc(b.contact)}">${esc(b.goal)}</a></section></main><footer>${esc(b.name)}</footer></body></html>`;}

function strictDesign(html) {
  if(typeof html!=="string"||html.length>2000000)throw Error("Expected HTML text up to 2 MB");
  const findings=[];
  const add=(code,detail,severity="error")=>findings.push({code,severity,detail});
  const markup=html.replace(/<!--[\s\S]*?-->/g,"").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"");
  const css=[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(x=>x[1]).concat([...markup.matchAll(/\bstyle\s*=\s*["']([^"']*)["']/gi)].map(x=>x[1])).join("\n").replace(/\/\*[\s\S]*?\*\//g,"");
  const classes=[...markup.matchAll(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)].flatMap(m=>(m[1]??m[2]??m[3]).split(/\s+/)).map(x=>x.toLowerCase().split(":").pop());
  const hasClass=r=>classes.some(c=>r.test(c));
  // No ornamental gradients at all in the strict profile; external CSS is not resolved.
  if(/(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(/i.test(css)||hasClass(/^(?:bg-gradient(?:-|$)|bg-linear(?:-|$)|bg-radial(?:-|$)|bg-conic(?:-|$)|from-(?:purple|violet|fuchsia)-|to-(?:purple|violet|fuchsia)-)/))add("DECORATIVE_GRADIENT","Gradient detected; use solid brand colors.");
  if(hasClass(/^(?:pill(?:-|$)|badge(?:-|$)|chip(?:-|$)|rounded-full$)/)||/border-radius\s*:\s*(?:999\d*px|1000px|100%)/i.test(css))add("PILL_BADGE","Pill, badge, chip or fully rounded styling detected; use plain text, square controls or necessary semantic status text.");
  if(hasClass(/(?:^|[-_])(?:macos|fake-window|window-chrome|traffic-lights|browser-mockup|fake-browser|window-dots)(?:[-_]|$)/))add("FAKE_WINDOW","Decorative operating-system or browser chrome detected; show the actual interface instead.");
  if(hasClass(/^(?:card(?:s|-|$)|feature-card(?:-|$)|service-card(?:-|$)|bento(?:-|$)|tile-card(?:-|$))/))add("CARD_LAYOUT","Card or bento layout class detected; compose content in open sections, lists or tables.");
  if(hasClass(/(?:^|[-_])(?:float(?:ing)?|bob(?:bing)?|animate-bounce|animate-float|animate-pulse)(?:[-_]|$)/)||/animation(?:-name)?\s*:[^;}]*\b(?:float(?:ing)?|bob(?:bing)?|levitate|hover|bounce)\b/i.test(css))add("FLOATING_MOTION","Decorative floating or looping motion detected; use only purposeful interaction feedback.");
  if(hasClass(/(?:^|[-_])(?:bg-grid|background-grid|grid-background|grid-pattern|dot-pattern|bg-dots)(?:[-_]|$)/)||/background(?:-image)?\s*:[^;}]*repeating-(?:linear|radial)-gradient/i.test(css))add("BACKGROUND_GRID","Decorative grid or dot background detected; use a clean surface. Structural CSS grid remains allowed.");
  if(hasClass(/^(?:generic-icon|decorative-icon|icon-placeholder|icon-bubble)(?:-|$)/))add("GENERIC_ICON","Generic decorative icon treatment detected; use content-specific imagery or necessary functional icons.");
  const visible=markup.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
  if(/\b(?:unlock (?:your|the) potential|revolutioni[sz]e your workflow|seamless solutions|empower your business|elevate your (?:business|experience)|cutting-edge solutions|transform your digital journey|in today's fast-paced world|game-changing solutions|where innovation meets excellence|lorem ipsum)\b/i.test(visible))add("GENERIC_COPY","Cliché or placeholder copy detected; replace with specific, verified business content.");
  return {findings,errors:findings.filter(x=>x.severity==="error").length,manualChecks:["Inspect screenshots for disguised cards, window decorations, background patterns and irrelevant icons.","Verify copy against client-provided facts; style heuristics cannot identify AI authorship.","Inspect external styles, components and runtime-generated DOM separately."],scope:"Strict static pattern checks; not proof of absence, authorship, or visual quality."};
}

function audit(html){if(typeof html!=="string"||html.length>2000000)throw Error("Expected HTML text up to 2 MB");const findings=[];const add=(code,severity,detail)=>findings.push({code,severity,detail});const count=r=>(html.match(r)||[]).length;if(!/<html\b[^>]*\blang\s*=/i.test(html))add("LANG","error","Document language absent");if(!/<meta\b[^>]*name=["']viewport["']/i.test(html))add("VIEWPORT","error","Viewport meta not detected");if(count(/<h1(?:\s|>)/gi)!==1)add("H1","warning","Expected one primary heading for this landing-page audit");if(!/<main\b/i.test(html))add("MAIN","warning","Main landmark absent");if(!/<title>[^<]+<\/title>/i.test(html))add("TITLE","error","Title absent or empty");if(count(/<img\b(?![^>]*\balt\s*=)[^>]*>/gi))add("ALT","error","At least one image lacks an alt attribute");if(/href\s*=\s*["']\s*(?:#|javascript:[^"']*)["']/i.test(html))add("LINK","warning","Placeholder or script link");if(count(/(?:linear|radial)-gradient\s*\(/gi)>3)add("GRADIENT_DENSITY","review","Multiple gradients: check whether decorative effects serve the content");if(count(/backdrop-filter\s*:/gi)>2)add("BLUR_DENSITY","review","Repeated blur: review hierarchy and performance");if(/(?:unlock your potential|revolutionize your workflow|seamless solutions)/i.test(html))add("GENERIC_COPY","review","Generic marketing language: substantiate the offer");if(!/prefers-reduced-motion/i.test(html)&&/(?:animation|transition)\s*:/i.test(html))add("MOTION","warning","Motion present; reduced-motion handling not detected");const strict=strictDesign(html);findings.push(...strict.findings);return {findings,errors:findings.filter(x=>x.severity==="error").length,manualChecks:strict.manualChecks,scope:"Heuristic static HTML scan with strict anti-generic policy; not DOM, accessibility certification, performance or aesthetic evaluation."};}

export { themes, contrast, validate, plan, render, audit, strictDesign };
