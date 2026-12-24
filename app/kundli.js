/* Vedic chart calculations. Needs astronomy.js (Astronomy Engine, MIT).
   Sidereal zodiac with Lahiri ayanamsa, mean Rahu/Ketu, whole-sign houses. */
(function (root) {
  const A = root.Astronomy || require('./astronomy.js');
  const RAD = Math.PI / 180;
  const mod = (x, n) => ((x % n) + n) % n;
  const NAK = 360 / 27;
  const YEAR = 365.25 * 864e5;
  const centuries = t => t.tt / 36525;

  const ayanamsa = t => { const T = centuries(t); return 23.857092 + (5028.796195 * T + 1.1054348 * T * T) / 3600; };

  /* Ecliptic longitude measured from the true equinox of date, then nutation removed. */
  const nutation = t => A.e_tilt(t).dpsi / 3600;
  function tropical(body, t) {
    if (body === 'Moon') return A.EclipticGeoMoon(t).lon;
    if (body === 'Rahu') { const T = centuries(t); return mod(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T, 360) + nutation(t); }
    const v = A.RotateVector(A.Rotation_EQJ_ECT(t), A.GeoVector(body, t, true));
    return mod(Math.atan2(v.y, v.x) / RAD, 360);
  }
  const sidereal = (body, t) => mod(tropical(body, t) - nutation(t) - ayanamsa(t), 360);

  function ascendant(t, lat, lon) {
    const ramc = (A.SiderealTime(t) * 15 + lon) * RAD;
    const eps = A.e_tilt(t).tobl * RAD;
    const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * RAD) * Math.sin(eps))) / RAD;
    return mod(asc - nutation(t) - ayanamsa(t), 360);
  }

  function midheaven(t, lon) {
    const ramc = (A.SiderealTime(t) * 15 + lon) * RAD, eps = A.e_tilt(t).tobl * RAD;
    return mod(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) / RAD - nutation(t) - ayanamsa(t), 360);
  }

  const nakOf = lon => { const n = Math.floor(lon / NAK); return { nak: n, pada: Math.floor((lon - n * NAK) / (NAK / 4)) + 1 }; };
  const elong = t => mod(tropical('Moon', t) - tropical('Sun', t), 360);
  const tithiOf = t => Math.floor(elong(t) / 12);            // 0..29, 14 = Purnima, 29 = Amavasya

  /* Wall-clock time in an IANA zone -> UTC. Covers historic offsets such as Indian war time. */
  function toUTC(y, m, d, h, mi, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const wall = Date.UTC(y, m - 1, d, h, mi);
    const offset = ms => { const p = {}; f.formatToParts(ms).forEach(x => { p[x.type] = +x.value; }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms; };
    let ms = wall - offset(wall);
    ms = wall - offset(ms);
    return new Date(ms);
  }

  function riseSet(dayStartUTC, lat, lon) {
    const o = new A.Observer(lat, lon, 0);
    const r = A.SearchRiseSet('Sun', o, 1, dayStartUTC, 1), s = A.SearchRiseSet('Sun', o, -1, dayStartUTC, 1);
    return { rise: r && r.date, set: s && s.date };
  }

  const LORDS = [['Ketu', 7], ['Venus', 20], ['Sun', 6], ['Moon', 10], ['Mars', 7], ['Rahu', 18], ['Jupiter', 16], ['Saturn', 19], ['Mercury', 17]];
  function dasha(moon, birthMs) {
    const n = Math.floor(moon / NAK), passed = moon / NAK - n;
    let at = birthMs - passed * LORDS[n % 9][1] * YEAR;
    return LORDS.map((_, k) => {
      const i = (n + k) % 9, [lord, yrs] = LORDS[i], start = at, end = at + yrs * YEAR;
      let s = start;
      const sub = LORDS.map((_, j) => { const [l, y] = LORDS[(i + j) % 9], b = s; s += yrs * y / 120 * YEAR; return { lord: l, start: b, end: s }; });
      at = end;
      return { lord, start, end, sub };
    });
  }

  const BODIES = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu'];
  /* Calendar date in a time zone. */
  const localDate = (date, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date).split('-').map(Number);
  function chart(b) {                                          // {y,m,d,h,mi,lat,lon,tz} or {utc,lat,lon,tz}
    if (b.utc) { const [y, m, d] = localDate(b.utc, b.tz); b = { ...b, y, m, d }; }
    const date = b.utc || toUTC(b.y, b.m, b.d, b.h, b.mi, b.tz), t = A.MakeTime(date), later = t.AddDays(0.02);
    const asc = ascendant(t, b.lat, b.lon), lagna = Math.floor(asc / 30);
    const place = (id, lon, retro) => ({ id, lon, retro, sign: Math.floor(lon / 30), deg: lon % 30, house: mod(Math.floor(lon / 30) - lagna, 12) + 1, nav: Math.floor(lon * 9 / 30) % 12, ...nakOf(lon) });
    const planets = BODIES.map(id => {
      const lon = sidereal(id, t);
      const speed = mod(sidereal(id, later) - lon + 180, 360) - 180;
      return place(id, lon, id !== 'Rahu' && speed < 0);
    });
    planets.push(place('Ketu', mod(planets[7].lon + 180, 360), false));
    const sun = planets[0], moon = planets[1], mars = planets[2];
    const day = riseSet(toUTC(b.y, b.m, b.d, 0, 0, b.tz), b.lat, b.lon);
    const wd = new Date(Date.UTC(b.y, b.m - 1, b.d)).getUTCDay();
    const from = s => mod(mars.sign - s, 12) + 1, M = [1, 4, 7, 8, 12];
    return {
      utc: date, asc: place('Lagna', asc, false), mc: midheaven(t, b.lon), lagna, planets, moonAge: elong(t),
      tithi: tithiOf(t), yoga: Math.floor(mod(sun.lon + moon.lon, 360) / NAK),
      vara: day.rise && date < day.rise ? (wd + 6) % 7 : wd,   // the Hindu day starts at sunrise
      sunrise: day.rise, sunset: day.set,
      dasha: dasha(moon.lon, date.getTime()),
      mangal: { lagna: M.includes(from(lagna)), moon: M.includes(from(moon.sign)), houseLagna: from(lagna), houseMoon: from(moon.sign) },
      ayanamsa: ayanamsa(t)
    };
  }

  const HARIDWAR = { lat: 29.9426, lon: 78.1517, tz: 'Asia/Kolkata' };
  function panchang(y, m, d, p = HARIDWAR) {                   // values at sunrise
    const s = riseSet(toUTC(y, m, d, 0, 0, p.tz), p.lat, p.lon), t = A.MakeTime(s.rise), moon = sidereal('Moon', t);
    return { sunrise: s.rise, sunset: s.set, tithi: tithiOf(t), ...nakOf(moon), vara: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
  }

  /* Start and end instants of each Amavasya tithi after `from`. */
  function amavasyas(from, count) {
    const out = [];
    let at = A.MakeTime(from);
    while (out.length < count) {
      const start = A.SearchMoonPhase(348, at, 32), end = A.SearchMoonPhase(0, start, 3);
      out.push({ start: start.date, end: end.date });
      at = end.AddDays(20);
    }
    return out;
  }

  const api = { chart, panchang, amavasyas, sidereal, tropical, ayanamsa, nutation, nakOf, riseSet, localDate, ascendant, midheaven, toUTC, HARIDWAR };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Kundli = api;
})(typeof self !== 'undefined' ? self : globalThis);
