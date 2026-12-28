/* ---------- Observaties kiezen: groep, domein, observatie ---------- */
/* Zeg erbij waarom iets gevonden is: verbeterde tikfout, verwante woorden of een gedeeltelijke treffer */
const ZoekUitleg = ({ r }) => html`${r.verbeterd.length > 0 && html`<span className="block">Bedoelde je ${r.verbeterd.map(([, g]) => '“' + g + '”').join(' en ')}? Daar hebben we op gezocht.</span>`}${r.deels && html`<span className="block">Niets past bij al je woorden samen. Dit komt het dichtst in de buurt.</span>`}${r.ook.length > 0 && html`<span className="block">Ook gezocht op: ${r.ook.slice(0, 6).join(', ')}.</span>`}`;
function TagKiezer({ tags, kies, domein, zetDomein }) {
  const [zoek, setZoek] = useState('');
  const groep = groepVan(domein), alle = Object.keys(TAG), r = useMemo(() => zoek.trim() ? zoekObservaties(zoek) : null, [zoek]), gevonden = r?.lijst;
  const tel = ds => tags.filter(t => ds.includes(TAG[t].domein)).length;
  const bol = n => n > 0 && html`<span className="rounded-full bg-hoofd text-ophoofd text-sm font-bold min-w-6 h-6 px-1.5 grid place-items-center" aria-label=${n + ' gekozen'}>${n}</span>`;
  const knop = id => { const aan = tags.includes(id); return html`<button type="button" key=${id} aria-pressed=${aan} onClick=${() => kies(id)}
    className=${'min-h-11 px-4 py-2 rounded-tag border text-left inline-flex items-center gap-2 ' + (aan ? 'bg-hoofd border-hoofd text-ophoofd font-bold' : 'border-rand bg-kaart hover:bg-hoofdzacht')}>${aan && html`<${Ico} n="check" m=${18}/>`}${TAG[id].naam}</button>`; };
  return html`<div>
    <label className=${K.label + ' flex items-center gap-2'} htmlFor="tagzoek"><${Ico} n="search" m=${18}/>Zoek een observatie</label>
    <input id="tagzoek" type="search" className=${K.veld + ' max-w-md'} value=${zoek} onChange=${e => setZoek(e.target.value)} onKeyDown=${e => e.key === 'Enter' && e.preventDefault()} placeholder="Bijvoorbeeld: boos of huistaken"/>
    ${gevonden ? html`<div className="mt-4"><div className="text-sm text-zacht mb-2" role="status">${gevonden.length} van ${alle.length} observaties<${ZoekUitleg} r=${r}/></div>${ERNST.test(zoek) && html`<${Ernstig}/>`}
      <div className="flex flex-wrap gap-2">${gevonden.slice(0, 14).map(knop)}</div>${!gevonden.length && html`<p>Niets gevonden. Probeer een korter woord of beschrijf het in je eigen tekst.</p>`}${gevonden.length > 14 && html`<p className="text-sm text-zacht mt-2">Typ verder om de lijst korter te maken.</p>`}</div>`
    : html`<div>
      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mt-6" role="group" aria-label="Onderwerp">${Object.entries(GROEPEN).map(([id, g]) => html`<button type="button" key=${id} aria-pressed=${groep === id} onClick=${() => zetDomein(g.d[0])}
        className=${'min-h-11 p-3 rounded-kaart text-left flex justify-between items-center gap-2 border-2 ' + (groep === id ? 'border-hoofd font-bold' : 'border-lijn hover:border-rand')}><span className="flex items-center gap-3"><${Tegel} n=${g.icoon} kl=${KLEURGROEP[id]}/>${g.naam}</span>${bol(tel(g.d))}</button>`)}</div>
      <div className="flex flex-wrap gap-x-6 gap-y-0 mt-4 border-b border-lijn" role="group" aria-label="Domein">${GROEPEN[groep].d.map(d => html`<button type="button" key=${d} aria-pressed=${domein === d} onClick=${() => zetDomein(d)}
        className=${'min-h-11 min-w-11 text-left inline-flex items-center gap-2 border-b-[3px] -mb-px ' + (domein === d ? 'border-hoofd font-bold' : 'border-transparent text-zacht hover:text-inkt')}>${DOMEINEN[d].naam}${bol(tel([d]))}</button>`)}</div>
      <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label=${'Observaties bij ' + DOMEINEN[domein].naam}>${Object.keys(DOMEINEN[domein].tags).map(knop)}</div></div>`}
  </div>`;
}

const Bekend = ({ naam, niveau, dossiers }) => {
  const d = naam.trim() && dossiers.find(x => x.sleutel === sleutelVan({ niveau, naam }));
  return d ? html`<p className="text-sm mt-2 flex gap-2 items-start text-hoofd font-bold"><${Ico} n="folder-open" m=${18} c="mt-0.5"/>Komt bij wat al bewaard is voor ${d.naam}.</p>` : null;
};

/* Hoe vaak zie je dit? 1 (nooit) tot 5 (voortdurend) */
function Vaakheid({ tag, waarde, zet, weg }) {
  return html`<fieldset className="py-4 border-t border-lijn"><legend className="sr-only">Hoe vaak: ${TAG[tag].naam}</legend>
    <div className="flex items-start justify-between gap-3"><span className="font-bold pt-2" aria-hidden="true">${TAG[tag].naam}</span>
      <button type="button" className=${K.stil + ' text-sm shrink-0'} onClick=${weg} aria-label=${TAG[tag].naam + ' weghalen'}><${Ico} n="x" m=${18}/>Weghalen</button></div>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1"><div className="grid grid-cols-5 gap-1 w-full max-w-[17rem]">${VAAK.map((v, x) => { const n = x + 1; return html`<label key=${n} title=${v} className=${'vaak relative grid place-items-center h-11 rounded-lg border cursor-pointer font-bold ' + (waarde === n ? 'border-transparent v' + n : 'border-rand hover:bg-hoofdzacht')}>
      <input type="radio" id=${`vaak-${tag}-${n}`} name=${'vaak-' + tag} checked=${waarde === n} onChange=${() => zet(n)} aria-label=${v} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/><span aria-hidden="true">${n}</span></label>`; })}</div>
      <span className="text-sm text-zacht">${waarde ? VAAK[waarde - 1] : '1 is nooit, 5 is voortdurend'}</span></div></fieldset>`;
}

