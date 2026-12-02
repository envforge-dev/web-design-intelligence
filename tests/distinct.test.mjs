import test from 'node:test';
import assert from 'node:assert/strict';
import {distinct} from '../src/distinct.mjs';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const codes=h=>distinct(h).findings.map(f=>f.code);
test("copy patterns with evidence and inline markup",()=>{const result=distinct("<h1>Precision, not promises</h1><p>Without <b>the guesswork</b>. More than just a filter. Whether you&rsquo;re buying or renting, unlock seamless service.</p>");const rules=result.findings.map(f=>f.rule);for(const r of ["X_NOT_Y","WITHOUT_GUESSWORK_HASSLE","MORE_THAN_JUST","WHETHER_YOU_OR","ABSTRACT_LANGUAGE"])assert.ok(rules.includes(r),r);assert.ok(result.findings.every(f=>f.evidence));});
test("attributes scripts styles and comments are ignored",()=>assert.deepEqual(distinct('<head><title>Unlock</title></head><!-- elevate --><script>unlock()</script><style>.seamless{}</style><p data-note="transform > unlock">C2 filters</p>').findings,[]));
test("repeated label-heading pairs with evidence",()=>{const r=distinct('<section><p class="eyebrow">Models</p><h2>C2</h2></section><section><span>INSTALLATION</span><h2>Under-sink fitting</h2></section>');const f=r.findings.find(f=>f.code==="REPEATED_LABEL_ABOVE_HEADING");assert.equal(f.count,2);assert.equal(f.evidence[1].heading,"Under-sink fitting");});
test("single label and normal paragraphs not flagged",()=>assert.ok(!codes('<section><p class="kicker">Models</p><h1>C2</h1></section><section><p>Fits under a sink.</p><h2>Size</h2></section>').includes("REPEATED_LABEL_ABOVE_HEADING")));
test("three identical section trees flagged independent of text",()=>{const r=distinct(["A","B","C"].map(x=>'<section id="'+x+'"><h2>'+x+'</h2><p>Detail</p><div><img alt="x"></div></section>').join(""));const f=r.findings.find(f=>f.code==="REPEATED_SECTION_STRUCTURE");assert.equal(f.count,3);assert.deepEqual(f.evidence.map(x=>x.id),["A","B","C"]);});
test("different section structures not flagged",()=>assert.deepEqual(distinct('<section><h2>Models</h2><table><tr><td>C2</td></tr></table></section><section><h2>Installation</h2><figure><img alt="x"></figure></section><section><h2>Contact</h2><form><input></form></section>').findings,[]));
test("CLI reports advisory findings without pretending to judge taste",()=>{const dir=mkdtempSync(join(tmpdir(),"wdi-distinct-"));try{const file=join(dir,"page.html");writeFileSync(file,"<h1>Unlock seamless service</h1>");const r=spawnSync(process.execPath,[fileURLToPath(new URL("../wdi.mjs",import.meta.url)),"distinct",file],{encoding:"utf8"});assert.equal(r.status,0,r.stderr);const result=JSON.parse(r.stdout);assert.equal(result.status,"REVIEW");assert.match(result.scope,/not a visual or taste judge/);}finally{rmSync(dir,{recursive:true,force:true});}});

test("label evidence preserves inline text order",()=>{const r=distinct('<section><p class="eyebrow">Our <b>actual</b> work</p><h2>C2 <em>filter</em> fit</h2></section><section><p class="kicker">INSTALLATION</p><h2>Photos</h2></section>');const f=r.findings.find(f=>f.code==="REPEATED_LABEL_ABOVE_HEADING");assert.equal(f.evidence[0].label,"Our actual work");assert.equal(f.evidence[0].heading,"C2 filter fit");});
