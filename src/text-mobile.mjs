import {textBlocks,distinct} from './distinct.mjs';
const words=s=>s.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu)??[];
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const phrases=[
 ['VAGUE_VALUE',/\b(?:cutting[- ]edge solutions|unlock your (?:full |digital )?potential|tailored to your unique needs|rapidly evolving digital landscape|perfect blend of|revolutioniz(?:e|ing) your|world[- ]class solutions|one[- ]stop solution)\b/gi],
 ['VAGUE_CTA',/^(?:click here|learn more|discover more|read more)$/i],
 ['UNVERIFIED_SUPERLATIVE',/\b(?:guaranteed results|100\s*%\s*(?:success|satisfaction)|number one|#1|best in the world)\b/gi]
];
export function copyAudit(html){
 const blocks=textBlocks(html),findings=[],headings=new Map();
 for(const b of blocks){
  const w=words(b.text);
  for(const [code,re] of phrases){re.lastIndex=0;if(code==='VAGUE_CTA'&&!['a','button'].includes(b.tag))continue;for(const m of b.text.matchAll(new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g'))){findings.push({code,tag:b.tag,evidence:m[0],severity:'review'});}}
  if(/^h[1-6]$/.test(b.tag)){const k=norm(b.text);headings.set(k,(headings.get(k)??0)+1);if(w.length>14)findings.push({code:'LONG_HEADING',tag:b.tag,words:w.length,evidence:b.text.slice(0,180),severity:'review'});}
  if(b.tag==='p'){
   if(w.length>100)findings.push({code:'DENSE_PARAGRAPH',words:w.length,evidence:b.text.slice(0,180),severity:'review'});
   for(const sentence of b.text.split(/[.!?]+(?:\s|$)/)){const count=words(sentence).length;if(count>30)findings.push({code:'LONG_SENTENCE',words:count,evidence:sentence.trim().slice(0,180),severity:'review'});}
  }
 }
 for(const [heading,count] of headings)if(heading&&count>1)findings.push({code:'REPEATED_HEADING',heading,count,severity:'review'});
 for(const f of distinct(html).findings.filter(f=>f.code==='COPY_PATTERN'))findings.push(f);
 const paragraphs=blocks.filter(b=>b.tag==='p');
 return {status:findings.length?'REVIEW':'NO_MECHANICAL_MATCHES',findings,metrics:{textBlocks:blocks.length,headings:blocks.filter(b=>/^h[1-6]$/.test(b.tag)).length,paragraphs:paragraphs.length,paragraphWords:paragraphs.reduce((n,b)=>n+words(b.text).length,0)},scope:'Advisory static English-language heuristics; no proof of AI authorship, factual accuracy, readability for every language, conversion or visible layout. Verify context and client voice manually.'};
}
const attrs=s=>Object.fromEntries([...s.matchAll(/([a-z][\w:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)].map(m=>[m[1].toLowerCase(),m[2]??m[3]??m[4]]));
export function mobileAudit(html){
 if(typeof html!=='string'||html.length>2e6)throw Error('Expected HTML text up to 2 MB');
 const clean=html.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
 const findings=[],push=(code,severity,evidence)=>findings.push({code,severity,evidence});
 const meta=[...clean.matchAll(/<meta\b(?:[^'">]|"[^"]*"|'[^']*')*>/gi)].map(m=>attrs(m[0])).filter(a=>a.name?.toLowerCase()==='viewport');
 if(meta.length!==1)push('VIEWPORT_COUNT','error',String(meta.length));
 for(const a of meta){const c=a.content??'';if(!/(?:^|[,;])\s*width\s*=\s*device-width\b/i.test(c))push('VIEWPORT_WIDTH','error',c);if(/user-scalable\s*=\s*(?:no|0)\b/i.test(c)||/(?:maximum-scale|max-scale)\s*=\s*(?:[01](?:\.\d+)?)(?=\s*[,;]|\s*$)/i.test(c))push('ZOOM_RESTRICTED','error',c);}
 for(const m of clean.matchAll(/<(input|img)\b(?:[^'">]|"[^"]*"|'[^']*')*>/gi)){
  const a=attrs(m[0]),tag=m[1].toLowerCase();
  if(tag==='input'&&['text','search','tel','email','url','password'].includes((a.type??'text').toLowerCase())&&!a.autocomplete&&!/\bautocomplete\s*=/i.test(m[0]))push('INPUT_AUTOCOMPLETE_REVIEW','review',m[0].slice(0,180));
  if(tag==='img'&&(!a.width||!a.height))push('IMAGE_DIMENSIONS_REVIEW','review',String(a.src??'image').slice(0,180));
 }
 return {status:findings.some(f=>f.severity==='error')?'BLOCKED':findings.length?'REVIEW':'NO_MECHANICAL_MATCHES',findings,scope:'Static markup only; CSS, actual overflow, target size, browser interactions, zoom behavior and accessibility need browser and manual checks.'};
}
export function typographyScale(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected typography JSON');
 const {minViewport=320,maxViewport=1440,roles}=input;
 if(!Number.isFinite(minViewport)||!Number.isFinite(maxViewport)||minViewport<240||maxViewport>4000||maxViewport<=minViewport)throw Error('Invalid viewport bounds');
 if(!roles||typeof roles!=='object'||Array.isArray(roles)||!Object.keys(roles).length||Object.keys(roles).length>12)throw Error('Expected 1-12 type roles');
 const result={};
 const n=v=>Number(v.toFixed(5));
 for(const [role,pair] of Object.entries(roles)){
  if(!/^[a-z][a-z0-9-]{0,39}$/.test(role)||['constructor','prototype'].includes(role)||!Array.isArray(pair)||pair.length!==2||!pair.every(Number.isFinite)||pair[0]<10||pair[1]<pair[0]||pair[1]>160)throw Error('Invalid role or px range: '+role);
  const [lo,hi]=pair,slope=(hi-lo)/(maxViewport-minViewport),intercept=lo-slope*minViewport;
  result[role]=lo===hi?n(lo/16)+'rem':'clamp('+n(lo/16)+'rem, calc('+n(intercept/16)+'rem '+(slope>=0?'+ ':'- ')+n(Math.abs(slope)*100)+'vw), '+n(hi/16)+'rem)';
 }
 return {minViewport,maxViewport,roles:result,scope:'Fluid CSS suggestions assuming 16px reference root; verify user zoom, actual font metrics, text wrapping and content fit. No font downloads or default brand style.'};
}