function ObsVenster({ o, zet, klaar, dossiers }) {
  const bezig = useRef(false), vanzelf = useRef(() => {}), [fout, setFout] = useState('');
  const w = x => { setFout(''); zet({ obs: { ...o, ...x } }); };
  const d = dossiers.find(x => x.sleutel === sleutelVan(o));
  const eerder = (d?.terug || []).map(r => r.tag).filter(t => !o.tags.includes(t)).slice(0, 6);
  const kies = t => w({ tags: wissel(o.tags, t) });
  const [kiezer, setKiezer] = useState(!o.tags.length && !eerder.length);
  const bewaar = e => {
    e.preventDefault();
    if (bezig.current) return;
    if (!o.naam.trim()) return setFout('Vul in over wie dit gaat.');
    if (!o.tags.length && !o.notitie.trim()) return setFout('Kies minstens één observatie, of beschrijf wat je ziet.');
    if (!isDatum(o.datum) || o.datum > vandaag()) return setFout('Kies een datum tot en met vandaag.');
    bezig.current = true; klaar(o);
  };
  return html`<${Venster} titel=${o.id ? 'Observatie aanpassen' : 'Observatie toevoegen'} sluit=${() => zet({ obs: null })} breed>
    <form onSubmit=${bewaar} noValidate className="space-y-6">
      ${o.vast ? html`<p className="flex flex-wrap items-center gap-2"><${Chip} niveau=${o.niveau}/> <strong className="break-words">${o.naam}</strong></p>` : html`<div className="space-y-4">
        <${Keuze} naam="obs-niveau" legende="Over wie gaat het" opties=${Object.fromEntries(Object.entries(NIVEAUS).map(([id, n]) => [id, n.kort]))} waarde=${o.niveau} kies=${niveau => w({ niveau })}/>
        <div><label className=${K.label} htmlFor="obs-naam">Naam of omschrijving</label><input id="obs-naam" list="namen" className=${K.veld} value=${o.naam} maxLength="80" autoComplete="off" onChange=${e => w({ naam: e.target.value })} placeholder=${o.niveau === 'kind' ? 'Bijvoorbeeld: M., derde leerjaar' : 'Bijvoorbeeld: klas 3B'}/>
          ${o.niveau === 'kind' && html`<p className="text-sm text-zacht mt-1">Gebruik een initiaal, geen volledige naam.</p>`}<${Bekend} ...${{ naam: o.naam, niveau: o.niveau, dossiers }}/></div></div>`}
      <div className="grid sm:grid-cols-2 gap-4"><div><label className=${K.label} htmlFor="obs-datum">Datum</label><input id="obs-datum" type="date" max=${vandaag()} className=${K.veld} value=${o.datum} onChange=${e => w({ datum: e.target.value })}/></div>
        <div><label className=${K.label} htmlFor="obs-situatie">Wanneer zag je het? <span className="font-normal text-zacht">Mag leeg.</span></label><select id="obs-situatie" className=${K.veld} value=${o.situatie} onChange=${e => w({ situatie: e.target.value })}><option value="">Niet ingevuld</option>${Object.entries(SITUATIES).map(([id, n]) => html`<option key=${id} value=${id}>${n}</option>`)}</select></div></div>
      ${eerder.length > 0 && html`<div><p className="font-bold">Eerder genoteerd</p><p className="text-sm text-zacht mb-2">Tik aan wat je opnieuw bekeek, ook als het nu beter gaat.</p>
        <div className="flex flex-wrap gap-2">${eerder.map(t => html`<button type="button" key=${t} onClick=${() => kies(t)} className="min-h-11 px-4 py-2 rounded-tag border border-dashed border-hoofd text-hoofd text-left inline-flex items-center gap-2 hover:bg-hoofdzacht"><${Ico} n="plus" m=${18}/>${TAG[t].naam}</button>`)}</div></div>`}
      ${o.tags.length > 0 && html`<div><p className="font-bold mb-3">Hoe vaak zie je dit?</p>${o.tags.map(t => html`<${Vaakheid} key=${t} tag=${t} waarde=${o.vaak[t]} zet=${n => w({ vaak: { ...o.vaak, [t]: n } })} weg=${() => kies(t)}/>`)}</div>`}
      <div>${kiezer ? html`<${TagKiezer} tags=${o.tags} kies=${kies} domein=${o.domein} zetDomein=${domein => w({ domein })}/>` : html`<button type="button" className=${K.tweede} onClick=${() => setKiezer(true)}><${Ico} n="plus"/>Andere observatie kiezen</button>`}</div>
      <div><label className=${K.label} htmlFor="obs-notitie">Wat zag je precies?</label><textarea id="obs-notitie" maxLength="4000" rows="3" className=${K.veld} value=${o.notitie} onChange=${e => w({ notitie: e.target.value })} placeholder="Wat gebeurde er, wat ging eraan vooraf, wat hielp?"/>
        <${Inspreken} veld="obs-notitie" hulp waarde=${o.notitie} zet=${notitie => w({ notitie })} max=${4000} na=${t => vanzelf.current(t)}/><${VulAan} tekst=${o.notitie} oud=${o} zet=${w} bereken=${t => vulObservatie(o, t)} vanzelf=${vanzelf}/></div>
      <div role="alert">${fout && html`<p className="rounded-knop bg-foutzacht text-fout font-bold px-4 py-3">${fout}</p>`}</div>
      <button className=${K.hoofd}><${Ico} n="check"/>Observatie bewaren</button></form></${Venster}>`;
}

