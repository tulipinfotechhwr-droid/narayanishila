/* Kundli milan: the eight kootas (36 points), Nadi and Bhakoot dosha with the usual exceptions, and Mangal dosha.
   Takes two results of Kundli.chart(). No wording here. */
(function (root) {
  const M = root.KundliMore || require('./kundli-more.js');
  const mod = (x, n) => ((x % n) + n) % n;
  /* By nakshatra: gana 0 Deva 1 Manushya 2 Rakshasa, nadi 0 Adi 1 Madhya 2 Antya, yoni animal. */
  const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
  const NADI = n => [0, 1, 2, 2, 1, 0][n % 6];
  const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  /* horse elephant sheep serpent dog cat rat cow buffalo tiger deer monkey mongoose lion */
  const YONI_PTS = ['42232221013321', '24332222312320', '23421213312031', '33242111122202', '22124212210211', '22212402213321', '22111042222212',
    '12312224303221', '03312223412221', '11121120141121', '32220323214221', '33022322212432', '22301212222342', '10121121111224'];
  /* Points by groom's gana, then bride's. */
  const GANA_PTS = [[6, 5, 1], [6, 6, 0], [0, 0, 6]];
  const varna = s => [1, 2, 3, 0][s % 4];                       // 0 Brahmin 1 Kshatriya 2 Vaishya 3 Shudra
  /* 0 quadruped, 1 human, 2 water, 3 forest, 4 insect. Dhanu and Makar change at 15 degrees. */
  const vashya = m => m.sign === 8 ? (m.deg < 15 ? 1 : 0) : m.sign === 9 ? (m.deg < 15 ? 0 : 2) : [0, 0, 1, 2, 3, 1, 1, 4, , , 1, 2][m.sign];
  const VASHYA_PTS = [[2, 1, 1, .5, 1], [1, 2, .5, 0, 1], [1, .5, 2, 1, 1], [.5, 0, 1, 2, 0], [1, 1, 1, 0, 2]];

  const feel = (a, b) => a === b || M.FRIEND[a].includes(b) ? 2 : M.ENEMY[a].includes(b) ? 0 : 1;
  const MAITRI = { 44: 5, 22: 5, 21: 4, 11: 3, 20: 1, 10: .5, '00': 0 };
  function maitri(a, b) { const x = [feel(a, b), feel(b, a)].sort((p, q) => q - p); return MAITRI[x.join('')]; }

  function mangal(c) {
    const { lagna, moon } = c.mangal, mars = c.planets[2], jup = c.planets[4], soft = [];
    if (lagna || moon) {
      if ([0, 7, 9].includes(mars.sign)) soft.push('strong');
      if (jup.sign === mars.sign) soft.push('withJupiter');
      else if ([5, 7, 9].includes(mod(mars.sign - jup.sign, 12) + 1)) soft.push('seenByJupiter');
    }
    return { has: lagna || moon, lagna, moon, houseLagna: c.mangal.houseLagna, houseMoon: c.mangal.houseMoon, soft };
  }

  function match(boy, girl) {
    const b = boy.planets[1], g = girl.planets[1], bl = M.SIGN_LORD[b.sign], gl = M.SIGN_LORD[g.sign];
    const tara = (x, y) => [3, 5, 7].includes(mod(y - x, 27) % 9 + 1) ? 0 : 1.5;
    const gap = mod(b.sign - g.sign, 12) + 1, badGap = { 2: '2/12', 12: '2/12', 5: '5/9', 9: '5/9', 6: '6/8', 8: '6/8' }[gap] || '';
    const sameNadi = NADI(b.nak) === NADI(g.nak);
    const kootas = [
      { key: 'varna', max: 1, pts: varna(b.sign) <= varna(g.sign) ? 1 : 0, b: varna(b.sign), g: varna(g.sign) },
      { key: 'vashya', max: 2, pts: VASHYA_PTS[vashya(g)][vashya(b)], b: vashya(b), g: vashya(g) },
      { key: 'tara', max: 3, pts: tara(g.nak, b.nak) + tara(b.nak, g.nak), b: mod(b.nak - g.nak, 27) % 9, g: mod(g.nak - b.nak, 27) % 9 },
      { key: 'yoni', max: 4, pts: +YONI_PTS[YONI[g.nak]][YONI[b.nak]], b: b.nak, g: g.nak },
      { key: 'maitri', max: 5, pts: maitri(bl, gl), b: bl, g: gl },
      { key: 'gana', max: 6, pts: GANA_PTS[GANA[b.nak]][GANA[g.nak]], b: GANA[b.nak], g: GANA[g.nak] },
      { key: 'bhakoot', max: 7, pts: badGap ? 0 : 7, b: b.sign, g: g.sign },
      { key: 'nadi', max: 8, pts: sameNadi ? 0 : 8, b: NADI(b.nak), g: NADI(g.nak) }
    ];
    /* Commonly accepted exceptions. They are reported, never added to the points. */
    const nadiOff = [], bhakootOff = [];
    if (sameNadi) {
      if (b.nak === g.nak && b.pada !== g.pada && b.sign === g.sign) nadiOff.push('samePadaDiff');
      if (b.nak === g.nak && b.sign !== g.sign) nadiOff.push('sameNakSignDiff');
      if (b.nak !== g.nak && b.sign === g.sign) nadiOff.push('sameSignNakDiff');
    }
    if (badGap) {
      if (bl === gl) bhakootOff.push('sameLord');
      else if (feel(bl, gl) === 2 && feel(gl, bl) === 2) bhakootOff.push('friendLords');
    }
    const mb = mangal(boy), mg = mangal(girl);
    const mangalState = !mb.has && !mg.has ? 'none' : mb.has && mg.has ? 'both' : (mb.has ? mb : mg).soft.length ? 'soft' : 'one';
    const total = kootas.reduce((s, k) => s + k.pts, 0);
    const open = (sameNadi && !nadiOff.length) || (badGap && !bhakootOff.length) || mangalState === 'one';
    return { kootas, total, nadi: sameNadi, nadiOff, bhakoot: badGap, bhakootOff, mangal: { boy: mb, girl: mg, state: mangalState }, verdict: total < 18 ? 'low' : open ? 'ask' : total >= 25 ? 'good' : 'fair' };
  }

  const api = { match, mangal };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KundliMatch = api;
})(typeof self !== 'undefined' ? self : globalThis);
