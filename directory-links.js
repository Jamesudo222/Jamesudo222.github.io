const destinations={"external-benchmark":"/demos/llm-evaluation/#external-benchmark","operations":"/demos/llm-evaluation/#operations","verification":"/verification.html#verification","approach":"/verification.html#approach"};
const key=location.hash.slice(1);
if(Object.hasOwn(destinations,key))location.replace(destinations[key]);
