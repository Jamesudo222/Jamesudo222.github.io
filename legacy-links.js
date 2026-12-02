// Preserve previously shared deep links without adding project content to the homepage.
const projectAnchors=new Set(["evaluation","safety","privacy","agent","quality","document","verification","external-benchmark","operations","approach"]);
if(projectAnchors.has(location.hash.slice(1)))location.replace("projects.html"+location.hash);
