/* ---------- Start ---------- */
let wortel = null, keer = 0;
const kanaal = 'BroadcastChannel' in window ? new BroadcastChannel('zorgkompas') : null; // op het slotje tikken geldt voor alle tabbladen
if (kanaal) kanaal.onmessage = e => { if (e.data === 'vergrendel' && Opslag.beveiligd()) vergrendel(false); };
async function startApp(data, extra = {}) {
  wortel ||= ReactDOM.createRoot(document.getElementById('app'));
  // de website mag niet verborgen in een andere site staan (misleidende klikken)
  if (window.ZELFSTANDIG && window.top !== window.self) return wortel.render(html`<p style=${{ padding: '2rem' }}>Open ZorgKompas in een eigen tabblad.</p>`);
  const toon = async uiVast => { const ui = uiVast || await Opslag.leesUi(); wortel.render(html`<${Vangnet} key=${++keer}><${App} begin=${{ ui, ...extra }} vergrendel=${vergrendel}/></${Vangnet}>`); };
  Opslag.bijHerstart(() => veiligStart());
  if (Opslag.heeftSlot()) {
    if (await Opslag.openVanzelf(voorbeeldTrajecten)) return toon();
    return wortel.render(html`<${Slotscherm} key=${++keer} open=${async (ww, blijf) => { const ok = await Opslag.ontgrendel(ww, voorbeeldTrajecten, blijf); if (!ok) extra = { melding: { tekst: 'Ingelogd blijven lukt in deze browser niet.' } }; await toon(); }}
      wis=${() => { const terug = Opslag.wisAlles(); startApp(null, { melding: { tekst: 'Alles gewist', terug: () => { terug(); startApp(); } } }); }}/>`);
  }
  Opslag.start(voorbeeldTrajecten); await toon(data?.ui);
}
async function vergrendel(overal) { if (!await Opslag.vergrendel()) return false; if (overal) kanaal?.postMessage('vergrendel'); await startApp(); scrollTo(0, 0); return true; }
// lukt opstarten niet, dan nooit een leeg scherm
async function veiligStart(...x) { try { await startApp(...x); } catch (e) { console.error(e); wortel?.render(html`<${Noodscherm} key=${++keer}/>`); } }
if (window.claude?.hot?.ready) window.claude.hot.ready(veiligStart); else veiligStart(window.claude?.hot?.data);
