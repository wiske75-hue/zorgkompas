/* ---------- Mijn klas ---------- */
const KLASSOORT = {
  klas: ['Mogelijk klasbreed', 'users', 'Kijk eerst wat je voor de hele klas kan veranderen. Daarna zie je wie nog extra hulp nodig heeft.'],
  enkele: ['Bij enkele leerlingen', 'user', 'Misschien helpt een klein groepje of dezelfde aanpassing voor deze leerlingen samen.'],
  een: ['Bij één leerling', 'user', 'Dit vraagt eerder een aanpak op maat van dat kind.'],
};
function MijnKlas({ dossiers, ui, zet, setDossier, noteer, klasAanpak }) {
  const [per, setPer] = useState('tag'), [dagen, setDagen] = useState('90'), [ljRuw, setLj] = useState('');
  const grootte = /^\d+$/.test(ui.klasgrootte || '') && +ui.klasgrootte > 0 && +ui.klasgrootte <= 60 ? +ui.klasgrootte : 0;
  const alle = useMemo(() => klasBeeld(dossiers, { dagen: 0 }), [dossiers]), lj = alle.leerjaren.includes(ljRuw) ? ljRuw : '';
  const b = useMemo(() => klasBeeld(dossiers, { dagen: +dagen, lj, per, grootte }), [dossiers, dagen, lj, per, grootte]);
  const teKlein = grootte > 0 && grootte < b.gezien;
  const nieuw = html`<button type="button" className=${K.hoofd} onClick=${() => noteer({})}><${Ico} n="plus"/>Observatie toevoegen</button>`;
  if (!alle.kinderen) return html`<${Leeg} icoon="users" titel="Nog geen observaties van leerlingen" knop=${nieuw}><p>Noteer observaties bij enkele kinderen. Hier zie je dan wat bij één kind speelt en wat bij meerdere.</p></${Leeg}>`;
  const kaart = g => html`<li key=${g.id} className=${K.kaart + ' p-4 sm:p-6'}><div className="flex gap-4 items-start"><${Tegel} n=${DOMEINEN[g.domein].icoon} kl=${KLEURGROEP[groepVan(g.domein)]}/><div className="flex-1 min-w-0"><h3 className="font-bold text-lg">${g.naam}</h3>
      <p>${meervoud(g.n, 'leerling', 'leerlingen')}${grootte > 0 && !teKlein && ` van ${grootte}, dat is ${Math.round(g.deel * 100)} %`}</p></div></div>
    <div className="mt-3 h-3 rounded-full bg-hoofdzacht overflow-hidden" aria-hidden="true"><div className="h-full rounded-full bg-hoofd" style=${{ width: Math.max(4, 100 * g.n / (grootte && !teKlein ? grootte : Math.max(b.kinderen, 1))) + '%' }}></div></div>
    <ul className="flex flex-wrap gap-2 mt-4">${g.leden.map(l => html`<li key=${l.d.sleutel} className="max-w-full"><button type="button" onClick=${() => setDossier(l.d.sleutel)} className="min-h-11 max-w-full px-4 py-2 rounded-tag border border-rand bg-kaart hover:bg-hoofdzacht text-left break-words">${l.d.naam}${l.keer > 1 && html` <span className="text-sm text-zacht">${l.keer} keer</span>`}</button></li>`)}</ul>
    ${per === 'domein' && html`<p className="mt-3 text-sm text-zacht">Het gaat om: ${g.tags.map(t => klein(TAG[t].naam)).join(', ')}.</p>`}
    ${g.ookKlas.length > 0 && html`<p className="mt-3 text-sm">Ook als klasobservatie genoteerd bij ${g.ookKlas.join(', ')}.</p>`}
    ${g.soort === 'klas' && html`<button type="button" className=${K.tweede + ' mt-4'} onClick=${() => klasAanpak(g.tags.slice(0, 3), g.leden[0].d)}><${Ico} n="arrow-right"/>Zoek een klasaanpak</button>`}</li>`;
  return html`<div>
    ${b.voorbeeld && html`<p className="mb-6 rounded-knop bg-letopzacht text-letop px-4 py-3">Dit zijn voorbeelden. Ze verdwijnen hier zodra je zelf een observatie noteert.</p>`}
    <div className="flex flex-wrap items-end justify-between gap-4 mb-3"><div className="grid grid-cols-2 lg:flex gap-3 w-full lg:w-auto">
      <div><label className=${K.label} htmlFor="klasper">Groeperen per</label><select id="klasper" className=${K.veld} value=${per} onChange=${e => setPer(e.target.value)}><option value="tag">Observatie</option><option value="domein">Thema</option></select></div>
      <div><label className=${K.label} htmlFor="klasperiode">Periode</label><select id="klasperiode" className=${K.veld} value=${dagen} onChange=${e => setDagen(e.target.value)}>${['28', '90', '0'].map(d => html`<option key=${d} value=${d}>${PERIODES[d]}</option>`)}</select></div>
      ${alle.leerjaren.length > 1 && html`<div><label className=${K.label} htmlFor="klaslj">Leerjaar</label><select id="klaslj" className=${K.veld} value=${lj} onChange=${e => setLj(e.target.value)}><option value="">Alle leerjaren</option>${alle.leerjaren.map(l => html`<option key=${l} value=${l}>${LEERJAREN[l].naam}</option>`)}</select></div>`}
      <div><label className=${K.label} htmlFor="klasgrootte">Leerlingen in je klas</label><input id="klasgrootte" type="text" inputMode="numeric" maxLength="2" autoComplete="off" className=${K.veld} value=${ui.klasgrootte || ''} onChange=${e => zet({ klasgrootte: e.target.value.replace(/\D/g, '') })} placeholder="Bijvoorbeeld: 22"/></div></div>${nieuw}</div>
    ${teKlein && html`<p className="mb-3 text-letop font-bold">Je volgt hier ${b.gezien} leerlingen, meer dan de ${grootte} die je invulde.${alle.leerjaren.length > 1 ? ' Kies één leerjaar of pas het aantal aan.' : ' Pas het aantal aan.'}</p>`}
    <p className="text-sm text-zacht mb-6" role="status">${meervoud(b.gezien, 'leerling', 'leerlingen')} met observaties in deze periode, ${meervoud(b.groepen.length, per === 'domein' ? 'thema' : 'soort observatie', per === 'domein' ? 'thema’s' : 'soorten observaties')}.</p>
    ${!b.groepen.length && html`<${Leeg} icoon="calendar-days" titel="Niets in deze periode" knop=${html`<button type="button" className=${K.tweede} onClick=${() => { setDagen('0'); setLj(''); }}>Toon alles</button>`}><p>Er zijn wel oudere observaties, of observaties in een ander leerjaar.</p></${Leeg}>`}
    <div className="space-y-10">${Object.entries(KLASSOORT).map(([s, [naam, icoon, uitleg]]) => { const l = b.groepen.filter(g => g.soort === s); return l.length > 0 && html`<section key=${s} aria-labelledby=${'klas-' + s}><h2 id=${'klas-' + s} className=${K.h2 + ' flex items-center gap-2'}><${Ico} n=${icoon} c="text-hoofd"/>${naam} (${l.length})</h2><p className="mt-1 mb-4 text-zacht max-w-[65ch]">${uitleg}</p><ul className="grid md:grid-cols-2 gap-4 items-start">${l.map(kaart)}</ul></section>`; })}</div>
    <p className="mt-6 text-sm text-zacht max-w-[75ch]">Klasbreed betekent hier: minstens drie leerlingen${grootte ? ' en minstens een vijfde van je klas' : '. Vul in hoeveel leerlingen je hebt, dan telt ook mee of het een vijfde van je klas is'}. Dat is een vuistregel, geen besluit. Je ziet enkel wat je zelf noteerde.</p></div>`;
}
