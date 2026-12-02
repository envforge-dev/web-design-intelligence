import test from 'node:test';
import assert from 'node:assert/strict';
import {plan,render,audit,strictDesign} from '../src/design.mjs';
const sample={"name":"Fieldwork Studio","offer":"Thoughtful spaces for everyday life","audience":"Architecture and interior design for homeowners and small businesses.","goal":"Discuss your project","contact":"mailto:studio@example.org","sections":[{"title":"Residential design","body":"Plans and interiors for homes, from the first sketch to material selection."},{"title":"Small commercial spaces","body":"Practical layouts for independent shops and workplaces."},{"title":"Design consultations","body":"A focused discussion of layout, materials and project priorities."}]};
test('directions',()=>assert.equal(new Set(plan(sample).map(x=>x.layout)).size,3));
test('contrast',()=>assert.ok(plan(sample).every(x=>x.textContrast>=4.5&&x.actionContrast>=4.5)));
test('static gates',()=>assert.ok(plan(sample).every(x=>audit(render(sample,x.id)).errors===0)));
test('escaping',()=>{const h=render({...sample,name:'<script>alert(1)</script>'},'editorial');assert.ok(h.includes('&lt;script&gt;'));assert.ok(!h.includes('<script>'));});
test('contact scheme',()=>assert.throws(()=>render({...sample,contact:'javascript:alert(1)'},'editorial')));
test('brief',()=>assert.throws(()=>plan({...sample,sections:[]})));
test('broken fixture',()=>assert.ok(audit("<html><img src='x'><a href='#'>x</a></html>").errors>=3));
test('unique HTML',()=>assert.equal(new Set(plan(sample).map(x=>render(sample,x.id))).size,3));
test('no external assets or fake metrics',()=>assert.ok(!/<script|<img|https:\/\//.test(render(sample,'precision'))&&!render(sample,'precision').includes('99.9%')));

test("strict gradient",()=>assert.ok(strictDesign("<style>.hero{background:linear-gradient(45deg,#7c3aed,#a855f7)}</style>").findings.some(x=>x.code==="DECORATIVE_GRADIENT"&&x.severity==='error')));
test("strict pill",()=>assert.ok(strictDesign("<span class=\"badge rounded-full\">New</span>").findings.some(x=>x.code==="PILL_BADGE"&&x.severity==='error')));
test("strict window",()=>assert.ok(strictDesign("<div class=\"macos-window\"><div class=\"traffic-lights\"></div></div>").findings.some(x=>x.code==="FAKE_WINDOW"&&x.severity==='error')));
test("strict cards",()=>assert.ok(strictDesign("<div class=\"feature-card\">Services</div>").findings.some(x=>x.code==="CARD_LAYOUT"&&x.severity==='error')));
test("strict motion",()=>assert.ok(strictDesign("<div class=\"animate-float\"></div><style>.x{animation:float 4s infinite}</style>").findings.some(x=>x.code==="FLOATING_MOTION"&&x.severity==='error')));
test("strict grid",()=>assert.ok(strictDesign("<div class=\"background-grid\"></div>").findings.some(x=>x.code==="BACKGROUND_GRID"&&x.severity==='error')));
test("strict icon",()=>assert.ok(strictDesign("<span class=\"generic-icon\"></span>").findings.some(x=>x.code==="GENERIC_ICON"&&x.severity==='error')));
test("strict copy",()=>assert.ok(strictDesign("<p>Unlock your potential with seamless solutions.</p>").findings.some(x=>x.code==="GENERIC_COPY"&&x.severity==='error')));
test('structural grid and functional icons allowed',()=>assert.equal(strictDesign('<style>.layout{display:grid;grid-template-columns:1fr 2fr}</style><button aria-label="Close"><svg></svg></button>').errors,0));
test('strict rules integrated into audit',()=>assert.ok(audit('<span class="badge">New</span>').findings.some(x=>x.code==='PILL_BADGE')));

test('generic renderer no longer inserts a default eyebrow',()=>assert.ok(plan(sample).every(x=>!render(sample,x.id).includes('class="kicker"'))));
