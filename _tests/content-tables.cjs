/* Run against a built site:
   NODE_PATH=/path/to/node_modules node _tests/content-tables.cjs
   Dependencies: playwright; a Chromium browser (CHROMIUM_BIN overrides the path).
   Serve _site at SITE_URL (default http://127.0.0.1:4187).
*/
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.SITE_URL || 'http://127.0.0.1:4187';
const site = path.resolve(__dirname, '../_site');
const script = path.resolve(__dirname, '../assets/js/content-tables.js');
const out = process.env.SCREENSHOT_DIR || '/tmp/onsiteseq-table-design';
fs.mkdirSync(out, { recursive: true });

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : [p];
  });
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const errors = [];
  let cases = 0;
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== new URL(base).origin || url.pathname.endsWith('/content-tables.js')) return route.abort();
      return route.continue();
    });
    const paths = files(site).filter(p => p.endsWith('.html') && fs.readFileSync(p, 'utf8').includes('id="i18n-content"'))
      .map(p => '/' + path.relative(site, p).replaceAll(path.sep, '/').replace(/index\.html$/, ''));
    const queue = paths.flatMap(p => ['ru', 'en', 'zh'].map(lang => [p, lang]));
    await Promise.all(Array.from({ length: 4 }, async () => {
      const page = await context.newPage();
      page.on('pageerror', e => errors.push(e.message));
      while (queue.length) {
        const [route, lang] = queue.shift();
        await page.goto(base + route + '?lang=' + lang, { waitUntil: 'domcontentloaded' });
        const before = await page.locator('#i18n-content table').evaluateAll(tables => tables.map(t => ({
          rows: Array.from(t.tBodies).flatMap(b => Array.from(b.rows)).map(r => Array.from(r.cells).map(c => c.textContent.replace(/\s+/g, ' ').trim())),
          links: Array.from(t.querySelectorAll('a')).map(a => a.getAttribute('href')),
        })));
        await page.addScriptTag({ path: script });
        const after = await page.locator('#i18n-content .article-table, #i18n-content .availability-grid').evaluateAll(items => items.map(item => {
          const table = item.querySelector('table');
          return {
            rows: table ? Array.from(table.tBodies).flatMap(b => Array.from(b.rows)).map(r => Array.from(r.cells).map(c => c.textContent.replace(/\s+/g, ' ').trim()))
              : Array.from(item.children).map(card => [card.querySelector('h3'), ...card.querySelectorAll('dd')].map(c => c.textContent.replace(/\s+/g, ' ').trim())),
            links: Array.from(item.querySelectorAll('a')).map(a => a.getAttribute('href')),
          };
        }));
        assert.deepEqual(after, before, 'Content or links changed: ' + route + ' ' + lang);
        if (route === '/phytophthora-infestans/' || route === '/hiv/') {
          assert.equal(await page.locator('.availability-card').count(), 3, 'Expected platform cards: ' + lang);
        }
        await page.setViewportSize({ width: 390, height: 844 });
        const overflow = await page.locator('#i18n-content .availability-grid, #i18n-content .article-table').evaluateAll(items =>
          items.some(item => item.getBoundingClientRect().right > document.documentElement.clientWidth + 1));
        assert.equal(overflow, false, 'Mobile component overflow: ' + route + ' ' + lang);
        await page.setViewportSize({ width: 1280, height: 1000 });
        cases++;
      }
      await page.close();
    }));
    assert.deepEqual(errors, [], 'Browser exceptions');
    await context.close();

    // Actual deployed-script loading, language/theme interactions and visual review.
    const visual = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
    await visual.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    const page = await visual.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/phytophthora-infestans/?lang=ru');
    await page.locator('.availability-grid').waitFor();
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
    await page.locator('.availability-grid').screenshot({ path: path.join(out, 'availability-light.png') });
    await page.locator('.article-table').first().screenshot({ path: path.join(out, 'markers-light.png') });
    await page.locator('.theme-toggle').click();
    await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark');
    await page.locator('.availability-grid').screenshot({ path: path.join(out, 'availability-dark.png') });
    await page.locator('#lang-toggle').click();
    await page.waitForURL('**lang=en');
    await page.locator('.availability-card').first().waitFor();
    assert.match(await page.locator('.availability-grid').innerText(), /Status/);
    await page.locator('#lang-toggle').click();
    await page.waitForURL('**lang=zh');
    await page.locator('.availability-card').first().waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.availability-grid').screenshot({ path: path.join(out, 'availability-mobile-zh.png') });
    await page.goto(base + '/hiv/?lang=ru');
    await page.locator('.availability-card').first().waitFor();
    assert.equal(await page.locator('.availability-card dd').count(), 6, 'Keep ONT and Sanger statuses distinct');
    await page.locator('.availability-grid').screenshot({ path: path.join(out, 'hiv-mobile.png') });
    const table = page.locator('.article-table.is-wide').first();
    await table.evaluate(el => { el.focus(); el.scrollLeft = 100; });
    assert.ok(await table.evaluate(el => el.scrollLeft > 0), 'Scientific matrix scrolls on mobile');
    await visual.close();

    const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const fallback = await nojs.newPage();
    await fallback.goto(base + '/phytophthora-infestans/');
    assert.equal(await fallback.locator('#i18n-content table').count(), 3, 'No-JS fallback retains source tables');
    await nojs.close();
    assert.deepEqual(errors, [], 'Browser exceptions during interactions');
    console.log(`PASS: ${cases} page/language cases; source text and links preserved; mobile widths; language/theme switches; scientific scrolling; no-JS fallback`);
    console.log('Screenshots:', out);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
