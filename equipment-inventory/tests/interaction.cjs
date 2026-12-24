const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"equipment-inventory",run:async(page,downloadFile)=>{await page.locator('#issue').click();assert.equal(await page.locator('#summary').textContent(),'16 AVAILABLE');await page.locator('#return').click();assert.equal(await page.locator('#return').isDisabled(),true);}};
