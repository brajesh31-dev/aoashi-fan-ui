const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'fixture-calendar',
  run: async (page, downloadFile) => {
    await page.locator('#add').click();
    await page.locator('#add').click();
    assert.equal(await page.locator('#summary').textContent(), '1 FIXTURES');
    await page.locator('#date').fill('2026-12-20');
    await page.locator('#opponent').fill('South Club');
    await page.locator('#add').click();
    assert.match(await page.locator('#fixtures .row').first().textContent(), /South Club/);
  }
};
