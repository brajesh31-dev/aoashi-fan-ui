const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"team-poster",run:async(page,downloadFile)=>{await page.locator('#title').fill('Friendly Cup');assert.equal(await page.locator('#title-out').textContent(),'Friendly Cup');await page.locator('#style').selectOption('Night');assert.equal(await page.locator('#poster').getAttribute('data-style'),'Night');}};
