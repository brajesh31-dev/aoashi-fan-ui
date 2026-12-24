const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'match-clock',
  run: async (page, downloadFile) => {
    await page.locator('#minute').click();
    assert.equal(await page.locator('#clock').textContent(), '01:00');
    await page.locator('#start').click();
    assert.equal(await page.locator('#summary').textContent(), 'RUNNING');
    await page.locator('#pause').click();
    await page.locator('#reset').click();
    assert.equal(await page.locator('#clock').textContent(), '00:00');
  }
};
