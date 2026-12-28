/* ---------- Offline en nieuwe versies: enkel op de website ----------
   sw.js bewaart de hele app, dus ook de volledige kennisbank. Staat er een nieuwere versie klaar, dan melden we dat.
   Wie de melding negeert, krijgt de nieuwe versie vanzelf als die de app opnieuw opent. */
const Versie = (() => {
  const kan = () => 'serviceWorker' in navigator && 'caches' in window && location.protocol.startsWith('http');
  const eigen = document.querySelector('meta[name="versie"]')?.content || '';
  let staat = '', volgers = new Set(); // '' | 'klaar' = volledig op dit toestel | 'nieuw' = nieuwere versie klaar
  const zet = s => { if (s !== staat && staat !== 'nieuw') { staat = s; volgers.forEach(f => f()); } };
  // welke versie bewaart sw.js nu? Zelf vragen, want net na een wissel staan de oude en de nieuwe even naast elkaar
  const vraagVersie = () => new Promise(klaar => { const c = new MessageChannel(); c.port1.onmessage = e => klaar(e.data); setTimeout(klaar, 3000); navigator.serviceWorker.controller.postMessage('versie', [c.port2]); });
  async function kijk() {
    try {
      if (!navigator.serviceWorker.controller) return;
      const nu = await vraagVersie(); if (!nu) return;
      if (nu !== 'zorgkompas-' + eigen) zet('nieuw');
      else if (await caches.match(new URL('./', location.href).href, { cacheName: nu })) zet('klaar');
    } catch {}
  }
  function start() {
    if (!kan() || !eigen) return;
    let laatst = Date.now();
    const vraag = async () => { if (!navigator.onLine || Date.now() - laatst < 60000) return; laatst = Date.now(); try { await (await navigator.serviceWorker.getRegistration())?.update(); } catch {} };
    navigator.serviceWorker.addEventListener('controllerchange', kijk);
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(() => navigator.serviceWorker.ready).then(kijk).catch(() => {});
    // een app op het beginscherm blijft soms dagen open: kijk opnieuw als je terugkomt, als er weer internet is en elk halfuur
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { kijk(); vraag(); } });
    addEventListener('online', vraag); setInterval(vraag, 30 * 60000);
  }
  return { start, volg: f => { volgers.add(f); return () => volgers.delete(f); }, staat: () => staat };
})();
function NieuweVersie() {
  const staat = useSyncExternalStore(Versie.volg, Versie.staat), [fout, setFout] = useState(false);
  // eerst alles bewaren, dan pas vernieuwen
  const vernieuw = async () => { if ((Opslag.beveiligd() || Opslag.status() === 'fout') && !await Opslag.opnieuw() && Opslag.status() !== 'geen') return setFout(true); location.reload(); };
  return html`<div role="status">${staat === 'nieuw' && html`<div className="bg-hoofdzacht border-t border-lijn"><div className="mx-auto max-w-6xl px-4 sm:px-6"><button type="button" className="min-h-11 py-2 w-full text-left font-bold text-hoofd inline-flex items-center gap-3 underline underline-offset-4" onClick=${vernieuw}><${Ico} n="refresh-cw" m=${18}/>Er is een nieuwe versie beschikbaar, klik om te vernieuwen</button>${fout && html`<p className="pb-3">Je laatste wijziging is nog niet opgeslagen. Maak eerst een back-up bij Trajecten & opvolging.</p>`}</div></div>`}</div>`;
}
const OfflineKlaar = () => useSyncExternalStore(Versie.volg, Versie.staat) !== '' && html`<p className="mb-6 flex items-start gap-2 max-w-[80ch]"><${Ico} n="check" m=${18} c="mt-0.5 text-hoofd"/>De volledige kennisbank staat op dit toestel en werkt ook zonder internet.</p>`;
