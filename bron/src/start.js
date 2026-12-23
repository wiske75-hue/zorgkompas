/* ---------- Start ---------- */
function startApp(data) {
  Opslag.start(voorbeeldTrajecten);
  ReactDOM.createRoot(document.getElementById('app')).render(html`<${App} begin=${data?.ui ? data : { ui: Opslag.leesUi() }}/>`);
}
if (window.claude?.hot?.ready) window.claude.hot.ready(startApp); else startApp(window.claude?.hot?.data);
