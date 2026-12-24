const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"kit-size-distribution",run:async(page,downloadFile)=>{await page.locator('#l').fill('6');assert.equal(await page.locator('#summary').textContent(),'14 KITS');assert.match(await page.locator('#sizes .card').last().textContent(),/L · 6/);}};
