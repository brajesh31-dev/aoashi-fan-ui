const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"league-table",run:async(page,downloadFile)=>{assert.equal(await page.locator('tbody tr td').first().textContent(),'North');await page.locator('#sort').selectOption('gf');assert.equal(await page.locator('tbody tr td').first().textContent(),'West');await page.locator('#sort').selectOption('gd');assert.equal(await page.locator('tbody tr td').first().textContent(),'East');}};
