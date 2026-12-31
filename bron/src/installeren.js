/* ---------- Op je toestel zetten: enkel in de zelfstandige versie ---------- */
let vraagInstallatie = null;
if (window.ZELFSTANDIG) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); vraagInstallatie = e; dispatchEvent(new Event('zk-installeer')); });
  addEventListener('appinstalled', () => { vraagInstallatie = null; dispatchEvent(new Event('zk-installeer')); });
  navigator.storage?.persist?.().catch(() => {}); // vraag de browser om de gegevens niet zelf op te ruimen
  Versie.start();
}
const IosStappen = () => html`<ol className="list-decimal pl-5 space-y-1 marker:font-bold"><li>Open deze pagina in Safari.</li><li>Tik op Deel, het vierkantje met een pijl omhoog. Zie je dat niet? Tik dan eerst op de drie puntjes.</li><li>Kies Zet op beginscherm en tik op Voeg toe.</li></ol>`;
/* Safari ruimt gegevens op van sites die je een tijd niet gebruikt. Vanaf het beginscherm gebeurt dat niet, maar die app begint leeg. */
function IosBewaar({ aantal }) {
  if (!window.ZELFSTANDIG || !IOS || ALSAPP() || !aantal) return null;
  return html`<details className="uitklap mb-6 rounded-kaart bg-letopzacht text-letop px-4 py-2 max-w-3xl"><summary className="min-h-11 flex items-center justify-between gap-3 cursor-pointer font-bold"><span>Zet ZorgKompas op je beginscherm, zodat je niets kwijtraakt</span><span className="pijl"><${Ico} n="chevron-down"/></span></summary>
    <div className="pb-3 space-y-3"><p>Safari kan je trajecten en observaties wissen als je een week niet langskomt. In de app op je beginscherm gebeurt dat niet.</p><${IosStappen}/><p>De app op je beginscherm begint leeg. Maak hier dus eerst een back-up en zet die daar terug. Beide knoppen staan onderaan deze pagina.</p></div></details>`;
}
function Installeren() {
  const [, teken] = useState(0), alsApp = ALSAPP();
  useEffect(() => { const f = () => teken(n => n + 1); addEventListener('zk-installeer', f); return () => removeEventListener('zk-installeer', f); }, []);
  if (!window.ZELFSTANDIG || alsApp || !location.protocol.startsWith('http')) return null;
  const vraag = async () => { const v = vraagInstallatie; if (!v) return; vraagInstallatie = null; v.prompt(); await v.userChoice.catch(() => {}); teken(n => n + 1); };
  return html`<details className="mb-6 max-w-[80ch]"><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">ZorgKompas op je toestel zetten</summary>
    ${vraagInstallatie && html`<button type="button" className=${K.tweede + ' my-2'} onClick=${vraag}><${Ico} n="download"/>Installeren</button>`}
    ${IOS ? html`<div className="text-base"><${IosStappen}/></div>` : html`<ul className="space-y-1 text-base"><li><strong>iPhone of iPad:</strong> open deze pagina in Safari, tik op Deel en kies Zet op beginscherm.</li><li><strong>Android:</strong> open het menu van Chrome en kies Toevoegen aan startscherm.</li><li><strong>Computer:</strong> klik in Chrome of Edge op het installatie-icoon in de adresbalk.</li></ul>`}
    <p className="mt-2">Daarna werkt de app ook zonder internet. Elk toestel bewaart zijn eigen gegevens. Verhuizen doe je met een back-up, bij Trajecten & opvolging.</p></details>`;
}