/* ---------- Per kind, klas of school ---------- */
const telling = d => [d.observaties.length && meervoud(d.observaties.length, 'observatie', 'observaties'), d.trajecten.length && meervoud(d.trajecten.length, 'interventie', 'interventies')].filter(Boolean).join(' en ');
function Dossiers({ dossiers, setDossier, noteer }) {
  const [zoek, setZoek] = useState('');
  const naam = plat(zoek), lijst = dossiers.filter(d => plat(d.naam).includes(naam));
  const nieuw = html`<button type="button" className=${K.hoofd} onClick=${() => noteer({})}><${Ico} n="plus"/>Observatie toevoegen</button>`;
  if (!dossiers.length) return html`<${Leeg} icoon="folder-open" titel="Er is nog niets bewaard" knop=${nieuw}><p>Noteer een eerste observatie. Bij de volgende zie je hier wat terugkomt en wat verandert.</p></${Leeg}>`;
  return html`<div><div className="flex flex-wrap items-end justify-between gap-4 mb-6">${dossiers.length > 5 ? html`<div className="w-full max-w-sm"><label className=${K.label} htmlFor="dossierzoek">Zoek op naam</label><input id="dossierzoek" type="search" className=${K.veld} value=${zoek} onChange=${e => setZoek(e.target.value)}/><p className="text-sm text-zacht mt-1" aria-live="polite">${lijst.length} van ${dossiers.length}</p></div>` : html`<p className="text-zacht max-w-[50ch]">Alles over hetzelfde kind of dezelfde klas staat samen, op naam.</p>`}${nieuw}</div>
    ${!lijst.length && html`<${Leeg} icoon="search" titel="Niemand gevonden" knop=${html`<button type="button" className=${K.tweede} onClick=${() => setZoek('')}>Zoekopdracht wissen</button>`}><p>Kijk de naam na of probeer een stukje ervan.</p></${Leeg}>`}
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">${lijst.map(d => { const top = d.terug.find(r => r.gezien > 1); return html`<li key=${d.sleutel}><button type="button" onClick=${() => setDossier(d.sleutel)} className=${K.kaart + ' k-lift w-full h-full p-4 text-left flex flex-col items-start'}>
      <span className="flex items-center gap-3"><${Tegel} n=${NIVICOON[d.niveau]} kl=${KLEUR[d.niveau].chip}/><span className="text-sm">${NIVEAUS[d.niveau].naam}${typeNaam(d) && ', ' + typeNaam(d)}</span></span><span className="kop text-lg mt-3 break-words max-w-full">${d.naam}</span><span className="mt-1">${telling(d)}</span>
      <span className="text-sm text-zacht mt-2">${top ? `Vaakst gezien: ${TAG[top.tag].naam.toLowerCase()}, ${top.gezien} keer.` : `Laatst bijgewerkt op ${datum(d.laatst)}.`}</span></button></li>`; })}</ul></div>`;
}

const kort = maakDatum({ day: 'numeric', month: 'short' });
/* Tabel: rijen zijn observaties, kolommen de laatste zes momenten */
function WatKomtTerug({ d }) {
  const [alles, setAlles] = useState(false);
  const datums = d.datums.slice(-6), rijen = alles ? d.terug : d.terug.slice(0, 6);
  // start van een interventie valt vóór het eerste moment erna
  const starts = {}; for (const t of d.trajecten) { const k = datums.find((x, n) => x > t.start && (n === 0 ? x === d.datums[0] : datums[n - 1] <= t.start)); if (k) (starts[k] ||= []).push(t); }
  const kol = { gridTemplateColumns: `repeat(${datums.length}, minmax(0, 3.5rem))` }, lijn = k => starts[k] ? ' border-l-2 border-dashed border-hoofd' : '';
  return html`<section className=${K.kaart + ' p-4 sm:p-6'}><h2 className=${K.h2}>Wat komt terug?</h2>
    ${!rijen.length ? html`<p className="mt-2">Er zijn nog geen observaties aangeduid, enkel eigen tekst. Duid ze aan om te zien wat terugkomt.</p>` : html`<div role="table" aria-label="Observaties per datum" className="mt-4">
      <div role="row" className="md:grid md:grid-cols-[1fr_auto] md:gap-6 items-end"><span role="columnheader" className="sr-only">Observatie</span><div className="grid md:justify-end md:col-start-2 md:w-[21rem] text-sm text-zacht" style=${kol} role="presentation">${datums.map(k => html`<span role="columnheader" key=${k} className=${'text-center leading-tight pb-1' + lijn(k)}>${kort(k)}</span>`)}</div></div>
      ${rijen.map(r => html`<div role="row" key=${r.tag} className="md:grid md:grid-cols-[1fr_auto] md:gap-6 items-center border-t border-lijn pt-2 md:pt-0">
        <div role="rowheader" className="md:py-2"><span className="font-bold">${TAG[r.tag].naam}</span><span className="flex flex-wrap items-center gap-x-1.5 text-sm text-zacht">${keren(r.gezien)}${r.trend && html`<${Ico} n=${TREND[r.trend][0]} m=${16} c="text-hoofd ml-1"/><span>${trendTekst(r)}</span>`}</span></div>
        <div className="grid md:justify-end md:w-[21rem]" style=${kol} role="presentation">${datums.map(k => { const c = r.cellen[k], t = !c ? 'niet genoteerd' : c.vaak ? `${VAAK[c.vaak - 1].toLowerCase()}, ${c.vaak} op 5` : 'gezien, zonder hoe vaak'; return html`<span role="cell" key=${k} title=${`${datum(k)}: ${t}`} className=${'p-0.5' + lijn(k)}>
          <span aria-hidden="true" className=${'grid place-items-center h-10 rounded font-bold ' + (!c ? 'text-zacht font-normal' : c.vaak ? 'v' + c.vaak : 'border-2 border-hoofd text-hoofd')}>${!c ? '·' : c.vaak || html`<${Ico} n="check" m=${18}/>`}</span><span className="sr-only">${t}</span></span>`; })}</div></div>`)}</div>
      <p className="text-sm text-zacht mt-4 max-w-[75ch]">1 is nooit, 5 is voortdurend. Een vinkje betekent gezien, zonder hoe vaak. Een punt betekent niet genoteerd, dus niet dat het opgelost is.${d.datums.length > 6 ? ` Je ziet de laatste 6 van ${d.datums.length} datums.` : ''}</p>
      ${Object.keys(starts).length > 0 && html`<p className="text-sm mt-2 flex gap-2 items-start"><span aria-hidden="true" className="h-5 border-l-2 border-dashed border-hoofd shrink-0 ml-1"></span><span>${Object.values(starts).flat().map(t => `Start op ${datum(t.start)}: ${INT[t.interventie].titel}.`).join(' ')}</span></p>`}
      ${d.terug.length > 6 && html`<button type="button" className=${K.stil + ' mt-2 -ml-2'} onClick=${() => setAlles(!alles)}>${alles ? 'Toon minder' : `Toon alle ${d.terug.length} observaties`}</button>`}`}</section>`;
}

