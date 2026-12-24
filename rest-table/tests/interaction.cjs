const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"rest-table",run:async(page,downloadFile)=>{await page.locator('#place').click();assert.equal(await page.locator('#summary').textContent(),'4 BOTTLES');await page.locator('#table').selectOption('Bench');await page.locator('#place').click();assert.equal(await page.locator('#summary').textContent(),'8 BOTTLES');}};
