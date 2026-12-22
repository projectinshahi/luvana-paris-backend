// Run with: npm test  (node:test, no database needed)
const test = require('node:test');
const assert = require('node:assert/strict');
const Banner = require('../model/bannerModel');

const linkError = (linkUrl) => new Banner({ linkUrl }).validateSync()?.errors?.linkUrl;

test('banner linkUrl accepts internal paths and empty', () => {
  for (const ok of [undefined, '', '/', '/brands?brand=6acb3084d73aab338fec4f18', '/brands?category=1#top']) {
    assert.equal(linkError(ok), undefined, `should accept ${JSON.stringify(ok)}`);
  }
});

test('banner linkUrl rejects other sites and script URLs', () => {
  for (const bad of ['//evil.com', '/\\evil.com', 'https://evil.com', 'javascript:alert(1)', 'brands', '/a b']) {
    assert.ok(linkError(bad), `should reject ${JSON.stringify(bad)}`);
  }
});
