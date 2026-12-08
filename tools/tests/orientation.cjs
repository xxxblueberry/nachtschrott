// Nur Querformat: im Hochformat deckt ein Hinweis alles ab und der Kampf pausiert; quer geht es weiter.
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args: ['--no-sandbox'] });
  let failed = false;
  try {
    const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(process.argv[2] || 'http://localhost:5178');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForFunction(() => window.nachtschrott && nachtschrott.ui.screen === 'home', null, { timeout: 30000 });
    const vis = () => page.evaluate(() => { const e = document.getElementById('rotate-hint'); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; });
    const ok = (c, m) => { if (!c) throw Error(m); console.log('ok  ' + m); };
    ok(!(await vis()), 'Landscape 844x390: no hint, nothing blocked');
    await page.setViewportSize({ width: 1920, height: 1080 });
    ok(!(await vis()), 'Desktop 1920x1080: nothing blocked');
    await page.setViewportSize({ width: 844, height: 390 });
    await page.evaluate(() => { const n = nachtschrott, s = n.game.save.data; s.tutorialSeen = true; n.game.start(0, 'nailer', 0); n.game.god = true; n.ui.screen = 'combat'; n.ui.render(); });
    await page.waitForTimeout(500);
    const t0 = await page.evaluate(() => nachtschrott.game.runTime ?? nachtschrott.game.time);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    ok(await vis(), 'Portrait 390x844: hint visible');
    ok((await page.evaluate(() => nachtschrott.game.phase)) === 'pause', 'Combat paused behind the hint');
    ok(await page.evaluate(() => document.getElementById('ui').hasAttribute('inert')), 'Game UI not operable (inert)');
    const txt = await page.evaluate(() => document.querySelector('#rotate-hint b').textContent);
    ok(/sideways/i.test(txt), 'English text by default: ' + txt);
    await page.keyboard.press('Space'); await page.keyboard.press('Escape');
    ok((await page.evaluate(() => nachtschrott.game.phase)) === 'pause', 'Keys ignored in portrait');
    await page.evaluate(() => nachtschrott.setLang('de'));
    ok(/quer/i.test(await page.evaluate(() => document.querySelector('#rotate-hint b').textContent)), 'German text when German selected');
    await page.evaluate(() => nachtschrott.setLang('en'));
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(400);
    ok(!(await vis()) && !(await page.evaluate(() => document.getElementById('ui').hasAttribute('inert'))), 'Back in landscape: hint gone, UI operable again');
    ok(!(await page.evaluate(() => document.getElementById('game').hasAttribute('inert'))), 'Canvas operable again');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => { nachtschrott.game.phase = 'menu'; nachtschrott.ui.screen = 'home'; nachtschrott.ui.render(); });
    await page.waitForTimeout(400);
    ok(await vis(), 'Hint also over the main menu in portrait');
    if (errors.length) throw Error('browser errors: ' + errors.join(' | '));
    console.log('ok  No browser errors');
  } catch (e) { failed = true; console.error('FAIL', e.message); } finally { await browser.close(); process.exit(failed ? 1 : 0); }
})();
