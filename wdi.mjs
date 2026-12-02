import {readFileSync,writeFileSync} from 'node:fs';
import {plan,render,audit} from './src/design.mjs';
try {
  const [command,input,direction,output]=process.argv.slice(2);
  if(!input)throw Error('Usage: node wdi.mjs plan brief.json | render brief.json editorial output.html | audit page.html');
  const raw=readFileSync(input,'utf8');
  if(command==='plan')console.log(JSON.stringify(plan(JSON.parse(raw)),null,2));
  else if(command==='render'){if(!output)throw Error('Choose output file');writeFileSync(output,render(JSON.parse(raw),direction),{flag:'wx'});console.log(output);}
  else if(command==='audit'){const result=audit(raw);console.log(JSON.stringify(result,null,2));if(result.errors)process.exitCode=1;}
  else throw Error('Unknown command');
} catch(e){console.error(e.message);process.exitCode=1;}
