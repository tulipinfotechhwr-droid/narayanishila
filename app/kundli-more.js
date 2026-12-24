/* The detailed report: divisional charts, bhav chalit, ashtakavarga, dignity, yogas, doshas, Saturn periods,
   Yogini dasha and answers to common questions. Works on the result of Kundli.chart(). No wording here. */
(function (root) {
  const K = root.Kundli || require('./kundli.js');
  const A = root.Astronomy || require('./astronomy.js');
  const mod = (x, n) => ((x % n) + n) % n;
  const SEVEN = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  const SIGN_LORD = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];

  /* ---- 16 divisional charts (Parashara): sign index and degree in sign -> sign index ---- */
  const oddSign = s => s % 2 === 0;                            // Aries, Gemini, ...
  const TRIM = [[[5, 0], [10, 10], [18, 8], [25, 2], [30, 6]], [[5, 1], [12, 5], [20, 11], [25, 9], [30, 7]]];
  const part = (d, n) => Math.min(n - 1, Math.floor(d * n / 30 + 1e-9));
  const VARGA = {
    1: s => s,
    2: (s, d) => (oddSign(s) === d < 15 ? 4 : 3),
    3: (s, d) => s + 4 * part(d, 3),
    4: (s, d) => s + 3 * part(d, 4),
    7: (s, d) => (oddSign(s) ? s : s + 6) + part(d, 7),
    9: (s, d) => s * 9 + part(d, 9),
    10: (s, d) => (oddSign(s) ? s : s + 8) + part(d, 10),
    12: (s, d) => s + part(d, 12),
    16: (s, d) => [0, 4, 8][s % 3] + part(d, 16),
    20: (s, d) => [0, 8, 4][s % 3] + part(d, 20),
    24: (s, d) => (oddSign(s) ? 4 : 3) + part(d, 24),
    27: (s, d) => (s % 4) * 3 + part(d, 27),
    30: (s, d) => TRIM[oddSign(s) ? 0 : 1].find(r => d < r[0])[1],
    40: (s, d) => (oddSign(s) ? 0 : 6) + part(d, 40),
    45: (s, d) => [0, 4, 8][s % 3] + part(d, 45),
    60: (s, d) => s + part(d, 60)
  };
  const varga = (n, lon) => mod(VARGA[n](Math.floor(lon / 30), lon % 30), 12);

  /* ---- dignity ---- */
  const EXALT = { Sun: 0, Moon: 1, Mars: 9, Mercury: 5, Jupiter: 3, Venus: 11, Saturn: 6 };
  const OWN = { Sun: [4], Moon: [3], Mars: [0, 7], Mercury: [2, 5], Jupiter: [8, 11], Venus: [1, 6], Saturn: [9, 10] };
  const FRIEND = { Sun: 'Moon Mars Jupiter', Moon: 'Sun Mercury', Mars: 'Sun Moon Jupiter', Mercury: 'Sun Venus', Jupiter: 'Sun Moon Mars', Venus: 'Mercury Saturn', Saturn: 'Mercury Venus' };
  const ENEMY = { Sun: 'Venus Saturn', Moon: '', Mars: 'Mercury', Mercury: 'Moon', Jupiter: 'Mercury Venus', Venus: 'Sun Moon', Saturn: 'Sun Moon Mars' };
  function dignity(id, sign) {
    if (!(id in EXALT)) return '';
    if (EXALT[id] === sign) return 'exalted';
    if (EXALT[id] === (sign + 6) % 12) return 'debilitated';
    if (OWN[id].includes(sign)) return 'own';
    const l = SIGN_LORD[sign];
    return FRIEND[id].includes(l) ? 'friend' : ENEMY[id].includes(l) ? 'enemy' : 'neutral';
  }
  const ORB = { Moon: 12, Mars: 17, Mercury: 14, Jupiter: 11, Venus: 10, Saturn: 15 };
  const ORB_RETRO = { Mercury: 12, Venus: 8 };
  const NAK_LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
  const YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
  function subLord(lon) {                                      // KP sub lord
    const n = Math.floor(lon * 27 / 360);
    let left = (lon * 27 / 360 - n) * 120;
    for (let k = 0; ; k++) { const i = (n + k) % 9; if (left < YEARS[i] || k === 8) return NAK_LORDS[i]; left -= YEARS[i]; }
  }

  /* ---- ashtakavarga: benefic places counted from Sun..Saturn and the lagna ---- */
  const P = s => s.split(' ').map(x => x.split(',').map(Number));
  const AV = {
    Sun: P('1,2,4,7,8,9,10,11 3,6,10,11 1,2,4,7,8,9,10,11 3,5,6,9,10,11,12 5,6,9,11 6,7,12 1,2,4,7,8,9,10,11 3,4,6,10,11,12'),
    Moon: P('3,6,7,8,10,11 1,3,6,7,10,11 2,3,5,6,9,10,11 1,3,4,5,7,8,10,11 1,4,7,8,10,11,12 3,4,5,7,9,10,11 3,5,6,11 3,6,10,11'),
    Mars: P('3,5,6,10,11 3,6,11 1,2,4,7,8,10,11 3,5,6,11 6,10,11,12 6,8,11,12 1,4,7,8,9,10,11 1,3,6,10,11'),
    Mercury: P('5,6,9,11,12 2,4,6,8,10,11 1,2,4,7,8,9,10,11 1,3,5,6,9,10,11,12 6,8,11,12 1,2,3,4,5,8,9,11 1,2,4,7,8,9,10,11 1,2,4,6,8,10,11'),
    Jupiter: P('1,2,3,4,7,8,9,10,11 2,5,7,9,11 1,2,4,7,8,10,11 1,2,4,5,6,9,10,11 1,2,3,4,7,8,10,11 2,5,6,9,10,11 3,5,6,12 1,2,4,5,6,7,9,10,11'),
    Venus: P('8,11,12 1,2,3,4,5,8,9,11,12 3,5,6,9,11,12 3,5,6,9,11 5,8,9,10,11 1,2,3,4,5,8,9,10,11 3,4,5,8,9,10,11 1,2,3,4,5,8,9,11'),
    Saturn: P('1,2,4,7,8,10,11 3,6,11 3,5,6,10,11,12 6,8,9,10,11,12 5,6,11,12 6,11,12 3,5,6,11 1,3,4,6,10,11')
  };
  function ashtakavarga(c) {
    const src = [...SEVEN.map((_, k) => c.planets[k].sign), c.lagna], by = {}, total = Array(12).fill(0);
    for (const id of SEVEN) {
      by[id] = Array(12).fill(0);
      AV[id].forEach((places, k) => places.forEach(p => { const s = (src[k] + p - 1) % 12; by[id][s]++; total[s]++; }));
    }
    return { by, total };
  }

  /* ---- bhav chalit: Sripati houses, cusps are the middle of each house ---- */
  function chalit(c) {
    const asc = c.asc.lon, quarter = mod(asc - c.mc, 360) / 3, other = (180 - mod(asc - c.mc, 360)) / 3, mid = [];
    for (let k = 0; k < 4; k++) mid[(9 + k) % 12] = mod(c.mc + quarter * k, 360);     // 10, 11, 12, 1
    mid[1] = mod(asc + other, 360); mid[2] = mod(asc + 2 * other, 360);
    for (let k = 3; k < 9; k++) mid[k] = mod(mid[(k + 6) % 12] + 180, 360);
    const start = mid.map((m, k) => { const p = mid[(k + 11) % 12]; return mod(p + mod(m - p, 360) / 2, 360); });
    const houseOf = lon => start.findIndex((s, k) => mod(lon - s, 360) < mod(start[(k + 1) % 12] - s, 360)) + 1;
    return { mid, start, planets: c.planets.map(p => ({ id: p.id, retro: p.retro, house: houseOf(p.lon) })) };
  }

  /* ---- Saturn over the birth Moon: runs of time spent in the given signs ---- */
  const DAY = 864e5, STEP = 20 * DAY;
  const saturnSign = ms => Math.floor(K.sidereal('Saturn', A.MakeTime(new Date(ms))) / 30);
  const saturnPath = (fromMs, years) => Array.from({ length: Math.ceil(years * 365.25 * DAY / STEP) + 1 }, (_, k) => saturnSign(fromMs + k * STEP));
  function saturnRuns(path, moonSign, houses, fromMs) {
    const signs = houses.map(h => (moonSign + h - 1) % 12), inside = ms => signs.includes(saturnSign(ms));
    const edge = (a, b) => { const v = inside(a); while (b - a > DAY / 2) { const m = (a + b) / 2; if (inside(m) === v) a = m; else b = m; } return b; };
    const runs = [];
    let on = signs.includes(path[0]), start = fromMs;
    for (let k = 1; k < path.length; k++) {
      const next = signs.includes(path[k]), ms = fromMs + k * STEP;
      if (next !== on) { const x = edge(ms - STEP, ms); if (on) runs.push({ start, end: x }); else start = x; on = next; }
    }
    return runs.reduce((out, r) => {                           // join the short retrograde exits
      const last = out[out.length - 1];
      if (last && r.start - last.end < 270 * DAY) last.end = r.end; else out.push({ ...r });
      return out;
    }, []);
  }

  const YOGINI = [['Mangala', 'Moon'], ['Pingala', 'Sun'], ['Dhanya', 'Jupiter'], ['Bhramari', 'Mars'], ['Bhadrika', 'Mercury'], ['Ulka', 'Saturn'], ['Siddha', 'Venus'], ['Sankata', 'Rahu']];
  function yogini(moon, birthMs) {
    const Y = 365.25 * 864e5, n = Math.floor(moon * 27 / 360), first = (n + 3) % 8, out = [];
    let at = birthMs - (moon * 27 / 360 - n) * (first + 1) * Y;
    for (let k = 0; k < 24; k++) { const i = (first + k) % 8, end = at + (i + 1) * Y; out.push({ i, name: YOGINI[i][0], lord: YOGINI[i][1], start: at, end }); at = end; }
    return out;
  }
  /* Third level of Vimshottari inside one antardasha. */
  function pratyantar(s) {
    const i = NAK_LORDS.indexOf(s.lord);
    let at = s.start;
    return NAK_LORDS.map((_, k) => { const j = (i + k) % 9, start = at; at += (s.end - s.start) * YEARS[j] / 120; return { lord: NAK_LORDS[j], start, end: at }; });
  }

  /* ---- everything together ---- */
  function report(c) {
    const get = Object.fromEntries([...c.planets, c.asc].map(p => [p.id, p])), sun = get.Sun, moon = get.Moon;
    const lordOf = h => SIGN_LORD[(c.lagna + h - 1) % 12], houseOf = id => get[id].house;
    const rel = (from, to) => mod(get[to].sign - (typeof from === 'number' ? from : get[from].sign), 12) + 1;
    const together = (a, b) => a !== b && get[a].sign === get[b].sign;
    const KENDRA = [1, 4, 7, 10], TRIK = [6, 8, 12];
    const info = c.planets.map(p => {
      const sep = Math.abs(mod(p.lon - sun.lon + 180, 360) - 180), orb = (p.retro && ORB_RETRO[p.id]) || ORB[p.id];
      return { id: p.id, dignity: dignity(p.id, p.sign), combust: !!orb && sep < orb, nakLord: NAK_LORDS[p.nak % 9], subLord: subLord(p.lon), signLord: SIGN_LORD[p.sign] };
    });
    const dig = Object.fromEntries(info.map(x => [x.id, x.dignity]));

    /* yogas: [key, planets] */
    const yogas = [], add = (key, ...ids) => yogas.push({ key, ids: [...new Set(ids)] });
    if (KENDRA.includes(rel('Moon', 'Jupiter'))) add('gajakesari', 'Jupiter', 'Moon');
    if (together('Sun', 'Mercury')) add('budhaditya', 'Sun', 'Mercury');
    if (together('Moon', 'Mars')) add('chandramangal', 'Moon', 'Mars');
    for (const [id, key] of [['Mars', 'ruchaka'], ['Mercury', 'bhadra'], ['Jupiter', 'hamsa'], ['Venus', 'malavya'], ['Saturn', 'shasha']])
      if (KENDRA.includes(houseOf(id)) && (EXALT[id] === get[id].sign || OWN[id].includes(get[id].sign))) add(key, id);
    const five = ['Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
    const second = five.filter(x => rel('Moon', x) === 2), twelfth = five.filter(x => rel('Moon', x) === 12);
    if (second.length && twelfth.length) add('durudhara', ...second, ...twelfth);
    else if (second.length) add('sunapha', ...second);
    else if (twelfth.length) add('anapha', ...twelfth);
    else if (!five.some(x => KENDRA.includes(rel('Moon', x)))) add('kemadruma', 'Moon');
    for (const k of [1, 4, 7, 10]) for (const t of [1, 5, 9]) {
      const a = lordOf(k), b = lordOf(t);
      if (k !== t && together(a, b) && !yogas.some(y => y.key === 'raja' && y.ids.includes(a) && y.ids.includes(b))) add('raja', a, b);
    }
    for (const h of [4, 5, 7, 9, 10]) {                       // one planet ruling both a kendra and a trikona
      const l = lordOf(h);
      if (h !== 7 && [4, 10].some(k => lordOf(k) === l) && [5, 9].some(k => lordOf(k) === l) && !yogas.some(y => y.key === 'yogakaraka')) add('yogakaraka', l);
    }
    const l2 = lordOf(2), l11 = lordOf(11);
    if (l2 === l11 ? [2, 11].includes(houseOf(l2)) : together(l2, l11) || (houseOf(l2) === 11 && houseOf(l11) === 2)) add('dhana', l2, l11);
    const vip = TRIK.map(lordOf).filter(l => TRIK.includes(houseOf(l)));
    if (vip.length) add('vipreet', ...vip);
    for (const id of SEVEN) if (dig[id] === 'debilitated') {
      const saviours = [SIGN_LORD[get[id].sign], SIGN_LORD[EXALT[id]]];
      if (saviours.some(s => s !== id && (KENDRA.includes(houseOf(s)) || KENDRA.includes(rel('Moon', s))))) add('neechabhanga', id);
    }
    if (together('Jupiter', 'Rahu') || together('Jupiter', 'Ketu')) add('guruchandal', 'Jupiter', together('Jupiter', 'Rahu') ? 'Rahu' : 'Ketu');
    for (const x of ['Sun', 'Moon']) for (const n of ['Rahu', 'Ketu']) if (together(x, n)) add('grahan', x, n);

    /* doshas */
    const arc = SEVEN.map(id => mod(get[id].lon - get.Rahu.lon, 360));
    const kaalsarp = arc.every(x => x < 180) || arc.every(x => x > 180) ? get.Rahu.house : 0;
    const pitru = [];
    for (const n of ['Rahu', 'Ketu']) { if (together('Sun', n)) pitru.push(['sunNode', n]); if (get[n].house === 9) pitru.push(['node9', n]); if (together(lordOf(9), n) && lordOf(9) !== 'Sun') pitru.push(['lord9', n, lordOf(9)]); }
    if (together('Sun', 'Saturn')) pitru.push(['sunSaturn', 'Saturn']);
    const birth = c.utc.getTime(), path = saturnPath(birth, Math.max(90, (Date.now() - birth) / 31557600000 + 30));

    const aspects = id => ({ Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10] }[id] || [7]);
    const seen = h => SEVEN.filter(id => aspects(id).some(a => mod(get[id].house + a - 2, 12) + 1 === h));
    const house = h => ({ h, sign: (c.lagna + h - 1) % 12, lord: lordOf(h), lordHouse: houseOf(lordOf(h)), lordDignity: dig[lordOf(h)], lordCombust: info.find(x => x.id === lordOf(h)).combust, planets: c.planets.filter(p => p.house === h).map(p => p.id), aspects: seen(h) });
    const houses = Array.from({ length: 12 }, (_, k) => house(k + 1));
    const av = ashtakavarga(c);

    /* A plain score for a house: lord's place and dignity, benefics and malefics there, Jupiter's aspect, bindus. */
    const upachaya = [3, 6, 11];
    function strength(h, karaka) {
      const x = houses[h - 1];
      let s = TRIK.includes(x.lordHouse) && x.lordHouse !== h ? -1 : 1;
      s += { exalted: 1, own: 1, debilitated: -1 }[x.lordDignity] || 0;
      if (x.lordCombust) s -= .5;
      if (x.planets.some(p => ['Jupiter', 'Venus', 'Mercury'].includes(p))) s += .5;
      if (x.planets.some(p => ['Saturn', 'Mars', 'Rahu', 'Ketu'].includes(p))) s += upachaya.includes(h) ? .5 : -.5;
      if (x.aspects.includes('Jupiter')) s += .5;
      if (karaka) s += { exalted: .5, own: .5, debilitated: -.5 }[dig[karaka]] || 0;
      const b = av.total[x.sign];
      s += b >= 30 ? .5 : b < 25 ? -.5 : 0;
      return s >= 1.5 ? 2 : s >= .5 ? 1 : 0;
    }
    /* Antardashas of the next 12 years ruled by one of these planets. */
    function windows(ids, from, count = 3) {
      const out = [];
      for (const d of c.dasha) for (const s of d.sub) if (s.end > from && s.start < from + 12 * 31557600000 && ids.includes(s.lord) && out.length < count) out.push({ maha: d.lord, antar: s.lord, start: Math.max(s.start, from), end: s.end });
      return out;
    }
    return { get, info, dig, yogas, kaalsarp, pitru, houses, av, lordOf, strength, windows, chalit: chalit(c), yogini: yogini(moon.lon, birth), karana: Math.floor(c.moonAge / 6),
      sadesati: saturnRuns(path, moon.sign, [12, 1, 2], birth), dhaiya4: saturnRuns(path, moon.sign, [4], birth), dhaiya8: saturnRuns(path, moon.sign, [8], birth) };
  }

  const api = { report, varga, VARGAS: Object.keys(VARGA).map(Number), SIGN_LORD, SEVEN, pratyantar, ashtakavarga, chalit, dignity, OWN, FRIEND, ENEMY, AV, NAK_LORDS, YEARS, subLord };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KundliMore = api;
})(typeof self !== 'undefined' ? self : globalThis);
