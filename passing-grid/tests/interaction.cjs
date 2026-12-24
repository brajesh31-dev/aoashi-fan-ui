const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"passing-grid",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Point 1'}).click();await page.getByRole('button',{name:'Point 4'}).click();assert.equal(await page.locator('#summary').textContent(),'1 LINKS');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 LINKS');}};
