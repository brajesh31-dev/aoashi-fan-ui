const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"club-journal",run:async(page,downloadFile)=>{await page.locator('#save').click();assert.equal(await page.locator('#summary').textContent(),'1 ENTRIES');assert.equal(JSON.parse(await downloadFile('Export journal','club-journal.json'))[0].note,'Team spirit');await page.getByRole('button',{name:'Remove entry 1'}).click();assert.equal(await page.locator('#summary').textContent(),'0 ENTRIES');}};
