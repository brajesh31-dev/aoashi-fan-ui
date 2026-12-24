const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"club-budget",run:async(page,downloadFile)=>{assert.equal(await page.locator('#balance').textContent(),'30 tokens');await page.locator('#gear').fill('80');assert.equal(await page.locator('#summary').textContent(),'OVER BUDGET');}};