function Tijdlijn({ d, noteer, verwijderObs }) {
  const [alles, setAlles] = useState(false);
  const items = [...d.observaties.map(o => ({ d: o.datum, r: 3, o })),
    ...d.trajecten.flatMap(t => { const titel = INT[t.interventie].titel; return [{ d: t.start, r: 1, icoon: 'play', kop: `${t.eerder?.length ? 'Alternatief' : 'Interventie'} gestart: ${titel}`, tekst: [t.tags.length && 'Observaties: ' + t.tags.map(x => TAG[x].naam.toLowerCase()).join(', ') + '.', t.notitie, 'Doel: ' + t.doel].filter(Boolean) },
      ...t.reflecties.map(r => ({ d: r.datum, r: 0, icoon: 'refresh-cw', kop: `Reflectie: ${titel}`, tekst: [reflectieTekst(r), r.toelichting, r.tekst, `Advies: ${ADVIES[r.advies].naam.toLowerCase()}.`].filter(Boolean) })),
      ...t.aanpassingen.map(a => ({ d: a.datum, r: -1, icoon: 'sliders-horizontal', kop: 'Bijgestuurd: ' + titel, tekst: [a.tekst] }))]; })]
    .map((x, n) => ({ ...x, n })).sort((a, b) => b.d.localeCompare(a.d) || a.r - b.r || a.n - b.n);
  return html`<section><h2 className=${K.h2 + ' mb-4'}>Tijdlijn</h2><ol className="border-l-2 border-lijn ml-4 space-y-8">${(alles ? items : items.slice(0, 8)).map(x => html`<li key=${x.o ? x.o.id : x.d + x.kop + x.n} className="relative pl-8">
    <span className=${'absolute -left-[17px] top-0 w-8 h-8 rounded-full grid place-items-center border-2 border-grond ' + (x.o ? 'bg-hoofd text-ophoofd' : 'bg-hoofdzacht text-hoofd')}><${Ico} n=${x.o ? 'notebook-pen' : x.icoon} m=${16}/></span>
    <p className="text-sm text-zacht">${datum(x.d)}${x.o?.situatie && SITUATIES[x.o.situatie] ? ', ' + SITUATIES[x.o.situatie].toLowerCase() : ''}</p>
    ${x.o ? html`<div><h3 className="font-bold">Observatie door ${ROLLEN[x.o.rol].naam.toLowerCase()}</h3>
      ${x.o.tags.length > 0 && html`<ul className="mt-1">${x.o.tags.map(t => html`<li key=${t}>${TAG[t].naam}${x.o.vaak?.[t] ? html`<span className="text-zacht">: ${VAAK[x.o.vaak[t] - 1].toLowerCase()}</span>` : ''}</li>`)}</ul>`}
      ${x.o.notitie && html`<p className="mt-1 break-words max-w-[70ch] whitespace-pre-line">${x.o.notitie}</p>`}
      <div className="flex flex-wrap gap-x-2 -ml-2"><button type="button" className=${K.stil + ' text-sm'} aria-label=${'Observatie van ' + datum(x.d) + ' aanpassen'} onClick=${() => noteer({ ...x.o, vast: true })}><${Ico} n="pencil-line" m=${16}/>Aanpassen</button>
        <button type="button" className=${K.stil + ' text-sm !text-fout'} aria-label=${'Observatie van ' + datum(x.d) + ' verwijderen'} onClick=${() => verwijderObs(x.o)}><${Ico} n="trash-2" m=${16}/>Verwijderen</button></div></div>`
    : html`<div><h3 className="font-bold">${x.kop}</h3>${x.tekst.map((t, n) => html`<p key=${n} className="break-words max-w-[70ch]">${t}</p>`)}</div>`}</li>`)}</ol>
    ${items.length > 8 && html`<button type="button" className=${K.tweede + ' mt-6'} onClick=${() => setAlles(!alles)}>${alles ? 'Toon enkel de laatste 8' : `Toon alle ${items.length} momenten`}</button>`}</section>`;
}

