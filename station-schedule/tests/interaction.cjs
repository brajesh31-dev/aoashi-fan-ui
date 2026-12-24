const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'station-schedule',
  run: async (page, downloadFile) => {
    await page.locator('#assign').click();
    await page.locator('#slot').selectOption('09:15');
    await page.locator('#assign').click();
    assert.equal(await page.locator('#summary').textContent(), '1/3 BOOKED');
    await page.locator('#station').selectOption('Kit pickup');
    await page.locator('#assign').click();
    assert.equal(await page.locator('#summary').textContent(), '2/3 BOOKED');
  }
};
