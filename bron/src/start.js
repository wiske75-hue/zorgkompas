/* ---------- Start ---------- */
let wortel = null, keer = 0;
async function startApp(data, extra = {}) {
  wortel ||= ReactDOM.createRoot(document.getElementById('app'));
  const toon = async uiVast => { const ui = uiVast || await Opslag.leesUi(); wortel.render(html`<${App} key=${++keer} begin=${{ ui, ...extra }} vergrendel=${vergrendel}/>`); };
  Opslag.bijHerstart(() => startApp());
  if (Opslag.heeftSlot()) return wortel.render(html`<${Slotscherm} key=${++keer} open=${async ww => { await Opslag.ontgrendel(ww, voorbeeldTrajecten); await toon(); }}
    wis=${() => { const terug = Opslag.wisAlles(); startApp(null, { melding: { tekst: 'Alles gewist', terug: () => { terug(); startApp(); } } }); }}/>`);
  Opslag.start(voorbeeldTrajecten); await toon(data?.ui);
}
async function vergrendel() { if (!await Opslag.vergrendel()) return false; await startApp(); scrollTo(0, 0); return true; }
if (window.claude?.hot?.ready) window.claude.hot.ready(startApp); else startApp(window.claude?.hot?.data);
