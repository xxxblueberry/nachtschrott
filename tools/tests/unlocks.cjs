// Sterne-Freischaltungen, Spielstand-Übernahme, Menüablauf ohne Scrollen und Sprache.
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args: ['--no-sandbox'] });
  let failed = false;
  try {
    const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const url = process.argv[2] || 'http://localhost:5178';
    await page.goto(url);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForFunction(() => window.nachtschrott && nachtschrott.ui && nachtschrott.ui.screen === 'home', null, { timeout: 30000 });
    const results = await page.evaluate(() => {
      const n = nachtschrott, U = n.unl, g = n.game, ui = n.ui, s = g.save.data, out = [];
      const assert = (v, m) => { if (!v) throw Error(m); };
      const ids = (list) => list.map((w) => w.id).sort().join(',');
      // Sprache
      assert(s.settings.lang === 'en' && document.documentElement.lang === 'en', 'English by default');
      n.setLang('de'); assert(document.documentElement.lang === 'de', 'German selectable'); n.setLang('en');
      out.push('English default, German selectable, html lang follows');
      // Frischer Spielstand
      s.stars = {};
      assert(U.total(s) === 0, 'no stars');
      assert(ids(U.openWeapons(s)) === 'nailer,saw', 'only nailer and saw open: ' + ids(U.openWeapons(s)));
      assert(U.mapOpen(s, 0) && !U.mapOpen(s, 1), 'only first map open');
      assert(!U.climbOpen(s), 'endless locked');
      assert(U.heroOpen(s, 0) && !U.heroOpen(s, 1), 'only first hero open');
      out.push('Fresh save: 2 weapons, 1 map, 1 hero, endless locked');
      // Sterne vergeben
      g.start(0, 'nailer', 0);
      g.awardStars(1); assert(s.stars.sonnenhof === 1, 'wave 5 gives one star');
      assert(U.weaponOpen(s, 'thunder') && !U.weaponOpen(s, 'lightning'), 'thunder at 1 star');
      assert(!U.mapOpen(s, 1), 'one star does not open next map');
      g.awardStars(2); assert(s.stars.sonnenhof === 2 && U.mapOpen(s, 1), 'two stars open next map');
      g.awardStars(1); assert(s.stars.sonnenhof === 2, 'stars never go down');
      g.awardStars(3); assert(s.stars.sonnenhof === 3, 'boss gives three stars');
      out.push('Stars: wave 5 = 1, wave 10 = 2, boss = 3, never lower; map 2 needs 2 stars');
      // Waffen-Schwellen
      const need = { nailer: 0, saw: 0, thunder: 1, lightning: 2, frost: 4, poison: 6, boomerang: 8, riveter: 10, summon: 12, fork: 15, crank: 18, turret: 21 };
      for (const [id, k] of Object.entries(need)) assert(U.weaponNeed(id) === k, 'need ' + id);
      s.stars = { sonnenhof: 3, gleishof: 3, gartenhof: 2 };
      assert(U.total(s) === 8 && U.weaponOpen(s, 'boomerang') && !U.weaponOpen(s, 'riveter'), 'boomerang at 8');
      assert(!U.climbOpen(s), 'endless needs three arenas with 3 stars');
      s.stars.gartenhof = 3;
      assert(U.climbOpen(s), 'endless open with 3x3 stars');
      out.push('Weapon thresholds 0/0/1/2/4/6/8/10/12/15/18/21, endless after 3 arenas with ★★★');
      // Helden mit Startwaffe
      [[1, 'summon'], [2, 'thunder'], [3, 'poison'], [4, 'riveter'], [5, 'turret']].forEach(([i, w]) => assert(U.heroNeed(i) === need[w], 'hero ' + i + ' needs ' + w));
      out.push('Heroes unlock with their start weapon');
      // Werkstatt und Kapseln nur mit offenen Waffen
      s.stars = {};
      g.start(0, 'nailer', 0);
      const seen = new Set();
      for (let i = 0; i < 400; i++) seen.add(g.newOffer().id);
      const lockedIds = Object.keys(need).filter((k) => need[k] > 0);
      assert(!lockedIds.some((k) => seen.has(k)), 'shop offered locked weapon: ' + [...seen].filter((k) => lockedIds.includes(k)));
      out.push('Shop offers only unlocked weapons (400 rolls)');
      // Übernahme alter Spielstände
      const t = {};
      t.history = [{ map: 'Schrotthof', won: true, wave: 20 }, { map: 'gleishof', won: false, wave: 12 }];
      U.parse({}, t);
      assert(t.stars.sonnenhof === 3 && t.stars.gleishof === 2, 'migration from history ' + JSON.stringify(t.stars));
      const t2 = { history: [] };
      U.parse({ stars: { sonnenhof: 9, gleishof: 'x' } }, t2);
      assert(t2.stars.sonnenhof === 3 && !t2.stars.gleishof, 'stored stars clamped');
      out.push('Old saves: stars migrated from history, stored stars clamped');
      return out;
    });
    results.forEach((r) => console.log('ok  ' + r));

    // Ablauf: Erster Start geht direkt in den Kampf
    await page.evaluate(() => { const s = nachtschrott.game.save.data; s.stars = {}; s.history = []; s.checkpoint = null; s.tutorialSeen = true; nachtschrott.ui.screen = 'home'; nachtschrott.game.phase = 'menu'; nachtschrott.ui.render(); });
    await page.click('[data-action="play"]');
    await page.waitForFunction(() => nachtschrott.game.phase === 'combat', null, { timeout: 15000 });
    const first = await page.evaluate(() => ({ w: nachtschrott.game.weapons.map((w) => w.id), map: nachtschrott.game.map, ch: nachtschrott.game.character }));
    if (first.map !== 0 || first.ch !== 0 || first.w[0] !== 'nailer') throw Error('first play ' + JSON.stringify(first));
    console.log('ok  First "Play" starts the fight directly (Bodo, Scrap Yard, Nail Sweeper)');

    // Ablauf mit Fortschritt: Held → Arena → Waffe → Schwierigkeit
    await page.evaluate(() => { const g = nachtschrott.game, s = g.save.data; g.phase = 'menu'; g.enemies?.clear?.(); s.history = [{ map: 'sonnenhof', won: false, wave: 6 }]; s.stars = { sonnenhof: 1 }; s.checkpoint = null; nachtschrott.ui.screen = 'home'; nachtschrott.ui.render(); });
    await page.click('[data-action="play"]');
    const noScroll = () => page.evaluate(() => {
      const se = document.scrollingElement;
      const over = [...document.querySelectorAll('#ui *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.right > innerWidth + 1 || r.bottom > innerHeight + 1) && getComputedStyle(e).visibility !== 'hidden'; }).length;
      return { scroll: se.scrollHeight > innerHeight + 1 || se.scrollWidth > innerWidth + 1, over };
    });
    const steps = [];
    for (const [step, check] of [['hero', null], ['arena', '[data-action="fArena"][data-id="1"]'], ['weapon', '[data-action="fWeapon"][data-id="lightning"]'], ['difficulty', null]]) {
      const st = await page.evaluate(() => nachtschrott.ui.screen + ':' + nachtschrott.ui.flowStep);
      if (st !== 'flow:' + step) throw Error('expected step ' + step + ' got ' + st);
      const ns = await noScroll();
      if (ns.scroll || ns.over) throw Error('scroll/clipping on ' + step + ' ' + JSON.stringify(ns));
      if (check) {
        await page.click(check);
        const dis = await page.$eval('[data-action="flowNext"]', (b) => b.disabled);
        if (!dis) throw Error('locked choice on ' + step + ' should block Next');
        await page.click(step === 'arena' ? '[data-action="fArena"][data-id="0"]' : '[data-action="fWeapon"][data-id="nailer"]');
      }
      steps.push(step);
      if (step !== 'difficulty') await page.click('[data-action="flowNext"]');
    }
    await page.click('[data-action="flowBack"]');
    if ((await page.evaluate(() => nachtschrott.ui.flowStep)) !== 'weapon') throw Error('Back did not go to weapon');
    console.log('ok  Flow ' + steps.join(' → ') + ': no scrolling, locked picks block Next, Back works');
    if (errors.length) throw Error('browser errors: ' + errors.join(' | '));
    console.log('ok  No browser errors');
  } catch (e) {
    failed = true;
    console.error('FAIL', e.message);
  } finally {
    await browser.close();
    process.exit(failed ? 1 : 0);
  }
})();