function DossierPagina({ d, dossiers, zet, noteer, kaart, setDossier, verwijderObs, verwijderDossier, hernoem, zoekAanpak, exporteerDossier, toonDossier }) {
  const kop = useRef(), [naam, setNaam] = useState(null), [leegNaam, setLeegNaam] = useState(false);
  useEffect(() => { kop.current.focus({ preventScroll: true }); }, []);
  const lopend = d.trajecten.filter(t => t.status === 'actief'), rest = d.trajecten.filter(t => t.status !== 'actief');
  const botst = naam !== null && naam.trim() && dossiers.find(x => x.sleutel !== d.sleutel && x.sleutel === sleutelVan({ niveau: d.niveau, naam }));
  return html`<div><${Band}><button type="button" className=${K.stil + ' mb-3 -ml-2'} onClick=${() => setDossier(null)}><${Ico} n="arrow-left"/>Terug naar het overzicht</button>
    <p className="flex flex-wrap items-center gap-x-3"><strong>${NIVEAUS[d.niveau].naam}</strong>${typeContext(d) && html`<span>${zin(typeContext(d)).slice(0, -1)}</span>`}<span>${telling(d)}</span></p>
    <h1 ref=${kop} tabIndex="-1" className=${K.h1 + ' outline-none break-words mt-2'}>${d.naam}</h1>
    <div className="knoppen flex flex-wrap gap-2 mt-6"><button type="button" className=${K.hoofd} onClick=${() => noteer({ naam: d.naam, niveau: d.niveau, type: d.type, bt: d.bt, ass: d.ass, lft: d.lft, ontw: d.ontw, lj: d.lj, vast: true })}><${Ico} n="plus"/>Observatie toevoegen</button>
      <button type="button" className=${K.tweede} onClick=${() => zoekAanpak(d)}><${Ico} n="lightbulb"/>Zoek een aanpak</button>
      <button type="button" className=${K.tweede} onClick=${() => exporteerDossier(d)}><${Ico} n="clipboard-copy"/>Exporteer MDO-samenvatting</button></div></${Band}>
    <div className="space-y-10"><${WatKomtTerug} d=${d}/>
      ${!lopend.length && html`<section><h2 className=${K.h2}>Lopende interventies</h2><p className="mt-1 text-zacht">Er loopt nu niets. Tik bovenaan op Zoek een aanpak voor een voorstel dat bij deze observaties past.</p></section>`}
      ${lopend.length > 0 && html`<section><h2 className=${K.h2 + ' mb-4'}>Lopende interventies</h2><div className="grid lg:grid-cols-2 gap-6 items-start">${lopend.map(kaart)}</div></section>`}
      <${Tijdlijn} ...${{ d, noteer, verwijderObs }}/>
      ${rest.length > 0 && html`<details><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">Vroegere interventies (${rest.length})</summary><div className="grid lg:grid-cols-2 gap-6 items-start mt-3">${rest.map(kaart)}</div></details>`}</div>
    <div className="flex flex-wrap gap-2 mt-10 pt-4 border-t border-lijn"><button type="button" className=${K.stil} onClick=${() => toonDossier(d)}><${Ico} n="file-text"/>Overzicht voor MDO</button>
      <button type="button" className=${K.stil} onClick=${() => { setLeegNaam(false); setNaam(d.naam); }}><${Ico} n="pencil-line"/>Naam aanpassen</button>
      <button type="button" className=${K.stil + ' !text-fout'} onClick=${() => verwijderDossier(d)}><${Ico} n="trash-2"/>Alles van ${d.niveau === 'kind' ? 'dit kind' : d.niveau === 'klas' ? 'deze klas' : 'deze school'} verwijderen</button></div>
    ${naam !== null && html`<${Venster} titel="Naam aanpassen" sluit=${() => setNaam(null)}><form className="space-y-4" onSubmit=${e => { e.preventDefault(); if (!naam.trim()) { setLeegNaam(true); document.getElementById('nieuwe-naam').focus(); return; } const n = naam.trim(); setNaam(null); if (n !== d.naam) hernoem(d, n); }}>
      <div><label className=${K.label} htmlFor="nieuwe-naam">Naam of omschrijving</label><input id="nieuwe-naam" className=${K.veld} value=${naam} maxLength="80" aria-invalid=${leegNaam} aria-describedby=${leegNaam ? 'naam-fout' : undefined} onChange=${e => { setNaam(e.target.value); setLeegNaam(false); }}/><div role="alert" id="naam-fout">${leegNaam && html`<p className="mt-1 text-fout font-bold">Vul een naam of omschrijving in.</p>`}</div><p className="text-sm text-zacht mt-1">Handig bij een nieuw schooljaar. Alle observaties en interventies gaan mee.</p></div>
      ${botst && html`<p className="rounded-knop bg-letopzacht text-letop px-4 py-3">Er is al iets bewaard voor ${botst.naam}. Beide worden samengevoegd.</p>`}
      <button className=${K.hoofd}><${Ico} n="check"/>Naam bewaren</button></form></${Venster}>`}</div>`;
}

/* ---------- MDO-samenvatting per kind, klas of school ---------- */
const obsRegel = o => `${datum(o.datum)}${SITUATIES[o.situatie] ? ' (' + SITUATIES[o.situatie].toLowerCase() + ')' : ''}: ${[o.tags.map(t => TAG[t].naam + (o.vaak?.[t] ? ` (${VAAK[o.vaak[t] - 1].toLowerCase()})` : '')).join(', '), o.notitie].filter(Boolean).map(punt).join(' ')}`;
const terugRegel = r => `${TAG[r.tag].naam}: ${keren(r.gezien)}${trendTekst(r) && ', ' + trendTekst(r)}`;
const opDatum = l => [...l].sort((a, b) => (a.datum || a.start).localeCompare(b.datum || b.start));
const reflectieRegel = r => `${datum(r.datum)}: ${reflectieTekst(r)} ${[r.toelichting, r.tekst].filter(x => x?.trim()).map(x => punt(x) + ' ').join('')}Vervolgadvies: ${ADVIES[r.advies].naam.toLowerCase()}.`;
const contextVan = d => `${TYPES[d.type].naam}${typeContext(d) && ', ' + typeContext(d)}, ${NIVEAUS[d.niveau].naam.toLowerCase()}`;
const literatuur = ts => [...new Set(ts.flatMap(t => refs(INT[t.interventie].bron).map(r => r.bron ? verwijzing(r.bron) : r.tekst)))].sort();
function dossierVelden(d) {
  const ts = opDatum(d.trajecten);
  return [['Context', contextVan(d)], ['Wat komt terug', d.terug.map(terugRegel)], ['Observaties', opDatum(d.observaties).map(obsRegel)],
    ['Aanpak', ts.map(t => `${INT[t.interventie].titel}: ${STATUS[t.status].toLowerCase()}, gestart op ${datum(t.start)}. Doel: ${punt(t.doel)}${t.notitie ? ' Bij de start: ' + punt(t.notitie) : ''}`)], ['Beeldvorming', ts.length ? beeldVan(ts[ts.length - 1]) : []],
    ['Reflecties', ts.flatMap(t => t.reflecties.map(r => `${INT[t.interventie].titel}, ${reflectieRegel(r)}`))], ['Literatuur', literatuur(ts)], ['Afspraken op dit MDO', '\n\n\n']].filter(([, v]) => v.length);
}
function dossierTekst(d) {
  const ts = opDatum(d.trajecten), os = opDatum(d.observaties);
  return [`MDO-samenvatting: ${d.naam}`, `Datum: ${datum(vandaag())}`, `Context: ${contextVan(d)}`,
    '', 'OBSERVATIE', ...d.terug.map(r => '- ' + terugRegel(r)), ...(os.length ? ['', ...os.map(obsRegel)] : []),
    '', 'AANPAK', ...(ts.length ? ts.flatMap(t => [`${INT[t.interventie].titel} (${STATUS[t.status].toLowerCase()}, gestart op ${datum(t.start)})`, `Doel: ${t.doel}`, ...(t.notitie ? [`Bij de start: ${t.notitie}`] : []), ...beeldVan(t).map(r => 'Beeld: ' + r), ...eersteStappen(t.niveau, t.tags, t.herkend).map(e => `Eerst: ${e.doe}`), ...t.aanpassingen.map(a => `Bijsturing op ${datum(a.datum)}: ${a.tekst}`)]) : ['Nog geen interventie gestart.']),
    '', 'LITERATUURKADER', ...(ts.length ? [`Kader: ${[...new Set(ts.flatMap(t => INT[t.interventie].k))].map(k => KADER[k].naam).join(', ')}`, ...literatuur(ts).map(x => '- ' + x)] : ['Nog geen interventie gestart.']),
    '', 'REFLECTIE-UITKOMST', ...(ts.some(t => t.reflecties.length) ? ts.flatMap(t => t.reflecties.map(r => `${INT[t.interventie].titel}, ${reflectieRegel(r)}`)) : ['Nog geen reflectie.'])].join('\n');
}

/* ---------- Tab 3 ---------- */
function Kennisbank({ kennis, setKennis, ...x }) {
  return html`<div><${Band}><h1 className=${K.h1}>Kennisbank</h1><p className="mt-2 text-lg max-w-[60ch]">${kennis === 'kaders' ? 'De kaders achter de voorstellen, zodat iedereen op het overleg hetzelfde bedoelt.' : kennis === 'aanpakken' ? 'Alle aanpakken bij elkaar. Weinig tijd? Kies hoeveel voorbereiding je aankan.' : kennis === 'situaties' ? 'Herkenbare situaties, uitgewerkt van de eerste dag tot na twee weken.' : 'Didactisch materiaal om zelf te maken, met links naar wat al bestaat.'}</p>
    <${Weergave} naast nu=${kennis} kies=${setKennis} opties=${[['aanpakken', 'list-checks', `Aanpakken (${INTERVENTIES.length})`], ['kaders', 'graduation-cap', `Kaders (${KADERS.length})`], ['situaties', 'message-circle', `Situaties (${SITUATIES_LIJST.length})`], ['materiaal', 'blocks', `Materiaal (${Object.keys(MATERIAAL).length})`]]}/></${Band}>
    ${kennis === 'aanpakken' ? html`<${Aanpakken} ...${x}/>` : kennis === 'situaties' ? html`<${Situaties} ...${x}/>` : kennis === 'materiaal' ? html`<${Materiaalkast}/>` : html`<${Kaders} ...${x}/>`}</div>`;
}
/* ---------- Hoofdmenu: over de wetenschappelijke basis ---------- */
function Wetenschap({ doel }) {
  const tel = Object.keys(BEWIJS).map(b => [b, INTERVENTIES.filter(i => i.b === b).length]);
  const uitleg = { sterk: 'Meerdere goede studies of een overzicht van studies wijzen dezelfde kant op.', redelijk: 'Er is onderzoek dat dit steunt, maar minder of met kleinere groepen.', beperkt: 'Vooral praktijkkennis. Kijk extra goed of het bij jou werkt.' };
  return html`<div><${Band}><h1 className=${K.h1}>Over de wetenschappelijke basis</h1><p className="mt-2 text-lg max-w-[60ch]">Alle ${BRONNEN.length} bronnen achter ZorgKompas, samen op één plek.</p></${Band}>
    <div className="mb-8"><${Uitklap} kaart titel="Hoe sterk is een aanpak onderbouwd?" icoon="graduation-cap"><dl className="space-y-3">${tel.map(([b, n]) => html`<div key=${b}><dt className="font-bold">${BEWIJS[b]}: ${n} aanpakken</dt><dd>${uitleg[b]}</dd></div>`)}</dl><p className="text-sm text-zacht">Dit is een inschatting op basis van de bronnen hieronder. Wat bij gemiddeld veel kinderen helpt, werkt niet bij elk kind.</p></${Uitklap}></div>
    <${Bibliotheek} doel=${doel}/></div>`;
}

const TijdKeuze = ({ id, waarde, kies }) => html`<div><label className=${K.label} htmlFor=${id}>Voorbereidingstijd</label><select id=${id} className=${K.veld} value=${waarde} onChange=${e => kies(e.target.value)}><option value="">Maakt niet uit</option>${Object.entries(TIJDFILTER).map(([v, n]) => html`<option key=${v} value=${v}>${n}</option>`)}</select></div>`;
function Aanpakken({ naarKader, naarBron }) {
  const [zoek, setZoek] = useState(''), [niv, setNiv] = useState(''), [thema, setThema] = useState(''), [tijd, setTijd] = useState(''), [aantal, setAantal] = useState(12);
  const r = useMemo(() => zoekAanpakken(zoek), [zoek]);
  const mag = (i, t = tijd) => (!niv || i.n === niv) && (!thema || PASTBIJ[i.id].some(x => TAG[x].domein === thema)) && pastInTijd(i.id, t);
  const l = r.lijst.filter(i => mag(i)), zonderTijd = tijd && !l.length ? r.lijst.filter(i => mag(i, '')).length : 0;
  const kies = f => v => { f(v); setAantal(12); }, wis = () => { setZoek(''); setNiv(''); setThema(''); setTijd(''); setAantal(12); };
  return html`<div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"><div><label className=${K.label + ' flex items-center gap-2'} htmlFor="aanpakzoek"><${Ico} n="search" m=${18}/>Zoek een aanpak</label><input id="aanpakzoek" type="search" className=${K.veld} value=${zoek} onChange=${e => kies(setZoek)(e.target.value)} placeholder="Bijvoorbeeld: boos"/></div>
      <${TijdKeuze} id="aanpaktijd" waarde=${tijd} kies=${kies(setTijd)}/>
      <div><label className=${K.label} htmlFor="aanpakniveau">Niveau</label><select id="aanpakniveau" className=${K.veld} value=${niv} onChange=${e => kies(setNiv)(e.target.value)}><option value="">Alle niveaus</option>${Object.entries(NIVEAUS).map(([id, n]) => html`<option key=${id} value=${id}>${n.naam}</option>`)}</select></div>
      <${ThemaKeuze} id="aanpakthema" waarde=${thema} kies=${kies(setThema)}/></div>
    <div className="text-sm text-zacht mt-3 mb-4" role="status">${l.length} van ${INTERVENTIES.length} aanpakken${l.length > 0 && html`<${ZoekUitleg} r=${r}/>`}</div>
    ${ERNST.test(zoek) && html`<${Ernstig}/>`}
    ${!l.length && html`<${Leeg} icoon="search" titel="Geen aanpak gevonden" knop=${html`${zonderTijd > 0 && html`<button type="button" className=${K.tweede} onClick=${() => kies(setTijd)('')}>Toon ook wat meer tijd vraagt (${zonderTijd})</button>`}<button type="button" className=${zonderTijd ? K.stil : K.tweede} onClick=${wis}>Toon alle aanpakken</button>`}><p>${zonderTijd ? 'Er past wel iets, maar niet binnen deze voorbereidingstijd.' : 'Probeer een ander woord of een ruimere filter.'}</p></${Leeg}>`}
    <div className="space-y-4">${l.slice(0, aantal).map(i => html`<details key=${i.id} name="aanpak" className=${K.kaart + ' voorstel'}>
      <summary className="p-4 sm:p-6 cursor-pointer flex gap-4 items-start justify-between rounded-kaart"><span className="hidden sm:block"><${Tegel} n=${DOMEINEN[TAG[PASTBIJ[i.id][0]].domein].icoon} kl=${KLEURGROEP[groepVan(TAG[PASTBIJ[i.id][0]].domein)]}/></span><span className="flex-1"><span className="kop text-lg block">${i.titel}</span><span className="block mt-1">${i.kort}</span><span className="block mt-2"><${Chip} niveau=${i.n}/></span><${Badges} id=${i.id} niveau=${i.n}/></span>
        <span className="pijl shrink-0 mt-1 text-hoofd" aria-hidden="true"><${Ico} n="chevron-down" m=${24}/></span></summary>
      <div className="px-4 pb-6 sm:px-6"><div className="grid md:grid-cols-2 gap-8 pt-4 border-t border-lijn"><section><h3 className="font-bold text-lg mb-3">Wat te doen</h3><${Stappen} i=${i}/><p className="mt-4"><strong>Past bij:</strong> ${PASTBIJ[i.id].map(t => klein(TAG[t].naam)).join(', ')}.</p></section>
        <section><${Onderbouwing} i=${i} naarKader=${naarKader} naarBron=${naarBron}/></section></div></div></details>`)}</div>
    <${Meer} aantal=${aantal} van=${l.length} zet=${setAantal}/>
    <p className="mt-6 text-sm text-zacht max-w-[75ch]">De voorbereidingstijd is een inschatting voor de eerste keer. De aanpak zelf kan langer duren of terugkomen. Een advies op maat krijg je bij Observatie & advies.</p></div>`;
}

const MAT_BIJ = {}; // materiaal -> observaties waar het bij helpt
for (const t of Object.keys(TAG)) for (const m of GERICHT[t].mat) (MAT_BIJ[m.id] ||= []).push(t);
const zoekMateriaal = zoekIn(m => [m.naam, m.wat, m.maak, ...LINKS.filter(l => l.m.includes(m.id)).map(l => l.naam + ' ' + l.site), ...MAT_BIJ[m.id].map(t => TAG[t].naam)].join(' '));
function Materiaalkast() {
  const [zoek, setZoek] = useState(''), [thema, setThema] = useState(''), [aantal, setAantal] = useState(12), woorden = zoekwoorden(zoek);
  const lijst = Object.values(MATERIAAL).filter(m => (!thema || MAT_BIJ[m.id].some(t => TAG[t].domein === thema)) && zoekMateriaal(m, woorden));
  return html`<div><div className="grid sm:grid-cols-2 gap-4 max-w-3xl"><div><label className=${K.label} htmlFor="matzoek">Zoek materiaal</label><input id="matzoek" type="search" className=${K.veld} value=${zoek} onChange=${e => { setZoek(e.target.value); setAantal(12); }} placeholder="Bijvoorbeeld: wachten"/></div>
      <${ThemaKeuze} id="matthema" waarde=${thema} kies=${t => { setThema(t); setAantal(12); }}/></div>
    <p className="text-sm text-zacht mt-3 mb-4" aria-live="polite">${lijst.length} van ${Object.keys(MATERIAAL).length} materialen</p>
    ${!lijst.length && html`<${Leeg} icoon="search" titel="Geen materiaal gevonden" knop=${html`<button type="button" className=${K.tweede} onClick=${() => { setZoek(''); setThema(''); }}>Toon alles</button>`}><p>Probeer een korter woord${thema && ' of kies een ander thema'}.</p></${Leeg}>`}
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">${lijst.slice(0, aantal).map(m => html`<li key=${m.id} className=${K.kaart + ' p-4 mat'}><${Tegel} n=${m.icoon} m=${28} maat="w-14 h-14" kl=${KLEURGROEP[groepVan(thema || TAG[MAT_BIJ[m.id][0]].domein)]}/><h2 className="kop text-lg mt-3">${m.naam}</h2><p className="mt-1">${m.wat}</p><p className="mt-2 text-sm text-zacht">${m.maak}</p>${LINKS.some(l => l.m.includes(m.id)) && html`<details className="mt-2"><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">Kant-en-klaar (${LINKS.filter(l => l.m.includes(m.id)).length})</summary><${LinkLijst} links=${LINKS.filter(l => l.m.includes(m.id))}/></details>`}</li>`)}</ul><p className="mt-6 text-sm text-zacht max-w-[75ch]">${LINKNOOT}</p>
    <${Meer} aantal=${aantal} van=${lijst.length} zet=${setAantal}/></div>`;
}

const zoekBron = zoekIn(b => [b.aut, b.jaar, b.titel, b.tijd, b.kern, SOORTEN[b.soort], ...(b.d || []).map(d => DOMEINEN[d].naam)].join(' '));
function Bibliotheek({ doel }) {
  const [zoek, setZoek] = useState(''), [soort, setSoort] = useState(''), [thema, setThema] = useState(''), [aantal, setAantal] = useState(12), [klaar, setKlaar] = useState('');
  const een = doel?.bron && BRONNEN.filter(b => doel.bron.includes(b.id)), [enkel, setEnkel] = useState(true);
  useEffect(() => { setEnkel(true); if (doel?.bron) { setZoek(''); setSoort(''); setThema(''); } }, [doel]);
  const woorden = zoekwoorden(zoek);
  const lijst = een && enkel ? een : BRONNEN.filter(b => (!soort || b.soort === soort) && (!thema || (b.d || []).includes(thema)) &&
    zoekBron(b, woorden));
  const wis = () => { setZoek(''); setSoort(''); setThema(''); setEnkel(false); setAantal(12); };
  const filter = f => e => { f(e.target.value); setEnkel(false); setAantal(12); };
  const kopieer = async b => { try { await navigator.clipboard.writeText(verwijzing(b)); setKlaar(b.id); } catch { setKlaar('fout' + b.id); } };
  return html`<div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-4 mb-3">
      <div className="sm:col-span-2 lg:col-span-1"><label className=${K.label + ' flex items-center gap-2'} htmlFor="bronzoek"><${Ico} n="search" m=${18}/>Zoek een bron</label><input id="bronzoek" type="search" className=${K.veld} value=${zoek} onChange=${filter(setZoek)} placeholder="Auteur, titel of onderwerp"/></div>
      <div><label className=${K.label} htmlFor="bronsoort">Soort</label><select id="bronsoort" className=${K.veld} value=${soort} onChange=${filter(setSoort)}><option value="">Alle soorten</option>${Object.entries(SOORTEN).map(([id, n]) => html`<option key=${id} value=${id}>${n} (${BRONNEN.filter(b => b.soort === id).length})</option>`)}</select></div>
      <${ThemaKeuze} id="bronthema" waarde=${thema} kies=${t => { setThema(t); setEnkel(false); setAantal(12); }}/></div>
    <p className="text-sm text-zacht mb-6 flex flex-wrap items-center gap-x-3 min-h-11"><span aria-live="polite">${lijst.length} van ${BRONNEN.length} bronnen</span>${(zoek || soort || thema || (een && enkel)) && html`<button type="button" className=${K.stil + ' text-sm'} onClick=${wis}><${Ico} n="rotate-ccw" m=${16}/>Toon alle bronnen</button>`}</p>
    ${!lijst.length && html`<${Leeg} icoon="search" titel="Geen bron gevonden"><p>Probeer een korter woord of kies een ander thema. Of tik hierboven op Toon alle bronnen.</p></${Leeg}>`}
    <ul className="space-y-4">${lijst.slice(0, aantal).map(b => { const bij = [...new Set(BRON_BIJ[b.id] || [])], link = bronLink(b); return html`<li key=${b.id} id=${'bron-' + b.id} className=${K.kaart + ' p-4 sm:p-6'}>
      <p className="text-sm text-zacht"><strong className="text-inkt">${SOORTEN[b.soort]}</strong>${b.jaar && ', ' + b.jaar}</p>
      <h2 className="kop text-lg mt-1 break-words" lang=${b.taal || undefined}>${b.titel}</h2>
      <p className="text-sm text-zacht mt-1 break-words">${b.aut} <em>${b.tijd}</em></p>
      <p className="mt-3 max-w-[75ch]">${b.kern}</p>
      ${bij.length > 0 && html`<p className="text-sm text-zacht mt-2">Gebruikt bij: ${bij.map(i => INT[i].titel).join(', ')}.</p>`}
      <div className="flex flex-wrap gap-x-3 mt-2 -ml-2">${link && html`<a className=${K.stil + ' text-sm'} href=${link} target="_blank" rel="noopener noreferrer"><${Ico} n="external-link" m=${16}/>${b.doi ? 'Naar het artikel' : 'Naar de website'}</a>`}
        <button type="button" className=${K.stil + ' text-sm'} onClick=${() => kopieer(b)}><${Ico} n=${klaar === b.id ? 'check' : 'clipboard-copy'} m=${16}/><span aria-live="polite">${klaar === b.id ? 'Verwijzing gekopieerd' : klaar === 'fout' + b.id ? 'Kopiëren is hier geblokkeerd' : 'Kopieer verwijzing'}</span></button></div></li>`; })}</ul>
    <${Meer} aantal=${aantal} van=${lijst.length} zet=${setAantal}/>
    <p className="mt-8 text-sm text-zacht max-w-[75ch]">Bij ${BRONNEN.filter(b => b.na === 'crossref').length} bronnen zijn auteurs, titel, jaar en tijdschrift vergeleken met Crossref, het register van wetenschappelijke publicaties. De andere zijn teruggevonden op het web. De korte omschrijvingen zijn eigen samenvattingen. Lees de bron zelf voor je er een beslissing op steunt. Voor sommige artikels is een abonnement nodig.</p></div>`;
}

const zoekKader = zoekIn(k => [k.naam, k.kern, ...k.praktijk, k.zeg, k.vb, k.let, KADERGROEPEN[k.g], k.zoek, k.bron].join(' '));
function Kaders({ doel, zoek, setZoek, naarBron }) {
  const [groep, setGroep] = useState(''), woorden = zoekwoorden(zoek), lijst = KADERS.filter(k => (!groep || k.g === groep) && zoekKader(k, woorden));
  useEffect(() => { if (doel) setGroep(''); }, [doel]);
  useEffect(() => { if (!doel) return; const el = document.getElementById('kader-' + doel.id); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); el.querySelector('summary').focus({ preventScroll: true }); } }, [doel]);
  return html`<div>
    <div className="grid sm:grid-cols-2 gap-4"><div><label className=${K.label + ' flex items-center gap-2'} htmlFor="zoek"><${Ico} n="search" m=${18}/>Zoek een kader of begrip</label>
      <input id="zoek" type="search" className=${K.veld} value=${zoek} onChange=${e => setZoek(e.target.value)} placeholder="Bijvoorbeeld: werkgeheugen"/></div>
      <div><label className=${K.label} htmlFor="kadergroep">Thema</label><select id="kadergroep" className=${K.veld} value=${groep} onChange=${e => setGroep(e.target.value)}><option value="">Alle thema’s</option>${Object.entries(KADERGROEPEN).map(([id, n]) => html`<option key=${id} value=${id}>${n} (${KADERS.filter(k => k.g === id).length})</option>`)}</select></div></div>
    <p className="text-sm text-zacht mt-2 mb-6" aria-live="polite">${lijst.length} van ${KADERS.length} kaders</p>
    ${!lijst.length && html`<${Leeg} icoon="search" titel="Geen kader gevonden" knop=${html`<button type="button" className=${K.tweede} onClick=${() => { setZoek(''); setGroep(''); }}>Toon alle kaders</button>`}><p>Niets gevonden. Probeer een korter woord of een ander thema.</p></${Leeg}>`}
    <div className="grid lg:grid-cols-2 gap-4 items-start">${lijst.map(k => html`<details key=${k.id} id=${'kader-' + k.id} className=${K.kaart + ' voorstel scroll-mt-32'}>
      <summary className="p-4 sm:p-6 cursor-pointer flex gap-4 items-start justify-between rounded-kaart"><span><span className="kop text-lg block">${k.naam}</span><span className="block mt-1">${k.kern}</span></span>
        <span className="pijl shrink-0 mt-1 text-hoofd" aria-hidden="true"><${Ico} n="chevron-down" m=${24}/></span></summary>
      <div className="px-4 pb-6 sm:px-6 space-y-4"><div className="border-t border-lijn pt-4"><h3 className="font-bold mb-2">In de praktijk</h3><ul className="list-disc pl-5 space-y-1.5 marker:text-hoofd">${k.praktijk.map(p => html`<li key=${p}>${p}</li>`)}</ul></div>
        ${k.vb && html`<div className="rounded-knop bg-hoofdzacht px-4 py-3"><h3 className="font-bold">Voorbeeld</h3><p className="mt-1">${k.vb}</p></div>`}
        <p><strong>In gewone taal:</strong> “${k.zeg}”</p>
        ${k.let && html`<p><strong>Let op:</strong> ${k.let}</p>`}
        ${BRIL_BIJ[k.id] && html`<p className="text-sm text-zacht">Helpt bij: ${BRIL_BIJ[k.id].map(t => klein(TAG[t].naam)).join(', ')}.</p>`}
        <${Bronnen} tekst=${k.bron} naarBron=${naarBron}/></div></details>`)}</div></div>`;
}

