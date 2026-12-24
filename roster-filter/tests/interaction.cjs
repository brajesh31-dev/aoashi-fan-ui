const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"roster-filter",run:async(page,downloadFile)=>{await page.locator('#role').selectOption('Defender');assert.equal(await page.locator('#summary').textContent(),'2 PLAYERS');await page.locator('#search').fill('Ashito');assert.equal(await page.locator('#summary').textContent(),'1 PLAYERS');}};
