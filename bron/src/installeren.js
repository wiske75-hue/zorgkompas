/* ---------- Op je toestel zetten: enkel in de zelfstandige versie ---------- */
let vraagInstallatie = null;
if (window.ZELFSTANDIG) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); vraagInstallatie = e; dispatchEvent(new Event('zk-installeer')); });
  addEventListener('appinstalled', () => { vraagInstallatie = null; dispatchEvent(new Event('zk-installeer')); });
  navigator.storage?.persist?.().catch(() => {}); // vraag de browser om de gegevens niet zelf op te ruimen
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
function Installeren() {
  const [, teken] = useState(0), alsApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  useEffect(() => { const f = () => teken(n => n + 1); addEventListener('zk-installeer', f); return () => removeEventListener('zk-installeer', f); }, []);
  if (!window.ZELFSTANDIG || alsApp || !location.protocol.startsWith('http')) return null;
  const vraag = async () => { const v = vraagInstallatie; if (!v) return; vraagInstallatie = null; v.prompt(); await v.userChoice.catch(() => {}); teken(n => n + 1); };
  return html`<details className="mb-6 max-w-[80ch]"><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">ZorgKompas op je toestel zetten</summary>
    ${vraagInstallatie && html`<button type="button" className=${K.tweede + ' my-2'} onClick=${vraag}><${Ico} n="download"/>Installeren</button>`}
    <ul className="space-y-1 text-base"><li><strong>iPhone of iPad:</strong> open deze pagina in Safari, tik op Deel en kies Zet op beginscherm.</li><li><strong>Android:</strong> open het menu van Chrome en kies Toevoegen aan startscherm.</li><li><strong>Computer:</strong> klik in Chrome of Edge op het installatie-icoon in de adresbalk.</li></ul>
    <p className="mt-2">Daarna werkt de app ook zonder internet. Elk toestel bewaart zijn eigen gegevens. Verhuizen doe je met een back-up, bij Trajecten & opvolging.</p></details>`;
}
