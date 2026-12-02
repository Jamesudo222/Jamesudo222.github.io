// Old homepage links continue to reach the original technical content.
const destinations={"evaluation":"demo-llm-evaluation.html","safety":"demo-ai-safety.html","privacy":"demo-privacy-guard.html","agent":"demo-agent-reliability.html","quality":"demo-quality-intelligence.html","document":"demo-document-processing.html","external-benchmark":"demo-llm-evaluation.html#external-benchmark","operations":"demo-llm-evaluation.html#operations","verification":"verification.html#verification","approach":"verification.html#approach"};
const key=location.hash.slice(1);
if(Object.hasOwn(destinations,key))location.replace(destinations[key]);
