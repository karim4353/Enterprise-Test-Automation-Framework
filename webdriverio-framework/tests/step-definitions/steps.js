
const { Given, Then } = require('@cucumber/cucumber');
const assert = require('assert');

Given('I open the example homepage', async () => {
  await browser.url('https://example.com');
});

Then('the title should contain {string}', async (text) => {
  const title = await browser.getTitle();
  assert.ok(title.includes(text), `Title did not contain ${text}`);
});
