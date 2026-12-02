// Route legacy technical anchors to their dedicated pages.
const destinations={"evaluation":"/demos/llm-evaluation/","safety":"/demos/ai-safety/","privacy":"/demos/privacy-guard/","agent":"/demos/agent-reliability/","quality":"/demos/quality-intelligence/","document":"/demos/document-processing/","external-benchmark":"/demos/llm-evaluation/#external-benchmark","operations":"/demos/llm-evaluation/#operations","verification":"/verification.html#verification","approach":"/verification.html#approach"};
const key=location.hash.slice(1);
if(Object.hasOwn(destinations,key))location.replace(destinations[key]);
