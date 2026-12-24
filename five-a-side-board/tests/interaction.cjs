const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'five-a-side-board',
  run: async (page, downloadFile) => {
    await page.getByRole('button', { name: 'Select Yuma' }).press('Enter');
    assert.equal(
      await page.evaluate(() => document.activeElement.getAttribute('aria-label')),
      'Select Yuma'
    );
    await page.locator('#assign').click();
    assert.equal(await page.locator('#field button').first().textContent(), 'Keeper · Yuma');
    assert.equal(
      await page
        .locator('#field button')
        .first()
        .evaluate((e) => e.style.getPropertyValue('--portrait-x')),
      '100%'
    );
    assert.match(await page.locator('#summary').textContent(), /5\/5 UNIQUE/);
    await page.locator('#shape').selectOption('box');
    assert.equal(await page.locator('#field').getAttribute('data-shape'), 'box');
    await page.locator('#undo').click();
    await page.locator('#undo').click();
    assert.equal(await page.locator('#field button').first().textContent(), 'Keeper · Ashito');
  }
};
