const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"match-notes",run:async(page,downloadFile)=>{await page.locator('#high').fill('Three passes');assert.match(await page.locator('#note').textContent(),/Three passes/);assert.equal(JSON.parse(await downloadFile('Export card','match-notes.json')).highlights,'Three passes');}};
