import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ETSY_SHOP_URL, PAGE_PATHS, PAGE_SEO, SITE_URL } from '../src/routes';

test('every route in PAGE_PATHS has complete SEO metadata', () => {
  for (const [page, path] of Object.entries(PAGE_PATHS)) {
    const seo = PAGE_SEO[page];
    assert.ok(seo, `Missing PAGE_SEO entry for ${page}`);
    assert.ok(seo.title.length >= 20, `Title too short for ${page}`);
    assert.ok(seo.description.length >= 60, `Description too short for ${page}`);
    assert.ok(seo.image.startsWith('/images/'), `Image path should start with /images/ for ${page}`);
    assert.ok(path.startsWith('/'), `Route path should start with / for ${page}`);
  }
});

test('site and Etsy shop URLs use HTTPS canonical domains', () => {
  assert.equal(SITE_URL, 'https://yuqisart.com');
  assert.equal(ETSY_SHOP_URL, 'https://www.etsy.com/shop/Yuqio');
});
