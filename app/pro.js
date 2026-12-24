/* Pages for milan, panchang, vrat, muhurat and numerology, and the professional kundli tabs.
   app.js passes its helpers in `h`; every function returns HTML. */
const Pro = (() => {
  let h;
  const p2 = a => a[h.i()], pt = k => p2(PT[k]), g = id => p2(GRAHA[id]), sign = s => p2(RASHI[s]).split(' (')[0];
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const sec = (title, body, sub = '') => `<section class="pad">${title ? `<h2>${title}</h2>` : ''}${sub ? `<p class="muted small" style="margin-top:2px">${sub}</p>` : ''}${body}</section>`;
  const table = (cols, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${cols.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const lines = rows => `<ul class="lines">${rows.map(([a, b, on]) => `<li class="${on ? 'now' : ''}"><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
  const now = x => Date.now() >= x.start && Date.now() < x.end;
  const two = (hi, en) => h.i() ? en : hi;
  const till = x => two(`${x} तक`, `until ${x}`);
  const n1 = x => (Math.round(x * 10) / 10).toFixed(1);

  /* ---------- kundli tabs ---------- */
  function bal(c) {
    const s = KundliPro.shadbala(c, h.b), S = KundliMore.SEVEN, r = Math.round;
    return sec(pt('balH'), `<p><b>${fill(pt('best'), { a: g(s.order[0]), b: g(s.order[6]) })}</b></p>` + table([h.t('graha'), pt('rupa'), pt('need'), pt('pct')], s.order.map(id => [`<b>${g(id)}</b>`, s.rupa[id].toFixed(2), n1(s.need[id]), `<b>${r(s.ratio[id] * 100)}%</b>`])), pt('balP'))
      + sec(pt('balParts'), table(['', ...PT.parts.map(p2)], S.map(id => [`<b>${g(id)}</b>`, ...['sthana', 'dig', 'kala', 'cheshta', 'natural', 'drik'].map(k => r(s[k][id]))]), 'num'));
  }
  function kp(c) {
    const k = KundliPro.kp(c, h.b);
    if (!k) return sec(p2(RT.tabs.kp), `<p>${pt('kpNone')}</p>`);
    const L = x => [g(x.signLord), g(x.star), g(x.sub)], cols = [pt('signL'), pt('starL'), pt('subL')], ru = KundliPro.ruling(new Date(), Kundli.HARIDWAR);
    return sec(pt('kpCusp'), table([h.t('house'), h.t('sign'), ...cols], k.cusps.map(x => [`<b>${x.h}</b>`, `${sign(x.sign)}<small>${h.degree(x.deg)}</small>`, ...L(x)])), pt('kpP'))
      + sec(pt('kpPl'), table([h.t('graha'), h.t('house'), pt('starL'), pt('subL'), pt('signifies')], k.planets.map(x => [`<b>${g(x.id)}</b>`, x.house, g(x.star), g(x.sub), k.houses[x.id].join(', ') || '–'])))
      + sec(pt('kpSig'), table([h.t('house'), 1, 2, 3, 4], k.signify.map((l, n) => [`<b>${n + 1}</b>`, ...l.map(ids => ids.map(id => GRAHA[id][2 + h.i()]).join(' ') || '–')])), pt('kpSigP'))
      + sec(pt('kpRul'), h.facts(Object.keys(PT.rul).map(x => [p2(PT.rul[x]), g(ru[x])])));
  }
  function jaimini(c) {
    const j = KundliPro.jaimini(c), deg = id => c.planets.find(p => p.id === id).deg;
    return sec(pt('jaiK'), table([p2(['कारक', 'Karaka']), h.t('graha'), p2(['अंश', 'Degree'])], j.karakas.map((id, k) => [`<b>${p2(PT.karaka[k])}</b><small>${p2(PT.karakaF[k])}</small>`, g(id), h.degree(deg(id))])), pt('jaiKP'))
      + sec(pt('arudha'), h.facts([[pt('karakamsha'), sign(j.karakamsha)], [pt('arudhaL'), sign(j.padas[0])], ...j.padas.slice(1, 11).map((s, k) => [`A${k + 2}`, sign(s)]), [pt('upapada'), sign(j.padas[11])]]))
      + sec(pt('chara'), lines(j.dasha.map(d => [`${sign(d.sign)} (${d.years} ${pt('years')})`, `${h.monthYear(d.start)} – ${h.monthYear(d.end)}`, now(d)])), pt('charaP'));
  }
  function varsh(c, age) {
    const v = KundliPro.varshphal(c, h.b, age), y = v.chart, birth = +h.b.y, m = v.munthaHouse;
    const text = [1, 2, 3, 5, 9, 10, 11].includes(m) ? 'munthaG' : [4, 7].includes(m) ? 'munthaM' : 'munthaB';
    return sec(pt('varH'), `${h.printing ? '' : `<div class="f"><label for="v-year">${pt('varYear')}</label><select id="v-year">${Array.from({ length: 101 }, (_, k) => `<option value="${k}" ${k === age ? 'selected' : ''}>${birth + k} – ${birth + k + 1}</option>`).join('')}</select></div>`}
      ${h.facts([[pt('varStart'), `${h.dayMonthYear(y.utc.getTime())}, ${h.clock(y.utc, h.tz)}`], [pt('varAge'), age], [h.t('lagna'), sign(y.lagna)], [pt('muntha'), `${sign(v.muntha)}, ${p2(RT.inHouse)} ${m}`]])}<p>${pt(text)}</p>
      <div class="charts one"><figure>${h.drawChart(y.lagna, y.planets.map(p => [p.id, p.sign, p.retro]), pt('varH'))}</figure></div>`, pt('varNote'))
      + sec(pt('offH'), h.facts(v.officers.map(([k, id]) => [p2(PT.officers[k]), g(id)])))
      + sec(pt('mudda'), lines(v.dasha.map(d => [g(d.lord), `${h.dayMonthYear(d.start)} – ${h.dayMonthYear(d.end)}`, now(d)])));
  }
  function gochar(c, iso) {
    const [y, m, d] = iso.split('-').map(Number), at = iso === h.today ? new Date() : Kundli.toUTC(y, m, d, 12, 0, 'Asia/Kolkata');
    const rows = KundliPro.transits(c, at).map(x => [`<b>${g(x.id)}</b>${x.retro ? `<small>${p2(RT.retro)}</small>` : ''}`, `${sign(x.sign)}<small>${till(h.dayMonthYear(x.until))}</small>`, `${x.fromMoon}<small>${pt(x.good ? 'goGood' : 'goPlain')}</small>`, x.bindu ?? '–']);
    return sec(pt('goH'), (h.printing ? `<p>${h.fmtDate(iso)}</p>` : `<div class="f"><label for="v-date">${pt('goDate')}</label><input type="date" id="v-date" min="1900-01-01" max="2099-12-31" value="${iso}"></div>`) + table([h.t('graha'), h.t('sign').split(two(' और', ' and'))[0], pt('goMoon'), p2(RT.bindu)], rows), pt('goP'));
  }
  function lal(c) {
    const l = KundliPro.lalKitab(c);
    return sec(pt('laH'), `<div class="charts one"><figure>${h.drawChart(0, l.planets.map(p => [p.id, p.house - 1, p.retro]), pt('laH'))}</figure></div>`
      + table([h.t('graha'), h.t('house'), p2(RT.state)], l.planets.map(p => [`<b>${g(p.id)}</b>`, p.house, [p.pakka && pt('pakkaYes'), p.dignity && p2(RT.dignity[p.dignity])].filter(Boolean).join(', ') || '–'])) + `<p><b>${pt('empty')}:</b> ${l.empty.join(', ') || '–'}</p>`, pt('laP'))
      + sec(pt('laUp'), `<div>${l.planets.map(p => `<div class="item"><h3>${g(p.id)} <small class="muted">${p2(RT.inHouse)} ${p.house}</small></h3><p>${p2(LAL_UPAY[p.id])}</p></div>`).join('')}</div><p class="muted small">${pt('laNote')}</p>`);
  }

  /* ---------- tools ---------- */
  const tools = skip => `<div class="tools">${Object.entries(PT.tools).filter(([k]) => k !== skip).map(([k, x]) => k === 'prashna' ? `<button data-act="prashna"><b>${p2(x)}</b><small>${x[2 + h.i()]}</small></button>` : `<a href="#${k}"><b>${p2(x)}</b><small>${x[2 + h.i()]}</small></a>`).join('')}</div>`;

  function milan(ml, list, err) {
    const pick = who => `<fieldset><legend>${pt(who)}</legend>${list.length ? `<div class="f"><select id="m-${who}" aria-label="${pt(who)}"><option value="">${pt('choose')}</option>${list.map((k, n) => `<option value="${n}" ${k.id === ml[who] ? 'selected' : ''}>${h.esc(k.name)}, ${h.birthLine(k)}</option>`).join('')}</select></div>` : ''}<button class="btn line full" data-act="milan-new" data-v="${who}">${pt(who + 'New')}</button></fieldset>`;
    return `<section class="pad"><div><h1>${p2(PT.tools.milan)}</h1><p class="muted">${pt('mP')}</p></div>${pick('boy')}${pick('girl')}${err ? `<p class="err" role="alert">${pt(err)}</p>` : ''}<button class="btn full" data-act="milan-show">${pt('mShow')}</button></section>`;
  }
  function milanResult(kb, kg, cb, cg) {
    const r = KundliMatch.match(cb, cg), yoni = n => p2(YONI[n]);
    const val = (k, x) => ({ varna: () => p2(PT.varnaN[x]), vashya: () => p2(PT.vashya[x]), tara: () => p2(PT.tara[x]), yoni: () => yoni(x), maitri: () => g(x), gana: () => p2(GANA[x]), bhakoot: () => sign(x), nadi: () => p2(NADI[x]) })[k]();
    const man = (who, m, c) => { const why = [m.lagna && h.t('mL').replace('{n}', m.houseLagna), m.moon && h.t('mM').replace('{n}', m.houseMoon)].filter(Boolean).join(h.t('and')); return [pt(who), m.has ? `${p2(['हाँ', 'Yes'])}<small class="muted" style="display:block;font-weight:400">${two('मंगल ', 'Mars ')}${why}</small>` : p2(['नहीं', 'No'])]; };
    const st = r.mangal.state, whoHas = pt(r.mangal.boy.has ? 'boy' : 'girl'), soft = (r.mangal.boy.has ? r.mangal.boy : r.mangal.girl).soft;
    const fig = (who, k, c) => `<figure><figcaption>${pt(who)}: ${h.esc(k.name)}<small>${p2(RASHI[c.planets[1].sign])}, ${h.nakText(c.planets[1])}</small></figcaption>${h.drawChart(c.lagna, c.planets.map(p => [p.id, p.sign, p.retro]), h.esc(k.name))}</figure>`;
    return `<section class="pad"><div><h1>${p2(PT.tools.milan)}</h1><p class="muted">${h.esc(kb.name)} · ${h.esc(kg.name)}</p></div>
      <div class="score"><b>${r.total}</b><span>/ 36 ${pt('gun')}</span><progress max="36" value="${r.total}"></progress></div><p class="lead">${p2(PT.verdict[r.verdict])}</p>
      <div class="row noprint">${h.canPrint ? `<button class="btn line" data-act="print">${p2(RT.savePdf)}</button>` : ''}<a class="btn line" href="#milan">${pt('change')}</a></div></section>`
      + sec(pt('kootaH'), table([pt('koota'), pt('boy'), pt('girl'), pt('points')], [...r.kootas.map(k => [`<b>${p2(PT.kootas[k.key])}</b><small>${PT.kootas[k.key][2 + h.i()]}</small>`, val(k.key, k.b), val(k.key, k.g), `<b>${k.pts}</b> / ${k.max}`]), [`<b>${pt('total')}</b>`, '', '', `<b>${r.total}</b> / 36`]]) + `<p class="muted small">${pt('mNote')}</p>`)
      + sec(pt('nadiH'), `<p>${r.nadi ? fill(pt('nadiYes'), { x: p2(NADI[r.kootas[7].b]) }) : pt('nadiNo')} ${r.nadiOff.map(x => p2(PT.off[x])).join(' ')}</p>`)
      + sec(pt('bhakH'), `<p>${r.bhakoot ? fill(pt('bhakYes'), { x: r.bhakoot }) : pt('bhakNo')} ${r.bhakootOff.map(x => p2(PT.off[x])).join(' ')}</p>`)
      + sec(h.t('mang'), h.facts([man('boy', r.mangal.boy, cb), man('girl', r.mangal.girl, cg)]) + `<p>${fill(p2(PT.mangalS[st]), { x: whoHas })}${st === 'soft' ? ' ' + soft.map(x => p2(PT.soft[x])).join(', ') + two('।', '.') : ''}</p>`)
      + `<section class="pad"><div class="charts">${fig('boy', kb, cb)}${fig('girl', kg, cg)}</div><button class="btn full noprint" data-act="milan-ask" data-v="${r.total}">${h.t('bConsult')}</button></section>`;
  }

  /* ---------- panchang ---------- */
  function festName(f) {
    if (f.key === 'ekadashi') return `${p2(EKADASHI[f.adhik ? 12 : f.m][f.dark])} ${two('एकादशी', 'Ekadashi')}`;
    if (f.key === 'purnima') return `${f.adhik ? pt('adhik') + ' ' : ''}${p2(MAAS[f.m])} ${p2(FEST.purnima)}`;
    if (f.key === 'amavasya') return `${f.adhik ? pt('adhik') + ' ' + p2(MAAS[f.m]) : p2(MAAS[(f.m + 1) % 12])} ${p2(FEST.amavasya)}`;
    if (f.key === 'sankranti') return `${sign(f.sign)} ${p2(FEST.sankranti)}`;
    if (f.key === 'pradosh') return `${p2(FEST.pradosh)} (${p2(VARA[Almanac.weekday(f.iso)])})`;
    return p2(FEST[f.key]);
  }
  const placeField = pn => `<div class="f"><label for="p-place">${pt('place')}</label><input id="p-place" autocomplete="off" maxlength="80" value="${h.esc(pn.place ? pn.place[0] + ', ' + pn.place[1] : pn.placeText)}"><div class="places" id="places"></div></div>`;
  function panchang(iso, pn, p, fests) {
    const x = Almanac.panchang(iso, p), head = `<section class="pad"><h1>${p2(PT.tools.panchang)}</h1><div class="g2"><div class="f"><label for="p-date">${pt('goDate')}</label><input type="date" id="p-date" min="1900-01-02" max="2099-12-30" value="${iso}"></div>${placeField(pn)}</div>
      <div class="row"><button class="btn line" data-act="p-step" data-v="-1">${pt('prev')}</button><button class="btn line" data-act="p-step" data-v="1">${pt('nextD')}</button></div></section>`;
    if (!x) return head + `<section class="pad"><p>${pt('noSun')}</p></section>`;
    const midnight = Kundli.toUTC(...Almanac.addDays(iso, 1).split('-').map(Number), 0, 0, p.tz).getTime();
    const tm = ms => ms ? `${h.clock(new Date(ms), p.tz)}${ms >= midnight ? ` <small class="muted">${pt('nextDay')}</small>` : ''}` : '–', span = r => r ? `${h.clock(new Date(r.start), p.tz)} – ${tm(r.end)}` : '–';
    const run = (l, name) => l.map((r, k) => `${name(r.n)} <small class="muted">${r.end < x.nextRise ? till(tm(r.end)) : pt(k ? 'after' : 'tillNext')}</small>`).join('<br>');
    const kar = k => p2(KARANA[k === 0 ? 10 : k > 56 ? k - 50 : (k - 1) % 7]);
    const chog = l => lines(l.map(q => [`<b>${p2(PT.chog[q.key])}</b> <small class="q${PT.chog[q.key][2]}">${p2(PT.quality[PT.chog[q.key][2]])}</small>`, span(q), now(q)]));
    const m = x.month, today = fests.filter(f => f.iso === iso);
    return head + `<section class="pad"><h2>${h.fmtDate(iso)}</h2>${today.length ? `<p class="note"><b>${pt('festOn')}:</b> ${today.map(festName).join(', ')}</p>` : ''}
      <dl class="sum runs"><div><dt>${h.t('tithi')}</dt><dd>${run(x.tithi, h.tithiName)}</dd></div><div><dt>${h.t('nak')}</dt><dd>${run(x.nak, n => p2(NAKS[n]))}</dd></div><div><dt>${h.t('yoga')}</dt><dd>${run(x.yoga, n => p2(YOGA[n]))}</dd></div><div><dt>${p2(RT.karana)}</dt><dd>${run(x.karana, kar)}</dd></div></dl>
      ${h.facts([[h.t('sunrise'), tm(x.rise)], [h.t('sunset'), tm(x.set)], [pt('moonrise'), tm(x.moon.rise)], [pt('moonset'), tm(x.moon.set)], [pt('maas'), `${m.adhik ? pt('adhik') + ' ' : ''}${p2(MAAS[m.m])}, ${p2(PAKSHA[x.tithi[0].n < 15 ? 0 : 1])}`], [pt('samvat'), m.vikram], [pt('sunIn'), sign(x.sunSign)], [pt('moonIn'), x.moonSign.map(s => sign(s.n)).join(', ')]])}<p class="muted small">${pt('pNote')}</p></section>`
      + sec(pt('goodH'), lines([[pt('abhijit'), x.abhijit ? span(x.abhijit) : pt('noAbhijit')], [pt('brahma'), span(x.brahma)]]))
      + sec(pt('badH'), lines([[pt('rahu'), span(x.rahu)], [pt('yama'), span(x.yama)], [pt('gulik'), span(x.gulik)], ...x.bhadra.map(r => [pt('bhadra'), span(r)]), ...(x.panchak.length ? [[pt('panchak'), span({ start: x.panchak[0].start, end: x.panchak[x.panchak.length - 1].end })]] : [])]))
      + sec(pt('chogD'), chog(x.chogDay)) + sec(pt('chogN'), chog(x.chogNight))
      + `<section class="pad"><details><summary><b>${pt('horaH')}</b></summary>${lines(x.hora.map(r => [g(r.id), span(r), now(r)]))}</details></section>`;
  }

  function vrat(year, filter, p, fests) {
    const now = +h.today.slice(0, 4), GROUP = { moon: ['purnima', 'amavasya', 'somvati', 'sarvapitru'] };
    const show = filter === 'pitru' ? Almanac.pitruPaksha(year, p).map(x => ({ iso: x.iso, name: `${h.tithiName(x.n)} ${pt('shraddh')}`, book: true })) : fests.filter(f => filter === 'big' ? f.big : (GROUP[filter] || [filter]).includes(f.key)).map(f => ({ iso: f.iso, name: festName(f), book: ['amavasya', 'somvati', 'sarvapitru', 'pitrustart', 'mauni'].includes(f.key), sub: f.vaishnava ? `${pt('vaishnava')}: ${h.fmtDate(f.vaishnava)}` : '' }));
    let month = -1;
    return `<section class="pad"><h1>${p2(PT.tools.vrat)}</h1><div class="f"><label for="v-fyear">${h.t('year')}</label><select id="v-fyear">${Array.from({ length: 6 }, (_, k) => now - 1 + k).map(y => `<option ${y === year ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
      <div class="chips">${Object.keys(PT.filters).map(k => `<button data-act="vrat-f" data-v="${k}" aria-pressed="${k === filter}">${p2(PT.filters[k])}</button>`).join('')}</div>
      ${filter === 'pitru' ? `<p>${pt('pitruP')}</p>` : ''}<div>${show.map(f => {
        const [, m, d] = f.iso.split('-').map(Number), top = m !== month ? `<h3 class="mon">${p2(MONTH[m - 1])} ${year}</h3>` : ''; month = m;
        return `${top}<div class="fest ${f.iso < h.today ? 'gone' : ''}"><b>${d}</b><span>${f.name}<small>${p2(VARA[Almanac.weekday(f.iso)])}${f.sub ? ' · ' + f.sub : ''}</small></span>${f.book && f.iso >= h.today ? `<button class="btn line" data-act="book-date" data-v="${f.iso}">${pt('bookDay')}</button>` : ''}</div>`;
      }).join('')}</div><p class="muted small">${pt('vratNote')}</p></section>`;
  }

  function muhurat(kind, ym, pn, p) {
    const [y, m] = ym.split('-').map(Number), r = Almanac.muhurat(kind, y, m, p), [ty, tm] = h.today.split('-').map(Number);
    const list = r.list.filter(x => x.end > Date.now()), iso = ms => { const z = Kundli.localDate(new Date(ms), p.tz); return z[2]; };
    const at = ms => `${h.clock(new Date(ms), p.tz)}`, item = x => { const next = iso(x.end) !== +x.iso.slice(8) || iso(x.start) !== +x.iso.slice(8), tx = `${at(x.start)}${iso(x.start) !== +x.iso.slice(8) ? ` (${pt('nextDay')})` : ''} ${pt('to')} ${at(x.end)}${next ? ` (${pt('nextDay')})` : ''}`; return `<div class="item"><div><h3>${h.fmtDate(x.iso)}</h3><p>${tx}<br><span class="muted">${p2(NAKS[x.nak])}, ${h.tithiName(x.tithi)}</span></p></div><div class="row"><button class="btn line" data-act="muh-ask" data-v="${x.iso}|${h.esc(tx)}">${pt('muhAsk')}</button></div></div>`; };
    return `<section class="pad"><h1>${p2(PT.tools.muhurat)}</h1><div class="chips">${Almanac.RULES.map(k => `<button data-act="muh-k" data-v="${k}" aria-pressed="${k === kind}">${p2(PT.kinds[k])}</button>`).join('')}</div>
      <div class="g2"><div class="f"><label for="v-month">${pt('month')}</label><select id="v-month">${Array.from({ length: 24 }, (_, k) => { const a = ty + Math.floor((tm - 1 + k) / 12), b = (tm - 1 + k) % 12, v = `${a}-${String(b + 1).padStart(2, '0')}`; return `<option value="${v}" ${v === ym ? 'selected' : ''}>${p2(MONTH[b])} ${a}</option>`; }).join('')}</select></div>${placeField(pn)}</div>
      ${r.stop.length ? `<p class="muted small">${r.stop.map(s => p2(PT.stop[s])).join(' ')}</p>` : ''}<div>${list.map(item).join('') || `<p class="lead">${pt('muhNone')}</p>`}</div><p class="note">${pt('muhNote')}</p></section>`;
  }

  function ank(a) {
    const ok = a.d && a.m && a.y, r = ok && KundliPro.numerology(+a.y, +a.m, +a.d, a.name), yr = +h.today.slice(0, 4);
    const opts = (from, to, f = x => x) => Array.from({ length: Math.abs(to - from) + 1 }, (_, k) => from + (to > from ? k : -k)).map(v => [v, f(v)]);
    const card = (k, n) => `<div class="item"><h3>${pt(k)} ${n}: ${g(ANK[n][0])}</h3><p>${p2(ANK[n][4])}</p></div>`;
    const x = r && ANK[r.mool];
    return `<section class="pad"><div><h1>${p2(PT.tools.ank)}</h1><p class="muted">${pt('ankP')}</p></div>
      <div class="f"><span class="lab">${h.t('dob')}</span><div class="trio">${h.sel('n-d', 'day', opts(1, 31), a.d)}${h.sel('n-m', 'month', opts(1, 12, v => p2(MONTH[v - 1])), a.m)}${h.sel('n-y', 'year', opts(yr, 1900), a.y)}</div></div>
      <div class="f"><label for="n-name">${pt('nameEn')}</label><input id="n-name" maxlength="60" autocapitalize="words" value="${h.esc(a.name)}"></div><button class="btn full" data-act="ank">${pt('show')}</button></section>
      ${r ? `<section class="pad" id="ank-out">${h.facts([[pt('mool'), r.mool], [pt('bhagya'), r.bhagya], ...(r.naam ? [[pt('naam'), `${r.naam} (${r.sum})`]] : []), [pt('ankLord'), g(x[0])], [pt('ankFriend'), x[1].join(', ')], [pt('ankDay'), x[2].map(d => p2(VARA[d])).join(', ')], [pt('ankColor'), p2(x[3])]])}
        ${r.naam ? `<p>${pt(x[1].includes(r.naam) ? 'ankOk' : 'ankNo')}</p>` : ''}<div>${card('mool', r.mool)}${card('bhagya', r.bhagya)}</div></section>` : ''}`;
  }

  const TABS = { bal, kp, jaimini, varsh: c => varsh(c, h.age), gochar: c => gochar(c, h.gdate), lal };
  const wrap = f => (helpers, ...a) => { h = helpers; return f(...a); };
  return { has: k => k in TABS, tab: (helpers, c, k) => { h = helpers; return TABS[k](c); }, full: (helpers, c) => { h = { ...helpers, printing: true }; return Object.values(TABS).map(f => f(c)).join(''); }, tools: wrap(tools), milan: wrap(milan), milanResult: wrap(milanResult), panchang: wrap(panchang), vrat: wrap(vrat), muhurat: wrap(muhurat), ank: wrap(ank) };
})();
