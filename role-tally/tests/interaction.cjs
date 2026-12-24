const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"role-tally",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'− Defence'}).click();await page.getByRole('button',{name:'+ Attack'}).click();assert.equal(await page.locator('#summary').textContent(),'5/5 SLOTS');assert.equal(await page.getByRole('button',{name:'+ Attack'}).isDisabled(),true);}};
