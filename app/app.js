{
const PHONE = '919837436389', IST = 'Asia/Kolkata';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pad = n => String(n).padStart(2, '0');
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: keep going without saving */ } }
};
let lang = 'hi';                                   // same key as the main website
try { if (localStorage.getItem('nsm-lang') === 'en') lang = 'en'; } catch { }
const i = () => (lang === 'hi' ? 0 : 1);
const pick = a => a[i()];
const t = k => STR[k][i()];

/* ---------- state ---------- */
const emptyBooking = () => ({ pooja: null, date: '', slot: 0, name: '', phone: '', gotra: '', city: '', people: 0, depName: '', rel: '', died: '', more: '' });
const emptyBirth = () => ({ name: '', d: '', m: '', y: '', h: '', mi: '', ap: '', place: null, placeText: '' });
let pending = null;
let bk = { ...emptyBooking(), ...store.get('ns-draft-booking', {}) };
let kd = { ...emptyBirth(), ...store.get('ns-draft-birth', {}) };
let bookings = store.get('ns-bookings', []), kundlis = store.get('ns-kundlis', []);
const emptyConsult = () => ({ kundli: '', mode: 0, qs: [], own: '', date: '', slot: 0, name: '', phone: '' });
let cn = { ...emptyConsult(), ...store.get('ns-draft-consult', {}) };
const HWR = ['Haridwar', 'Uttarakhand', 29.94791, 78.16025, ''];
let pn = { place: HWR, placeText: HWR[0], ...store.get('ns-place', {}) };                  // place for panchang, vrat and muhurat
let ml = { boy: '', girl: '', ...store.get('ns-milan', {}) }, milanFor = '', milanErr = '';
let panDate = '', vratYear = 0, vratFilter = 'big', muhKind = 'vivah', muhMonth = '', varshAge = null, goDate = '', listQuery = '', listAll = false;
let ank = { d: '', m: '', y: '', name: '' }, ankShown = null;
let tab = 'sum', vargaPick = '1', login = { step: 'phone', phone: '', busy: false, err: '', sync: '' };
let lastSent = null, removed = null, errors = {}, installEvent = null, canInstall = false;
const saveDraft = () => { store.set('ns-draft-booking', bk); store.set('ns-draft-birth', kd); store.set('ns-draft-consult', cn); store.set('ns-place', pn); store.set('ns-milan', ml); };

