const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"highlight-arrangement",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Up Team pass'}).click();assert.match(await page.locator('#highlights .row').first().textContent(),/Team pass/);await page.locator('#undo').click();assert.match(await page.locator('#highlights .row').first().textContent(),/Opening whistle/);}};
