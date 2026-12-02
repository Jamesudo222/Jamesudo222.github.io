const destinations={"external-benchmark":"demo-llm-evaluation.html#external-benchmark","operations":"demo-llm-evaluation.html#operations","verification":"verification.html#verification","approach":"verification.html#approach"};
const key=location.hash.slice(1);
if(Object.hasOwn(destinations,key))location.replace(destinations[key]);
