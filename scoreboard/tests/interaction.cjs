const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"scoreboard",run:async(page,downloadFile)=>{await page.locator('#home').click();await page.locator('#away').click();assert.equal(await page.locator('#score').textContent(),'1 : 1');await page.locator('#undo').click();assert.equal(await page.locator('#score').textContent(),'1 : 0');}};
