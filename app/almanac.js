/* Panchang for any day and place, vrat and festival dates, and shubh muhurat windows. No wording here. */
(function (root) {
  const K = root.Kundli || require('./kundli.js');
  const A = root.Astronomy || require('./astronomy.js');
  const mod = (x, n) => ((x % n) + n) % n;
  const HOUR = 36e5, DAY = 24 * HOUR;
  const time = ms => A.MakeTime(new Date(ms));
  const isoOf = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
  const parts = iso => iso.split('-').map(Number);
  const addDays = (iso, n) => { const [y, m, d] = parts(iso); return isoOf(y, m, d + n); };
  const weekday = iso => new Date(iso + 'T00:00Z').getUTCDay();

  /* Angles in degrees and their mean speed per day. */
  const sunLon = ms => K.sidereal('Sun', time(ms)), moonLon = ms => K.sidereal('Moon', time(ms));
  const ANGLE = {
    tithi: { f: ms => { const t = time(ms); return mod(K.tropical('Moon', t) - K.tropical('Sun', t), 360); }, speed: 12.19, step: 12 },
    karana: { speed: 12.19, step: 6 },
    nak: { f: moonLon, speed: 13.176, step: 360 / 27 },
    yoga: { f: ms => mod(moonLon(ms) + sunLon(ms), 360), speed: 14.16, step: 360 / 27 },
    moonSign: { f: moonLon, speed: 13.176, step: 30 },
    sunSign: { f: sunLon, speed: .98561, step: 30 }
  };
  ANGLE.karana.f = ANGLE.tithi.f;
  /* The instant near `guess` when the angle reaches `target`. */
  function reach(kind, target, guess) {
    const { f, speed } = ANGLE[kind];
    let ms = guess;
    for (let k = 0; k < 12; k++) { const d = (mod(target - f(ms) + 180, 360) - 180) / speed * DAY; ms += d; if (Math.abs(d) < 500) break; }
    return ms;
  }
  /* Runs of tithi, nakshatra, ... between two instants: [{n, start, end}]. */
  function runs(kind, from, to) {
    const { f, speed, step } = ANGLE[kind], count = Math.round(360 / step), out = [];
    const a = f(from);
    let n = Math.floor(a / step), start = reach(kind, n * step, from - mod(a - n * step, 360) / speed * DAY);
    while (start < to) {
      const end = reach(kind, mod((n + 1) * step, 360), start + step / speed * DAY);
      out.push({ n: mod(n, count), start, end }); start = end; n++;
    }
    return out[0] && out[0].end <= from ? out.slice(1) : out;
  }

  /* ---------- the Hindu day: sunrise to sunrise ---------- */
  const sunCache = new Map();
  function sunDay(iso, p) {
    const key = iso + p.lat + ',' + p.lon;
    let x = sunCache.get(key);
    if (!x) {
      const [y, m, d] = parts(iso), at = K.toUTC(y, m, d, 0, 0, p.tz), r = K.riseSet(at, p.lat, p.lon);
      if (sunCache.size > 3000) sunCache.clear();
      sunCache.set(key, x = { rise: r.rise && r.rise.getTime(), set: r.set && r.set.getTime(), start: at.getTime() });
    }
    return x;
  }
  function moonEvents(iso, p) {
    const o = new A.Observer(p.lat, p.lon, 0), at = new Date(sunDay(iso, p).start), f = dir => { const r = A.SearchRiseSet('Moon', o, dir, at, 1.3); return r && r.date.getTime(); };
    return { rise: f(1), set: f(-1) };
  }

  /* ---------- lunar months ---------- */
  /* Amanta month starting at each new moon: index of the month (0 Chaitra) and whether it is adhika. */
  const monthCache = new Map();
  function lunarMonths(year) {                                 // months that touch the calendar year, with margin
    if (monthCache.has(year)) return monthCache.get(year);
    const out = [];
    let t = A.SearchMoonPhase(0, time(Date.UTC(year - 1, 10, 1)), 35);
    while (out.length < 17) {
      const next = A.SearchMoonPhase(0, t.AddDays(20), 15), a = t.date.getTime(), b = next.date.getTime();
      const s0 = Math.floor(sunLon(a) / 30), s1 = Math.floor(sunLon(b) / 30);
      out.push({ start: a, end: b, m: (s0 + 1) % 12, adhik: s0 === s1 });
      t = next;
    }
    monthCache.set(year, out);
    return out;
  }
  function lunarMonth(ms) {
    const y = new Date(ms).getUTCFullYear(), x = lunarMonths(y).find(k => ms >= k.start && ms < k.end), dark = ms >= x.start + (x.end - x.start) / 2 && ANGLE.tithi.f(ms) >= 180;
    /* In the purnimanta count used in north India the dark half belongs to the next month, except in an adhika month. */
    const m = dark && !x.adhik ? (x.m + 1) % 12 : x.m;
    const newYear = lunarMonths(y).find(k => k.m === 0 && new Date(k.start).getUTCFullYear() === y);
    return { m, amanta: x.m, adhik: x.adhik, vikram: newYear && ms >= newYear.start ? y + 57 : y + 56 };
  }

  /* ---------- panchang of a day ---------- */
  const CHOG = ['udveg', 'char', 'labh', 'amrit', 'kaal', 'shubh', 'rog'];          // day order, Sunday first is udveg
  const CHOG_DAY = [0, 3, 6, 2, 5, 1, 4];                      // Sunday udveg, Monday amrit, Tuesday rog, ...
  const CHOG_NIGHT_ORDER = [5, 3, 1, 6, 4, 2, 0];              // shubh amrit char rog kaal labh udveg
  const CHOG_NIGHT = [5, 1, 4, 0, 3, 6, 2];
  const HORA = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'], DAYLORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  function panchang(iso, p) {
    const s = sunDay(iso, p), next = sunDay(addDays(iso, 1), p), wd = weekday(iso);
    if (!s.rise || !s.set || !next.rise) return null;
    const day = s.set - s.rise, night = next.rise - s.set, piece = k => ({ start: s.rise + day * (k - 1) / 8, end: s.rise + day * k / 8 });
    const tithi = runs('tithi', s.rise, next.rise), nak = runs('nak', s.rise, next.rise), karana = runs('karana', s.rise, next.rise);
    const chog = (len, from, at) => Array.from({ length: 8 }, (_, k) => ({ key: CHOG[at(k)], start: from + len * k / 8, end: from + len * (k + 1) / 8 }));
    const nightAt = CHOG_NIGHT_ORDER.indexOf(CHOG_NIGHT[wd]);
    const muhurt = day / 15, clip = l => l.map(x => ({ ...x, start: Math.max(x.start, s.rise), end: Math.min(x.end, next.rise) })).filter(x => x.end > x.start);
    const lord = HORA.indexOf(DAYLORD[wd]);
    return {
      iso, wd, rise: s.rise, set: s.set, nextRise: next.rise, moon: moonEvents(iso, p),
      tithi, nak, karana, yoga: runs('yoga', s.rise, next.rise), moonSign: runs('moonSign', s.rise, next.rise), sunSign: Math.floor(sunLon(s.rise) / 30),
      month: lunarMonth(s.rise),
      rahu: piece([8, 2, 7, 5, 6, 4, 3][wd]), yama: piece([5, 4, 3, 2, 1, 7, 6][wd]), gulik: piece([7, 6, 5, 4, 3, 2, 1][wd]),
      abhijit: wd === 3 ? null : { start: s.rise + 7 * muhurt, end: s.rise + 8 * muhurt },
      brahma: { start: s.rise - 96 * 6e4, end: s.rise - 48 * 6e4 },
      bhadra: clip(karana.filter(x => isBhadra(x.n))), panchak: clip(nak.filter(x => x.n >= 22)),
      chogDay: chog(day, s.rise, k => (CHOG_DAY[wd] + k) % 7), chogNight: chog(night, s.set, k => CHOG_NIGHT_ORDER[(nightAt + k) % 7]),
      hora: Array.from({ length: 24 }, (_, k) => k < 12 ? { id: HORA[(lord + k) % 7], start: s.rise + day * k / 12, end: s.rise + day * (k + 1) / 12 } : { id: HORA[(lord + k) % 7], start: s.set + night * (k - 12) / 12, end: s.set + night * (k - 11) / 12 })
    };
  }
  const isBhadra = k => k > 0 && k < 57 && (k - 1) % 7 === 6;

  /* ---------- vrat and festivals ---------- */
  /* Part of the day in which the tithi has to be present. */
  function windowOf(rule, iso, p) {
    const s = sunDay(iso, p), n = sunDay(addDays(iso, 1), p), day = s.set - s.rise, night = n.rise - s.set;
    switch (rule) {
      case 'madhyahna': return [s.rise + day * .4, s.rise + day * .6];
      case 'aparahna': return [s.rise + day * .6, s.rise + day * .8];
      case 'pradosh': return [s.set, s.set + night / 5];
      case 'nishita': return [s.set + night / 2 - night / 30, s.set + night / 2 + night / 30];
      case 'moonrise': { const m = moonEvents(iso, p).rise; return m ? [m, m] : [s.set, s.set]; }
      default: return [s.rise, s.rise];                        // udaya
    }
  }
  /* The civil day for a tithi running from start to end. `late` picks the second of two equal days. */
  function dayFor(rule, start, end, p, late) {
    if (rule === 'akshaya') {                                  // the next morning only if three muhurtas of it remain
      const iso = dayFor('udaya', start, end, p);
      return end - sunDay(iso, p).rise < 144 * 6e4 && start < sunDay(addDays(iso, -1), p).set ? addDays(iso, -1) : iso;
    }
    const first = K.localDate(new Date(start), p.tz), base = isoOf(...first);
    let best = null, bestAmount = 0;
    for (let k = -1; k < 3; k++) {
      const iso = addDays(base, k), [a, b] = windowOf(rule, iso, p);
      const amount = a === b ? (a >= start && a < end ? HOUR : 0) : Math.min(b, end) - Math.max(a, start);
      if (amount > bestAmount + (late ? -6e4 : 6e4)) { best = iso; bestAmount = Math.max(amount, bestAmount); }
    }
    if (best) return best;
    if (rule !== 'udaya') return dayFor('udaya', start, end, p);
    return start >= sunDay(base, p).rise ? base : addDays(base, -1);   // a tithi with no sunrise belongs to the day it starts
  }
  /* Ekadashi: the second of two sunrises; the day before when Dwadashi would end before the next sunrise, so
     that the fast can be broken in it. Vaishnavas move a day on when Dashami is still running at dawn. */
  function ekadashi(start, end, dwadashiEnd, p) {
    let iso = dayFor('udaya', start, end, p);
    const at = d => sunDay(d, p).rise, next = addDays(iso, 1);
    if (at(next) >= start && at(next) < end) iso = next;
    else if (at(iso) >= start && at(iso) < end && dwadashiEnd < at(next)) iso = addDays(iso, -1);
    return { iso, vaishnava: start > at(iso) - 96 * 6e4 ? addDays(iso, 1) : '' };
  }
  const tithiSpan = (month, n) => { const start = n === 0 ? month.start : reach('tithi', n * 12, month.start + (n / 30) * (month.end - month.start)), end = n === 29 ? month.end : reach('tithi', (n + 1) * 12, start + .98 * DAY); return [start, end]; };

  /* [key, amanta month from 0 Chaitra, tithi 0..29, rule, late, shift in days] */
  const YEARLY = [
    ['navsamvat', 0, 0, 'udaya'], ['gangaur', 0, 2, 'udaya'], ['ramnavami', 0, 8, 'madhyahna'], ['hanuman', 0, 14, 'udaya'], ['akshaya', 1, 2, 'akshaya'], ['gangasaptami', 1, 6, 'madhyahna'],
    ['buddha', 1, 14, 'udaya'], ['vatsavitri', 1, 29, 'udaya'], ['gangadussehra', 2, 9, 'udaya'], ['rathyatra', 3, 1, 'udaya'], ['gurupurnima', 3, 14, 'udaya'], ['shivratrisawan', 3, 28, 'nishita'],
    ['hariyaliama', 3, 29, 'udaya'], ['hariyaliteej', 4, 2, 'udaya'], ['nagpanchami', 4, 4, 'udaya'], ['rakhi', 4, 14, 'udaya'], ['janmashtami', 4, 22, 'udaya'], ['hartalika', 5, 2, 'udaya'], ['ganesh', 5, 3, 'madhyahna'],
    ['radha', 5, 7, 'madhyahna'], ['anant', 5, 13, 'udaya'], ['pitrustart', 5, 14, 'udaya'], ['sarvapitru', 5, 29, 'aparahna'], ['navratri', 6, 0, 'udaya'], ['ashtami', 6, 7, 'udaya'], ['navami', 6, 8, 'madhyahna'], ['dussehra', 6, 9, 'aparahna'],
    ['sharad', 6, 14, 'nishita'], ['karwa', 6, 18, 'moonrise'], ['ahoi', 6, 22, 'pradosh'], ['dhanteras', 6, 27, 'pradosh'], ['narak', 6, 28, 'udaya'], ['diwali', 6, 29, 'pradosh'], ['govardhan', 7, 0, 'udaya'], ['bhaidooj', 7, 1, 'aparahna'],
    ['chhath', 7, 5, 'udaya'], ['devuthani', 7, 10, 'ekadashi'], ['kartikpurnima', 7, 14, 'udaya'], ['bhairav', 7, 22, 'nishita'], ['gita', 8, 10, 'ekadashi'], ['mauni', 9, 29, 'udaya'], ['basant', 10, 4, 'udaya'],
    ['mahashivratri', 10, 28, 'nishita'], ['holika', 11, 14, 'pradosh']
  ];
  function festivals(year, p) {
    const out = [], add = (iso, key, x) => { if (iso.startsWith(year + '-')) out.push({ iso, key, ...x }); };
    for (const mo of lunarMonths(year)) {
      const on = (n, rule, late) => dayFor(rule, ...tithiSpan(mo, n), p, late), fast = n => ekadashi(...tithiSpan(mo, n), tithiSpan(mo, n + 1)[1], p);
      if (!mo.adhik) for (const [key, m, n, rule, late] of YEARLY) if (m === mo.m) add(rule === 'ekadashi' ? fast(n).iso : on(n, rule, late), key, { big: true });
      if (!mo.adhik && mo.m === 11) add(addDays(on(14, 'pradosh'), 1), 'holi', { big: true });
      for (const n of [10, 25]) { const e = fast(n); add(e.iso, 'ekadashi', { m: mo.m, dark: n > 14 ? 1 : 0, adhik: mo.adhik, vaishnava: e.vaishnava }); }
      add(on(12, 'pradosh'), 'pradosh', {}); add(on(27, 'pradosh'), 'pradosh', {});
      add(on(14, 'udaya'), 'purnima', { m: mo.m, adhik: mo.adhik });
      const ama = on(29, 'udaya'); if (mo.m !== 5 || mo.adhik || weekday(ama) === 1) add(ama, weekday(ama) === 1 ? 'somvati' : 'amavasya', { m: mo.m, adhik: mo.adhik, big: weekday(ama) === 1 });
      add(on(18, 'moonrise'), 'sankashti', {});
    }
    for (let s = 0; s < 12; s++) {                             // the Sun enters each sign; after sunset it is kept the next day
      const at = reach('sunSign', s * 30, Date.UTC(year, 3 + s, 14)), y = new Date(at).getUTCFullYear(), ms = y === year ? at : reach('sunSign', s * 30, Date.UTC(year, s - 9, 14));
      const iso = isoOf(...K.localDate(new Date(ms), p.tz));
      add(ms > sunDay(iso, p).set ? addDays(iso, 1) : iso, 'sankranti', { sign: s, at: ms, big: s === 0 || s === 9 });
    }
    return out.sort((a, b) => a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : (b.big ? 1 : 0) - (a.big ? 1 : 0));
  }
  /* Pitru Paksha: the day for each tithi's shraddh, taken in the afternoon. */
  function pitruPaksha(year, p) {
    const mo = lunarMonths(year).find(x => x.m === 5 && !x.adhik && new Date(x.start).getUTCFullYear() === year);
    return Array.from({ length: 16 }, (_, k) => ({ n: 14 + k, iso: dayFor('aparahna', ...tithiSpan(mo, 14 + k), p) }));
  }

  /* ---------- shubh muhurat ---------- */
  const RIKTA = [3, 8, 13], SOFT = [1, 2, 4, 6, 9, 10, 11, 12];
  const RULES = {
    vivah: { nak: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26], sun: [0, 1, 2, 7, 9, 10], asta: true, night: true, hours: 3 },
    griha: { nak: [3, 4, 11, 13, 16, 20, 25, 26], days: [1, 3, 4, 5], tithi: [...SOFT, 14], months: [1, 2, 10, 11, 8, 7], sun: [0, 1, 2, 7, 9, 10], asta: true, hours: 2 },
    vahan: { nak: [0, 4, 6, 7, 12, 13, 14, 16, 21, 22, 23, 26], days: [1, 3, 4, 5], tithi: [0, ...SOFT, 14], hours: 2 },
    vyapar: { nak: [0, 3, 4, 7, 11, 12, 13, 16, 20, 25, 26], days: [1, 3, 4, 5], tithi: SOFT, hours: 2 },
    bhumi: { nak: [4, 6, 8, 9, 10, 15, 16, 18, 19, 24, 26], days: [4, 5], tithi: [0, ...SOFT, 14], hours: 2 },
    naam: { nak: [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26], days: [1, 3, 4, 5], tithi: [0, ...SOFT], hours: 2 },
    mundan: { nak: [0, 4, 6, 7, 12, 13, 14, 17, 21, 22, 23, 26], days: [1, 3, 4, 5], tithi: SOFT, sun: [9, 10, 0, 1, 2], hours: 2 }
  };
  const BAD_YOGA = [0, 5, 8, 9, 12, 14, 16, 18, 26];
  const apart = (id, ms) => { const t = time(ms); return Math.abs(mod(K.sidereal(id, t) - K.sidereal('Sun', t) + 180, 360) - 180); };
  const asta = ms => { const t = time(ms), v = mod(K.sidereal('Venus', time(ms + HOUR)) - K.sidereal('Venus', t), 360) > 180; return apart('Jupiter', ms) < 11 ? 'Jupiter' : apart('Venus', ms) < (v ? 8 : 10) ? 'Venus' : ''; };
  const chaturmas = ms => { const l = lunarMonth(ms), n = Math.floor(ANGLE.tithi.f(ms) / 12); return (l.amanta === 3 && n >= 10) || [4, 5, 6].includes(l.amanta) || (l.amanta === 7 && n < 10); };
  /* Good windows in one calendar month: {iso, start, end, nak, tithi}. `stop` lists month-level reasons for none. */
  function muhurat(kind, year, month, p) {
    const r = RULES[kind], out = [], stop = new Set(), days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    for (let d = 1; d <= days; d++) {
      const iso = isoOf(year, month, d), s = sunDay(iso, p), n = sunDay(addDays(iso, 1), p);
      if (!s.rise || !s.set || !n.rise) continue;
      const wd = weekday(iso), from = s.rise, to = r.night ? n.rise : s.set, l = lunarMonth(from), sun = Math.floor(sunLon(from) / 30);
      if (l.adhik) { stop.add('adhik'); continue; }
      if (r.sun && !r.sun.includes(sun)) { stop.add(sun === 8 || sun === 11 ? 'kharmas' : [3, 4, 5, 6].includes(sun) ? 'chaturmas' : 'solar'); continue; }
      if (r.asta && chaturmas(from)) { stop.add('chaturmas'); continue; }
      if (r.months && !r.months.includes(l.m)) { stop.add('lunar'); continue; }
      if (l.amanta === 5 && ANGLE.tithi.f(from) >= 180) { stop.add('pitru'); continue; }
      if (r.asta) { const a = asta(from); if (a) { stop.add(a === 'Jupiter' ? 'guruasta' : 'shukraasta'); continue; } }
      if (r.days && !r.days.includes(wd)) continue;
      for (const nk of runs('nak', from, to)) {
        if (!r.nak.includes(nk.n)) continue;
        let a = nk.start, b = nk.end;
        /* first quarter of Magha and Mula and last quarter of Revati are left out for marriage */
        if (kind === 'vivah' && (nk.n === 9 || nk.n === 18)) a += (b - a) / 4;
        if (kind === 'vivah' && nk.n === 26) b -= (b - a) / 4;
        let free = [[Math.max(a, from), Math.min(b, to)]];
        const cut = (x, y) => { free = free.flatMap(([m, q]) => y <= m || x >= q ? [[m, q]] : [[m, x], [y, q]].filter(z => z[1] > z[0])); };
        for (const x of runs('karana', from, to)) if (isBhadra(x.n) || x.n >= 57) cut(x.start, x.end);
        for (const x of runs('tithi', from, to)) if (RIKTA.includes(x.n % 15) || x.n === 29 || (r.tithi && !r.tithi.includes(x.n % 15 === 14 && x.n < 15 ? 14 : x.n % 15))) cut(x.start, x.end);
        for (const x of runs('yoga', from, to)) if (BAD_YOGA.includes(x.n)) cut(x.start, x.end);
        for (const [x, y] of free) if (y - x >= r.hours * HOUR) out.push({ iso, wd, start: x, end: y, nak: nk.n, tithi: Math.floor(ANGLE.tithi.f((x + y) / 2) / 12) });
      }
    }
    return { list: out, stop: [...stop] };
  }

  const api = { panchang, festivals, pitruPaksha, muhurat, runs, lunarMonth, RULES: Object.keys(RULES), addDays, weekday };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Almanac = api;
})(typeof self !== 'undefined' ? self : globalThis);
