const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"field-stripes",run:async(page,downloadFile)=>{await page.locator('#count').fill('8');assert.equal(await page.locator('#field rect').count(),9);await page.locator('#dir').selectOption('v');assert.equal(await page.locator('#field rect').first().getAttribute('width'),'37.5');}};
