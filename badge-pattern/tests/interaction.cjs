const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"badge-pattern",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Stitch 1 empty'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'1/25 STITCHES');await page.locator('#thread').selectOption('2');await page.getByRole('button',{name:'Stitch 2 empty'}).click();assert.equal(await page.locator('#badge button').nth(1).getAttribute('data-color'),'2');}};
