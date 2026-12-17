// Run from the storefront root after npm run build.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { renderPage } = createRequire(import.meta.url)('../dist/server/main.js');
const shell = readFileSync('dist/server/index.shell.html', 'utf8');
const tested = new Set();
for (const path of ['', 'hi', 'bulk-orders', 'pitambari-alternative', 'hi/pitambari-alternative']) {
  const html = readFileSync('dist/jeevan-jyoti/' + path + '/index.html', 'utf8');
  const packs = new Set();
  for (const match of html.matchAll(/href="(\/(?:hi\/)?contact\?[^"]+)"/g)) {
    const url = match[1].replaceAll('&amp;', '&');
    const query = new URL(url, 'https://example.org').searchParams;
    const pack = query.get('pack');
    const kind = query.get('type');
    if (!pack && kind !== 'bulk') continue;
    if (pack) packs.add(pack);
    if (tested.has(url)) continue;
    const form = await renderPage(shell, url);
    for (const value of [kind, pack, query.get('powder')].filter(Boolean)) {
      assert.ok(form.includes('<option value="' + value + '" selected="">'), url);
    }
    const expected = kind === 'order' && pack !== 'loose' ? (url.startsWith('/hi/') ? '1 पैक' : '1 pack') : '';
    assert.equal(form.match(/<input name="quantity"[^>]* value="([^"]*)"/)?.[1] ?? '', expected, url);
    tested.add(url);
  }
  if (path.endsWith('pitambari-alternative')) {
    assert.deepEqual(packs, new Set(['200g','1kg']));
    for (const [lang,prefix] of [['en',''],['hi','hi/']]) {
      assert.ok(html.includes('hreflang="'+lang+'" href="https://www.jeevanjyotishining.com/'+prefix+'pitambari-alternative"'));
    }
    assert.ok(html.includes('https://www.pitambari.com/shop/product/pitambari-shining-powder/'));
  } else if (path === 'bulk-orders') {
    assert.ok(packs.has('loose') && tested.has('/contact?type=bulk'));
  } else {
    assert.deepEqual(packs, new Set(['30g','50g','100g','150g','200g','1kg','loose']));
  }
}
console.log('Verified ' + tested.size + ' distinct enquiry links.');
