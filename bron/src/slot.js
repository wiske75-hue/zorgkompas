/* ---------- Slot: versleutelen met een wachtwoord (WebCrypto, geen eigen cijferkunst) ----------
   Een willekeurige sleutel (AES-GCM 256) versleutelt de notities. Het wachtwoord versleutelt enkel die sleutel
   (PBKDF2-SHA-256). Zo kan het wachtwoord wijzigen zonder alle notities te herschrijven.
   Het wachtwoord wordt nooit bewaard. De sleutel ook niet, behalve als iemand 'ingelogd blijven' kiest: dan staat ze
   in IndexedDB als sleutel die de browser wel kan gebruiken maar niet kan tonen (extractable: false). */
const Slot = (() => {
  const RONDES = 600000, enc = new TextEncoder(), dec = new TextDecoder(), s = () => crypto.subtle, AES = { name: 'AES-GCM', length: 256 };
  const b64 = b => { let t = ''; for (const x of new Uint8Array(b)) t += String.fromCharCode(x); return btoa(t); };
  const bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)), toeval = n => crypto.getRandomValues(new Uint8Array(n));
  const fout = code => Object.assign(new Error(code), { code });
  const uitWoord = async (ww, zout, rondes) => s().deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: zout, iterations: rondes }, await s().importKey('raw', enc.encode(ww.normalize('NFC')), 'PBKDF2', false, ['deriveKey']), AES, false, ['wrapKey', 'unwrapKey']);
  /* één plek in IndexedDB voor de onthouden sleutel; hoort bij precies één kop */
  const db = (soort, doe) => new Promise((ja, nee) => { const v = indexedDB.open('zorgkompas-sleutel', 1); v.onupgradeneeded = () => v.result.createObjectStore('s'); v.onerror = () => nee(v.error); v.onblocked = () => nee(new Error('bezet'));
    v.onsuccess = () => { const d = v.result, t = d.transaction('s', soort), q = doe(t.objectStore('s')); t.oncomplete = () => { d.close(); ja(q.result); }; t.onerror = t.onabort = () => { d.close(); nee(t.error); }; }; });
  return {
    async onthoud(sleutel, kop) { try { const vast = sleutel.extractable ? await s().importKey('raw', await s().exportKey('raw', sleutel), AES, false, ['encrypt', 'decrypt']) : sleutel; await db('readwrite', o => o.put({ sleutel: vast, kop }, 'open')); return true; } catch { return false; } },
    async herinner(kop) { try { const r = await db('readonly', o => o.get('open')); return r && r.kop === kop && r.sleutel instanceof CryptoKey ? r.sleutel : null; } catch { return null; } },
    async vergeetToestel() { try { await db('readwrite', o => o.delete('open')); } catch {} },
    kan: () => !!globalThis.crypto?.subtle,
    nieuweSleutel: () => s().generateKey(AES, true, ['encrypt', 'decrypt']),
    async maakKop(ww, sleutel) {
      const zout = toeval(16), iv = toeval(12), kek = await uitWoord(ww, zout, RONDES);
      return { v: 1, rondes: RONDES, zout: b64(zout), iv: b64(iv), sleutel: b64(await s().wrapKey('raw', sleutel, kek, { name: 'AES-GCM', iv })) };
    },
    /* geeft de sleutel, of een fout met code 'kapot' (kop onleesbaar) of 'wachtwoord' (past niet) */
    async ontsluit(kop, ww) {
      let zout, iv, dicht;
      try { if (kop.v !== 1 || !(kop.rondes >= 100000 && kop.rondes <= 5000000)) throw 0; zout = bytes(kop.zout); iv = bytes(kop.iv); dicht = bytes(kop.sleutel); if (iv.length !== 12 || dicht.length !== 48) throw 0; } catch { throw fout('kapot'); }
      const kek = await uitWoord(ww, zout, kop.rondes);
      try { return await s().unwrapKey('raw', dicht, kek, { name: 'AES-GCM', iv }, AES, true, ['encrypt', 'decrypt']); } catch { throw fout('wachtwoord'); }
    },
    isDicht: t => typeof t === 'string' && t.startsWith('zk1.'),
    /* naam gaat mee in de controle: een versleutelde tekst past enkel op zijn eigen plaats */
    async dicht(sleutel, naam, tekst) { const iv = toeval(12); return `zk1.${b64(iv)}.${b64(await s().encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(naam) }, sleutel, enc.encode(tekst)))}`; },
    async open(sleutel, naam, t) { const [, iv, ct] = t.split('.'); return dec.decode(await s().decrypt({ name: 'AES-GCM', iv: bytes(iv), additionalData: enc.encode(naam) }, sleutel, bytes(ct))); },
  };
})();
/* Wat is er mis met dit nieuwe wachtwoord? Leeg = goed. */
const zwak = w => { const k = w.trim().toLowerCase();
  return k.length < 10 ? 'Kies minstens 10 tekens. Drie of vier losse woorden werken goed.'
    : new Set(k).size < 5 || /^(wachtwoord|zorgkompas|password|welkom)[\W\d]*$/.test(k) || '01234567890123456789'.includes(k) || /^(azerty|qwerty)/.test(k) ? 'Dit wachtwoord is te gemakkelijk te raden. Kies drie of vier losse woorden.' : ''; };
