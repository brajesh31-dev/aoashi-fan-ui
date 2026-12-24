const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"bib-colors",run:async(page,downloadFile)=>{await page.locator('#a').fill('#365183');assert.equal(await page.locator('#summary').textContent(),'MATCHING COLORS');await page.locator('#b').fill('#ffdb62');await page.locator('#swap').click();assert.equal(await page.locator('#a').inputValue(),'#ffdb62');}};
