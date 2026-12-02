import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {conceptReview,heroComposition,audit,releaseAudit} from "../src/design.mjs";
const fixture={"productSite":true,"candidates":[{"id":"a","composition":"Product photograph beside headline","headline":"Water filtration equipment","primaryVisual":"Actual installed product","visualSource":"Client approved file","primaryAction":"Discuss installation","evidence":"Approved specification sheet","mobilePlan":"Product photograph below headline","visualKind":"photo","assetStatus":"approved"},{"id":"b","composition":"Full width installation photo","headline":"Equipment for home kitchens","primaryVisual":"Actual kitchen installation","visualSource":"Client approved photograph","primaryAction":"Request details","evidence":"Installation documentation","mobilePlan":"Image under headline","visualKind":"photo","assetStatus":"approved"},{"id":"c","composition":"Abstract rings","headline":"Clean water","primaryVisual":"Water droplet symbol","visualSource":"Original SVG","primaryAction":"Contact","evidence":"None","mobilePlan":"Icon below title","visualKind":"abstract","assetStatus":"approved"}]};
test("abstract product hero rejected",()=>assert.ok((()=>conceptReview(fixture).results[2].problems.includes("PRODUCT_NOT_SHOWN"))()));
test("approved real product direction eligible",()=>assert.ok((()=>conceptReview(fixture).results[0].eligible)()));
test("three directions compared",()=>assert.ok((()=>conceptReview(fixture).distinctCompositionDescriptions)()));
test("unapproved source rejected",()=>assert.ok((()=>!conceptReview({...fixture,candidates:fixture.candidates.map(x=>({...x,assetStatus:"unverified"}))}).results[0].eligible)()));
test("repeated composition rejected",()=>assert.ok((()=>conceptReview({...fixture,candidates:fixture.candidates.map(x=>({...x,composition:"same"}))}).status==="REVISE")()));
test("technical diagram alone is not product proof",()=>assert.ok((()=>!conceptReview({...fixture,candidates:fixture.candidates.map(x=>({...x,visualKind:"technical-diagram"}))}).results[0].eligible)()));
const brief=JSON.parse(readFileSync(new URL("../examples/product-brief.json",import.meta.url),"utf8"));
test("three product compositions differ and preserve strict policy",()=>{const pages=["product","product-gallery","product-catalogue"].map(x=>heroComposition(brief,x));assert.equal(new Set(pages).size,3);for(const page of pages){assert.equal(audit(page).errors,0);assert.ok(releaseAudit(page).findings.some(x=>x.code==="DRAFT_CONTENT"));}});

test("product compositions do not number nonprocedural content",()=>{for(const mode of ["product","product-gallery","product-catalogue"])assert.ok(!heroComposition(brief,mode).includes('class="index"'));});
