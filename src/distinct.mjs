// Deliberately limited static HTML heuristic. No DOM, CSS execution or network.
const voids=new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
const attr=(s,n)=>{const m=s.match(new RegExp("(?:^|\\s)"+n+"\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))","i"));return m?(m[1]??m[2]??m[3]):"";};
const decode=s=>s.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(nbsp|apos|rsquo|lsquo|amp|lt|gt|quot|ndash|mdash));/gi,(all,d,h,n)=>{if(d||h){const code=d?Number(d):parseInt(h,16);return code>0&&code<=0x10ffff?String.fromCodePoint(code):all;}return ({nbsp:" ",apos:"'",rsquo:"'",lsquo:"'",amp:"&",lt:"<",gt:">",quot:'"',ndash:"–",mdash:"—"})[n.toLowerCase()]??all;});
const norm=s=>decode(s).replace(/\s+/g," ").trim();
const heading=n=>/^h[1-6]$/.test(n.tag);
function parse(html){
 const root={tag:"root",attrs:"",children:[],content:[]},stack=[root],nodes=[];
 const cleaned=html.replace(/<!--[\s\S]*?-->/g,"").replace(/<(script|style|head|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"");
 for(const m of cleaned.matchAll(/<\/?([a-z][\w:-]*)(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>|<![^>]*>|[^<]+|</gi)){
  const token=m[0],tag=m[1]?.toLowerCase(),parent=stack.at(-1);
  if(!tag){if(!token.startsWith("<!"))parent.content.push(token);continue;}
  if(token.startsWith("</")){const i=stack.findLastIndex(n=>n.tag===tag);if(i>0)stack.length=i;continue;}
  const n={tag,attrs:token,children:[],content:[],parent};
  parent.children.push(n);parent.content.push(n);nodes.push(n);
  if(!voids.has(tag)&&!token.endsWith("/>")&&stack.length<128)stack.push(n);
 }
 return {root,nodes};
}
const rawText=n=>n.content.map(c=>typeof c==="string"?c:rawText(c)).join("");
const textOf=n=>norm(rawText(n));
const sig=(n,depth=0)=>depth>=20?n.tag:n.tag+"("+n.children.map(c=>sig(c,depth+1)).join(",")+")";
const label=n=>{if(!["span","p","div","small"].includes(n.tag))return false;const t=textOf(n);if(!t||t.length>80||t.split(/\s+/).length>9)return false;
 const cls=attr(n.attrs,"class");return /(?:^|[\s_-])(?:eyebrow|kicker|overline|supertitle|pretitle|section-label)(?:$|[\s_-])/i.test(cls)||/\buppercase\b/i.test(cls)||(/\p{Lu}{2}/u.test(t)&&t===t.toUpperCase());};
const patterns=[
 ["X_NOT_Y",/\b[\p{L}\d][^.!?;\n]{0,65}(?:,|[—–])\s*not\s+[\p{L}\d][^.!?;\n]{0,60}/giu],
 ["WITHOUT_GUESSWORK_HASSLE",/\bwithout\s+(?:the\s+)?(?:guesswork|hassle)\b/gi],
 ["MORE_THAN_JUST",/\bmore\s+than\s+just\b/gi],
 ["WHETHER_YOU_OR",/\bwhether\s+you(?:['’]re|\s+are)\b[^.!?;]{1,100}\bor\b/gi],
 ["ABSTRACT_LANGUAGE",/\b(?:elevat(?:e[sd]?|ing)|empower(?:s|ed|ing)?|seamless(?:ly)?|unlock(?:s|ed|ing)?|transform(?:s|ed|ing)?|streamlin(?:e[sd]?|ing))\b/gi]
];
export function distinct(html){
 if(typeof html!=="string"||html.length>2e6)throw Error("Expected HTML text up to 2 MB");
 const {nodes}=parse(html),findings=[];
 // Scan prose in original order. Ignore markup/attributes, comments and executable text.
 const prose=html.replace(/<!--[\s\S]*?-->/g,"").replace(/<(script|style|head|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"").replace(/<\/?(?:a|abbr|b|bdi|bdo|cite|code|em|i|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|u|var|wbr)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi,"").replace(/<(?:"[^"]*"|'[^']*'|[^'">])*>/g,"\n");
 for(const block of prose.split("\n")){const t=norm(block);for(const [rule,re] of patterns){for(const m of t.matchAll(re)){findings.push({code:"COPY_PATTERN",rule,severity:"review",evidence:m[0].slice(0,180)});}}}
 const labels=[];
 for(const n of nodes){if(!heading(n))continue;const siblings=n.parent.children,i=siblings.indexOf(n);if(i>0&&label(siblings[i-1]))labels.push({label:textOf(siblings[i-1]),heading:textOf(n)});}
 if(labels.length>=2)findings.push({code:"REPEATED_LABEL_ABOVE_HEADING",severity:"review",count:labels.length,evidence:labels});
 const groups=new Map();
 for(const n of nodes){if(n.tag!=="section"||!n.children.length)continue;const signature=sig(n);const items=groups.get(signature)??[];items.push({id:attr(n.attrs,"id")||null,heading:textOf(n.children.find(heading)??n).slice(0,120)});groups.set(signature,items);}
 for(const [structure,evidence] of groups){if(evidence.length>=3)findings.push({code:"REPEATED_SECTION_STRUCTURE",severity:"review",count:evidence.length,structure,evidence});}
 return {status:findings.length?"REVIEW":"NO_MECHANICAL_MATCHES",findings,scope:"Static mechanical review only; not a visual or taste judge, quality proof or AI-authorship detector. Two or more label-heading pairs and three or more identical section tag trees are flagged; CSS, runtime DOM, computed styling, factual claims, closing slogans and habitual rule-of-three require manual review."};
}

// Static text inventory shared by text auditing; not a browser-visible DOM.
export function textBlocks(html){
 if(typeof html!=="string"||html.length>2e6)throw Error("Expected HTML text up to 2 MB");
 const {nodes}=parse(html);
 const excluded=n=>["svg","code","pre","script","style","template","noscript"].includes(n.tag)||/(?:\s)hidden(?:\s|=|\/?>)/i.test(n.attrs)||attr(n.attrs,"aria-hidden")==="true";
 const visible=n=>{for(let p=n;p;p=p.parent)if(excluded(p))return false;return true;};
 const types=new Set(["h1","h2","h3","h4","h5","h6","p","li","button","a","label"]);
 const collect=n=>n.content.map(c=>typeof c==="string"?c:excluded(c)?"":collect(c)).join("");
 return nodes.filter(n=>types.has(n.tag)&&visible(n)&&!n.children.some(c=>types.has(c.tag)&&["p","li","h1","h2","h3","h4","h5","h6"].includes(c.tag))).map(n=>({tag:n.tag,text:norm(collect(n))})).filter(n=>n.text);
}
