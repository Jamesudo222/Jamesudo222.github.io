import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const home=readFileSync("index.html","utf8"),projects=readFileSync("projects.html","utf8"),ui=readFileSync("demo-ui.mjs","utf8");
test("homepage has professional sections and project link",()=>{for(const id of ["summary","skills","certifications","education"])assert.ok(home.includes('id="'+id+'"'));assert.ok(home.includes('href="projects.html"'));assert.ok(!home.includes("demo-ui.mjs"));assert.ok(!home.includes('id="run-evaluation"'));});
test("all project anchors and existing demo controls remain available",()=>{for(const id of ["projects","evaluation","safety","privacy","agent","quality","document","verification","external-benchmark","operations","approach"])assert.ok(projects.includes('id="'+id+'"'));for(const match of ui.matchAll(/bind\("([^"]+)"/g)){assert.ok(projects.includes('id="run-'+match[1]+'"'));assert.ok(projects.includes('id="result-'+match[1]+'"'));}assert.ok(projects.includes('href="./"'));});
test("local resource links exist",()=>{for(const page of [home,projects])for(const [,link] of page.matchAll(/(?:href|src)="([^"]+)"/g)){if(link.startsWith("#")||link.startsWith("https:")||link==="./")continue;assert.ok(existsSync(link.split("#")[0]),link);}});
