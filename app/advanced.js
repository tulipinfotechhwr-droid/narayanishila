/* Professional tools on top of Kundli.chart(): Shadbala, KP, Jaimini, Varshphal, transits, Lal Kitab chart
   and numerology. No wording here. */
(function (root) {
  const K = root.Kundli || require('./kundli.js');
  const M = root.KundliMore || require('./kundli-more.js');
  const A = root.Astronomy || require('./astronomy.js');
  const { SEVEN, SIGN_LORD, OWN, FRIEND, ENEMY, NAK_LORDS } = M;
  const RAD = Math.PI / 180, DAY = 864e5, YEAR = 365.25 * DAY;
  const mod = (x, n) => ((x % n) + n) % n;
  const sep = (a, b) => Math.abs(mod(a - b + 180, 360) - 180);
  const seven = f => Object.fromEntries(SEVEN.map((id, k) => [id, f(id, k)]));
  const J2000 = Date.UTC(2000, 0, 1, 12);

  /* ---------- Shadbala, in virupas (60 = 1 rupa) ---------- */
  const DEEP_FALL = { Sun: 190, Moon: 213, Mars: 118, Mercury: 345, Jupiter: 275, Venus: 177, Saturn: 20 };
  const MOOLA = { Sun: 4, Moon: 1, Mars: 0, Mercury: 5, Jupiter: 8, Venus: 6, Saturn: 10 };
  const NATURAL = { Sun: 60, Moon: 51.43, Mars: 17.14, Mercury: 25.71, Jupiter: 34.29, Venus: 42.86, Saturn: 8.57 };
  const NEED = { Sun: 5, Moon: 6, Mars: 5, Mercury: 7, Jupiter: 6.5, Venus: 5.5, Saturn: 5 };
  const HORA = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];
  const DAYLORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  /* Mean longitudes at J2000 and degrees per day (tropical, heliocentric for the planets). */
  const MEAN = { Sun: [280.4665, .98564736], Mars: [355.4533, .52407109], Mercury: [252.2509, 4.09237706], Jupiter: [34.3515, .08312944], Venus: [181.9798, 1.60216873], Saturn: [50.0774, .03349791] };

  /* Natural and temporary friendship combined: -2 great enemy ... 2 great friend. */
  function relation(c, a, b) {
    const gap = mod(c.planets.find(p => p.id === b).sign - c.planets.find(p => p.id === a).sign, 12) + 1;
    return (FRIEND[a].includes(b) ? 1 : ENEMY[a].includes(b) ? -1 : 0) + ([2, 3, 4, 10, 11, 12].includes(gap) ? 1 : -1);
  }
  /* Strength of the aspect thrown by `id` on a point `d` degrees ahead of it. */
  function aspect(id, d) {
    let v = d < 30 || d >= 300 ? 0 : d < 60 ? (d - 30) / 2 : d < 90 ? d - 45 : d < 120 ? 90 - d / 2 : d < 150 ? 150 - d : d < 180 ? 2 * d - 300 : 150 - d / 2;
    if (id === 'Saturn' && ((d >= 60 && d < 90) || (d >= 270 && d < 300))) v += 45;
    if (id === 'Mars' && ((d >= 90 && d < 120) || (d >= 210 && d < 240))) v += 15;
    if (id === 'Jupiter' && ((d >= 120 && d < 150) || (d >= 240 && d < 270))) v += 30;
    return v;
  }

  function shadbala(c, b) {                                    // b: birth details with lat, lon, tz
    const t = A.MakeTime(c.utc), get = Object.fromEntries(c.planets.map(p => [p.id, p])), sun = get.Sun, moon = get.Moon;
    const day = c.sunrise && c.sunset && c.utc >= c.sunrise && c.utc < c.sunset, waxing = c.moonAge < 180;
    const withMalefic = c.planets.some(p => ['Sun', 'Mars', 'Saturn', 'Rahu', 'Ketu'].includes(p.id) && p.sign === get.Mercury.sign);
    const good = id => id === 'Jupiter' || id === 'Venus' || (id === 'Moon' && waxing) || (id === 'Mercury' && !withMalefic);

    const uchcha = seven(id => sep(get[id].lon, DEEP_FALL[id]) / 3);
    const REL = { '-2': 1.875, '-1': 3.75, 0: 7.5, 1: 15, 2: 22.5 };
    const sapta = seven(id => [1, 2, 3, 7, 9, 12, 30].reduce((s, v) => {
      const sign = M.varga(v, get[id].lon), l = SIGN_LORD[sign];
      return s + (v === 1 && sign === MOOLA[id] ? 45 : l === id ? 30 : REL[relation(c, id, l)]);
    }, 0));
    const female = id => id === 'Moon' || id === 'Venus';
    const ojha = seven(id => [get[id].sign, get[id].nav].reduce((s, x) => s + ((x % 2 === 1) === female(id) ? 15 : 0), 0));
    const kendra = seven(id => [60, 30, 15][(get[id].house - 1) % 3]);
    const drek = seven(id => Math.floor(get[id].deg / 10) === { Sun: 0, Mars: 0, Jupiter: 0, Mercury: 1, Saturn: 1, Moon: 2, Venus: 2 }[id] ? 15 : 0);
    const sthana = seven(id => uchcha[id] + sapta[id] + ojha[id] + kendra[id] + drek[id]);

    const weakAt = { Sun: c.mc + 180, Mars: c.mc + 180, Moon: c.mc, Venus: c.mc, Mercury: c.asc.lon + 180, Jupiter: c.asc.lon + 180, Saturn: c.asc.lon };
    const dig = seven(id => sep(get[id].lon, weakAt[id]) / 3);

    /* time strengths */
    const sunHA = mod(A.SiderealTime(t) * 15 + b.lon - A.Equator('Sun', t, new A.Observer(b.lat, b.lon, 0), true, true).ra * 15, 360);
    const nata = sep(sunHA, 180) / 3;                          // 60 at noon, 0 at midnight
    const natho = seven(id => id === 'Mercury' ? 60 : ['Sun', 'Jupiter', 'Venus'].includes(id) ? nata : 60 - nata);
    const pk = sep(moon.lon, sun.lon) / 3;
    const paksha = seven(id => (good(id) ? pk : 60 - pk) * (id === 'Moon' ? 2 : 1));
    const [y, m, d] = K.localDate(c.utc, b.tz), midnight = K.toUTC(y, m, d, 0, 0, b.tz);
    let from = c.sunrise, to = c.sunset, third = null;
    if (from && to) {
      if (c.utc >= to) { from = to; to = K.riseSet(new Date(midnight.getTime() + 1.05 * DAY), b.lat, b.lon).rise; }
      else if (c.utc < from) { to = from; from = K.riseSet(new Date(midnight.getTime() - .95 * DAY), b.lat, b.lon).set; }
      third = from && to ? Math.min(2, Math.floor(3 * (c.utc - from) / (to - from))) : null;
    }
    const third3 = third === null ? '' : (day ? ['Mercury', 'Sun', 'Saturn'] : ['Moon', 'Venus', 'Mars'])[third];
    const tribhaga = seven(id => id === 'Jupiter' || id === third3 ? 60 : 0);
    /* Year, month and day lords from the civil days since creation in the Surya Siddhanta. */
    const beforeRise = c.sunrise && c.utc < c.sunrise ? 1 : 0;
    const civil = 714402296627 + Date.UTC(y, m - 1, d) / DAY + 2440587.5 - 588465.5 - beforeRise;
    const lordYear = DAYLORD[(Math.floor(civil / 360) * 3) % 7], lordMonth = DAYLORD[(Math.floor(civil / 30) * 2) % 7], lordDay = DAYLORD[c.vara];
    const riseBefore = c.sunrise && (beforeRise ? K.riseSet(new Date(midnight.getTime() - .95 * DAY), b.lat, b.lon).rise : c.sunrise);
    const hour = riseBefore ? Math.floor((c.utc - riseBefore) / 36e5) : 0, lordHour = HORA[mod(HORA.indexOf(lordDay) + hour, 7)];
    const decl = id => { const v = A.RotateVector(A.Rotation_EQJ_EQD(t), id === 'Moon' ? A.GeoMoon(t) : A.GeoVector(id, t, true)); return Math.atan2(v.z, Math.hypot(v.x, v.y)) / RAD; };
    const ayana = seven(id => { const x = decl(id), s = ['Moon', 'Saturn'].includes(id) ? -x : id === 'Mercury' ? Math.abs(x) : x; return (24 + s) * 1.25 * (id === 'Sun' ? 2 : 1); });
    const lords = seven(id => (id === lordYear ? 15 : 0) + (id === lordMonth ? 30 : 0) + (id === lordDay ? 45 : 0) + (id === lordHour ? 60 : 0));
    const kala = seven(id => natho[id] + paksha[id] + tribhaga[id] + lords[id] + ayana[id]);

    const days = (c.utc - J2000) / DAY, mean = id => mod(MEAN[id][0] + MEAN[id][1] * days - c.ayanamsa, 360);
    const cheshta = seven(id => {
      if (id === 'Sun' || id === 'Moon') return 0;
      const inner = id === 'Mercury' || id === 'Venus', centre = inner ? mean('Sun') : mean(id), apex = inner ? mean(id) : mean('Sun');
      const half = mod(centre + (mod(get[id].lon - centre + 180, 360) - 180) / 2, 360);
      return sep(apex, half) / 3;
    });
    const drik = seven(id => SEVEN.reduce((s, o) => o === id ? s : s + (good(o) ? 1 : -1) * aspect(o, mod(get[id].lon - get[o].lon, 360)), 0) / 4);
    const total = seven(id => sthana[id] + dig[id] + kala[id] + cheshta[id] + NATURAL[id] + drik[id]);
    const order = [...SEVEN].sort((p, q) => total[q] / 60 / NEED[q] - total[p] / 60 / NEED[p]);
    return { sthana, dig, kala, cheshta, natural: NATURAL, drik, total, rupa: seven(id => total[id] / 60), need: NEED, ratio: seven(id => total[id] / 60 / NEED[id]), order, parts: { uchcha, sapta, ojha, kendra, drek, natho, paksha, tribhaga, lords, ayana }, lords: { year: lordYear, month: lordMonth, day: lordDay, hour: lordHour } };
  }

  /* ---------- KP: Placidus cusps, Krishnamurti ayanamsa ---------- */
  const KP_DIFF = .0969;                                       // Lahiri minus Krishnamurti ayanamsa, degrees
  function placidus(t, lat, lon) {
    const ramc = mod(A.SiderealTime(t) * 15 + lon, 360), e = A.e_tilt(t).tobl * RAD, tan = Math.tan(lat * RAD);
    const shift = -K.nutation(t) - K.ayanamsa(t) + KP_DIFF, out = [];
    const lonOf = ra => mod(Math.atan2(Math.sin(ra * RAD), Math.cos(ra * RAD) * Math.cos(e)) / RAD, 360);
    const cusp = (offset, f, up) => {                          // semi-arc division, solved by repetition
      let ra = ramc + offset;
      for (let k = 0; k < 60; k++) {
        const dec = Math.asin(Math.sin(e) * Math.sin(lonOf(ra) * RAD)), x = tan * Math.tan(dec);
        if (Math.abs(x) >= 1) return null;
        const semi = 90 + Math.asin(x) / RAD, next = up ? ramc + f * semi : ramc + 180 - f * (180 - semi);
        if (Math.abs(next - ra) < 1e-7) break;
        ra = next;
      }
      return lonOf(ra);
    };
    out[9] = lonOf(ramc); out[10] = cusp(30, 1 / 3, true); out[11] = cusp(60, 2 / 3, true);
    out[0] = mod(Math.atan2(Math.cos(ramc * RAD), -(Math.sin(ramc * RAD) * Math.cos(e) + tan * Math.sin(e))) / RAD, 360);
    out[1] = cusp(120, 2 / 3, false); out[2] = cusp(150, 1 / 3, false);
    if (out[10] === null || out[1] === null) return null;      // near the poles Placidus houses do not exist
    for (let k = 3; k < 9; k++) out[k] = mod(out[(k + 6) % 12] + 180, 360);
    return out.map(x => mod(x + shift, 360));
  }
  const kpLords = lon => ({ lon, sign: Math.floor(lon / 30), deg: lon % 30, signLord: SIGN_LORD[Math.floor(lon / 30)], star: NAK_LORDS[Math.floor(lon * 27 / 360) % 9], sub: M.subLord(lon) });
  function kp(c, b) {
    const cusps = placidus(A.MakeTime(c.utc), b.lat, b.lon);
    if (!cusps) return null;
    const houseOf = lon => cusps.findIndex((s, k) => mod(lon - s, 360) < mod(cusps[(k + 1) % 12] - s, 360)) + 1;
    const planets = c.planets.map(p => { const lon = mod(p.lon + KP_DIFF, 360); return { id: p.id, retro: p.retro, house: houseOf(lon), ...kpLords(lon) }; });
    const list = cusps.map((x, k) => ({ h: k + 1, ...kpLords(x) }));
    /* Four levels: planets in the star of occupants, occupants, planets in the star of the owner, the owner. */
    const signify = list.map(x => {
      const inside = planets.filter(p => p.house === x.h).map(p => p.id), inStar = ids => planets.filter(p => ids.includes(p.star)).map(p => p.id);
      return [inStar(inside), inside, inStar([x.signLord]), [x.signLord]];
    });
    const houses = Object.fromEntries(planets.map(p => [p.id, signify.map((l, k) => l.some(ids => ids.includes(p.id)) ? k + 1 : 0).filter(Boolean)]));
    return { cusps: list, planets, signify, houses };
  }
  function ruling(date, p) {                                   // KP ruling planets of a moment and place
    const c = K.chart({ utc: date, ...p }), asc = kpLords(mod(c.asc.lon + KP_DIFF, 360)), moon = kpLords(mod(c.planets[1].lon + KP_DIFF, 360));
    return { day: DAYLORD[c.vara], lagnaSign: asc.signLord, lagnaStar: asc.star, moonSign: moon.signLord, moonStar: moon.star };
  }

  /* ---------- Jaimini ---------- */
  const FORWARD = [0, 1, 2, 6, 7, 8];                          // signs counted zodiacally in K. N. Rao's Chara dasha
  function jaimini(c) {
    const get = Object.fromEntries(c.planets.map(p => [p.id, p]));
    const karakas = [...SEVEN].sort((a, b) => get[b].deg - get[a].deg);
    const crowd = s => c.planets.filter(p => p.sign === s).length;
    const lordOf = s => {                                      // Scorpio and Aquarius have two lords
      const pair = { 7: ['Mars', 'Ketu'], 10: ['Saturn', 'Rahu'] }[s];
      if (!pair) return SIGN_LORD[s];
      const [a, b] = pair, sa = get[a].sign, sb = get[b].sign;
      if (sa === s && sb !== s) return b;
      if (sb === s && sa !== s) return a;
      if (crowd(sa) !== crowd(sb)) return crowd(sa) > crowd(sb) ? a : b;
      return get[a].deg >= get[b].deg ? a : b;
    };
    const padas = Array.from({ length: 12 }, (_, k) => {
      const s = (c.lagna + k) % 12, l = get[SIGN_LORD[s]].sign;
      let p = mod(2 * l - s, 12);
      if (p === s || p === (s + 6) % 12) p = (p + 9) % 12;
      return p;
    });
    const years = s => { const l = get[lordOf(s)].sign, n = FORWARD.includes(s) ? mod(l - s, 12) : mod(s - l, 12); return n || 12; };
    const step = FORWARD.includes((c.lagna + 8) % 12) ? 1 : -1, birth = c.utc.getTime(), dasha = [];
    let at = birth;
    for (let k = 0; k < 12; k++) { const s = mod(c.lagna + step * k, 12), n = years(s); dasha.push({ sign: s, years: n, start: at, end: at += n * YEAR }); }
    return { karakas, karakamsha: get[karakas[0]].nav, padas, dasha, step };
  }

  /* ---------- Varshphal: the chart for the Sun's return to its birth longitude ---------- */
  const MUDDA = ['Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury', 'Ketu', 'Venus'];
  const MUDDA_YEARS = [6, 10, 7, 18, 16, 19, 17, 7, 20];
  const TRIRASHI = [['Sun', 'Jupiter'], ['Venus', 'Moon'], ['Saturn', 'Mercury'], ['Venus', 'Mars'], ['Jupiter', 'Sun'], ['Moon', 'Venus'], ['Mercury', 'Saturn'], ['Mars', 'Venus'], ['Saturn', 'Saturn'], ['Mars', 'Mars'], ['Jupiter', 'Jupiter'], ['Moon', 'Moon']];
  function varshphal(c, b, age) {                              // age: completed years
    const want = c.planets[0].lon, SPEED = 360 / 365.25636 / DAY;
    let ms = c.utc.getTime() + age * 365.25636 * DAY;
    for (let k = 0; k < 8; k++) ms -= (mod(K.sidereal('Sun', A.MakeTime(new Date(ms))) - want + 180, 360) - 180) / SPEED;
    const v = K.chart({ utc: new Date(ms), lat: b.lat, lon: b.lon, tz: b.tz });
    const muntha = (c.lagna + age) % 12, day = v.sunrise && v.utc >= v.sunrise && v.utc < v.sunset;
    const officers = [['muntha', SIGN_LORD[muntha]], ['birthLagna', SIGN_LORD[c.lagna]], ['yearLagna', SIGN_LORD[v.lagna]], ['trirashi', TRIRASHI[v.lagna][day ? 0 : 1]], ['dayNight', SIGN_LORD[v.planets[day ? 0 : 1].sign]]];
    const first = mod(c.planets[1].nak + 1 + age - 2 - 1, 9), dasha = [];
    let at = ms;
    for (let k = 0; k < 9; k++) { const i = (first + k) % 9, end = at + MUDDA_YEARS[i] / 120 * 365.25636 * DAY; dasha.push({ lord: MUDDA[i], start: at, end }); at = end; }
    return { age, chart: v, muntha, munthaHouse: mod(muntha - v.lagna, 12) + 1, officers, dasha, day };
  }

  /* ---------- transits ---------- */
  const NODE_GOOD = [3, 6, 10, 11];
  function transits(c, date) {
    const t = A.MakeTime(date), av = M.ashtakavarga(c).by, moon = c.planets[1].sign;
    return ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'].map(id => {
      const body = id === 'Ketu' ? 'Rahu' : id, turn = id === 'Ketu' ? 180 : 0, at = d => mod(K.sidereal(body, t.AddDays(d)) + turn, 360);
      const lon = at(0), sign = Math.floor(lon / 30), fromMoon = mod(sign - moon, 12) + 1, retro = body !== 'Rahu' && mod(at(.02) - lon + 180, 360) < 180;
      const step = { Moon: .25, Sun: 2, Mercury: 1, Venus: 1, Mars: 3 }[id] || 10;
      let a = 0, z = step;
      while (Math.floor(at(z) / 30) === sign && z < 1200) { a = z; z += step; }
      while (z - a > .01) { const m = (a + z) / 2; if (Math.floor(at(m) / 30) === sign) a = m; else z = m; }
      const goodFrom = id in M.AV ? M.AV[id][1] : NODE_GOOD;
      return { id, lon, sign, deg: lon % 30, retro, fromMoon, fromLagna: mod(sign - c.lagna, 12) + 1, bindu: av[id] ? av[id][sign] : null, good: goodFrom.includes(fromMoon), until: date.getTime() + z * DAY };
    });
  }

  /* ---------- Lal Kitab: houses keep their fixed signs, so house 1 is always Aries ---------- */
  const PAKKA = { Sun: [1], Moon: [4], Mars: [3, 8], Mercury: [7], Jupiter: [2, 5, 9, 11, 12], Venus: [7], Saturn: [8, 10], Rahu: [12], Ketu: [6] };
  const lalKitab = c => ({ planets: c.planets.map(p => ({ id: p.id, retro: p.retro, house: p.house, pakka: PAKKA[p.id].includes(p.house), dignity: M.dignity(p.id, p.house - 1) })), empty: Array.from({ length: 12 }, (_, k) => k + 1).filter(h => !c.planets.some(p => p.house === h)) });

  /* ---------- numerology ---------- */
  const CHALDEAN = { a: 1, i: 1, j: 1, q: 1, y: 1, b: 2, k: 2, r: 2, c: 3, g: 3, l: 3, s: 3, d: 4, m: 4, t: 4, e: 5, h: 5, n: 5, x: 5, u: 6, v: 6, w: 6, o: 7, z: 7, f: 8, p: 8 };
  const digits = n => { while (n > 9) n = String(n).split('').reduce((s, x) => s + +x, 0); return n; };
  function numerology(y, m, d, latin) {
    const sum = [...String(latin || '').toLowerCase()].reduce((s, x) => s + (CHALDEAN[x] || 0), 0);
    return { mool: digits(d), bhagya: digits(digits(d) + digits(m) + digits(y)), naam: sum ? digits(sum) : 0, sum };
  }

  const api = { shadbala, relation, aspect, placidus, kp, ruling, jaimini, varshphal, transits, lalKitab, numerology, KP_DIFF };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KundliPro = api;
})(typeof self !== 'undefined' ? self : globalThis);
