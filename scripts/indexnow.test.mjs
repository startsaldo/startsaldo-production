import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { canonicalURL, changedURLs, fingerprint, key, origin, sitemapURLs, submit, verifyKey } from './indexnow.mjs';

describe('IndexNow production notifications', () => {
  it('provides a valid public root key outside the 16-character QR rewrite', async () => {
    assert.match(key, /^[a-f0-9]{32}$/);
    assert.equal((await readFile(new URL(`../public/${key}.txt`, import.meta.url), 'utf8')).trim(), key);
  });
  it('only accepts canonical production URLs, never previews or credentials', () => {
    assert.equal(canonicalURL(`${origin}/en`), `${origin}/en`);
    for (const url of ['https://startsaldo.ch/en', 'http://www.startsaldo.ch/', 'https://example.com/', `${origin}/?x=1`, 'https://user@www.startsaldo.ch/']) assert.throws(() => canonicalURL(url));
  });
  it('derives both languages from the live sitemap and rejects incomplete input', () => {
    assert.deepEqual(sitemapURLs(`<urlset><url><loc>${origin}/</loc></url><url><loc>${origin}/en</loc></url></urlset>`), [`${origin}/`, `${origin}/en`]);
    assert.throws(() => sitemapURLs('<urlset>'));
    assert.throws(() => sitemapURLs('<urlset><loc>https://example.com/</loc></urlset>'));
  });
  it('reports additions, edits and removals but not unchanged pages', () => {
    assert.deepEqual(changedURLs({ [`${origin}/`]: 'same', [`${origin}/en`]: 'old', [`${origin}/removed`]: 'old' }, { [`${origin}/`]: 'same', [`${origin}/en`]: 'new', [`${origin}/added`]: 'new' }), [`${origin}/added`, `${origin}/en`, `${origin}/removed`]);
  });
  it('detects content and SEO changes without reacting to hydration scripts or classes', () => {
    const html = '<title>StartSaldo</title><main class="a"><h1>Accounting</h1><script>randomA</script></main>';
    assert.equal(fingerprint(html), fingerprint(html.replace('class="a"', 'class="b"').replace('randomA', 'randomB')));
    assert.notEqual(fingerprint(html), fingerprint(html.replace('Accounting', 'Payroll')));
    assert.notEqual(fingerprint(html), fingerprint(html.replace('StartSaldo', 'New title')));
    assert.throws(() => fingerprint('<html>Unavailable</html>'));
  });
  it('requires the published proof before sending notifications', async () => {
    await assert.rejects(verifyKey(async () => new Response('Not found', { status: 404 })));
    await assert.rejects(verifyKey(async () => new Response('wrong key')));
    await verifyKey(async () => new Response(key + '\n'));
  });
  it('submits the correct payload and distinguishes 200/202 from failures', async () => {
    for (const status of [200, 202]) {
      assert.equal(await submit([`${origin}/en`], async (url, options) => {
        assert.equal(url, 'https://api.indexnow.org/indexnow');
        assert.deepEqual(JSON.parse(options.body), { host: 'www.startsaldo.ch', key, keyLocation: `${origin}/${key}.txt`, urlList: [`${origin}/en`] });
        return new Response('', { status });
      }), status);
    }
    await assert.rejects(submit([`${origin}/en`], async () => new Response('Invalid key', { status: 403 })), /403/);
    await assert.rejects(submit(['https://example.com/']), /canonical/);
    assert.equal(await submit([]), undefined);
  });
});