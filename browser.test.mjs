import {chromium} from "playwright";
import assert from "node:assert/strict";
const config=[{"id":"evaluation","file":"demo-llm-evaluation.html","controls":["evaluation","contract"]},{"id":"safety","file":"demo-ai-safety.html","controls":["safety","regression"]},{"id":"privacy","file":"demo-privacy-guard.html","controls":["privacy"]},{"id":"agent","file":"demo-agent-reliability.html","controls":["agent"]},{"id":"quality","file":"demo-quality-intelligence.html","controls":["quality","cohort"]},{"id":"document","file":"demo-document-processing.html","controls":["document","invoice"]}];
const browser=await chromium.launch({headless:true});
try{
  for(const width of [1280,390]){
    const page=await browser.newPage({viewport:{width,height:900}});
    const errors=[];page.on("pageerror",error=>errors.push(error.message));
    const root=process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:8000/";
    await page.goto(root);
    assert.equal(await page.locator("h1").textContent(),"James Udochukwu.");
    await page.getByRole("link",{name:"View projects"}).click();
    await page.waitForURL("**/projects/");
    assert.equal(await page.locator(".project-card").count(),6);
    assert.equal(await page.locator("button").count(),0);
    for(const c of config){
      await page.locator("#"+c.id).getByRole("link",{name:"Open dedicated demo"}).click();
      await page.waitForURL("**/demos/"+c.file.replace(/^demo-/,"").replace(/\.html$/,"")+"/");
      for(const control of c.controls){
        await page.locator("#run-"+control).click();
        const result=page.locator("#result-"+control);
        await result.waitFor();
        const parsed=JSON.parse(await result.textContent());
        assert.equal(typeof parsed,"object");
      }
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow "+c.file);
      await page.locator(".back-link").click();
      await page.waitForURL("**/projects/#"+c.id);
    }
    assert.deepEqual(errors,[]);
    await page.goto(root+"#external-benchmark");
    await page.waitForURL("**/demos/llm-evaluation/#external-benchmark");
    await page.close();
  }
  console.log("All six demo pages and ten interactive controls passed desktop and mobile browser checks.");
}finally{await browser.close();}
