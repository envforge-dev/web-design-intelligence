import {readFileSync,writeFileSync,existsSync,realpathSync,statSync} from 'node:fs';
import {dirname,resolve,relative,isAbsolute} from 'node:path';
import {plan,render,audit,artDirection,releaseAudit,productRender,conceptReview,heroComposition} from './src/design.mjs';
import {distinct} from './src/distinct.mjs';
import {intake} from './src/intake.mjs';
import {route,evidenceGate} from './src/engineering.mjs';
import {copyAudit,mobileAudit,typographyScale} from './src/text-mobile.mjs';
function localAssetResolver(page){
 const root=realpathSync(dirname(resolve(page)));
 return src=>{try{
   const clean=decodeURIComponent(src.split(/[?#]/)[0]);if(isAbsolute(clean)||clean.includes("\\")||clean.includes("\0"))return false;
   const resolved=realpathSync(resolve(root,clean));const rel=relative(root,resolved);
   return !!rel&&!rel.startsWith("..")&&!isAbsolute(rel)&&existsSync(resolved)&&statSync(resolved).isFile();
 }catch{return false;}};
}
try{
 const [command,input,direction,output]=process.argv.slice(2);
 if(!input)throw Error("Usage: node wdi.mjs intake brief.json | plan brief.json | art brief.json | render brief.json product output.html | audit page.html | launch-audit page.html | distinct page.html | route stage | gate report.json | copy-audit page.html | mobile-audit page.html | typography scale.json");
 if(command==="route"){console.log(JSON.stringify(route(input),null,2));process.exit(0);}
 const raw=readFileSync(input,"utf8");
 if(command==="intake"){const result=intake(JSON.parse(raw),localAssetResolver(input));console.log(JSON.stringify(result,null,2));if(result.criticalMissing)process.exitCode=1;}
 else if(command==="gate"){const result=evidenceGate(JSON.parse(raw));console.log(JSON.stringify(result,null,2));if(result.blockers.length)process.exitCode=1;}
 else if(command==="copy-audit")console.log(JSON.stringify(copyAudit(raw),null,2));
 else if(command==="mobile-audit"){const r=mobileAudit(raw);console.log(JSON.stringify(r,null,2));if(r.status==="BLOCKED")process.exitCode=1;}
 else if(command==="typography")console.log(JSON.stringify(typographyScale(JSON.parse(raw)),null,2));
 else if(command==="distinct")console.log(JSON.stringify(distinct(raw),null,2));
 else if(command==="plan")console.log(JSON.stringify(plan(JSON.parse(raw)),null,2));
 else if(command==="concept-review")console.log(JSON.stringify(conceptReview(JSON.parse(raw)),null,2));
 else if(command==="art")console.log(JSON.stringify(artDirection(JSON.parse(raw)),null,2));
 else if(command==="render"){if(!output)throw Error("Choose output file");writeFileSync(output,["product","product-gallery","product-catalogue"].includes(direction)?heroComposition(JSON.parse(raw),direction):render(JSON.parse(raw),direction),{flag:"wx"});console.log(output);}
 else if(command==="audit"||command==="launch-audit"){const base=audit(raw);const launch=command==="launch-audit"?releaseAudit(raw,localAssetResolver(input)):null;const result=launch?{...base,findings:[...base.findings,...launch.findings],errors:base.errors+launch.errors,launchScope:launch.scope}:base;console.log(JSON.stringify(result,null,2));if(result.errors)process.exitCode=1;}
 else throw Error("Unknown command");
}catch(e){console.error(e.message);process.exitCode=1;}
