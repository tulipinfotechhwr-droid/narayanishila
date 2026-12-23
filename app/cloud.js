/* Optional account: Firebase phone sign-in, with saved items kept in Firestore over its REST API. */
const Cloud = (() => {
  const cfg = globalThis.NS_TEST_FIREBASE || FIREBASE;          // the test run points this at local emulators
  let auth, user = null, confirmation, verifier, loading;
  const flag = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } } };
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Object.assign(new Error(src), { code: 'auth/network-request-failed' })); document.head.append(s); });
  let changed = () => { };
  function load() {                                            // the SDK is fetched only when an account is used
    return loading ||= (async () => {
      await script('vendor/firebase-app-compat.js');
      await script('vendor/firebase-auth-compat.js');
      firebase.initializeApp(cfg);
      auth = firebase.auth();
      if (cfg.emulator) { auth.useEmulator(cfg.emulator.auth, { disableWarnings: true }); auth.settings.appVerificationDisabledForTesting = true; }
      await new Promise(ok => auth.onAuthStateChanged(u => { user = u; flag.set('ns-account', u ? '1' : null); ok(); changed(); }));
    })().catch(e => { loading = null; throw e; });
  }

  const base = () => `${cfg.emulator ? cfg.emulator.firestore : 'https://firestore.googleapis.com'}/v1/projects/${cfg.projectId}/databases/(default)/documents/users/${user.uid}/items`;
  async function call(path, opt = {}) {
    const r = await fetch(base() + path, { ...opt, headers: { Authorization: 'Bearer ' + await user.getIdToken(), 'Content-Type': 'application/json' } });
    if (!r.ok && !(opt.method === 'DELETE' && r.status === 404)) throw new Error('firestore ' + r.status);
    return r.status === 204 ? {} : r.json();
  }
  async function docId(key) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
    return [...new Uint8Array(b)].slice(0, 16).map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function all() {
    const out = [];
    let page = '';
    do {
      const r = await call('?pageSize=300' + (page && '&pageToken=' + encodeURIComponent(page)));
      out.push(...(r.documents || [])); page = r.nextPageToken;
    } while (page);
    return out.map(d => ({ id: d.name.split('/').pop(), kind: d.fields.kind.stringValue, data: JSON.parse(d.fields.data.stringValue) }));
  }
  /* Removed items wait here until the server copy is gone too. */
  const gone = () => { try { return JSON.parse(flag.get('ns-removed')) || []; } catch { return []; } };

  return {
    enabled: !!cfg,
    user: () => user && { phone: user.phoneNumber },
    start(cb) { changed = cb; if (cfg && flag.get('ns-account')) load().catch(() => { }); },
    async send(phone, lang) {
      await load();
      auth.languageCode = lang;
      verifier?.clear(); document.getElementById('recaptcha').innerHTML = '<div></div>';
      verifier = new firebase.auth.RecaptchaVerifier(document.getElementById('recaptcha').firstChild, { size: 'invisible' });
      confirmation = await auth.signInWithPhoneNumber(phone, verifier);
    },
    async verify(code) { await confirmation.confirm(code); },
    signOut: () => { flag.set('ns-removed', null); return auth.signOut(); },
    forget(key, yes) { if (user) flag.set('ns-removed', JSON.stringify([...gone().filter(k => k !== key), ...(yes ? [key] : [])])); },
    /* Sends what the server lacks and returns what this phone lacks. */
    async sync(items) {
      const dead = gone(), deadIds = await Promise.all(dead.map(docId));
      for (const id of deadIds) await call('/' + id, { method: 'DELETE' });
      flag.set('ns-removed', JSON.stringify(gone().filter(k => !dead.includes(k))));
      const remote = await all(), ids = await Promise.all(items.map(x => docId(x.key))), have = new Set(remote.map(x => x.id));
      for (let k = 0; k < items.length; k++) if (!have.has(ids[k]))
        await call('/' + ids[k], { method: 'PATCH', body: JSON.stringify({ fields: { kind: { stringValue: items[k].kind }, data: { stringValue: JSON.stringify(items[k].data) } } }) });
      return remote.filter(x => !ids.includes(x.id));
    },
    async deleteAccount() {
      const age = Date.now() - new Date(user.metadata.lastSignInTime).getTime();
      if (age > 4 * 60000) throw Object.assign(new Error('old login'), { code: 'auth/requires-recent-login' });   // before any data is erased
      for (const d of await all()) await call('/' + d.id, { method: 'DELETE' });
      await user.delete();
    }
  };
})();
