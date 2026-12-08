// ===== Sprache (Englisch Standard, Deutsch wählbar) =====
const LANG = { cur: "en" };
function L(en, de) {
  return LANG.cur === "de" ? de : en;
}
function setLang(l) {
  (LANG.cur = l === "de" ? "de" : "en"), (document.documentElement.lang = LANG.cur);
  try {
    I18N.applyAll();
  } catch {}
  try {
    ORIENT.text();
  } catch {}
}
// ===== Kurze, kindgerechte Texte für Helden, Waffen, Arenen, Schwierigkeit =====
const KT = {
  hero: {
    builder: ["Strong builder with a buzzsaw.", "Starker Bauarbeiter mit Kreissäge."],
    hood: ["Quick moth friend with a lantern.", "Flinker Mottenfreund mit Laterne."],
    golem: ["Big rock. Very tough. Loud blaster.", "Großer Fels. Sehr zäh. Lauter Knall."],
    zombie: ["Slimy fellow. Green goo hurts foes.", "Schleimiger Kerl. Grüner Glibber trifft Gegner."],
    bandit: ["Fast fox. Shoots rivets in bursts.", "Flinker Fuchs. Schießt Nieten-Salven."],
    robot: ["Robot. Builds little helper turrets.", "Roboter. Baut kleine Helfer-Türme."],
  },
  weapon: {
    nailer: ["Nail Sweeper", "Nagel­feger", "Shoots lots of nails.", "Schießt viele Nägel."],
    saw: ["Buzzsaw", "Kreis­säge", "Saws spin around you.", "Sägen kreisen um dich."],
    thunder: ["Thunder Blaster", "Donner­büchse", "Big boom up close.", "Großer Knall aus der Nähe."],
    lightning: ["Storm Staff", "Wetter­stab", "Lightning jumps between foes.", "Blitze springen von Gegner zu Gegner."],
    frost: ["Frost Bell", "Frost­glocke", "Makes foes slow and cold.", "Macht Gegner langsam und kalt."],
    poison: ["Slime Squirter", "Schleim­spritze", "Green goo spreads to others.", "Grüner Glibber springt weiter."],
    boomerang: ["Moonerang", "Mond­sichel", "Flies out and comes back.", "Fliegt los und kommt zurück."],
    riveter: ["Rivet Rifle", "Nieten­repetierer", "Fast rivet bursts.", "Schnelle Nieten-Salven."],
    summon: ["Moth Lantern", "Motten­laterne", "Glowing moths help you.", "Leuchtende Motten helfen dir."],
    fork: ["Light Fork", "Licht­gabel", "Zaps a beam of light.", "Schießt einen Lichtstrahl."],
    crank: ["Crank Cannon", "Kurbel­kanone", "Gets faster the longer it shoots.", "Wird schneller, je länger sie schießt."],
    turret: ["Bolt Buddy", "Schrauben­knecht", "A little turret fights for you.", "Ein kleiner Turm kämpft für dich."],
  },
  arena: {
    sonnenhof: ["Scrap Yard", "Schrotthof", "Your first night. Flowers heal you.", "Deine erste Nacht. Blumen heilen dich."],
    gleishof: ["Rail Yard", "Gleishof", "Watch out for red steam!", "Achtung, roter Dampf!"],
    gartenhof: ["Overgrown Yard", "Überwucherter Hof", "Green garden. Flowers heal you.", "Grüner Garten. Blumen heilen dich."],
    montagehalle: ["Assembly Hall", "Montage­halle", "Big hall. Vents hiss!", "Große Halle. Ventile zischen!"],
    giesserei: ["Foundry", "Gießerei", "Hot floor. Stay away from red!", "Heißer Boden. Weg vom Roten!"],
    lokschuppen: ["Engine Shed", "Lok­schuppen", "Round train hall. The Scrap King waits.", "Runde Lokhalle. Der Schrottkönig wartet."],
    hafenkai: ["Harbour", "Hafenkai", "Red fog slows you. Dash through!", "Roter Nebel bremst. Sprinte durch!"],
    kalksteinbruch: ["Stone Quarry", "Steinbruch", "Rocks go boom. Watch the red spots!", "Steine krachen. Achte auf rote Stellen!"],
    leuchtturm: ["Lighthouse Cliff", "Leuchtturm­klippe", "Windy cliff by the sea.", "Windige Klippe am Meer."],
  },
  climb: {
    up: ["Endless Tower", "Endloser Turm", "Climb up forever!", "Klettere immer weiter hoch!"],
    down: ["Endless Mine", "Endlose Mine", "Dig down forever!", "Grabe immer tiefer!"],
  },
  diff: [
    ["Normal", "Normal", "Best for your first nights.", "Am besten für die ersten Nächte."],
    ["Hard", "Schwer", "Foes are stronger.", "Gegner sind stärker."],
    ["Expert", "Experte", "For real pros!", "Für echte Profis!"],
  ],
};
const KN = {
  weapon: (id) => (KT.weapon[id] ? L(KT.weapon[id][0], KT.weapon[id][1]) : j.find((w) => w.id === id)?.name || id),
  weaponDesc: (id) => (KT.weapon[id] ? L(KT.weapon[id][2], KT.weapon[id][3]) : ""),
  arena: (i) => {
    const a = IA[i];
    return KT.arena[a?.id] ? L(KT.arena[a.id][0], KT.arena[a.id][1]) : a?.name || "";
  },
  arenaDesc: (i) => {
    const a = IA[i];
    return KT.arena[a?.id] ? L(KT.arena[a.id][2], KT.arena[a.id][3]) : "";
  },
  climb: (c) => {
    const g = GA[c - 1];
    return g && KT.climb[g.id] ? L(KT.climb[g.id][0], KT.climb[g.id][1]) : g?.name || "";
  },
  climbDesc: (c) => {
    const g = GA[c - 1];
    return g && KT.climb[g.id] ? L(KT.climb[g.id][2], KT.climb[g.id][3]) : "";
  },
  diff: (i) => L(KT.diff[i][0], KT.diff[i][1]),
  diffDesc: (i) => L(KT.diff[i][2], KT.diff[i][3]),
  hero: (i) => J[i].name,
  heroDesc: (i) => (KT.hero[J[i].id] ? L(KT.hero[J[i].id][0], KT.hero[J[i].id][1]) : J[i].desc),
};
// ===== Freischaltungen über Sterne =====
// ★ Welle 5 geschafft · ★★ Welle 10 geschafft · ★★★ Boss in Welle 20 besiegt (pro Arena, String-IDs)
const UNL = {
  wStars: { nailer: 0, saw: 0, thunder: 1, lightning: 2, frost: 4, poison: 6, boomerang: 8, riveter: 10, summon: 12, fork: 15, crank: 18, turret: 21 },
  climbArenas: 3,
  st(s, i) {
    return (s?.stars && s.stars[IA[i]?.id]) | 0;
  },
  total(s) {
    return IA.reduce((a, _, i) => a + this.st(s, i), 0);
  },
  max() {
    return IA.length * 3;
  },
  mapOpen(s, i) {
    return i <= 0 || this.st(s, i) > 0 || this.st(s, i - 1) >= 2;
  },
  three(s) {
    return IA.filter((_, i) => this.st(s, i) >= 3).length;
  },
  climbOpen(s) {
    return this.three(s) >= this.climbArenas;
  },
  weaponNeed(id) {
    return this.wStars[id] ?? 0;
  },
  weaponOpen(s, id) {
    return this.total(s) >= this.weaponNeed(id);
  },
  heroNeed(i) {
    return i <= 0 ? 0 : this.weaponNeed(J[i].weapon);
  },
  heroOpen(s, i) {
    return this.total(s) >= this.heroNeed(i);
  },
  openWeapons(s) {
    return j.filter((w) => this.weaponOpen(s, w.id));
  },
  // alle freigeschalteten Dinge als Schlüssel (für „Neu freigeschaltet“)
  keys(s) {
    const k = [];
    IA.forEach((a, i) => this.mapOpen(s, i) && k.push("m:" + a.id));
    j.forEach((w) => this.weaponOpen(s, w.id) && k.push("w:" + w.id));
    J.forEach((h, i) => this.heroOpen(s, i) && k.push("h:" + h.id));
    this.climbOpen(s) && k.push("c:endless");
    return k;
  },
  label(key) {
    const [t, id] = key.split(":");
    if (t === "m") return KN.arena(IA.findIndex((a) => a.id === id));
    if (t === "w") return KN.weapon(id);
    if (t === "h") return J.find((h) => h.id === id)?.name || id;
    return L("Endless modes", "Endlos-Modi");
  },
  // Spielstand lesen; alte Spielstände ohne Sterne werden einmalig aus Verlauf/Siegen/Bestwelle übernommen
  parse(A, g) {
    g.stars = {};
    const S = A && typeof A.stars == "object" && A.stars && !Array.isArray(A.stars) ? A.stars : null;
    if (S) {
      for (const a of IA) {
        const n = Math.floor(Number(S[a.id]) || 0);
        n > 0 && (g.stars[a.id] = Math.min(3, n));
      }
      return;
    }
    const put = (id, n) => n > 0 && (g.stars[id] = Math.max(g.stars[id] | 0, Math.min(3, n)));
    for (const h of g.history || []) {
      const a = IA.find((x) => x.name === h.map || x.id === h.map);
      a && put(a.id, h.won ? 3 : h.wave > 10 ? 2 : h.wave > 5 ? 1 : 0);
    }
    const anyWin = Object.values(g.difficultyClears || {}).some((v) => v >= 0);
    anyWin && put(IA[0].id, 3);
    const bw = g.bestWave | 0;
    put(IA[0].id, bw > 10 ? 2 : bw > 5 ? 1 : 0);
    g.starsMigrated = !0;
  },
};
// ===== Übersetzung Deutsch → Englisch für die restlichen (alten) Texte im DOM =====
const I18N = {
  dict: null,
  cache: new Map(),
  norm(t) {
    return t.replace(/\d+(?:[.,]\d+)*/g, "#");
  },
  frag: null,
  fragFor(D) {
    // Großgeschriebene Varianten (z. B. „PASSIV · RÜCKSTOSS“) mit abdecken
    for (const k of Object.keys(D)) {
      const u = k.toUpperCase();
      u !== k && !(u in D) && /[a-zäöüß]/.test(k) && (D[u] = String(D[k]).toUpperCase());
    }
    const keys = Object.keys(D).filter((k) => k.length >= 4 && !k.includes("#") && /[A-Za-zÄÖÜäöüß]/.test(k)).sort((a, b) => b.length - a.length);
    const esc = (k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return keys.length ? new RegExp("(?<![\\p{L}])(?:" + keys.map(esc).join("|") + ")(?![\\p{L}])", "gu") : null;
  },
  tr(t) {
    if (!t || !/[A-Za-zÄÖÜäöüß]/.test(t)) return t;
    const de = LANG.cur === "de";
    const D = de ? (typeof I18N_SOFT_DE != "undefined" ? I18N_SOFT_DE : {}) : this.dict || (this.dict = typeof I18N_DE_EN != "undefined" ? I18N_DE_EN : {});
    const ck = LANG.cur + "\u0001" + t,
      hit = this.cache.get(ck);
    if (hit !== void 0) return hit;
    const s = t.trim();
    let r = s ? D[s] : void 0;
    if (r === void 0 && !de) {
      const nums = s.match(/\d+(?:[.,]\d+)*/g);
      if (nums) {
        const tpl = D[this.norm(s)];
        if (tpl !== void 0) {
          let n = 0;
          r = tpl.replace(/#/g, () => (nums[n++] ?? "").replace(",", "."));
        }
      }
    }
    if (r === void 0) {
      // Teilstücke ersetzen (zusammengesetzte Texte wie „Neue Waffe: Nagelfeger · Stufe II“)
      const re = de ? (this.fragDe || (this.fragDe = this.fragFor(D))) : this.frag || (this.frag = this.fragFor(D));
      if (re && /[ÄÖÜäöüßA-Za-z]{4}/.test(s)) {
        const o = s.replace(re, (m) => D[m]);
        o !== s && (r = o);
      }
    }
    let out = t;
    if (r !== void 0) {
      const lead = t.match(/^\s*/)[0],
        trail = t.match(/\s*$/)[0];
      out = lead + r + trail;
    }
    this.cache.size > 4000 && this.cache.clear();
    this.cache.set(ck, out);
    return out;
  },
  fragDe: null,
  node(n) {
    if (n.nodeType === 3) {
      const v = n.nodeValue,
        r = this.tr(v);
      r !== v && (n.nodeValue = r);
      return;
    }
    if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
    for (const a of ["title", "aria-label", "placeholder"]) {
      const v = n.getAttribute?.(a);
      if (v) {
        const r = this.tr(v);
        r !== v && n.setAttribute(a, r);
      }
    }
    for (let c = n.firstChild; c; c = c.nextSibling) this.node(c);
  },
  applyAll() {
    document.body && this.node(document.body);
  },
  obs: null,
  watch() {
    if (this.obs) return;
    this.obs = new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "characterData") this.node(m.target);
        else for (const n of m.addedNodes) this.node(n);
      }
    });
    this.obs.observe(document.body, { subtree: !0, childList: !0, characterData: !0 });
  },
};
// ===== Neue Menü-Oberfläche (ohne Scrollen, Querformat-tauglich) =====
const KX = {
  lock: '<svg class="kx-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v9A1.5 1.5 0 0 1 18.5 22h-13A1.5 1.5 0 0 1 4 20.5v-9A1.5 1.5 0 0 1 5.5 10zm2.5 0h5V7a2.5 2.5 0 0 0-5 0z" fill="currentColor"/></svg>',
  stars(n, max = 3) {
    let s = "";
    for (let i = 0; i < max; i++) s += `<i class="${i < n ? "on" : ""}">${ICO.star}</i>`;
    return `<span class="kx-stars" aria-label="${n} / ${max} ${L("stars", "Sterne")}">${s}</span>`;
  },
  need(n) {
    return `<span class="kx-need">${KX.lock}<b>${n}</b><i>${ICO.star}</i></span>`;
  },
};
Object.assign(wC.prototype, {
  kxBtn(action, label, cls = "", id = "", dis = !1, icon = "") {
    return `<button class="kx-btn ${cls}" data-action="${action}" data-id="${id}" ${dis ? "disabled" : ""}>${icon}<span>${label}</span></button>`;
  },
  kxTop(title, backTo = "back", extra = "") {
    return `<header class="kx-top">${this.kxBtn(backTo, L("Back", "Zurück"), "kx-back", "", !1, `<i class="kx-arrow">${ICO.left}</i>`)}<h2 class="kx-title">${title}</h2>${extra}</header>`;
  },
  // ---------- Hauptmenü ----------
  home() {
    const A = this.g,
      s = A.save.data,
      cp = s.checkpoint,
      nav = [
        ["talents", L("Talents", "Talente"), "talents", s.points ? `<em class="kx-badge">${s.points}</em>` : ""],
        ["collection", L("Gallery", "Sammlung"), "collection", ""],
        ["challenges", L("Goals", "Aufgaben"), "challenges", ""],
        ["stats", L("Stats", "Statistik"), "stats", ""],
        ["settings", L("Settings", "Optionen"), "settings", ""],
      ];
    return `<section class="kx kx-home" id="nm-screen"><div class="kx-home-l"><h1 class="kx-logo">SCRAP BUDDIES</h1><p class="kx-tag">${L("Collect scrap. Survive the night!", "Schrott sammeln. Nacht überstehen!")}</p><div class="kx-play">${cp ? `<button class="kx-btn kx-primary kx-big continue-run" data-action="continueRun" data-id="">${x("play")}<span>${L("Continue", "Weiter")} · ${L("Wave", "Welle")} ${cp.wave}</span></button>` : ""}<button class="kx-btn ${cp ? "" : "kx-primary"} kx-big play" data-action="play" data-id="">${x("play")}<span>${cp ? L("New game", "Neues Spiel") : L("Play", "Spielen")}</span></button></div><nav class="kx-nav">${nav.map(([a, n, ic, b]) => `<button class="kx-tile" data-action="${a}" data-id="">${x(ic)}<span>${n}</span>${b}</button>`).join("")}</nav></div><div class="kx-home-r"><button class="kx-btn kx-lang" data-action="lang" data-id="${LANG.cur === "en" ? "de" : "en"}" aria-label="${L("Sprache: Deutsch", "Language: English")}"><span>${LANG.cur === "en" ? "DE" : "EN"}</span></button><div class="kx-starbox" title="${L("Stars", "Sterne")}"><i>${ICO.star}</i><b>${UNL.total(s)}</b><small>/ ${UNL.max()}</small></div></div><button class="kx-credits" data-action="credits" data-id="">${L("Credits", "Credits")}</button></section>`;
  },
  // ---------- Auswahl in Schritten: Held → Arena → Waffe → Schwierigkeit ----------
  flowSteps: ["hero", "arena", "weapon", "difficulty"],
  flowLabel(s) {
    return { hero: L("Hero", "Held"), arena: L("Arena", "Arena"), weapon: L("Weapon", "Waffe"), difficulty: L("Level", "Stufe") }[s];
  },
  flowValid(step) {
    const A = this.g,
      s = A.save.data;
    if (step === "hero") return UNL.heroOpen(s, A.character);
    if (step === "arena") return A.climb ? UNL.climbOpen(s) : UNL.mapOpen(s, A.map);
    if (step === "weapon") return UNL.weaponOpen(s, A.startWeapon);
    if (step === "difficulty") return A.difficulty <= A.maxDifficulty();
    return !0;
  },
  flow() {
    const A = this.g,
      s = A.save.data,
      st = this.flowStep || "hero",
      si = this.flowSteps.indexOf(st),
      steps = `<ol class="kx-steps">${this.flowSteps.map((k, i) => `<li><button class="kx-step ${i === si ? "on" : i < si ? "done" : ""}" data-action="flowGo" data-id="${k}" ${i > si ? "disabled" : ""}><b>${i + 1}</b><span>${this.flowLabel(k)}</span></button></li>`).join("")}</ol>`;
    let body = "";
    if (st === "hero") body = this.flowHero(A, s);
    else if (st === "arena") body = this.flowArena(A, s);
    else if (st === "weapon") body = this.flowWeapon(A, s);
    else body = this.flowDiff(A, s);
    const ok = this.flowValid(st),
      last = st === "difficulty",
      next = last
        ? `<button class="kx-btn kx-primary kx-next" data-action="start" data-id="" ${ok ? "" : "disabled"}>${x("play")}<span>${L("Start!", "Los geht's!")}</span></button>`
        : `<button class="kx-btn kx-primary kx-next" data-action="flowNext" data-id="" ${ok ? "" : "disabled"}><span>${L("Next", "Weiter")}</span><i class="kx-arrow">${ICO.right}</i></button>`,
      pick = `<div class="kx-pick"><img src="${d.thumb("hero" + A.character)}" alt=""><span>${si >= 1 ? (A.climb ? KN.climb(A.climb) : KN.arena(A.map)) : J[A.character].name}</span>${si >= 2 ? x(A.startWeapon) : ""}</div>`;
    return `<section class="kx kx-flow kx-flow-${st}"><header class="kx-top">${this.kxBtn("flowBack", L("Back", "Zurück"), "kx-back", "", !1, `<i class="kx-arrow">${ICO.left}</i>`)}${steps}<span class="kx-starbox kx-mini"><i>${ICO.star}</i><b>${UNL.total(s)}</b></span></header><div class="kx-main">${body}</div><footer class="kx-bot">${pick}${st === "hero" ? `<button class="kx-btn kx-talent" data-action="talents" data-id="">${x("talents")}<span>${L("Talents", "Talente")}</span>${s.points ? `<em class="kx-badge">${s.points}</em>` : ""}</button>` : ""}${next}</footer></section>`;
  },
  kxDetail(img, name, sub, desc, lockTxt = "", extra = "") {
    return `<aside class="kx-detail ${lockTxt ? "locked" : ""}"><div class="kx-dimg">${img}</div><div class="kx-dtxt"><small>${sub}</small><h3>${name}</h3><p>${desc}</p>${extra}${lockTxt ? `<p class="kx-locktxt">${KX.lock}<span>${lockTxt}</span></p>` : ""}</div></aside>`;
  },
  flowHero(A, s) {
    const i = A.character,
      h = J[i],
      open = UNL.heroOpen(s, i),
      grid = `<div class="kx-grid kx-g3">${J.map((o, k) => {
        const op = UNL.heroOpen(s, k);
        return `<button class="kx-card ${k === i ? "sel" : ""} ${op ? "" : "lk"}" data-action="fHero" data-id="${k}" aria-pressed="${k === i}"><img src="${d.thumb("hero" + k)}" alt=""><b>${o.name}</b>${op ? "" : KX.need(UNL.heroNeed(k))}</button>`;
      }).join("")}</div>`;
    return (
      grid +
      this.kxDetail(
        `<img src="${d.thumb("hero" + i)}" alt="">`,
        h.name,
        L("Hero", "Held"),
        KN.heroDesc(i),
        open ? "" : L(`Collect ${UNL.heroNeed(i)} stars to unlock.`, `Sammle ${UNL.heroNeed(i)} Sterne zum Freischalten.`),
        `<p class="kx-chip">${Fg(i)}<span>${L("Power", "Kraft")}: ${CA[i].name}</span></p><p class="kx-chip">${x(h.weapon)}<span>${KN.weapon(h.weapon)}</span></p>`,
      )
    );
  },
  flowArena(A, s) {
    const cards = IA.map((a, k) => {
        const op = UNL.mapOpen(s, k),
          sel = !A.climb && A.map === k;
        return `<button class="kx-card kx-arena ${sel ? "sel" : ""} ${op ? "" : "lk"}" data-action="fArena" data-id="${k}" aria-pressed="${sel}" style="--bg:url('${this.arenaThumb(k)}')"><b>${KN.arena(k)}</b>${op ? KX.stars(UNL.st(s, k)) : `<span class="kx-need">${KX.lock}</span>`}</button>`;
      }),
      co = UNL.climbOpen(s);
    GA.forEach((c, k) => {
      const sel = A.climb === k + 1;
      cards.push(`<button class="kx-card kx-arena kx-climb ${sel ? "sel" : ""} ${co ? "" : "lk"}" data-action="fArena" data-id="c${k + 1}" aria-pressed="${sel}" style="--bg:url('${Bg[c.floor]}')"><b>${c.dir < 0 ? ICO.up : ICO.down} ${KN.climb(k + 1)}</b>${co ? '<span class="kx-inf">∞</span>' : `<span class="kx-need">${KX.lock}</span>`}</button>`);
    });
    let det;
    if (A.climb) {
      det = this.kxDetail(
        `<img src="${Bg[GA[A.climb - 1].floor]}" alt="">`,
        KN.climb(A.climb),
        L("Endless", "Endlos"),
        KN.climbDesc(A.climb),
        co ? "" : L(`Get 3 stars in ${UNL.climbArenas} arenas.`, `Hol 3 Sterne in ${UNL.climbArenas} Arenen.`),
      );
    } else {
      const k = A.map,
        op = UNL.mapOpen(s, k);
      det = this.kxDetail(
        `<img src="${this.arenaThumb(k)}" alt="">`,
        KN.arena(k),
        `${L("Arena", "Arena")} ${k + 1}`,
        KN.arenaDesc(k),
        op ? "" : L(`Get 2 stars in ${KN.arena(k - 1)}.`, `Hol 2 Sterne in ${KN.arena(k - 1)}.`),
        `<div class="kx-goals"><span>${KX.stars(1, 1)} ${L("Wave", "Welle")} 5</span><span>${KX.stars(2, 2)} ${L("Wave", "Welle")} 10</span><span>${KX.stars(3, 3)} ${L("Boss", "Boss")}</span></div>`,
      );
    }
    return `<div class="kx-grid kx-g4">${cards.join("")}</div>` + det;
  },
  flowWeapon(A, s) {
    const w = A.startWeapon,
      op = UNL.weaponOpen(s, w);
    return (
      `<div class="kx-grid kx-g4">${j
        .slice()
        .sort((a, b) => UNL.weaponNeed(a.id) - UNL.weaponNeed(b.id))
        .map((o) => {
          const ok = UNL.weaponOpen(s, o.id);
          return `<button class="kx-card kx-wpn ${o.id === w ? "sel" : ""} ${ok ? "" : "lk"}" data-action="fWeapon" data-id="${o.id}" aria-pressed="${o.id === w}">${x(o.id)}<b>${KN.weapon(o.id)}</b>${ok ? "" : KX.need(UNL.weaponNeed(o.id))}</button>`;
        })
        .join("")}</div>` +
      this.kxDetail(x(w), KN.weapon(w), L("Weapon", "Waffe"), KN.weaponDesc(w), op ? "" : L(`Collect ${UNL.weaponNeed(w)} stars to unlock.`, `Sammle ${UNL.weaponNeed(w)} Sterne zum Freischalten.`))
    );
  },
  flowDiff(A, s) {
    const md = A.maxDifficulty(),
      ic = ["challenges", "damage", "boss"];
    return `<div class="kx-grid kx-g3 kx-diffs">${gA
      .map((o, i) => {
        const ok = i <= md;
        return `<button class="kx-card kx-diff ${A.difficulty === i ? "sel" : ""} ${ok ? "" : "lk"}" data-action="fDiff" data-id="${i}" aria-pressed="${A.difficulty === i}" style="--dc:${o.color}">${x(ic[i])}<b>${KN.diff(i)}</b><small>${KN.diffDesc(i)}</small>${ok ? "" : `<span class="kx-need">${KX.lock}</span><small class="kx-why">${L(`Win on ${KN.diff(i - 1)} with ${J[A.character].name}.`, `Gewinne auf ${KN.diff(i - 1)} mit ${J[A.character].name}.`)}</small>`}</button>`;
      })
      .join("")}</div>`;
  },
  flowOpen() {
    const A = this.g,
      s = A.save.data;
    // Erster Start: direkt los mit Bodo, Schrotthof, Nagelfeger, Normal
    if (!s.history.length && !UNL.total(s) && !s.checkpoint) {
      (A.character = 0), (A.map = 0), (A.climb = 0), (A.startWeapon = "nailer"), (A.difficulty = 0);
      arkLoad(0).then(() => arkActivate(0, A));
      return this.action("start", "", null);
    }
    UNL.heroOpen(s, A.character) || (A.character = 0);
    A.climb ? UNL.climbOpen(s) || (A.climb = 0) : UNL.mapOpen(s, A.map) || (A.map = 0);
    UNL.weaponOpen(s, A.startWeapon) || (A.startWeapon = UNL.weaponOpen(s, J[A.character].weapon) ? J[A.character].weapon : "nailer");
    (this.flowStep = "hero"), (this.screen = "flow"), this.render();
  },
  flowBack() {
    const i = this.flowSteps.indexOf(this.flowStep);
    i > 0 ? ((this.flowStep = this.flowSteps[i - 1]), this.render()) : ((this.screen = "home"), (this.g.phase = "menu"), this.render());
  },
  // ---------- Einstellungen: Seiten statt Scrollen ----------
  settings() {
    // t26u: Einstellungen als klare Karten-Zeilen (Name + kurzer Hinweis links, großer Regler rechts)
    const A = this.g.save.data.settings,
      tab = this.setTab || "general",
      pct = (k) => Math.round(Number(A[k]) * 100),
      lab = (l, h) => `<span class="kx-sl"><b>${l}</b>${h ? `<small>${h}</small>` : ""}</span>`,
      slider = (k, l, h, o = 0, i = 100) => `<label class="kx-row kx-srow kx-rng">${lab(l, h)}<span class="kx-ctl"><input data-setting="${k}" type="range" min="${o}" max="${i}" step="5" value="${pct(k)}" style="--p:${(((pct(k) - o) / (i - o)) * 100).toFixed(1)}%" aria-label="${l}"><output>${pct(k)} %</output></span></label>`,
      toggle = (k, l, h) => `<label class="kx-row kx-srow kx-tog kx-${k === "mouseMove" ? "mouse" : "t"}">${lab(l, h)}<span class="kx-ctl"><input data-setting="${k}" type="checkbox" role="switch" ${A[k] ? "checked" : ""} aria-label="${l}"><i class="kx-sw" aria-hidden="true"><em>${L("On", "An")}</em><em>${L("Off", "Aus")}</em></i></span></label>`,
      seg = (act, l, h, opts, cur) => `<div class="kx-row kx-srow kx-seg">${lab(l, h)}<span class="kx-ctl"><span class="kx-segs" role="group" aria-label="${l}">${opts.map(([v, t]) => `<button class="kx-sg ${String(cur) === String(v) ? "sel" : ""}" data-action="${act}" data-id="${v}" aria-pressed="${String(cur) === String(v)}">${t}</button>`).join("")}</span></span></div>`,
      act = (l, h, btns) => `<div class="kx-row kx-srow kx-act">${lab(l, h)}<span class="kx-ctl">${btns}</span></div>`,
      tabs = [
        ["general", L("General", "Allgemein"), "settings"],
        ["sound", L("Sound", "Klang"), "sound"],
        ["picture", L("Picture", "Bild"), "map"],
        ["effects", L("Effects", "Effekte"), "ability"],
        ["save", L("Save", "Speicher"), "check"],
      ];
    let body = "";
    if (tab === "general")
      body =
        seg("lang", L("Language", "Sprache"), "", [["en", "English"], ["de", "Deutsch"]], LANG.cur) +
        toggle("mouseMove", L("Walk with the mouse", "Mit der Maus laufen"), L("Hold the left button: you walk to the pointer", "Linke Taste halten: du läufst zum Zeiger")) +
        toggle("manual", L("Aim by hand", "Selbst zielen"), L("Shoot where the pointer is", "Schießen, wohin der Zeiger zeigt")) +
        toggle("numbers", L("Damage numbers", "Schadenszahlen"), L("Numbers above foes", "Zahlen über den Gegnern")) +
        toggle("dangerContrast", L("Clear danger marks", "Gefahr deutlich zeigen"), L("Red areas stand out more", "Rote Flächen fallen mehr auf")) +
        act(L("How to play", "So geht's"), "", this.kxBtn("tutorial", L("Show", "Zeigen"), "kx-s"));
    else if (tab === "sound")
      body =
        slider("master", L("Volume", "Lautstärke"), L("Everything together", "Alles zusammen")) +
        slider("sfx", L("Effects", "Effekte"), L("Hits, scrap and bangs", "Treffer, Schrott und Knall")) +
        slider("music", L("Music", "Musik"), "") +
        slider("uiVolume", L("Menu sounds", "Menütöne"), L("Clicks in menus", "Klicks in Menüs")) +
        toggle("muteUnfocused", L("Mute in background", "Im Hintergrund stumm"), L("Quiet when you switch away", "Leise, wenn du wegschaltest"));
    else if (tab === "picture")
      body =
        seg("quality", L("Quality", "Qualität"), L("Fast helps slow computers", "Schnell hilft langsamen Geräten"), [["auto", "Auto"], ["high", L("High", "Hoch")], ["low", L("Fast", "Schnell")]], A.quality) +
        slider("cameraZoom", L("Zoom", "Zoom"), L("How close the camera is", "Wie nah die Kamera ist"), 60, 120) +
        seg("uiScale", L("Size", "Größe"), L("Buttons and text", "Knöpfe und Schrift"), [["auto", "Auto"], [0.9, "90 %"], [1, "100 %"], [1.25, "125 %"]], A.uiScale) +
        seg("overscan", L("TV edge", "TV-Rand"), L("If the TV cuts off the edge", "Falls der Fernseher den Rand abschneidet"), [[0, L("Off", "Aus")], [0.04, "4 %"], [0.08, "8 %"]], A.overscan || 0);
    else if (tab === "effects")
      body =
        slider("shake", L("Screen shake", "Wackeln"), L("Picture shakes on big hits", "Bild wackelt bei großen Treffern")) +
        slider("flashes", L("Flashes", "Blitze"), L("Bright flashes", "Helles Aufblitzen")) +
        slider("particles", L("Sparkles", "Funken"), L("Sparks and dust", "Funken und Staub")) +
        toggle("reducedMotion", L("Less motion", "Weniger Bewegung"), L("Calmer menus and effects", "Ruhigere Menüs und Effekte"));
    else
      body =
        `<p class="kx-note kx-savenote">${x("check")}<span>${L("Your progress saves by itself.", "Dein Fortschritt wird von allein gespeichert.")}</span></p>` +
        act(L("Back up progress", "Fortschritt sichern"), L("Saves a file on this device", "Speichert eine Datei auf dem Gerät"), this.kxBtn("exportSave", L("Export", "Exportieren"), "kx-s")) +
        act(L("Load progress", "Fortschritt laden"), this.returnScreen !== "home" ? L("Only in the main menu", "Nur im Hauptmenü") : L("From a saved file", "Aus einer gesicherten Datei"), this.kxBtn("importSave", L("Import", "Importieren"), "kx-s", "", this.returnScreen !== "home")) +
        (this.importError ? `<p class="kx-note kx-warn" role="alert">${L("That file did not work. Nothing changed.", "Die Datei ging nicht. Nichts wurde geändert.")}</p>` : "") +
        (this.importCandidate ? `<div class="kx-row kx-srow kx-act kx-ask" role="alert">${lab(L("Replace your progress?", "Fortschritt ersetzen?"), "")}<span class="kx-ctl">${this.kxBtn("confirmImport", L("Yes", "Ja"), "kx-s kx-danger")}${this.kxBtn("cancelImport", L("No", "Nein"), "kx-s")}</span></div>` : "");
    const cur = tabs.find((t) => t[0] === tab) || tabs[0];
    return `<section class="kx kx-settings">${this.kxTop(L("Settings", "Optionen"))}<div class="kx-main kx-split"><nav class="kx-tabs">${tabs.map(([k, n, ic]) => `<button class="kx-tab ${k === tab ? "sel" : ""}" data-action="setTab" data-id="${k}">${x(ic)}<span>${n}</span></button>`).join("")}</nav><div class="kx-panel kx-set kx-set-${cur[0]}"><header class="kx-sethead">${x(cur[2])}<h3>${cur[1]}</h3></header><div class="kx-slist">${body}</div></div></div></section>`;
  },
  // ---------- Galerie mit Seiten (Sammlung) ----------
  kxPager(page, pages) {
    return pages > 1
      ? `<div class="kx-pager">${this.kxBtn("kxPage", "", "kx-s kx-pg", "-1", page <= 0, `<i class="kx-arrow">${ICO.left}</i>`)}<span>${page + 1} / ${pages}</span>${this.kxBtn("kxPage", "", "kx-s kx-pg", "1", page >= pages - 1, `<i class="kx-arrow">${ICO.right}</i>`)}</div>`
      : "";
  },
  collection() {
    const A = this.g,
      s = A.save.data,
      tab = ["heroes", "weapons", "items", "enemies"].includes(this.tab) ? this.tab : "weapons",
      seen = new Set(s.seen),
      list =
        tab === "heroes"
          ? J.map((h, i) => ({ id: "h" + i, img: `<img src="${d.thumb("hero" + i)}" alt="">`, name: h.name, desc: KN.heroDesc(i), lock: !UNL.heroOpen(s, i) && UNL.heroNeed(i) }))
          : tab === "weapons"
            ? j.slice().sort((a, b) => UNL.weaponNeed(a.id) - UNL.weaponNeed(b.id)).map((w) => ({ id: w.id, img: x(w.id), name: KN.weapon(w.id), desc: KN.weaponDesc(w.id), lock: !UNL.weaponOpen(s, w.id) && UNL.weaponNeed(w.id) }))
            : tab === "items"
              ? _.map((o) => ({ id: o.id, img: x(o.id), name: o.name, desc: o.desc || "", lock: 0, unseen: !seen.has(o.id) }))
              : z.map((o, i) => ({ id: "e" + i, img: `<img src="${d.thumb("mob" + i)}" alt="">`, name: o.name, desc: `${L("Health", "Leben")} ${o.hp} · ${L("Speed", "Tempo")} ${o.speed}`, lock: 0 })),
      per = 8,
      pages = Math.max(1, Math.ceil(list.length / per)),
      page = Math.min(pages - 1, Math.max(0, this.kxPg | 0)),
      cur = list.find((o) => o.id === this.colSel) || list[page * per],
      tabs = [
        ["heroes", L("Heroes", "Helden"), "characters"],
        ["weapons", L("Weapons", "Waffen"), "damage"],
        ["items", L("Items", "Dinge"), "shop"],
        ["enemies", L("Foes", "Gegner"), "boss"],
      ];
    return `<section class="kx kx-col">${this.kxTop(L("Collection", "Sammlung"))}<div class="kx-main kx-split"><nav class="kx-tabs">${tabs.map(([k, n, ic]) => `<button class="kx-tab ${k === tab ? "sel" : ""}" data-action="tab" data-id="${k}">${x(ic)}<span>${n}</span></button>`).join("")}</nav><div class="kx-panel kx-gal"><div class="kx-grid kx-g4 kx-small">${list
      .slice(page * per, page * per + per)
      .map((o) => `<button class="kx-card ${o === cur ? "sel" : ""} ${o.lock ? "lk" : ""}" data-action="colSel" data-id="${o.id}">${o.img}<b>${o.name}</b>${o.lock ? KX.need(o.lock) : ""}</button>`)
      .join("")}</div>${this.kxPager(page, pages)}</div>${cur ? this.kxDetail(cur.img, cur.name, tabs.find((t) => t[0] === tab)[1], cur.desc, cur.lock ? L(`Collect ${cur.lock} stars to unlock.`, `Sammle ${cur.lock} Sterne zum Freischalten.`) : "") : ""}</div></section>`;
  },
  challenges() {
    const s = this.g.save.data,
      A = [
        ["hundred", L("Beat 100 foes in one game.", "Besiege 100 Gegner in einem Spiel."), "boss"],
        ["six", L("Finish with 6 weapons.", "Beende ein Spiel mit 6 Waffen."), "damage"],
        ["risk", L("Pick all 3 risk deals in one game.", "Nimm alle 3 Mutproben in einem Spiel."), "ability"],
        ["crown", L("Beat a boss on wave 20.", "Besiege einen Boss in Welle 20."), "challenges"],
      ];
    return `<section class="kx kx-chal">${this.kxTop(L("Goals", "Aufgaben"))}<div class="kx-main kx-grid kx-g2">${A.map(([id, t, ic]) => {
      const ok = s.challenges.includes(id);
      return `<article class="kx-card kx-goal ${ok ? "sel" : ""}">${x(ok ? "check" : ic)}<b>${t}</b><small>${ok ? L("Done!", "Geschafft!") : L("Reward: 2 talent points", "Belohnung: 2 Talentpunkte")}</small></article>`;
    }).join("")}</div></section>`;
  },
  stats() {
    const s = this.g.save.data,
      per = 4,
      pages = Math.max(1, Math.ceil(s.history.length / per)),
      page = Math.min(pages - 1, Math.max(0, this.kxPg | 0)),
      rows = s.history.slice(page * per, page * per + per);
    return `<section class="kx kx-stats">${this.kxTop(L("Stats", "Statistik"))}<div class="kx-main kx-col2"><div class="kx-nums"><div>${x("challenges")}<b>${UNL.total(s)}</b><span>${ICO.star}</span></div><div>${x("wave")}<b>${s.bestWave}</b><span>${L("Best wave", "Beste Welle")}</span></div><div>${x("boss")}<b>${s.kills}</b><span>${L("Foes beaten", "Gegner besiegt")}</span></div><div>${x("play")}<b>${s.history.length}</b><span>${L("Games", "Spiele")}</span></div></div><div class="kx-panel kx-hist">${rows.length ? rows.map((h) => `<div class="kx-hrow"><span>${h.character}</span><span>${h.won ? ICO.star.repeat(3) + " " + L("Won!", "Gewonnen!") : L("Wave", "Welle") + " " + h.wave}</span><span>${h.kills} ${x("boss")}</span></div>`).join("") : `<p class="kx-note">${L("Play your first night!", "Spiel deine erste Nacht!")}</p>`}${this.kxPager(page, pages)}</div></div></section>`;
  },
  credits() {
    const lic = JSON.parse(document.getElementById("font-licenses")?.textContent || "{}"),
      esc = (t) => t.replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
      pages = [
        L(
          "Scrap Buddies – a game about scrap heroes on the night shift. Code, procedural graphics and music: MIT licence. Heroes, foes and weapons come from the project's own sprite sheets. No assets from other games.",
          "Scrap Buddies – ein Spiel über Schrott-Helden in der Nachtschicht. Code, prozedurale Grafik und Musik: MIT-Lizenz. Helden, Gegner und Waffen stammen aus den eigenen Sprite-Sheets des Projekts. Keine Assets aus anderen Spielen.",
        ),
        L(
          "Sounds: CC0 recordings by Kenney (kenney.nl), The Free Firearm Sound Library, Still North Media, StarNinjas, artisticdude, Ogrebane, rubberduck, yd, JaggedStone, SketchMan3, MouseBYTE and BMacZero (OpenGameArt.org). Textures: CC0 by ambientCG (Lennart Demes).",
          "Geräusche: CC0-Aufnahmen von Kenney (kenney.nl), The Free Firearm Sound Library, Still North Media, StarNinjas, artisticdude, Ogrebane, rubberduck, yd, JaggedStone, SketchMan3, MouseBYTE und BMacZero (OpenGameArt.org). Texturen: CC0 von ambientCG (Lennart Demes).",
        ),
        L(
          "Effects based on pixelfx by Patch (MIT; parts after Hugo Duprez' Sprite Fusion VFX, MIT). Licence: licenses/pixelfx-LICENSE.txt. Fonts: Sora, Figtree, Barlow Condensed (SIL Open Font License).",
          "Effekte nach pixelfx von Patch (MIT; Teile nach Hugo Duprez’ Sprite Fusion VFX, MIT). Lizenz: licenses/pixelfx-LICENSE.txt. Schriften: Sora, Figtree, Barlow Condensed (SIL Open Font License).",
        ),
      ];
    for (const [k, v] of Object.entries(lic)) {
      const t = String(v);
      for (let i = 0; i < t.length; i += 900) pages.push(`<b>${esc(k)}</b> (${Math.floor(i / 900) + 1})<br>` + esc(t.slice(i, i + 900)).replace(/\n/g, " "));
    }
    const page = Math.min(pages.length - 1, Math.max(0, this.kxPg | 0));
    return `<section class="kx kx-credits-s">${this.kxTop(L("Credits & licences", "Credits & Lizenzen"))}<div class="kx-main kx-panel kx-text"><p class="${page > 2 ? "kx-lic" : ""}">${pages[page]}</p>${this.kxPager(page, pages.length)}</div></section>`;
  },
  // ---------- Pause & Ende ----------
  pause() {
    return `<div class="modal-wrap pause-wrap kx-modal"><div class="modal kx-box pause-modal"><h2>${L("Paused", "Pause")}</h2><p class="kx-sub">${L("Wave", "Welle")} ${this.g.wave} · ${L("Level", "Stufe")} ${this.g.level}</p><div class="kx-col1">${this.kxBtn("resume", L("Keep playing", "Weiterspielen"), "kx-primary kx-big", "", !1, x("play"))}<div class="kx-row2">${this.kxBtn("settings", L("Settings", "Optionen"), "", "", !1, x("settings"))}${this.kxBtn("tutorial", L("How to play", "So geht's"), "", "", !1, x("collection"))}</div>${this.kxBtn("abandon", L("End game", "Spiel beenden"), "kx-danger")}</div></div></div>`;
  },
  end() {
    const A = this.g,
      won = this.screen === "victory",
      s = A.save.data,
      st = A.climb ? 0 : UNL.st(s, A.map),
      got = A.runStars | 0,
      fresh = (A.newUnlocks || []).map((k) => UNL.label(k));
    return `<div class="modal-wrap end-wrap kx-modal"><div class="modal kx-box end-modal ${won ? "end-won" : "end-lost"}"><h2>${won ? L("You won!", "Gewonnen!") : L("Good try!", "Gut gekämpft!")}</h2>${A.climb ? `<p class="kx-sub">${KN.climb(A.climb)}</p>` : `<p class="kx-sub">${KN.arena(A.map)} ${KX.stars(st)}</p>`}${got ? `<p class="kx-new">${ICO.star} ${L("New star!", "Neuer Stern!")}</p>` : ""}${fresh.length ? `<p class="kx-new">${KX.lock}<span>${L("Unlocked", "Freigeschaltet")}: ${fresh.join(", ")}</span></p>` : ""}<div class="kx-nums kx-n4"><div>${x("wave")}<b>${A.wave}</b><span>${L("Wave", "Welle")}</span></div><div>${x("boss")}<b>${A.kills}</b><span>${L("Foes", "Gegner")}</span></div><div>${x("time")}<b>${Math.floor(A.runTime / 60)}:${String(Math.floor(A.runTime % 60)).padStart(2, "0")}</b><span>${L("Time", "Zeit")}</span></div><div>${x("talents")}<b>+${A.testRun ? 0 : 2 + Math.floor(A.wave / 4) + (won ? 5 : 0)}</b><span>${L("Points", "Punkte")}</span></div></div><div class="kx-row2">${this.kxBtn("restart", L("Play again", "Nochmal"), "kx-primary", "", !1, x("play"))}${won ? this.kxBtn("endless", L("Keep going", "Weiter endlos"), "", "", !1, x("endless")) : ""}${this.kxBtn("talents", L("Talents", "Talente"), "", "", !1, x("talents"))}${this.kxBtn("home", L("Menu", "Menü"), "", "", !1, x("back"))}</div></div></div>`;
  },
  // ---------- Bild-Anleitung (Tutorial) ----------
  tutorial() {
    const m = this.g.mobile,
      it = [
        ["speed", m ? L("Drag left side to walk", "Links ziehen zum Laufen") : L("WASD or hold mouse: walk", "WASD oder Maus halten: laufen")],
        ["damage", L("You attack by yourself", "Du greifst von allein an")],
        ["xp", L("Collect gems & scrap", "Sammle Steine & Schrott")],
        ["dash", m ? L("Tap: dash & power", "Tippen: Sprint & Kraft") : L("Space: dash · E: power", "Leertaste: Sprint · E: Kraft")],
        ["boss", L("Red = danger! Move away", "Rot = Gefahr! Weg da")],
      ];
    return `<div class="modal-wrap kx-modal kx-tut"><div class="modal kx-box"><h2>${L("How to play", "So geht's")}</h2><div class="kx-tutgrid">${it.map(([ic, t]) => `<div>${x(ic)}<span>${t}</span></div>`).join("")}</div>${this.kxBtn("tutDone", L("OK, let's go!", "OK, los!"), "kx-primary kx-big", "", !1, x("check"))}</div></div>`;
  },
});
// Aktionen der neuen Oberfläche (vor den alten Aktionen)
{
  const baseAction = wC.prototype.action,
    baseBack = wC.prototype.back;
  wC.prototype.action = function (A, g, B) {
    const E = this.g,
      s = E.save.data;
    switch (A) {
      case "play":
      case "characters":
        this.returnScreen = "home";
        return this.flowOpen();
      case "flowGo":
        (this.flowStep = g), this.render();
        return;
      case "flowNext": {
        const i = this.flowSteps.indexOf(this.flowStep);
        this.flowValid(this.flowStep) && i < this.flowSteps.length - 1 && ((this.flowStep = this.flowSteps[i + 1]), this.render());
        return;
      }
      case "flowBack":
        return this.flowBack();
      case "fHero":
        (E.character = Number(g)),
          UNL.weaponOpen(s, J[E.character].weapon) && (E.startWeapon = J[E.character].weapon),
          (E.difficulty = Math.min(E.difficulty, E.maxDifficulty())),
          (this.difficultyInfo = E.difficulty),
          this.render();
        return;
      case "fArena":
        if (String(g).startsWith("c")) (E.climb = Number(String(g).slice(1)) === 2 ? 2 : 1), this.render();
        else
          (E.map = Number(g)),
            (E.climb = 0),
            arkLoad(E.map).then(() => {
              E.map === Number(g) && E.phase !== "combat" && arkActivate(E.map, E);
            }),
            this.render();
        return;
      case "fWeapon":
        (E.startWeapon = g), this.render();
        return;
      case "fDiff":
        (this.difficultyInfo = Number(g)), E.selectDifficulty(Number(g)), this.render();
        return;
      case "start":
      case "restart":
        if (this.screen === "flow" && !this.flowSteps.every((k) => this.flowValid(k))) return;
        baseAction.call(this, A, g, B);
        // Bild-Anleitung beim ersten Kampf
        !s.tutorialSeen && E.phase === "combat" && ((E.previous = "combat"), E.setPhase("pause"), (this.tutFrom = "combat"), (this.screen = "tutorial"), this.render());
        return;
      case "lang":
        (s.settings.lang = g === "de" ? "de" : "en"), E.save.write(), setLang(s.settings.lang), this.render();
        return;
      case "setTab":
        (this.setTab = g), this.render();
        return;
      case "tab":
        (this.tab = g), (this.kxPg = 0), (this.colSel = void 0), this.render();
        return;
      case "colSel":
        (this.colSel = g), this.render();
        return;
      case "kxPage":
        (this.kxPg = (this.kxPg | 0) + Number(g)), this.render();
        return;
      case "credits":
      case "stats":
      case "challenges":
      case "collection":
        (this.kxPg = 0), (this.colSel = void 0);
        break;
      case "settings":
        this.setTab = "general";
        break;
      case "talents":
        this.talentsFrom = this.screen === "flow" ? "flow" : "home";
        break;
      case "tutorial":
        (this.tutFrom = this.screen), (this.screen = "tutorial"), this.render();
        return;
      case "help":
        (this.tutFrom = "pause"), (this.screen = "tutorial"), this.render();
        return;
      case "tutDone": {
        (s.tutorialSeen = !0), E.save.write();
        const f = this.tutFrom || "combat";
        this.tutFrom = "";
        f === "combat" ? (E.phase === "pause" ? E.setPhase("combat") : ((this.screen = "combat"), this.render())) : ((this.screen = f), this.render());
        return;
      }
      case "dismissGuide":
        (s.tutorialSeen = !0), E.save.write(), this.render();
        return;
    }
    return baseAction.call(this, A, g, B);
  };
  wC.prototype.back = function () {
    if (this.screen === "flow") return this.flowBack();
    if (this.screen === "tutorial") return this.action("tutDone", "", null);
    if (this.screen === "talents" && this.talentsFrom === "flow" && !document.activeElement?.closest(".tb-detail")) {
      (this.talentsFrom = ""), (this.screen = "flow"), this.render();
      return;
    }
    if (["collection", "challenges", "stats", "credits"].includes(this.screen) && this.returnScreen !== "pause") {
      (this.screen = "home"), (this.g.phase = "menu"), this.render();
      return;
    }
    if (this.screen === "collection" && this.returnScreen === "pause") {
      (this.screen = "pause"), this.render();
      return;
    }
    return baseBack.call(this);
  };
}

