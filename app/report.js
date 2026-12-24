/* Draws the detailed kundli. app.js passes its helpers in `h`; every function returns HTML. */
const Report = (() => {
  const DAY = 864e5, YEAR = 365.25 * DAY;
  let h, c, R, birthMs;
  const p2 = a => h.pick(a), rt = k => p2(RT[k]), g = id => p2(GRAHA[id]);
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const list = a => a.join(h.pick([', ', ', ']));
  const sign = s => p2(RASHI[s]).split(' (')[0];
  const head = (title, body, sub = '') => `<section class="pad"><h2>${title}</h2>${sub ? `<p class="muted small" style="margin-top:2px">${sub}</p>` : ''}${body}</section>`;
  const table = (cols, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${cols.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const span = (a, b) => `${h.monthYear(a)} – ${h.monthYear(b)}`;
  const running = l => l.find(x => Date.now() >= x.start && Date.now() < x.end);

  /* ---------- charts ---------- */
  function chartOf(v) {
    const pl = c.planets;
    if (v === 'M') return h.drawChart(pl[1].sign, pl.map(p => [p.id, p.sign, p.retro]), p2(VARGA_NAME.M));
    if (v === '0') return h.drawChart(c.lagna, R.chalit.planets.map(p => [p.id, (c.lagna + p.house - 1) % 12, p.retro]), p2(VARGA_NAME[0]));
    return h.drawChart(KundliMore.varga(+v, c.asc.lon), pl.map(p => [p.id, KundliMore.varga(+v, p.lon), p.retro]), p2(VARGA_NAME[v]));
  }
  const figure = v => { const n = VARGA_NAME[v], d = v === '0' || v === 'M' ? '' : ` (D${v})`; return `<figure><figcaption>${p2(n)}${d}<small>${v === '0' ? rt('chalitN') : n[2 + h.i()]}</small></figcaption>${chartOf(v)}</figure>`; };
  const ALL = ['1', '0', 'M', ...KundliMore.VARGAS.slice(1).map(String)];

  /* ---------- tabs ---------- */
  function sum() {
    const [, moon] = c.planets, n = NAKS[moon.nak], maha = running(c.dasha), antar = maha && running(maha.sub);
    const edge = c.asc.deg < .5 || c.asc.deg > 29.5, k = R.karana, kar = k === 0 ? 10 : k > 56 ? k - 50 : (k - 1) % 7;
    return `<section class="pad">${h.facts([[h.t('lagna'), p2(RASHI[c.lagna])], [h.t('rashi'), p2(RASHI[moon.sign])], [h.t('nak'), h.nakText(moon)], [h.t('runs'), maha ? `${g(maha.lord)} / ${g(antar.lord)}` : '–']])}
      ${edge ? `<p class="note">${h.t('edge')}</p>` : ''}
      <div class="charts">${figure('1')}${figure('9')}</div><p class="muted small">${h.t('chartNote')}</p></section>`
      + head(rt('avak'), h.facts([[h.t('tithi'), h.tithiName(c.tithi)], [h.t('vara'), p2(VARA[c.vara])], [h.t('yoga'), p2(YOGA[c.yoga])], [rt('karana'), p2(KARANA[kar])],
        [h.t('sunrise'), h.clock(c.sunrise, h.tz)], [rt('sunset'), h.clock(c.sunset, h.tz)], [rt('lagnalord'), g(R.lordOf(1))], [h.t('rlord'), g(RLORD[moon.sign])], [rt('naklord'), g(R.info[1].nakLord)], [h.t('akshar'), n[4].split(' ')[moon.pada - 1]],
        [rt('varna'), p2(VARNA[moon.sign % 4])], [rt('yoni'), p2(YONI[moon.nak])], [h.t('gana'), p2(GANA[n[2]])], [h.t('nadi'), p2(NADI[n[3]])], [rt('tatva'), p2(TATVA[moon.sign % 4])], [rt('ayan'), h.degree(c.ayanamsa)]]))
      + `<section class="pad"><p class="muted small">${h.t('method')}</p></section>`;
  }
  const charts = v => `<section class="pad"><div class="chips tight">${ALL.map(x => `<button data-act="varga" data-v="${x}" aria-pressed="${x === v}">${p2(VARGA_NAME[x])}</button>`).join('')}</div><div class="charts one">${figure(v)}</div><p class="muted small">${h.t('chartNote')}</p></section>`;
  const allCharts = () => `<section class="pad"><h2>${p2(RT.tabs.charts)}</h2><div class="charts">${ALL.filter(x => x !== '1' && x !== '9').map(figure).join('')}</div></section>`;
  function planets() {
    const pos = [c.asc, ...c.planets].map(p => [`<b>${g(p.id)}</b>${p.retro ? `<small>${rt('retro')}</small>` : ''}`, `${sign(p.sign)}<small>${h.degree(p.deg)}</small>`, `${p2(NAKS[p.nak])}<small>${h.t('charan')} ${p.pada}</small>`, p.house]);
    const st = R.info.map(x => [`<b>${g(x.id)}</b>`, [x.dignity && p2(RT.dignity[x.dignity]), x.combust && rt('combust')].filter(Boolean).join(', ') || '–', g(x.nakLord), g(x.subLord)]);
    const ho = R.houses.map((x, k) => [`<b>${x.h}</b>`, `${sign(x.sign)}<small>${h.degree(R.chalit.mid[k] % 30)}</small>`, `${g(x.lord)}<small>${rt('inHouse')} ${x.lordHouse}</small>`, x.planets.map(g).join(', ') || '–']);
    const av = R.houses.map(x => x.sign).sort((a, b) => a - b).map(s => [sign(s), ...KundliMore.SEVEN.map(id => R.av.by[id][s]), `<b>${R.av.total[s]}</b>`]);
    return head(h.t('grahas'), table([h.t('graha'), h.t('sign'), h.t('nak'), h.t('house')], pos))
      + head(rt('state2'), table([h.t('graha'), rt('state'), rt('nakLord'), rt('subLord')], st))
      + head(rt('housesH'), table([h.t('house'), h.t('sign'), rt('lord'), h.t('graha')], ho, 'wide'))
      + head(rt('avH'), table(['', ...KundliMore.SEVEN.map(id => GRAHA[id][2 + h.i()]), rt('total')], av, 'num'), rt('avP'));
  }
  function dasha() {
    const maha = running(c.dasha), antar = maha && running(maha.sub), now = Date.now();
    const rows = c.dasha.map(d => `<details class="${d === maha ? 'now' : ''}" ${d === maha || h.printing ? 'open' : ''}><summary><b>${g(d.lord)}</b><span>${span(Math.max(d.start, birthMs), d.end)}</span></summary><ul>${d.sub.filter(s => s.end > birthMs).map(s => `<li class="${s === antar ? 'now' : ''}"><span>${g(d.lord)} / ${g(s.lord)}</span><span>${h.monthYear(s.end)} ${h.t('till')}</span></li>`).join('')}</ul></details>`).join('');
    const pra = antar ? head(rt('pratyH'), `<ul class="lines">${KundliMore.pratyantar(antar).map(s => `<li class="${now >= s.start && now < s.end ? 'now' : ''}"><span>${g(maha.lord)} / ${g(antar.lord)} / ${g(s.lord)}</span><span>${h.dayMonthYear(s.end)} ${h.t('till')}</span></li>`).join('')}</ul>`) : '';
    const yo = R.yogini.filter(y => y.end > birthMs && y.end > now - 10 * YEAR).slice(0, 10);
    return head(h.t('dashaH'), `<div>${rows}</div>`) + pra + head(rt('yoginiH'), `<ul class="lines">${yo.map(y => `<li class="${now >= y.start && now < y.end ? 'now' : ''}"><span>${p2(YOGINI_NAME[y.i])} (${g(y.lord)})</span><span>${span(Math.max(y.start, birthMs), y.end)}</span></li>`).join('')}</ul>`);
  }
  const pitruList = () => R.pitru.map(([k, n, l]) => fill(p2(RT.pd[k]), { p: g(n), q: l ? g(l) : '' }));
  const gems = () => [1, 5, 9].map((x, k) => { const l = R.lordOf(x); return [p2(RT.gemL[k]), `${p2(GEM[l])} (${g(l)})`]; });
  function mangal() {
    const m = c.mangal, why = [m.lagna && h.t('mL').replace('{n}', m.houseLagna), m.moon && h.t('mM').replace('{n}', m.houseMoon)].filter(Boolean).join(h.t('and'));
    return why ? h.t('mYes').replace('{x}', why) : h.t('mNo');
  }
  function yoga() {
    const now = running(R.sadesati), next = R.sadesati.find(x => x.start > Date.now()), dh = running(R.dhaiya4) || running(R.dhaiya8);
    const y = R.yogas.map(x => { const d = YOGA_TEXT[x.key]; return `<div class="item"><h3>${p2(d)} <small class="muted">${x.ids.map(g).join(', ')}</small></h3><p>${d[2 + h.i()]}</p></div>`; }).join('');
    const pit = pitruList();
    return head(rt('yogaH'), `<div>${y || `<p>${rt('noYoga')}</p>`}</div>`)
      + head(h.t('mang'), `<p>${mangal()}</p>`)
      + head(rt('ksH'), `<p>${R.kaalsarp ? fill(rt('ksYes'), { n: R.kaalsarp, x: p2(KAALSARP[R.kaalsarp - 1]) }) : rt('ksNo')}</p>`)
      + head(rt('pdH'), pit.length ? `<ul class="dots">${pit.map(x => `<li>${x}</li>`).join('')}</ul><p>${rt('pdYes')}</p>` : `<p>${rt('pdNo')}</p>`)
      + head(rt('ssH'), `<p><b>${now ? fill(rt('ssNow'), { x: h.monthYear(now.end) }) : next ? fill(rt('ssNext'), { x: h.monthYear(next.start) }) : rt('ssNone')}</b>${dh ? ' ' + fill(rt('dhNow'), { x: h.monthYear(dh.end) }) : ''}</p><ul class="lines">${R.sadesati.map(x => `<li class="${x === now ? 'now' : ''}"><span>${span(x.start, x.end)}</span></li>`).join('')}</ul>`, rt('ssP'))
      + head(rt('gemH'), h.facts(gems()), rt('gemP'));
  }
  const phal = () => head(`${rt('lagnaPh')}: ${sign(c.lagna)}`, `<p>${p2(LAGNA_TEXT[c.lagna])}</p>`) + head(`${rt('moonPh')}: ${sign(c.planets[1].sign)}`, `<p>${p2(MOON_TEXT[c.planets[1].sign])}</p>`)
    + head(rt('planetPh'), `<div>${c.planets.map(p => `<div class="item"><h3>${g(p.id)} <small class="muted">${rt('inHouse')} ${p.house}, ${sign(p.sign)}</small></h3><p>${p2(PLANET_HOUSE[p.id][p.house - 1])}</p></div>`).join('')}</div><p class="muted small">${rt('disclaimer')}</p>`);

  /* ---------- common questions ---------- */
  function basis(n) {
    const x = R.houses[n - 1], out = [fill(rt('l1'), { h: p2(ORD[n - 1]), s: sign(x.sign), l: g(x.lord), n: x.lordHouse, d: p2(RT.dignity[x.lordDignity]) })];
    out.push(x.planets.length ? fill(rt('l2'), { x: x.planets.map(g).join(', ') }) : rt('l3'));
    if (x.aspects.includes('Jupiter')) out.push(rt('l4'));
    if (x.aspects.includes('Saturn')) out.push(rt('l5'));
    return out;
  }
  const linked = (a, b) => a === b || R.get[a].sign === R.get[b].sign || (KundliMore.SIGN_LORD[R.get[a].sign] === b && KundliMore.SIGN_LORD[R.get[b].sign] === a) || Math.abs(R.get[a].house - R.get[b].house) === 6;
  function answer(q) {                                        // -> {text, why[], when[]}
    if (q.h) {
      const text = [p2(q.v[R.strength(q.h, q.kar)])], l = R.lordOf(q.h);
      if (q.field) text.push(fill(p2(QA.field), { l: g(l), f: p2(FIELD[l]) }));
      const ids = [...new Set([l, q.kar, ...R.houses[q.h - 1].planets, ...q.also.map(R.lordOf)])];
      return { text: text.join(' '), why: basis(q.h), when: R.windows(ids, Math.max(Date.now(), birthMs + q.age * YEAR)) };
    }
    if (q.special === 'love') {
      const a = R.lordOf(5), b = R.lordOf(7), v = R.get, rahu = v.Rahu.house === 7 || v.Rahu.sign === v.Venus.sign, link = linked(a, b), o = { a: g(a), b: g(b) };
      return { text: [link && fill(p2(QA.loveYes), o), rahu && p2(QA.loveVR), !link && !rahu && fill(p2(QA.loveNo), o)].filter(Boolean).join(' '), why: basis(5).slice(0, 2).concat(basis(7).slice(0, 2)) };
    }
    if (q.special === 'job') { const a = R.strength(6), b = R.strength(7, 'Mercury'); return { text: p2(a > b ? QA.job : b > a ? QA.biz : QA.both), why: [basis(6)[0], basis(7)[0]] }; }
    if (q.special === 'abroad') {
      const x = [], add = (k, n) => x.push(fill(p2(QA.ab[k]), { n })), ra = R.get.Rahu.house, l12 = R.houses[11].lordHouse;
      if ([7, 9, 12].includes(ra)) add('rahu', ra);
      if ([1, 7, 9, 12].includes(l12)) add('l12', l12);
      if (R.houses[8].lordHouse === 12) add('l9');
      if (R.houses[0].lordHouse === 12) add('l1');
      return { text: x.length ? fill(p2(QA.abYes), { x: list(x) }) : p2(QA.abNo), why: basis(12), when: x.length ? R.windows([...new Set(['Rahu', R.lordOf(12), R.lordOf(9)])], Math.max(Date.now(), birthMs + 18 * YEAR)) : [] };
    }
    if (q.special === 'health') return { text: fill(p2(QA.health), { s: sign(c.lagna), b: p2(QA.body[c.lagna]) }), why: basis(1) };
    if (q.special === 'now') {
      const m = running(c.dasha), a = m && running(m.sub);
      if (!a) return { text: '–', why: [] };
      const score = id => ([6, 8, 12].includes(R.get[id].house) ? -1 : 1) + ({ exalted: 1, own: 1, debilitated: -1 }[R.dig[id]] || 0), s = score(m.lord) + score(a.lord);
      const line = id => fill(p2(QA.nowLord), { p: g(id), n: R.get[id].house }) + p2(PLANET_HOUSE[id][R.get[id].house - 1]);
      return { text: fill(p2(QA.now), { a: g(m.lord), b: g(a.lord), x: h.monthYear(a.end) }) + ' ' + p2(s >= 2 ? QA.nowGood : s >= 0 ? QA.nowMix : QA.nowHard), why: [...new Set([m.lord, a.lord])].map(line) };
    }
    if (q.special === 'pitru') { const x = pitruList(); return { text: rt(x.length ? 'pdYes' : 'pdNo'), why: x, pooja: x.length > 0 }; }
    return { text: gems().map(x => `${x[0]}: ${x[1]}.`).join(' ') + ' ' + rt('gemP'), why: [] };
  }
  const ask = () => `<section class="pad"><div>${QUESTIONS.map((q, k) => {
    const a = answer(q);
    return `<details class="qa" ${h.printing || k === 0 ? 'open' : ''}><summary><b>${p2(q.q)}</b></summary><div class="ans"><p>${a.text}</p>
      ${a.when?.length ? `<p class="lab">${rt('when')}</p><ul class="dots">${a.when.map(w => `<li>${g(w.maha)} / ${g(w.antar)}: ${span(w.start, w.end)}</li>`).join('')}</ul>` : ''}
      ${a.why.length ? `<p class="lab">${rt('why')}</p><ul class="dots muted">${a.why.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      <div class="row noprint">${a.pooja ? `<button class="btn" data-act="pitru-pooja">${p2(QA.poojaBtn)}</button>` : ''}<button class="btn line" data-act="ask-guru" data-v="${q.k}">${rt('askGuru')}</button></div></div></details>`;
  }).join('')}</div><p class="muted small">${rt('disclaimer')}</p></section>`;

  const cache = {};
  function use(helpers, chart) {
    h = helpers; c = chart; birthMs = c.utc.getTime();
    if (cache.c !== c) { cache.c = c; cache.R = KundliMore.report(c); }
    R = cache.R;
  }
  const VIEWS = { sum, ask, charts, planets, dasha, yoga, phal };
  return {
    tab(helpers, chart, tab, v) { use(helpers, chart); return VIEWS[tab](v); },
    full(helpers, chart) { use({ ...helpers, printing: true }, chart); return sum() + allCharts() + planets() + dasha() + yoga() + phal() + ask(); }
  };
})();
