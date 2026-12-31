// Overzicht van alle links naar materiaal. Gebruik: node links-overzicht.js [--test]
// Maakt linkcontrole.html. Met --test wordt elk adres ook opgevraagd (3 tegelijk, rustig aan).
const fs = require('fs'), vm = require('vm'), { execFile } = require('child_process');
const namen = fs.readFileSync('maak.sh', 'utf8').match(/const js=\[(.*?)\]/)[1].match(/[\w-]+\.js/g).filter(f => !/^(app|toestel|installeren|start|slot|opslag|versie|iconen)/.test(f));
const L = vm.runInNewContext(namen.map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n') + ';({LINKS,TAG,MATERIAAL,zoekTitel,zoekGoogle,zoekKlasCement})', { URL });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const vraag = url => new Promise(klaar => execFile('curl', ['-sL', '-m', '20', '-o', '/dev/null', '-w', '%{http_code} %{url_effective}', url], (f, uit) => { const [code, eind] = String(uit).split(' '); klaar({ code: +code || 0, eind }); }));
async function test() {
  const uit = {}, rij = [...L.LINKS];
  await Promise.all([0, 1, 2].map(async () => { for (let l; (l = rij.shift());) { uit[l.url] = await vraag(l.url); await new Promise(r => setTimeout(r, 300)); } }));
  return uit;
}
(async () => {
  const R = process.argv.includes('--test') ? await test() : fs.existsSync('linkcontrole.json') ? JSON.parse(fs.readFileSync('linkcontrole.json', 'utf8')) : {};
  // 404 of 410 = weg; een ander adres dan gevraagd = nakijken; 0, 403, 429 zegt niets over de pagina zelf
  const oordeel = l => { const r = R[l.url]; if (!r) return ''; if (r.code === 404 || r.code === 410) return 'Pagina bestaat niet meer'; if (r.code === 200) return r.eind.replace(/\/$/, '') === l.url.replace(/\/$/, '') ? 'Pagina opent' : 'Stuurt door naar een ander adres'; return 'Kon niet automatisch nagekeken worden'; };
  const rijen = L.LINKS.map((l, i) => `<li data-id="${esc(l.url)}" data-site="${esc(l.site)}"><p class="nr">${i + 1}. ${esc(l.site)}${oordeel(l) ? ' · <b>' + oordeel(l) + '</b>' : ''}</p><h2>${esc(l.naam)}</h2><p>${esc(l.wat)}</p><p class="klein">Bij: ${esc(l.t.map(t => L.TAG[t].naam.toLowerCase()).join(', '))}</p>
<p><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">Open de link</a></p><p class="klein adres">${esc(l.url)}</p>
<div class="knoppen" role="group" aria-label="${esc(l.naam)}"><button type="button" data-w="ok" aria-pressed="false">Werkt</button><button type="button" data-w="weg" aria-pressed="false">Werkt niet</button></div>
<p class="klein"><a href="${esc(L.zoekGoogle(l))}" target="_blank" rel="noopener noreferrer">Zoek dit op Google</a> <a href="${esc(L.zoekKlasCement(l))}" target="_blank" rel="noopener noreferrer">Zoek op KlasCement</a></p></li>`).join('\n');
  fs.writeFileSync('linkcontrole.html', `<!DOCTYPE html><html lang="nl-BE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linkcontrole ZorgKompas</title><style>
:root{color-scheme:light dark;--g:#FFFAF5;--k:#fff;--t:#2b1c25;--z:#6b5562;--h:#7A2E55;--l:#d9c7cf;--op:#fff}
@media(prefers-color-scheme:dark){:root{--g:#1f141b;--k:#2b1e26;--t:#f7eef2;--z:#cbb6c0;--h:#f2a9cb;--l:#5a4450;--op:#2b1420}}
*{box-sizing:border-box}body{margin:0;background:var(--g);color:var(--t);font:16px/1.55 Nunito,system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:24px 16px 64px}
h1{font-size:28px;line-height:1.2;margin:0 0 8px}h2{font-size:18px;margin:4px 0}p{margin:4px 0}ul{list-style:none;padding:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
li{background:var(--k);border:1px solid var(--l);border-radius:20px;padding:16px}.klein,.nr{font-size:14px;color:var(--z)}.adres{overflow-wrap:anywhere}
a{color:var(--h);font-weight:700;display:inline-flex;align-items:center;min-height:44px;margin-right:12px;text-underline-offset:4px}
button,select{font:inherit;font-weight:700;min-height:44px;padding:8px 16px;border-radius:14px;border:1px solid var(--z);background:var(--k);color:var(--t);cursor:pointer}
button[aria-pressed=true]{background:var(--h);border-color:var(--h);color:var(--op)}.knoppen,.balk{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;align-items:end}
textarea{width:100%;font:14px/1.5 monospace;padding:12px;border-radius:14px;border:1px solid var(--z);background:var(--k);color:var(--t)}label{font-weight:700;display:grid;gap:4px}:focus-visible{outline:3px solid var(--h);outline-offset:2px}[hidden]{display:none!important}
</style></head><body><main><h1>Linkcontrole ZorgKompas</h1><p>${L.LINKS.length} links. Open een link en duid aan of ze werkt. Tik nog eens op dezelfde knop om je keuze weg te halen.</p>
<p id="stand" aria-live="polite"></p><div class="balk"><label for="toon">Toon<select id="toon"><option value="">Alle links</option><option value="open">Nog niet nagekeken</option><option value="weg">Werkt niet</option><option value="ok">Werkt</option></select></label><label for="site">Website<select id="site"><option value="">Alle websites</option>${[...new Set(L.LINKS.map(l => l.site))].map(s => `<option>${esc(s)}</option>`).join('')}</select></label><button type="button" id="kopie">Kopieer wat niet werkt</button></div>
<p id="bewaar" hidden>Je keuzes worden hier niet bewaard. Kopieer de lijst voor je deze pagina sluit.</p><textarea id="lijst" rows="6" readonly hidden aria-label="Links die niet werken"></textarea><p id="leeg" hidden>Geen links in deze keuze.</p>
<ul>${rijen}</ul></main><script>
const $=s=>document.querySelector(s),R=[...document.querySelectorAll('li')],S='zorgkompas-linkcontrole';let k={};
try{k=JSON.parse(localStorage.getItem(S))||{}}catch{}
const bewaar=()=>{try{localStorage.setItem(S,JSON.stringify(k))}catch{$('#bewaar').hidden=false}};
function teken(){const f=$('#toon').value,s=$('#site').value;let n=0,ok=0,weg=0;for(const r of R){const w=k[r.dataset.id]||'open';if(w==='ok')ok++;if(w==='weg')weg++;r.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w));r.hidden=!((!f||f===w)&&(!s||s===r.dataset.site));if(!r.hidden)n++}
$('#leeg').hidden=n>0;$('#stand').textContent=ok+' werken, '+weg+' werken niet, '+(R.length-ok-weg)+' nog na te kijken.'}
document.querySelector('ul').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.closest('li').dataset.id;if(k[i]===b.dataset.w)delete k[i];else k[i]=b.dataset.w;bewaar();teken()};
$('#toon').onchange=$('#site').onchange=teken;
$('#kopie').onclick=async()=>{const t=R.filter(r=>k[r.dataset.id]==='weg').map(r=>r.querySelector('h2').textContent+': '+r.dataset.id).join('\\n'),v=$('#lijst');v.value=t||'Je hebt nog geen link aangeduid die niet werkt.';v.hidden=false;if(t)try{await navigator.clipboard.writeText(t);$('#stand').textContent='Lijst gekopieerd.'}catch{v.focus();v.select();$('#stand').textContent='Kopieer de geselecteerde tekst hieronder.'}};
teken()</script></body></html>`);
  const tel = {}; L.LINKS.forEach(l => { const o = oordeel(l) || 'niet getest'; tel[o] = (tel[o] || 0) + 1; }); console.log(L.LINKS.length, 'links', tel);
  if (process.argv.includes('--test')) { fs.writeFileSync('linkcontrole.json', JSON.stringify(R, null, 1)); L.LINKS.filter(l => oordeel(l) !== 'Pagina opent').forEach(l => console.log(R[l.url].code, l.url, '=>', R[l.url].eind)); }
  L.LINKS.forEach(l => process.env.TOON && console.log(l.naam, '|', L.zoekTitel(l)));
})();