// ===== Nur Querformat: im Hochformat deckt ein Hinweis alles ab, das Spiel pausiert =====
const ORIENT = {
  blocked: !1,
  el: null,
  isPortrait() {
    return innerHeight > innerWidth;
  },
  text() {
    const e = this.el;
    if (!e) return;
    e.querySelector("b").textContent = L("Turn your phone sideways!", "Dreh dein Handy quer!");
    e.querySelector("span").textContent = L("Scrap Buddies is played in landscape.", "Scrap Buddies spielst du im Querformat.");
    e.setAttribute("aria-label", L("Turn your phone sideways", "Dreh dein Handy quer"));
  },
  build() {
    if (this.el || !document.body) return;
    const e = document.createElement("div");
    e.id = "rotate-hint";
    e.setAttribute("role", "alert");
    e.hidden = !0;
    e.innerHTML =
      '<div class="rot-card"><div class="rot-dev" aria-hidden="true"><i class="rot-scr"></i></div><svg class="rot-arrow" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 38c4 12 18 19 31 15 6-2 10-6 13-11" fill="none" stroke="#1a1208" stroke-width="9" stroke-linecap="round"/><path d="M10 38c4 12 18 19 31 15 6-2 10-6 13-11" fill="none" stroke="#efe6d2" stroke-width="5" stroke-linecap="round"/><path d="M57 31l-1 15-13-6z" fill="#e8852a" stroke="#1a1208" stroke-width="2.5" stroke-linejoin="round"/></svg><b></b><span></span></div>';
    document.body.append(e);
    this.el = e;
    this.text();
    for (const t of ["pointerdown", "pointerup", "touchstart", "touchmove", "mousedown", "click", "wheel", "contextmenu"]) e.addEventListener(t, (ev) => (ev.stopPropagation(), ev.cancelable && ev.preventDefault()), { passive: !1 });
  },
  apply() {
    this.build();
    const on = this.isPortrait();
    if (on === this.blocked) return;
    this.blocked = on;
    if (!this.el) return;
    this.el.hidden = !on;
    document.body.classList.toggle("rot-block", on);
    for (const id of ["ui", "game"]) {
      const n = document.getElementById(id);
      n && (on ? n.setAttribute("inert", "") : n.removeAttribute("inert"));
    }
    if (on) {
      // Kampf anhalten, Tasten und Berührungen zurücksetzen
      try {
        const g = globalThis.nachtschrott?.game;
        g && g.phase === "combat" && g.pause();
      } catch {}
      document.activeElement?.blur?.();
    }
  },
  init() {
    const f = () => this.apply();
    addEventListener("resize", f);
    addEventListener("orientationchange", f);
    // Tasten im Hochformat ignorieren (vor allen anderen Zuhörern)
    for (const t of ["keydown", "keyup"]) addEventListener(t, (e) => this.blocked && (e.stopImmediatePropagation(), e.preventDefault()), !0);
    // Sperre nur versuchen, wenn der Browser sie ohne Vollbild erlaubt – der Hinweis genügt sonst
    addEventListener("pointerdown", () => {
      try {
        screen.orientation?.lock?.("landscape")?.catch(() => {});
      } catch {}
    }, { once: !0 });
    this.apply();
  },
};
ORIENT.init();
