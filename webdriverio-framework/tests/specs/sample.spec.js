
describe('Sample WebdriverIO test', () => {
  it('should open example.com', async () => {
    await browser.url('https://example.com');
    const title = await browser.getTitle();
    console.log('Title:', title);
  });
});
