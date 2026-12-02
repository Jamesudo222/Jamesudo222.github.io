import {evaluate,SAFETY_FIXTURES,safetyCheck,PRIVACY_FIXTURES,redact,AGENT_FIXTURES,assessAdvanced,COHORT_FIXTURES,cohortMetrics,QUALITY_FIXTURES,metrics,DOCUMENT_FIXTURES,documentQA} from "./demo-core.mjs";
const el=id=>document.getElementById(id), val=id=>el(id).value;
function bind(id,fn){el("run-"+id).addEventListener("click",()=>{try{const result=fn();el("result-"+id).textContent=JSON.stringify(result,null,2);el("result-"+id).dataset.status=(result.passed??result.qa_passed)===false?"fail":"ok";}catch(e){el("result-"+id).textContent=e.message;el("result-"+id).dataset.status="fail";}});}
const keys=["accuracy","reasoning","instruction","safety"];
for(const k of keys)el("score-"+k).addEventListener("input",()=>el("value-"+k).textContent=Number(val("score-"+k)).toFixed(1));
bind("evaluation",()=>evaluate(Object.fromEntries(keys.map(k=>[k,Number(val("score-"+k))]))));
bind("safety",()=>safetyCheck(SAFETY_FIXTURES[val("safety-case")]));
function privacyPreview(){el("privacy-input").textContent=PRIVACY_FIXTURES[val("privacy-case")];}
el("privacy-case").addEventListener("change",privacyPreview);privacyPreview();bind("privacy",()=>redact(PRIVACY_FIXTURES[val("privacy-case")]));
bind("agent",()=>{const budget=el("agent-budget");if(!budget.checkValidity()||!budget.value)throw Error("Choose a budget from 1 to 30.");return assessAdvanced(AGENT_FIXTURES[val("agent-case")],Number(budget.value));});
function qualityPreview(){const body=el("quality-rows");body.replaceChildren();for(const row of QUALITY_FIXTURES[val("quality-case")]){const tr=document.createElement("tr");for(const item of row){const td=document.createElement("td");td.textContent=item;tr.append(td);}body.append(tr);}}
el("quality-case").addEventListener("change",qualityPreview);qualityPreview();bind("quality",()=>metrics(QUALITY_FIXTURES[val("quality-case")]));
function documentPreview(){const [ref,ocr]=DOCUMENT_FIXTURES[val("document-case")];el("document-input").textContent="Reference:\n"+ref+"\n\nOCR sample:\n"+ocr;}
el("document-case").addEventListener("change",documentPreview);documentPreview();bind("document",()=>{const t=el("document-threshold");if(!t.checkValidity()||!t.value)throw Error("Choose a percentage from 0 to 100.");return documentQA(...DOCUMENT_FIXTURES[val("document-case")],Number(t.value)/100);});

bind("cohort",()=>{const min=el("cohort-min");if(!min.checkValidity()||!min.value)throw Error("Choose an integer from 1 to 12.");return cohortMetrics(COHORT_FIXTURES,Number(min.value));});

import {regressionSuite,INVOICE_FIXTURES,invoiceQA} from "./demo-core.mjs";
bind("regression",()=>regressionSuite(val("regression-case")));
function invoicePreview(){el("invoice-input").textContent=INVOICE_FIXTURES[val("invoice-case")];}
el("invoice-case").addEventListener("change",invoicePreview);invoicePreview();bind("invoice",()=>invoiceQA(INVOICE_FIXTURES[val("invoice-case")]));

import {runContract} from "./demo-core.mjs";
bind("contract",()=>runContract());
