/* Hulp voor controles die de inhoud nakijken: klapt elk uitklapmenu één keer open zodra het verschijnt.
   Dat ze standaard dicht zijn, kijkt test14.js na. */
const { chromium } = require('playwright'), start = chromium.launch.bind(chromium);
const open = () => { const gezien = new WeakSet(), doe = () => document.querySelectorAll('details.uitklap').forEach(d => { if (!gezien.has(d)) { gezien.add(d); d.open = true; } }); new MutationObserver(doe).observe(document, { childList: true, subtree: true }); };
chromium.launch = async (...a) => { const b = await start(...a), nieuw = b.newContext.bind(b); b.newContext = async (...o) => { const c = await nieuw(...o); await c.addInitScript(open); return c; }; return b; };
