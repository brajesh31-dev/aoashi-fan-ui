const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"travel-packing",run:async(page,downloadFile)=>{await page.getByLabel("Fixture folder").check();assert.equal(await page.locator("#summary").textContent(),"1/5 PACKED");await page.locator("#all").click();assert.equal(await page.locator("#meter").getAttribute("value"),"5");await page.locator("#clear").click();assert.equal(await page.locator("#summary").textContent(),"0/5 PACKED");}};