/* ---------- dates ---------- */
const istToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const isoIST = d => new Intl.DateTimeFormat('en-CA', { timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const split = iso => iso.split('-').map(Number);
const wday = iso => { const [y, m, d] = split(iso); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
const fmtDate = (iso, L = i()) => { const [y, m, d] = split(iso); return `${VARA[wday(iso)][L]}, ${d} ${MONTH[m - 1][L]} ${y}`; };
const clock = (date, tz = IST) => date ? new Intl.DateTimeFormat('en-IN', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(date).toUpperCase() : '–';
const shortDT = d => { const [, m, day] = split(isoIST(d)); return `${day} ${pick(MONTH[m - 1])}, ${clock(d)}`; };
const monthYear = ms => { const d = new Date(ms); return `${pick(MONTH[d.getUTCMonth()])} ${d.getUTCFullYear()}`; };
const dayMonthYear = ms => { const [y, m, d] = split(isoIST(new Date(ms))); return `${d} ${pick(MONTH[m - 1])} ${y}`; };
const tithiName = (n, L = i()) => n === 14 ? TITHI[14][L] : n === 29 ? TITHI[15][L] : `${PAKSHA[n < 15 ? 0 : 1][L]} ${TITHI[n % 15][L]}`;

const panCache = {};
const panchang = iso => panCache[iso] ??= Kundli.panchang(...split(iso));
/* The Amavasya day is the first sunrise inside the tithi, or the day it starts if there is none. */
let amaCache;
function amavasyas() {
  const today = istToday();
  if (amaCache?.today === today) return amaCache.list;
  const list = Kundli.amavasyas(new Date(Date.now() - 3 * 864e5), 6).map(a => {
    let iso = isoIST(a.start);
    for (let k = 0; k < 3; k++) {
      const x = isoIST(new Date(a.start.getTime() + k * 864e5)), r = panchang(x).sunrise;
      if (r >= a.start && r <= a.end) { iso = x; break; }
    }
    return { ...a, iso, mon: wday(iso) === 1 };
  }).filter(a => a.iso >= today).slice(0, 4);
  amaCache = { today, list };
  return list;
}

/* ---------- small pieces ---------- */
const IC = {
  home: '<path d="M12 3l2.2 4H9.8zM6 9h12v2H6zM7 11v10M17 11v10M4 21h16M10 21v-5a2 2 0 0 1 4 0v5"/>',
  book: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  kundli: '<path d="M4 4h16v16H4zM4 4l16 16M20 4L4 20M12 4l8 8-8 8-8-8z"/>',
  guru: '<path d="M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM5 20c0-4 3-7 7-7s7 3 7 7zM12 1v1.5M9 13.5l3 3 3-3"/>',
  user: '<path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const err = k => errors[k] ? `<p class="err" id="${k}-err">${t(errors[k])}</p>` : '';
const inv = k => errors[k] ? `aria-invalid="true" aria-describedby="${k}-err"` : '';
const field = (o, id, label, attr = '', hint = '') => `<div class="f"><label for="${id}">${t(label)}</label><input id="${id}" value="${esc(o[id.split('-')[1]])}" ${attr} ${inv(id)}>${hint ? `<span class="hint">${t(hint)}</span>` : ''}${err(id)}</div>`;
const sel = (id, label, opts, val) => `<select id="${id}" aria-label="${t(label)}" ${inv(id)}><option value="">${t(label)}</option>${opts.map(([v, x]) => `<option value="${v}" ${String(v) === String(val) ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
const range = (a, b) => Array.from({ length: Math.abs(b - a) + 1 }, (_, k) => a + (b > a ? k : -k));
const sum = rows => `<dl class="sum">${rows.filter(r => r[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
const facts = rows => `<dl class="facts">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

/* ---------- home ---------- */
function vHome() {
  const p = panchang(istToday()), a = amavasyas()[0];
  return `<section class="hero"><img src="img/gate.jpg" alt="${pick(['मंदिर का मुख्य द्वार', 'Main gate of the temple'])}">
    <div class="in"><h1>${t('brand')}</h1><p>${t('heroP')}</p>
    <div class="two"><a class="btn" href="#booking">${icon('book')}${t('bBook')}</a><a class="btn gold" href="#kundli">${icon('kundli')}${t('bKundli')}</a></div><a class="btn line light full" href="#consult" style="margin-top:12px">${icon('guru')}${t('bConsult')}</a></div></section>
  <section class="band"><div class="pad"><h2>${t(a.mon ? 'somvati' : 'nextAma')}</h2><p>${fmtDate(a.iso)}</p><p class="small">${shortDT(a.start)} – ${shortDT(a.end)}</p>
    <button class="btn gold" data-act="book-date" data-v="${a.iso}">${t('bookThis')}</button></div></section>
  <section class="pad"><h2>${t('today')}</h2><p class="muted" style="margin-top:2px">${fmtDate(istToday())}</p>
    ${facts([[t('tithi'), tithiName(p.tithi)], [t('nak'), pick(NAKS[p.nak])], [t('sunrise'), clock(p.sunrise)], [t('sunset'), clock(p.sunset)]])}
    <p class="muted small">${t('atSunrise')}</p><a class="btn line full" href="#panchang">${pick(PT.tools.panchang)}: ${PT.tools.panchang[2 + i()]}</a></section>
  <section class="pad" style="padding-top:8px"><h2>${pick(PT.toolsH)}</h2>${Pro.tools(proHelpers(), 'panchang')}</section>
  <section class="pad" style="padding-top:8px"><h2>${t('contact')}</h2><div><p class="lead">${t('pandit')}</p><p><b>98374 36389</b></p><p class="muted">${t('addr')}</p></div>
    <div class="row"><a class="btn" href="tel:+${PHONE}">${t('call')}</a><a class="btn wa" target="_blank" rel="noopener" href="${waLink('जय श्री नारायण शास्त्री जी, मुझे पूजा के बारे में जानकारी चाहिए।')}">${t('wa')}</a><a class="btn line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=29.9425578,78.1517198">${t('map')}</a></div>
    ${canInstall ? `<div class="note"><h3>${t('install')}</h3>${installEvent ? `<button class="btn full" data-act="install" style="margin-top:10px">${t('install')}</button>` : `<p class="small">${t('installHow')}</p>`}</div>` : ''}
    <div class="foot small muted"><p><a href="https://narayanishila.com" target="_blank" rel="noopener">${t('site')}</a></p><p>${t('credit')}</p></div></section>`;
}

/* ---------- booking ---------- */
const steps = n => `<ol class="steps">${['s1', 's2', 's3'].map((s, k) => `<li class="${k <= n ? 'on' : ''}" ${k === n ? 'aria-current="step"' : ''}>${t(s)}</li>`).join('')}</ol>`;
const navRow = (back, act, label) => `<div class="row"><a class="btn line" href="#${back}">${t('back')}</a><button class="btn" data-act="${act}">${t(label)}</button></div>`;

function vPooja() {
  return `<section class="pad"><h1>${t('h1')}</h1>${steps(0)}
    <div class="pick" role="radiogroup" aria-label="${t('h1')}">${POOJAS.map((p, k) => `<label><input type="radio" name="pooja" id="b-pooja-${k}" value="${k}" ${bk.pooja === k ? 'checked' : ''}><b>${pick(p)}</b><span>${p[2 + i()]}</span></label>`).join('')}</div>
    ${err('b-pooja')}<button class="btn full" data-act="to-date">${t('next')}</button></section>`;
}
function dayInfo() {
  if (!bk.date || bk.date < istToday()) return '';
  const p = panchang(bk.date);
  return `<b>${fmtDate(bk.date)}</b><br>${t('onDay')}: ${tithiName(p.tithi)}, ${pick(NAKS[p.nak])} ${pick(['नक्षत्र', 'nakshatra'])}`;
}
const amaChips = () => amavasyas().map(a => `<button data-act="date" data-v="${a.iso}" aria-pressed="${bk.date === a.iso}">${fmtDate(a.iso)}<small>${a.mon ? t('somvati') + ' · ' : ''}${shortDT(a.start)} – ${shortDT(a.end)}</small></button>`).join('');
function vDate() {
  return `<section class="pad"><h1>${t('h2')}</h1>${steps(1)}
    <div class="f"><label for="b-date">${t('otherDate')}</label><input type="date" id="b-date" min="${istToday()}" value="${esc(bk.date)}" ${inv('b-date')}>${err('b-date')}</div>
    <p class="note" id="day-info" aria-live="polite" ${dayInfo() ? '' : 'hidden'}>${dayInfo()}</p>
    <div class="f"><span class="lab">${t('amaDates')}</span><div class="chips" id="ama">${amaChips()}</div></div>
    <div class="f"><span class="lab">${t('time')}</span><div class="chips">${SLOTS.map((s, k) => `<button data-act="slot" data-v="${k}" aria-pressed="${bk.slot === k}">${pick(s)}</button>`).join('')}</div></div>
    ${navRow('booking', 'to-details', 'next')}</section>`;
}
function vDetails() {
  return `<section class="pad"><h1>${t('h3')}</h1>${steps(2)}
    <fieldset><legend>${t('yours')}</legend>${field(bk, 'b-name', 'name', 'autocomplete="name" maxlength="80"')}
      ${field(bk, 'b-phone', 'phone', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="20"')}
      <div class="g2">${field(bk, 'b-gotra', 'gotra', 'maxlength="60"', 'gotraHint')}${field(bk, 'b-city', 'city', 'maxlength="80"')}</div>
      <div class="f"><span class="lab">${t('people')}</span><div class="chips">${PEOPLE.map((s, k) => `<button data-act="people" data-v="${k}" aria-pressed="${bk.people === k}">${pick(s)}</button>`).join('')}</div></div></fieldset>
    <fieldset style="margin-top:28px"><legend>${t('dep')}</legend><p class="muted small" style="margin-top:-14px">${t('depHint')}</p>
      ${field(bk, 'b-depName', 'depName', 'maxlength="80"')}<div class="g2">${field(bk, 'b-rel', 'rel', 'maxlength="60"', 'relHint')}${field(bk, 'b-died', 'died', 'maxlength="60"', 'diedHint')}</div>
      <div class="f"><label for="b-more">${t('more')}</label><textarea id="b-more" maxlength="500">${esc(bk.more)}</textarea></div></fieldset>
    ${navRow('booking-date', 'to-review', 'review')}</section>`;
}
const bookingRows = (b, L) => [
  [STR.pooja[L], POOJAS[b.pooja][L]], [STR.date[L], fmtDate(b.date, L)], [STR.time[L], SLOTS[b.slot][L]],
  [STR.name[L], b.name], [STR.phone[L], b.phone], [STR.gotra[L], b.gotra], [STR.city[L], b.city], [STR.people[L], PEOPLE[b.people][L]],
  [STR.depName[L], b.depName], [STR.rel[L], b.rel], [STR.died[L], b.died], [STR.more[L], b.more]].filter(r => r[1]);
/* Shastri ji always gets the message in Hindi. */
const bookingText = b => `जय श्री नारायण शास्त्री जी 🙏\nनारायणी शिला मंदिर में पूजा बुक करनी है।\n\n*संदर्भ:* ${b.ref}\n${bookingRows(b, 0).map(([a, x]) => `*${a}:* ${x}`).join('\n')}\n\nकृपया तिथि, समय और दक्षिणा बता दें।`;
function vReview() {
  makeRef(bk, 'NS');
  pending = { ...bk, kind: 'pooja' };
  return `<section class="pad"><h1>${t('revH')}</h1>${sum(bookingRows(bk, i()))}<p class="note">${t('revP')}</p>
    <a class="btn wa full" id="send" target="_blank" rel="noopener" href="${esc(waLink(bookingText(bk)))}">${t('sendWa')}</a>
    <a class="btn line full" href="#booking-details">${t('edit')}</a></section>`;
}
function vSent() {
  const b = lastSent;
  return `<section class="pad"><h1>${t('sentH')}</h1><p>${t('sentP')}</p>${sum([[t('ref'), b.ref], ...rowsOf(b)])}
    <a class="btn wa full" target="_blank" rel="noopener" href="${esc(waLink(textOf(b)))}">${t('again')}</a>
    <div class="row"><button class="btn line" data-act="copy" data-v="${b.ref}">${t('copy')}</button><a class="btn line" href="tel:+${PHONE}">${t('call')}</a></div>
    <div class="row"><a class="btn line" href="#saved">${t('goList')}</a><a class="btn line" href="#home">${t('tHome')}</a></div></section>`;
}
function checkPhone(s) {
  const raw = s.trim(), d = raw.replace(/\D/g, '');
  if (/[^\d\s()+.-]/.test(raw)) return false;
  if (raw.startsWith('+') && !d.startsWith('91')) return d.length >= 8 && d.length <= 15;
  return /^(91|0)?[6-9]\d{9}$/.test(d);
}

/* ---------- kundli form ---------- */
let cities = null, citiesFailed = false;
const loadCities = () => cities || citiesFailed === 'busy' ? null : (citiesFailed = 'busy', fetch('data/cities.json').then(r => { if (!r.ok) throw r.status; return r.json(); })
  .then(c => { cities = c.map(r => [...r, (' ' + r[0] + ' ' + r[5]).toLowerCase()]); citiesFailed = false; showPlaces(); }).catch(() => { citiesFailed = true; showPlaces(); }));
function findPlaces(q) {
  q = q.trim().toLowerCase().normalize('NFC');
  if (q.length < 2) return [];
  const hit = [];
  for (let k = 0; k < cities.length && hit.length < 60; k++) if (cities[k][6].includes(' ' + q)) hit.push(k);
  return hit.sort((a, b) => (cities[b][0].toLowerCase() === q) - (cities[a][0].toLowerCase() === q)).slice(0, 7);
}
const placeState = () => ($('p-place') ? pn : kd);
function showPlaces() {
  const box = $('places'), at = placeState(); if (!box) return;
  if (at.place || at.placeText.trim().length < 2) { box.innerHTML = ''; return; }
  if (!cities) { box.innerHTML = citiesFailed === true ? `<p class="err" style="padding:10px 13px">${t('loadFail')}</p>` : ''; return; }
  const f = findPlaces(at.placeText);
  box.innerHTML = f.length ? f.map(k => `<button type="button" data-act="place" data-v="${k}">${esc(cities[k][0])} <small>${esc(cities[k][1])}</small></button>`).join('') : `<p style="padding:10px 13px">${t('noPlace')}</p>`;
}
function vKundli() {
  const yr = +istToday().slice(0, 4);
  return `<section class="pad"><div><h1>${t('kH')}</h1><p class="muted">${milanFor ? pick(PT[milanFor === 'boy' ? 'forBoy' : 'forGirl']) : t(Cloud.user() ? 'kPcloud' : 'kP')}</p></div>
    <fieldset>${field(kd, 'k-name', 'kName', 'maxlength="80"')}
    <div class="f"><span class="lab">${t('dob')}</span><div class="trio">${sel('k-d', 'day', range(1, 31).map(x => [x, x]), kd.d)}${sel('k-m', 'month', MONTH.map((m, k) => [k + 1, pick(m)]), kd.m)}${sel('k-y', 'year', range(yr, 1900).map(x => [x, x]), kd.y)}</div>${err('k-d')}</div>
    <div class="f"><span class="lab">${t('tob')}</span><div class="trio">${sel('k-h', 'hour', [12, ...range(1, 11)].map(x => [x, x]), kd.h)}${sel('k-ap', 'ampm', DAYPART.map((m, k) => [k, pick(m)]), kd.ap)}${sel('k-mi', 'minute', range(0, 59).map(x => [x, pad(x)]), kd.mi)}</div><span class="hint">${t('tobHint')}</span>${err('k-h')}</div>
    <div class="f"><label for="k-place">${t('pob')}</label><input id="k-place" autocomplete="off" maxlength="80" value="${esc(kd.place ? kd.place[0] + ', ' + kd.place[1] : kd.placeText)}" ${inv('k-place')}><div class="places" id="places"></div><span class="hint">${t('pobHint')}</span>${err('k-place')}</div>
    </fieldset><button class="btn full" data-act="make">${t('make')}</button></section>
    ${milanFor ? '' : `<section class="pad" style="padding-top:8px"><h2>${pick(PT.toolsH)}</h2>${Pro.tools(proHelpers(), 'kundli')}</section>`}`;
}
const birthOf = k => ({ y: +k.y, m: +k.m, d: +k.d, h: (+k.h % 12) + 12 * +k.ap, mi: +k.mi, lat: k.place[2], lon: k.place[3], tz: k.place[4] || IST });
function checkBirth() {
  const e = {}, { y, m, d } = { y: +kd.y, m: +kd.m, d: +kd.d };
  if (!kd.name.trim()) e['k-name'] = 'eName';
  const x = new Date(Date.UTC(y, m - 1, d));
  if (!y || !m || !d || x.getUTCMonth() !== m - 1 || x.getUTCDate() !== d) e['k-d'] = 'eDob';
  if (kd.h === '' || kd.mi === '' || kd.ap === '') e['k-h'] = 'eTob';
  if (!kd.place) e['k-place'] = 'ePob';
  if (!Object.keys(e).length) { const b = birthOf(kd); if (Kundli.toUTC(b.y, b.m, b.d, b.h, b.mi, b.tz) > new Date()) e['k-d'] = 'eFuture'; }
  return e;
}

/* ---------- kundli result ---------- */
/* North Indian chart on a 400 square: [planet x, planet y, planets per row, sign x, sign y] for houses 1 to 12. */
const HOUSE = [[200, 88, 3, 200, 172], [100, 30, 4, 100, 78], [30, 100, 1, 78, 100], [92, 200, 3, 172, 200], [30, 300, 1, 78, 300], [100, 370, 4, 100, 322], [200, 312, 3, 200, 228], [300, 370, 4, 300, 322], [370, 300, 1, 322, 300], [308, 200, 3, 228, 200], [370, 100, 1, 322, 100], [300, 30, 4, 300, 78]];
function drawChart(lagna, list, label) {
  const by = Array.from({ length: 12 }, () => []);
  list.forEach(([id, sign, retro]) => by[(sign - lagna + 12) % 12].push(GRAHA[id][2 + i()] + (retro ? pick(['(व)', '(R)']) : '')));
  return `<svg viewBox="-3 -3 406 406" role="img" aria-label="${label}"><path d="M0 0H400V400H0ZM0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z"/>${HOUSE.map(([x, y, per, sx, sy], h) => {
    const names = by[h], rows = [];
    for (let k = 0; k < names.length; k += per) rows.push(names.slice(k, k + per));
    const gap = per === 1 ? Math.min(25, 150 / Math.max(rows.length, 1)) : 25;
    const shift = per === 4 ? (rows.length - 1) * (h === 1 || h === 11 ? 10 : -10) : 0;
    return `<text class="s" x="${sx}" y="${sy}">${(lagna + h) % 12 + 1}</text>` + rows.map((r, k) => `<text x="${x}" y="${y + shift + (k - (rows.length - 1) / 2) * gap}">${r.join(' ')}</text>`).join('');
  }).join('')}</svg>`;
}
const degree = d => { const m = Math.floor(d * 60); return `${Math.floor(m / 60)}° ${pad(m % 60)}′`; };
let chartCache = {};
function chartOf(k) {
  const b = birthOf(k), key = JSON.stringify(b);
  if (chartCache.key !== key) chartCache = { key, c: Kundli.chart(b) };
  return chartCache.c;
}
const nakText = (p, L = i()) => `${NAKS[p.nak][L]}, ${STR.charan[L]} ${p.pada}`;
const birthLine = (k, L = i()) => `${k.d} ${MONTH[k.m - 1][L]} ${k.y}, ${k.h}:${pad(k.mi)} ${['AM', 'PM'][k.ap]}`;
const helpers = () => ({ t, pick, i, drawChart, facts, nakText, tithiName, clock, degree, monthYear, dayMonthYear, tz: kd.place[4] || IST });
const ageNow = () => { const b = birthOf(kd), [y, m, d] = split(istToday()); return Math.max(0, Math.min(100, y - b.y - (m < b.m || (m === b.m && d < b.d) ? 1 : 0))); };
/* Helpers for Pro pages that do not need a kundli, and for the ones that do. */
const proHelpers = () => ({ t, pick, i, esc, sel, drawChart, facts, nakText, tithiName, clock, degree, monthYear, dayMonthYear, fmtDate, birthLine, canPrint, today: istToday() });
const kundliHelpers = () => ({ ...proHelpers(), ...helpers(), b: birthOf(kd), age: varshAge ?? ageNow(), gdate: goDate || istToday() });
const chartHead = () => `<div><h1>${esc(kd.name)}</h1><p class="muted">${birthLine(kd)}<br>${esc(kd.place[0])}, ${esc(kd.place[1])}</p></div>`;
const inApp = / NSApp\//.test(navigator.userAgent);
const canPrint = inApp || !/claude/.test(location.hostname + document.referrer);
function vChart() {
  return `<section class="pad" style="padding-bottom:0">${chartHead()}
    <div class="tabs" role="tablist">${Object.keys(RT.tabs).map(k => `<button role="tab" data-act="tab" data-v="${k}" aria-selected="${k === tab}">${pick(RT.tabs[k])}</button>`).join('')}</div></section>
    ${Pro.has(tab) ? Pro.tab(kundliHelpers(), chartOf(kd), tab) : Report.tab(helpers(), chartOf(kd), tab, vargaPick)}
  <section class="pad"><h2>${pick(PT.partsH)}</h2><div class="tools three">${Object.keys(RT.tabs).map(k => `<button data-act="tab-top" data-v="${k}" ${k === tab ? 'aria-current="true"' : ''}><b>${pick(RT.tabs[k])}</b></button>`).join('')}</div></section>
  <section class="pad"><div class="note"><h3>${t('ask')}</h3><p style="margin:4px 0 12px">${t('askP')}</p><button class="btn full" data-act="ask-guru" data-v="">${icon('guru')}${t('bConsult')}</button></div>
    <div class="row"><a class="btn line" href="#kundli-full">${pick(RT.full)}</a><a class="btn line" href="#kundli">${t('editK')}</a><button class="btn line" data-act="new-kundli">${t('newK')}</button></div></section>`;
}
function vFull() {
  return `<section class="pad noprint"><div class="row">${canPrint ? `<button class="btn" data-act="print">${pick(RT.savePdf)}</button>` : ''}<a class="btn line" href="#kundli-chart">${pick(RT.backK)}</a></div></section>
    <div class="report"><section class="pad"><p class="muted">${t('brand')}, ${pick(['हरिद्वार', 'Haridwar'])}</p>${chartHead()}</section>${Report.full(helpers(), chartOf(kd))}${Pro.full(kundliHelpers(), chartOf(kd))}
    <section class="pad"><p><b>${t('pandit')}</b><br>98374 36389 · narayanishila.com<br>${t('addr')}</p></section></div>`;
}

/* ---------- milan, panchang, vrat, muhurat, numerology ---------- */
const placeOf = () => { const x = pn.place || HWR; return { lat: x[2], lon: x[3], tz: x[4] || IST }; };
const milanPair = () => ['boy', 'girl'].map(w => kundlis.find(k => k.id === ml[w]));
const vMilan = () => Pro.milan(proHelpers(), ml, kundlis, milanErr);
function vMilanResult() { const [a, b] = milanPair(); return Pro.milanResult(proHelpers(), a, b, Kundli.chart(birthOf(a)), Kundli.chart(birthOf(b))); }
const festCache = {};
function festivals(y) { const p = placeOf(), key = y + JSON.stringify(p); return festCache[key] ??= Almanac.festivals(y, p); }
const vPanchang = () => { const iso = panDate || istToday(); return Pro.panchang(proHelpers(), iso, pn, placeOf(), festivals(split(iso)[0])); };
const vVrat = () => { const y = vratYear || split(istToday())[0]; return Pro.vrat(proHelpers(), y, vratFilter, placeOf(), festivals(y)); };
const vMuhurat = () => Pro.muhurat(proHelpers(), muhKind, muhMonth || istToday().slice(0, 7), pn, placeOf());
const vAnk = () => Pro.ank(proHelpers(), ankShown || ank);
function askWith(text) { if (!cn.own.includes(text)) cn.own = (cn.own.trim() ? cn.own.trim() + '\n' : '') + text; saveDraft(); go('consult'); }

/* ---------- consultation with Guru ji ---------- */
const cnKundli = b => kundlis.find(k => k.id === b.kundli) || null;
const qText = (k, L = i()) => QUESTIONS.find(q => q.k === k).q[L];
const chip = (act, v, on, label) => `<button data-act="${act}" data-v="${v}" aria-pressed="${on}">${label}</button>`;
function vConsult() {
  const ks = kundlis.slice(0, 8);
  return `<section class="pad"><div><h1>${t('cH')}</h1><p class="lead">${t('pandit')}</p><p class="muted">${t('cP')}</p></div>
    <div class="f"><span class="lab">${t('cK')}</span>${ks.length ? `<div class="chips">${ks.map((k, n) => chip('c-kundli', n, k.id === cn.kundli, `${esc(k.name)}<small>${birthLine(k)}</small>`)).join('')}</div>` : `<p class="hint">${t('cNoK')}</p>`}<a href="#kundli">${t('newK')}</a>${err('c-kundli')}</div>
    <div class="f"><span class="lab">${t('cQ')}</span><div class="chips">${QUESTIONS.map(q => chip('c-q', q.k, cn.qs.includes(q.k), pick(q.q))).join('')}</div></div>
    <div class="f"><label for="c-own">${t('cOwn')}</label><textarea id="c-own" maxlength="600" ${inv('c-own')}>${esc(cn.own)}</textarea>${err('c-own')}</div>
    <div class="f"><span class="lab">${t('cMode')}</span><div class="chips">${MODES.map((m, k) => chip('c-mode', k, cn.mode === k, pick(m))).join('')}</div></div>
    <div class="f"><label for="c-date">${t('cDate')}</label><input type="date" id="c-date" min="${istToday()}" value="${esc(cn.date)}" ${inv('c-date')}>${err('c-date')}</div>
    <div class="f"><span class="lab">${t('time')}</span><div class="chips">${CSLOTS.map((m, k) => chip('c-slot', k, cn.slot === k, pick(m))).join('')}</div></div>
    ${field(cn, 'c-name', 'name', 'autocomplete="name" maxlength="80"')}${field(cn, 'c-phone', 'phone', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="20"')}
    <button class="btn full" data-act="c-review">${t('review')}</button></section>`;
}
function consultRows(b, L) {
  const qs = [...b.qs.map(k => qText(k, L)), ...(b.own.trim() ? [b.own.trim()] : [])];
  return [[STR.cMode[L], MODES[b.mode][L]], [STR.date[L], fmtDate(b.date, L)], [STR.time[L], CSLOTS[b.slot][L]], [STR.name[L], b.name], [STR.phone[L], b.phone],
    [STR.tKundli[L], b.birth ? `${b.birth.name}, ${birthLine(b.birth, L)}, ${b.birth.place[0]}` : ''], [STR.cQs[L], qs.map((q, n) => `${n + 1}. ${q}`).join('\n')]].filter(r => r[1]);
}
function consultText(b) {
  let extra = '';
  if (b.birth) { const c = chartOf(b.birth), m = c.planets[1]; extra = `\n*${STR.lagna[0]}:* ${RASHI[c.lagna][0]}, *${STR.rashi[0]}:* ${RASHI[m.sign][0]}, *${STR.nak[0]}:* ${nakText(m, 0)}`; }
  return `जय श्री नारायण गुरु जी 🙏\nकुंडली पर परामर्श के लिए समय चाहिए।\n\n*संदर्भ:* ${b.ref}\n${consultRows(b, 0).map(([a, x]) => `*${a}:* ${x.includes('\n') || a === STR.cQs[0] ? '\n' : ''}${x}`).join('\n')}${extra}\n\nकृपया समय और दक्षिणा बता दें।`;
}
const textOf = b => b.kind === 'consult' ? consultText(b) : bookingText(b);
const rowsOf = (b, L = i()) => b.kind === 'consult' ? consultRows(b, L) : bookingRows(b, L);
const titleOf = b => b.kind === 'consult' ? t('cH') : pick(POOJAS[b.pooja]);
function checkConsult() {
  const e = {};
  if (!cn.qs.length && !cn.own.trim()) e['c-own'] = 'eQ';
  if (!/^\d{4}-\d\d-\d\d$/.test(cn.date) || cn.date < istToday()) e['c-date'] = 'eDate';
  if (!cn.name.trim()) e['c-name'] = 'eName';
  if (!checkPhone(cn.phone)) e['c-phone'] = 'ePhone';
  return e;
}
function makeRef(o, letters) {
  const head = letters + '-' + split(o.date).slice(1).reverse().map(pad).join('') + '-';
  if (!o.ref?.startsWith(head)) { o.ref = head + Math.random().toString(36).slice(2, 5).toUpperCase(); saveDraft(); }
}
function vConsultReview() {
  makeRef(cn, 'GP');
  const k = cnKundli(cn), b = { ...cn, kind: 'consult', birth: k && { name: k.name, d: k.d, m: k.m, y: k.y, h: k.h, mi: k.mi, ap: k.ap, place: k.place } };
  pending = b;
  return `<section class="pad"><h1>${t('revH')}</h1>${sum(consultRows(b, i()))}<p class="note">${t('cRev')}</p>
    <a class="btn wa full" id="send" target="_blank" rel="noopener" href="${esc(waLink(consultText(b)))}">${t('sendWa')}</a><a class="btn line full" href="#consult">${t('edit')}</a></section>`;
}

/* ---------- saved ---------- */
function kundliList() {
  const q = listQuery.trim().toLowerCase(), hit = kundlis.map((x, k) => [x, k]).filter(([x]) => !q || x.name.toLowerCase().includes(q)), max = listAll ? hit.length : 25;
  if (!kundlis.length) return `<p class="muted">${t('sNoK')} <a href="#kundli">${t('bKundli')}</a></p>`;
  if (!hit.length) return `<p class="muted">${pick(PT.noHit)}</p>`;
  return hit.slice(0, max).map(([x, k]) => `<div class="item"><div><h3>${esc(x.name)}</h3><p>${birthLine(x)}<br><span class="muted">${esc(x.place[0])}, ${esc(x.place[1])}</span></p></div><div class="row"><button class="btn line" data-act="open-k" data-v="${k}">${t('open')}</button><button class="btn line" data-act="del-k" data-v="${k}">${t('del')}</button></div></div>`).join('') + (hit.length > max ? `<button class="btn line full" data-act="list-all" style="margin-top:12px">${pick(PT.allShown)} (${hit.length - max})</button>` : '');
}
function vSaved() {
  const undo = kind => removed?.kind === kind ? `<div class="note row" style="align-items:center"><span style="flex:1">${t('removed')}</span><button class="btn line" data-act="undo">${t('undo')}</button></div>` : '';
  return `<section class="pad"><div><h1>${t('sH')}</h1><p class="muted">${t(Cloud.user() ? 'sNoteCloud' : 'sNote')}</p></div>${accountCard()}
    <div><h2>${t('sBook')}</h2>${undo('b')}${bookings.map((b, k) => `<div class="item"><div><h3>${titleOf(b)}</h3><p>${fmtDate(b.date)}<br><span class="muted">${t('ref')} ${esc(b.ref)} · ${esc(b.name)}</span></p></div><div class="row"><button class="btn line" data-act="open-b" data-v="${k}">${t('open')}</button><button class="btn line" data-act="del-b" data-v="${k}">${t('del')}</button></div></div>`).join('') || `<p class="muted">${t('sNoB')} <a href="#booking">${t('bBook')}</a></p>`}</div>
    <div style="margin-top:30px"><h2>${t('sKun')}</h2>${undo('k')}${kundlis.length > 5 ? `<div class="f"><input id="q-list" type="search" aria-label="${pick(PT.search)}" placeholder="${pick(PT.search)}" value="${esc(listQuery)}"></div>` : ''}<div id="klist">${kundliList()}</div></div></section>`;
}

/* ---------- account ---------- */
function accountCard() {
  if (!Cloud.enabled) return '';
  const u = Cloud.user();
  return `<div class="note"><h3>${u ? esc(u.phone) : t('aH')}</h3><p style="margin:4px 0 12px">${u ? t(login.sync === 'fail' ? 'aFail' : login.sync === 'busy' ? 'aBusy' : 'aOk') : t('aP')}</p><a class="btn ${u ? 'line' : ''} full" href="#account">${icon('user')}${t(u ? 'aManage' : 'aLogin')}</a></div>`;
}
function vAccount() {
  const u = Cloud.user(), e = login.err ? `<p class="err" role="alert">${t(login.err)}</p>` : '', busy = login.busy ? 'disabled' : '';
  if (u) return `<section class="pad"><div><h1>${t('aManage')}</h1><p class="lead">${esc(u.phone)}</p></div><p>${t(login.sync === 'fail' ? 'aFail' : login.sync === 'busy' ? 'aBusy' : 'aOk')}</p>${e}
    <a class="btn full" href="#saved">${t('goList')}</a>
    <div class="note"><p>${t(login.confirm === 'out' ? 'aOutLose' : 'aOutP')}</p><button class="btn line full" data-act="logout" style="margin-top:10px" ${busy}>${t(login.confirm === 'out' ? 'aOutAnyway' : 'aOut')}</button></div>
    <div class="note"><p>${t(login.confirm === 'del' ? 'aDelSure' : 'aDelP')}</p><button class="btn line full" data-act="${login.confirm === 'del' ? 'delete-yes' : 'delete-ask'}" style="margin-top:10px" ${busy}>${t(login.confirm === 'del' ? 'aDelYes' : 'aDel')}</button></div></section>`;
  if (login.step === 'code') return `<section class="pad"><div><h1>${t('aCodeH')}</h1><p class="muted">${t('aCodeP')} ${esc(login.phone)}</p></div>
    <div class="f"><label for="l-code">${t('aCode')}</label><input id="l-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" class="otp">${e}</div>
    <button class="btn full" data-act="verify" ${busy}>${t(login.busy ? 'aWait' : 'aVerify')}</button><button class="btn line full" data-act="login-back" ${busy}>${t('aOther')}</button></section>`;
  return `<section class="pad"><div><h1>${t('aLogin')}</h1><p class="muted">${t('aP')}</p></div>
    <div class="f"><label for="l-phone">${t('phone')}</label><input id="l-phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${esc(login.phone || bk.phone || cn.phone)}"><span class="hint">${t('aSms')}</span>${e}</div>
    <button class="btn full" data-act="otp" ${busy}>${t(login.busy ? 'aWait' : 'aSend')}</button><p class="muted small">${t('aGuest')}</p></section>`;
}
const e164 = s => { const d = s.replace(/\D/g, ''); return s.trim().startsWith('+') ? '+' + d : '+91' + d.slice(-10); };
const here = h => location.hash === '#' + h;
const accountView = () => { if (here('account') || here('saved')) show(true); };
/* Two-way sync of saved items. Local lists stay the working copy, so the app also works offline. */
let syncing = null, syncAgain = false;
function syncNow() {
  if (!Cloud.user()) return Promise.resolve(false);
  if (syncing) { syncAgain = true; return syncing; }
  login.sync = 'busy'; accountView();
  syncing = Cloud.sync([...bookings.map(b => ({ kind: 'booking', key: b.ref, data: b })), ...kundlis.map(k => ({ kind: 'kundli', key: k.id, data: k }))]).then(add => {
    bookings = [...bookings, ...add.filter(x => x.kind === 'booking' && !bookings.some(b => b.ref === x.data.ref)).map(x => x.data)].sort((a, b) => (b.at || 0) - (a.at || 0));
    kundlis = [...kundlis, ...add.filter(x => x.kind === 'kundli' && !kundlis.some(k => k.id === x.data.id)).map(x => x.data)];
    store.set('ns-bookings', bookings); store.set('ns-kundlis', kundlis); login.sync = 'ok'; return true;
  }, () => { login.sync = 'fail'; return false; }).then(ok => { syncing = null; accountView(); if (syncAgain) { syncAgain = false; return syncNow(); } return ok; });
  return syncing;
}
const loginError = e => ({ 'auth/invalid-verification-code': 'eCode', 'auth/code-expired': 'eExpired', 'auth/invalid-phone-number': 'ePhone', 'auth/too-many-requests': 'eMany', 'auth/quota-exceeded': 'eMany', 'auth/network-request-failed': 'eNet', 'auth/requires-recent-login': 'eRecent' }[e?.code] || 'eLogin');
async function accountStep(fn) {
  login.busy = true; login.err = ''; accountView();
  try { await fn(); } catch (e) { console.warn(e); login.err = loginError(e); }
  login.busy = false; accountView();
}
function clearLocal() { bookings = []; kundlis = []; removed = null; bk = emptyBooking(); kd = emptyBirth(); cn = emptyConsult(); store.set('ns-bookings', []); store.set('ns-kundlis', []); saveDraft(); }

/* ---------- routing ---------- */
const okPooja = () => bk.pooja !== null, okDate = () => /^\d{4}-\d\d-\d\d$/.test(bk.date) && bk.date >= istToday();
const okDetails = () => bk.name.trim() && checkPhone(bk.phone);
const ROUTES = {
  home: ['home', vHome], booking: ['booking', vPooja], 'booking-date': ['booking', vDate, () => okPooja() || 'booking'],
  'booking-details': ['booking', vDetails, () => !okPooja() ? 'booking' : okDate() || 'booking-date'],
  'booking-review': ['booking', vReview, () => !okPooja() ? 'booking' : !okDate() ? 'booking-date' : okDetails() ? true : 'booking-details'],
  'booking-sent': ['booking', vSent, () => !!lastSent || 'booking'],
  kundli: ['kundli', vKundli], 'kundli-chart': ['kundli', vChart, () => !Object.keys(checkBirth()).length || 'kundli'], 'kundli-full': ['kundli', vFull, () => !Object.keys(checkBirth()).length || 'kundli'],
  milan: ['kundli', vMilan], 'milan-result': ['kundli', vMilanResult, () => milanPair().every(Boolean) && ml.boy !== ml.girl || 'milan'],
  panchang: ['home', vPanchang], vrat: ['home', vVrat], muhurat: ['home', vMuhurat], ank: ['kundli', vAnk],
  consult: ['consult', vConsult], 'consult-review': ['consult', vConsultReview, () => !Object.keys(checkConsult()).length || 'consult'],
  saved: ['saved', vSaved], account: ['saved', vAccount, () => Cloud.enabled || 'saved']
};
const go = h => { errors = {}; if (location.hash === '#' + h) show(); else location.hash = h; };
function show(keep) {
  let h = location.hash.slice(1);
  if (!ROUTES[h]) h = 'home';
  const ok = ROUTES[h][2]?.() ?? true;
  if (ok !== true) { location.replace('#' + ok); return; }
  if (h !== 'saved') { removed = null; listQuery = ''; listAll = false; }
  if (h !== 'kundli') milanFor = '';
  if (h !== 'milan') milanErr = '';
  document.documentElement.lang = lang;
  document.title = pick(['नारायणी शिला पूजा व कुंडली', 'Narayani Shila pooja and kundli']);
  $('brand').textContent = t('brand');
  /* Typed dates fire half-finished values on input, so these wait for change. */
$('main').addEventListener('change', e => {
  const v = e.target.value, ok = /^(19|20)\d\d-\d\d-\d\d$/.test(v);
  if (e.target.id === 'v-date' && ok) { goDate = v; show(true); }
  if (e.target.id === 'p-date' && ok && v > '1900-01-01' && v < '2099-12-31') { panDate = v; show(true); }
});
for (const l of ['hi', 'en']) $('lang-' + l).setAttribute('aria-pressed', lang === l);
  $('tabs').innerHTML = [['home', 'tHome', 'home'], ['booking', 'tBook', 'book'], ['kundli', 'tKundli', 'kundli'], ['consult', 'tConsult', 'guru'], ['saved', 'tSaved', 'list']].map(([r, s, ic]) => `<a href="#${r}" ${ROUTES[h][0] === r ? 'aria-current="page"' : ''}>${icon(ic)}${t(s)}</a>`).join('');
  $('main').innerHTML = ROUTES[h][1]();
  if (h === 'kundli' || $('p-place')) loadCities();
  if (h !== 'account') login.confirm = login.err = '';
  document.querySelector('.tabs [aria-selected=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  if (!keep) scrollTo(0, 0);
}
const fail = e => { errors = e; show(true); const x = document.querySelector('[aria-invalid=true]') || document.querySelector('.err'); x?.focus?.(); x?.scrollIntoView({ block: 'center' }); };
/* The Android app's WebView can refuse the clipboard API, so fall back to a hidden text box. */
const copyText = async s => {
  try { return await navigator.clipboard.writeText(s); } catch { }
  const x = document.createElement('textarea');
  x.value = s; x.style.cssText = 'position:fixed;opacity:0'; document.body.append(x); x.select();
  const ok = document.execCommand('copy'); x.remove();
  if (!ok) throw new Error('copy refused');
};
function clearError(el) {
  const key = el.name === 'pooja' ? 'b-pooja' : /^k-[dmy]$/.test(el.id) ? 'k-d' : /^k-(h|mi|ap)$/.test(el.id) ? 'k-h' : el.id;
  if (!errors[key]) return;
  delete errors[key]; $(key + '-err')?.remove(); $(key)?.removeAttribute('aria-invalid');
}
const press = el => el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el));
function refreshDate() {
  saveDraft();
  const n = $('day-info'); n.innerHTML = dayInfo(); n.hidden = !n.innerHTML;
  $('ama').innerHTML = amaChips();
}

const openChart = first => { tab = first; varshAge = null; goDate = ''; go('kundli-chart'); };
const ACT = {
  'book-date': v => { bk.date = v; saveDraft(); go('booking'); },
  'to-date': () => okPooja() ? go('booking-date') : fail({ 'b-pooja': 'ePooja' }),
  date: v => { bk.date = v; $('b-date').value = v; clearError($('b-date')); refreshDate(); },
  slot: (v, el) => { bk.slot = +v; saveDraft(); press(el); },
  people: (v, el) => { bk.people = +v; saveDraft(); press(el); },
  'to-details': () => okDate() ? go('booking-details') : fail({ 'b-date': 'eDate' }),
  'to-review': () => { const e = {}; if (!bk.name.trim()) e['b-name'] = 'eName'; if (!checkPhone(bk.phone)) e['b-phone'] = 'ePhone'; Object.keys(e).length ? fail(e) : go('booking-review'); },
  copy: (v, el) => copyText(textOf(lastSent)).then(() => { el.textContent = t('copied'); }, () => { el.textContent = t('copyNo'); }),
  place: v => {
    const c = cities[v], at = placeState(); at.place = c.slice(0, 5); at.placeText = c[0]; saveDraft();
    if (at === pn) return show(true);
    $('k-place').value = c[0] + ', ' + c[1]; clearError($('k-place')); showPlaces();
  },
  make: () => {
    const e = checkBirth();
    if (Object.keys(e).length) return fail(e);
    const id = JSON.stringify([kd.name.trim(), birthOf(kd)]);
    kundlis = [{ ...kd, id }, ...kundlis.filter(x => x.id !== id)].slice(0, 1000);
    store.set('ns-kundlis', kundlis); syncNow();
    if (milanFor) { ml[milanFor] = id; kd = emptyBirth(); saveDraft(); return go('milan'); }
    openChart('sum');
  },
  'new-kundli': () => { kd = emptyBirth(); saveDraft(); go('kundli'); },
  'open-b': v => { lastSent = bookings[v]; go('booking-sent'); },
  'open-k': v => { const { id, ...k } = kundlis[v]; kd = { ...emptyBirth(), ...k }; saveDraft(); openChart('sum'); },
  'del-b': v => { removed = { kind: 'b', at: +v, item: bookings.splice(v, 1)[0] }; store.set('ns-bookings', bookings); Cloud.forget(removed.item.ref, true); syncNow(); show(true); },
  'del-k': v => { removed = { kind: 'k', at: +v, item: kundlis.splice(v, 1)[0] }; store.set('ns-kundlis', kundlis); Cloud.forget(removed.item.id, true); syncNow(); show(true); },
  undo: () => { const l = removed.kind === 'b' ? bookings : kundlis; l.splice(removed.at, 0, removed.item); Cloud.forget(removed.item.ref || removed.item.id, false); syncNow(); store.set(removed.kind === 'b' ? 'ns-bookings' : 'ns-kundlis', l); removed = null; show(true); },
  tab: v => { tab = v; show(true); const x = document.querySelector('.tabs'); if (x.getBoundingClientRect().top < 0) scrollTo(0, x.getBoundingClientRect().top + scrollY - 80); },
  'tab-top': v => { tab = v; show(true); scrollTo(0, document.querySelector('.tabs').getBoundingClientRect().top + scrollY - 80); },
  prashna: () => {                                 // a chart for this minute, not saved in the list
    const [y, m, d] = split(istToday()), [hh, mi] = new Intl.DateTimeFormat('en-GB', { timeZone: IST, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number);
    kd = { name: pick(PT.prashnaName), y, m, d, h: hh % 12 || 12, mi, ap: hh < 12 ? 0 : 1, place: HWR, placeText: HWR[0] }; saveDraft(); openChart('kp');
  },
  'milan-new': v => { kd = emptyBirth(); milanFor = v; saveDraft(); go('kundli'); },
  'milan-show': () => { milanErr = !milanPair().every(Boolean) ? 'mPick' : ml.boy === ml.girl ? 'mSame' : ''; milanErr ? show(true) : go('milan-result'); },
  'milan-ask': v => { const [a, b] = milanPair(); cn.kundli = a.id; askWith(pick(PT.milanAsk).replace('{b}', `${a.name} (${birthLine(a)}, ${a.place[0]})`).replace('{g}', `${b.name} (${birthLine(b)}, ${b.place[0]})`).replace('{n}', v)); },
  'p-step': v => { panDate = Almanac.addDays(panDate || istToday(), +v); show(true); },
  'vrat-f': v => { vratFilter = v; show(true); },
  'muh-k': v => { muhKind = v; show(true); },
  'muh-ask': v => { const [iso, tx] = v.split('|'); if (iso >= istToday()) cn.date = istToday(); askWith(pick(PT.muhText).replace('{k}', pick(PT.kinds[muhKind])).replace('{d}', fmtDate(iso)).replace('{t}', tx)); },
  ank: () => { ankShown = { ...ank }; show(true); $('ank-out')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  'list-all': () => { listAll = true; $('klist').innerHTML = kundliList(); },
  varga: v => { vargaPick = v; show(true); },
  print: () => { if (inApp) location.href = 'nsapp:print'; else print(); },
  'pitru-pooja': () => { bk.pooja = 6; saveDraft(); go('booking'); },
  'ask-guru': v => { const id = JSON.stringify([kd.name.trim(), birthOf(kd)]); cn.kundli = kundlis.some(k => k.id === id) ? id : ''; if (v && !cn.qs.includes(v)) cn.qs.push(v); cn.name ||= kd.name; saveDraft(); go('consult'); },
  'c-kundli': (v, el) => { const id = kundlis[v].id, on = cn.kundli !== id; cn.kundli = on ? id : ''; saveDraft(); el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', on && b === el)); },
  'c-q': (v, el) => { const on = !cn.qs.includes(v); cn.qs = on ? [...cn.qs, v] : cn.qs.filter(x => x !== v); saveDraft(); el.setAttribute('aria-pressed', on); clearError($('c-own')); },
  'c-mode': (v, el) => { cn.mode = +v; saveDraft(); press(el); },
  'c-slot': (v, el) => { cn.slot = +v; saveDraft(); press(el); },
  'c-review': () => { const e = checkConsult(); Object.keys(e).length ? fail(e) : go('consult-review'); },
  otp: () => {
    login.phone = $('l-phone').value;
    if (!checkPhone(login.phone)) { login.err = 'ePhone'; return show(true); }
    login.phone = e164(login.phone);
    accountStep(async () => { await Cloud.send(login.phone, lang); login.step = 'code'; });
  },
  verify: () => {
    const code = $('l-code').value.replace(/\D/g, '');
    if (code.length !== 6) { login.err = 'eCode'; return show(true); }
    accountStep(async () => { await Cloud.verify(code); login.step = 'phone'; syncNow(); });
  },
  'login-back': () => { login.step = 'phone'; login.err = ''; show(true); },
  logout: () => accountStep(async () => {
    if (login.confirm !== 'out' && !(await syncNow())) { login.confirm = 'out'; return; }
    await Cloud.signOut(); clearLocal(); login.confirm = '';
  }),
  'delete-ask': () => { login.confirm = 'del'; show(true); },
  'delete-yes': () => accountStep(async () => { await Cloud.deleteAccount(); clearLocal(); login.confirm = ''; }),
  install: () => { installEvent.prompt(); installEvent.userChoice.then(r => { installEvent = null; if (r.outcome === 'accepted') canInstall = false; show(true); }); }
};

$('main').addEventListener('click', e => {
  if (e.target.closest('#send')) {                 // let the link open WhatsApp, then move on
    lastSent = { ...pending, at: Date.now() }; bookings = [lastSent, ...bookings.filter(b => b.ref !== lastSent.ref)]; store.set('ns-bookings', bookings);
    if (lastSent.kind === 'consult') cn = { ...emptyConsult(), name: cn.name, phone: cn.phone };
    else bk = { ...emptyBooking(), name: bk.name, phone: bk.phone, gotra: bk.gotra, city: bk.city };
    saveDraft(); syncNow();
    setTimeout(() => location.replace('#booking-sent'), 400);
    return;
  }
  const el = e.target.closest('[data-act]');
  if (el) ACT[el.dataset.act](el.dataset.v, el);
});
$('main').addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'l-phone') login.phone = el.value;
  clearError(el);
  if (el.name === 'pooja') bk.pooja = +el.value;
  else if (el.id === 'k-place' || el.id === 'p-place') { const at = placeState(); at.place = null; at.placeText = el.value; showPlaces(); }
  else if (el.id === 'q-list') { listQuery = el.value; $('klist').innerHTML = kundliList(); }
  else if (/^m-(boy|girl)$/.test(el.id)) ml[el.id.slice(2)] = kundlis[el.value]?.id || '';
  else if (el.id === 'v-year') { varshAge = +el.value; show(true); }
  else if (el.id === 'v-fyear') { vratYear = +el.value; show(true); }
  else if (el.id === 'v-month') { muhMonth = el.value; show(true); }
  else if (el.id === 'b-date') { bk.date = el.value; refreshDate(); }
  else { const [p, k] = el.id.split('-'); const o = { b: bk, k: kd, c: cn, n: ank }[p]; if (o) o[k] = el.value; }
  saveDraft();
});
for (const l of ['hi', 'en']) $('lang-' + l).addEventListener('click', () => { lang = l; try { localStorage.setItem('nsm-lang', l); } catch { } show(true); });
addEventListener('hashchange', () => { errors = {}; show(); });
show();
Cloud.start(() => { accountView(); syncNow(); });
addEventListener('online', syncNow);

const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; canInstall = true; if (!location.hash || location.hash === '#home') show(true); });
addEventListener('appinstalled', () => { installEvent = null; canInstall = false; show(true); });
if (location.hostname === 'narayanishila.com' || location.hostname === 'www.narayanishila.com' || location.hostname === 'localhost')
  navigator.serviceWorker?.register('sw.js').then(() => { if (!standalone) { canInstall = true; if (!location.hash || location.hash === '#home') show(true); } }, () => { });
}
