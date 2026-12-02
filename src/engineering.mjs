// Original WDI routing and evidence bookkeeping; never executes upstream text.
const routes = {
  "mobile": ["vendor/vercel-interface/command.md","vendor/mobile-design/SKILL.md","vendor/mobile-responsive/SKILL.md"],
  "typography": ["vendor/web-typography/SKILL.md"],
  "plan": [
    "vendor/superpowers/skills/writing-plans/SKILL.md",
    "vendor/mattpocock-skills/skills/engineering/to-spec/SKILL.md",
    "vendor/mattpocock-skills/skills/engineering/domain-modeling/SKILL.md"
  ],
  "design": [
    "vendor/ecc/skills/frontend-design-direction/SKILL.md",
    "vendor/addy-agent-skills/skills/frontend-ui-engineering/SKILL.md",
    "vendor/taste-skill/skills/taste-skill/references/layout-v4.md",
    "vendor/taste-skill/skills/taste-skill/references/photos.md"
  ],
  "copy": [
    "vendor/marketing-skills/skills/copywriting/SKILL.md",
    "vendor/marketing-skills/skills/copy-editing/SKILL.md",
    "vendor/humanizer/SKILL.md",
    "vendor/stop-slop/SKILL.md",
    "vendor/awesome-llm-apps/agent_skills/first-reader/SKILL.md",
    "vendor/taste-skill/skills/taste-skill/references/copy.md"
  ],
  "implement": [
    "vendor/mattpocock-skills/skills/engineering/improve-codebase-architecture/SKILL.md",
    "vendor/superpowers/skills/test-driven-development/SKILL.md",
    "vendor/addy-agent-skills/skills/frontend-ui-engineering/SKILL.md"
  ],
  "debug": [
    "vendor/superpowers/skills/systematic-debugging/SKILL.md"
  ],
  "browser": [
    "vendor/ecc/skills/browser-qa/SKILL.md",
    "vendor/addy-agent-skills/skills/browser-testing-with-devtools/SKILL.md",
    "vendor/taste-skill/skills/taste-skill/references/gate.md"
  ],
  "accessibility": [
    "vendor/addy-agent-skills/skills/accessibility-engineering/SKILL.md"
  ],
  "performance": [
    "vendor/addy-agent-skills/skills/performance-optimization/SKILL.md"
  ],
  "seo": [
    "vendor/marketing-skills/skills/seo-audit/SKILL.md",
    "vendor/ecc/skills/seo/SKILL.md"
  ],
  "security": [
    "vendor/ecc/skills/security-review/SKILL.md",
    "vendor/awesome-llm-apps/agent_skills/dependency-doctor/SKILL.md"
  ],
  "review": [
    "vendor/addy-agent-skills/skills/code-review-and-quality/SKILL.md",
    "vendor/awesome-llm-apps/agent_skills/scope-creep-detector/SKILL.md"
  ],
  "launch": [
    "vendor/ecc/skills/production-audit/SKILL.md",
    "vendor/addy-agent-skills/skills/shipping-and-launch/SKILL.md",
    "vendor/superpowers/skills/verification-before-completion/SKILL.md"
  ]
};
export const stages=Object.freeze(Object.keys(routes));
export function route(stage) {
 if(typeof stage!=='string'||!Object.hasOwn(routes,stage))throw Error('Unknown stage: '+stages.join(', '));
 return {stage,policy:'SKILL.md',references:[...routes[stage]],mode:'REFERENCE_ONLY',execute:false};
}
export const criticalChecks=Object.freeze(['intake','strict-design','distinctiveness','functional-tests','browser-desktop','browser-mobile','accessibility','security','performance','launch-audit']);
export function evidenceGate(report) {
 if(!report||typeof report!=='object'||!Array.isArray(report.checks))throw Error('Expected checks array');
 const allowed=new Set(['PASS','CHECKED_MANUALLY','FAILED','NOT_RUN']), submitted=new Map();
 for(const item of report.checks){
  if(!item||!criticalChecks.includes(item.id)||!allowed.has(item.status)||submitted.has(item.id))throw Error('Invalid or duplicate check');
  if(typeof item.evidence!=='string'||!item.evidence.trim())throw Error('Evidence or blocker required: '+item.id);
  submitted.set(item.id,{id:item.id,status:item.status,evidence:item.evidence.trim()});
 }
 const checks=criticalChecks.map(id=>submitted.get(id)??{id,status:'NOT_RUN',evidence:'No evidence submitted'});
 const blockers=checks.filter(c=>c.status!=='PASS'&&!(c.status==='CHECKED_MANUALLY'&&['intake','distinctiveness'].includes(c.id))).map(c=>c.id);
 return {status:blockers.length?'BLOCKED':'EVIDENCE_RECORDED',blockers,checks,scope:'Evidence record validation only; actual tests, visual quality, claims and launch readiness are not independently verified.'};
}
