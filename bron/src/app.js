/* ---------- Schermen (React + htm, zonder bouwstap) ---------- */
const html = htm.bind(React.createElement);
const { useState, useEffect, useLayoutEffect, useRef, useMemo, useSyncExternalStore } = React;

const K = { // vaste klassen, zodat knoppen en velden overal gelijk zijn
  hoofd: 'k-hoofd inline-flex items-center justify-center gap-2 min-h-12 px-4 py-2 rounded-tag bg-hoofd text-ophoofd font-bold hover:bg-hoofdsterk disabled:opacity-50',
  tweede: 'k-tweede inline-flex items-center justify-center gap-2 min-h-12 px-4 py-2 rounded-tag border border-rand bg-kaart text-inkt font-bold hover:bg-hoofdzacht',
  stil: 'k-stil inline-flex items-center gap-2 min-h-11 px-2 rounded-tag text-hoofd font-bold underline underline-offset-4 hover:bg-hoofdzacht',
  kaart: 'bg-kaart rounded-kaart shadow-kaart border border-lijn',
  veld: 'k-veld block w-full min-h-12 rounded-knop border border-rand bg-kaart text-inkt px-3 py-2 text-base',
  label: 'block font-bold mb-1',
  h1: 'kop text-2xl sm:text-3xl',
  h2: 'kop text-xl',
};
const KLEUR = {
  kind: { chip: 'bg-kindzacht text-kind', vol: 'var(--kind)', zacht: 'var(--kindzacht)', op: 'var(--opkind)' },
  klas: { chip: 'bg-klaszacht text-klas', vol: 'var(--klas)', zacht: 'var(--klaszacht)', op: 'var(--opklas)' },
  school: { chip: 'bg-schoolzacht text-school', vol: 'var(--school)', zacht: 'var(--schoolzacht)', op: 'var(--opschool)' },
};
const KLEURGROEP = { leren: 'bg-lerenzacht text-leren', werken: 'bg-werkenzacht text-werken', voelen: 'bg-voelenzacht text-voelen', lichaam: 'bg-lichaamzacht text-lichaam' };
const UITVOERING = { volledig: 'Volledig zoals gepland', deels: 'Deels aangepast', nauwelijks: 'Nauwelijks gelukt' };
const EFFECT = { positief: 'Positief', neutraal: 'Neutraal', negatief: 'Negatief' };
const ADVIES = {
  behouden: { naam: 'Behouden en borgen', kleur: 'bg-klaszacht text-klas' },
  aanpassen: { naam: 'Aanpassen en verfijnen', kleur: 'bg-letopzacht text-letop' },
  vervangen: { naam: 'Vervangen door een alternatief', kleur: 'bg-foutzacht text-fout' },
};
const STATUS = { actief: 'Actief', geborgd: 'Geborgd', vervangen: 'Vervangen' };
const TABS = { observatie: ['Observatie & advies', 'Advies'], trajecten: ['Trajecten & opvolging', 'Opvolging'], kennisbank: ['Kennisbank', 'Kennis'], wetenschap: ['Over de wetenschappelijke basis', 'Bronnen'] };

const LEEG = { stap: 1, type: 'gewoon', bt: '', ass: '', lft: '', ontw: '', lj: '', niveau: 'kind', rol: 'leerkracht', tags: [], tekst: '', domein: 'ta', uitTekst: [], formulieren: {}, start: null, obs: null, voorNaam: '', herkend: {}, beeld: LEEGBEELD, sit: '' };
const LEEGFORM = { uitvoering: '', effectScore: 0, haalbaar: 0, toelichting: '', tekst: '', drempels: [] };

function netjes(u) { // bewaarde invoer kan van een oudere versie zijn
  const r = { ...LEEG }; if (isObj(u)) for (const k in LEEG) if (Object.hasOwn(u, k)) r[k] = u[k]; // enkel bekende velden
  for (const v of ['tekst', 'voorNaam', 'sit']) if (!isTekst(r[v])) r[v] = '';
  if (!heeft(TYPES, r.type)) r.type = LEEG.type;
  if (!heeft(BUTYPES, r.bt)) r.bt = '';
  if (!heeft(AUTISME, r.ass)) r.ass = '';
  if (!isTekst(r.lj) || !heeft(LEERJAREN, r.lj)) r.lj = '';
  for (const v of ['lft', 'ontw']) if (typeof r[v] !== 'string' && typeof r[v] !== 'number') r[v] = '';
  if (!heeft(NIVEAUS, r.niveau)) r.niveau = LEEG.niveau;
  if (!heeft(ROLLEN, r.rol)) r.rol = LEEG.rol;
  if (!heeft(DOMEINEN, r.domein)) r.domein = LEEG.domein;
  r.tags = (Array.isArray(r.tags) ? r.tags : []).filter(isTag);
  r.uitTekst = (Array.isArray(r.uitTekst) ? r.uitTekst : []).filter(isTag);
  if (!isObj(r.herkend) || !isHerkend(r.herkend)) r.herkend = {};
  r.beeld = schoonBeeld(r.beeld, r.niveau);
  if (!heeft(SITUATIE, r.sit)) r.sit = '';
  if (![1, 2, 3, 4].includes(r.stap) || (r.stap > 2 && !r.tags.length && !r.uitTekst.length)) r.stap = 1;
  if (r.start && !(isObj(r.start) && heeft(INT, r.start.interventie) && isWie(r.start) && isTekst(r.start.doel) && isTekst(r.start.reflectie, 20))) r.start = null;
  if (r.obs && !(isObj(r.obs) && isWie(r.obs) && isObj(r.obs.vaak) && isTekst(r.obs.notitie) && isTekst(r.obs.datum, 20) && magTekst(r.obs.situatie, 40) && heeft(DOMEINEN, r.obs.domein))) r.obs = null;
  r.klasgrootte = isTekst(u?.klasgrootte, 2) && /^\d*$/.test(u.klasgrootte) ? u.klasgrootte : '';
  r.formulieren = isObj(r.formulieren) ? Object.fromEntries(Object.entries(r.formulieren).filter(([k, f]) => isId(k) && isObj(f) && isOordeel(f) && (!f.uitvoering || heeft(UITVOERING, f.uitvoering)))) : {};
  return r;
}

/* Na 'nieuwe hulpvraag' blijft de context staan. Bij een kind niet: het volgende kind is iemand anders. */
const behoud = ui => ({ ...LEEG, type: ui.type, bt: ui.bt, rol: ui.rol, niveau: ui.niveau, formulieren: ui.formulieren, ...(ui.niveau === 'kind' ? {} : { ass: ui.ass, lft: ui.lft, ontw: ui.ontw, lj: ui.lj }) });
const nieuwId = v => v + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const btVan = x => x.type === 'buitengewoon' && BUTYPES[x.bt] ? x.bt : '';
const wissel = (lijst, x) => lijst.includes(x) ? lijst.filter(y => y !== x) : [...lijst, x];
const meervoud = (n, een, meer) => `${n} ${n === 1 ? een : meer}`;

/* ---------- Kleine onderdelen ---------- */
const NIVICOON = { kind: 'user', klas: 'users', school: 'school' };
const TABICOON = { observatie: 'clipboard-list', trajecten: 'route', kennisbank: 'blocks', wetenschap: 'graduation-cap' };
const ADVICOON = { behouden: 'shield-check', aanpassen: 'sliders-horizontal', vervangen: 'repeat' };
function Ico({ n, m = 20, c = '' }) {
  return html`<svg viewBox="0 0 24 24" width=${m} height=${m} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className=${'shrink-0 ' + (n === 'arrow-right' ? 'schuif-r ' : n === 'arrow-left' ? 'schuif-l ' : '') + c}>
    ${ICONEN[n].map(([tag, { key, ...p }]) => React.createElement(tag, { key, ...p }))}</svg>`;
}
function Badges({ id, niveau }) {
  const [v, h] = INSCHATTING[id];
  const kl = { hoog: 'bg-klaszacht text-klas', middel: 'bg-letopzacht text-letop', laag: 'bg-foutzacht text-fout' }[h];
  const b = 'inline-flex items-center gap-2 rounded-full px-3 py-0.5 text-sm font-bold ';
  return html`<span className="flex flex-wrap gap-2 mt-3"><span className=${b + 'bg-hoofdzacht text-inkt'}><${Ico} n="clock" m=${16}/>Voorbereidingstijd: ${VOORBEREIDING[v].toLowerCase()}</span>
    <span className=${b + kl}><${Ico} n="gauge" m=${16}/>${niveau === 'school' ? 'Haalbaarheid op school' : 'Haalbaarheid in de klas'}: ${HAALBAARHEID[h].toLowerCase()}</span></span>`;
}
/* Visuele schaal van 1 tot 5 */
function Schaal({ naam, legende, waarde, kies, kleuren }) {
  const rij = SCHAAL[naam];
  return html`<fieldset><legend className="font-bold mb-2">${legende}</legend>
    <div className="grid grid-cols-5 gap-2 sm:gap-2">${rij.map(([icoon, tekst], x) => { const n = x + 1, aan = waarde === n; return html`
      <label key=${n} title=${tekst} className=${'schaal relative grid justify-items-center gap-0.5 rounded-knop border py-2 cursor-pointer ' + (aan ? 'border-current font-bold ' + kleuren[x] : 'border-rand text-zacht hover:bg-hoofdzacht')}>
        <input type="radio" id=${naam + '-' + n} name=${naam} checked=${aan} onChange=${() => kies(n)} aria-label=${n + ' van 5: ' + tekst} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/>
        <span className="relative pointer-events-none">${naam === 'haalbaar' && html`<${Ico} n="signal" m=${28} c="absolute inset-0 opacity-25"/>`}<${Ico} n=${icoon} m=${28}/></span><span aria-hidden="true">${n}</span></label>`; })}</div>
    <p className="flex justify-between gap-3 text-sm text-zacht mt-1.5">${waarde ? html`<span className="font-bold text-inkt">${rij[waarde - 1][1]}</span>` : html`<span>${rij[0][1]}</span><span className="text-right">${rij[4][1]}</span>`}</p></fieldset>`;
}
const KLEUR_EFFECT = ['bg-foutzacht text-fout', 'bg-foutzacht text-fout', 'bg-letopzacht text-letop', 'bg-klaszacht text-klas', 'bg-klaszacht text-klas'];
const reflectieTekst = r => `Uitvoering: ${UITVOERING[r.uitvoering].toLowerCase()}. Effect: ${r.effectScore ? `${r.effectScore} op 5, ${SCHAAL.effect[r.effectScore - 1][1].toLowerCase()}` : EFFECT[r.effect].toLowerCase()}.` + (r.haalbaar ? ` Haalbaarheid voor het team: ${r.haalbaar} op 5, ${SCHAAL.haalbaar[r.haalbaar - 1][1].toLowerCase()}.` : '');

function Merk() {
  return html`<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" className="shrink-0 text-hoofd">
    <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2.5"/>
    <circle cx="20" cy="20" r="11.5" fill="none" stroke="currentColor" strokeWidth="2" opacity=".65"/>
    <path d="M26.5 10.5 22.6 22.6 13.5 29.5 17.4 17.4Z" fill="currentColor"/></svg>`;
}
const Chip = ({ niveau }) => html`<span className=${'inline-flex items-center gap-2 rounded-full px-3 py-0.5 text-sm font-bold ' + KLEUR[niveau].chip}><${Ico} n=${NIVICOON[niveau]} m=${16}/>${NIVEAUS[niveau].naam}</span>`;

function Keuze({ naam, legende, opties, waarde, kies, hulp }) {
  return html`<fieldset><legend className="font-bold mb-1">${legende}</legend>${hulp && html`<p className="text-zacht text-sm mb-2">${hulp}</p>`}
    <div className="grid gap-2 sm:grid-flow-col sm:auto-cols-fr">${Object.entries(opties).map(([id, o]) => html`
      <label key=${id} className="keuze flex gap-3 items-start rounded-knop border border-rand bg-kaart px-3 py-3 min-h-11 cursor-pointer hover:border-hoofd">
        <input type="radio" id=${naam + '-' + (id || 'geen')} name=${naam} checked=${waarde === id} onChange=${() => kies(id)} className="mt-1 h-4 w-4 shrink-0 accent-hoofd"/>
        <span><span className="font-bold">${o.naam || o}</span>${o.uitleg && html`<span className="block text-sm text-zacht">${o.uitleg}</span>`}</span>
      </label>`)}</div></fieldset>`;
}

/* Gekleurde band over de volle breedte, bovenaan een scherm */
const Band = ({ children }) => html`<div className="band mb-6 sm:mb-8">${children}</div>`;
/* Icoon in een gekleurd vakje */
const Tegel = ({ n, m = 24, maat = 'w-12 h-12', kl = 'bg-hoofdzacht text-hoofd' }) => html`<span className=${`${maat} ${kl} shrink-0 rounded-knop grid place-items-center`}><${Ico} n=${n} m=${m}/></span>`;
/* Leeg scherm: zegt wat hier komt en wat je kan doen */
const Leeg = ({ icoon, titel, children, knop }) => html`<div className=${K.kaart + ' p-4 sm:p-6 max-w-2xl'}><${Tegel} n=${icoon} m=${28} maat="w-14 h-14"/><p className="kop text-xl mt-4">${titel}</p><div className="mt-1">${children}</div>${knop && html`<div className="knoppen flex flex-wrap gap-2 mt-6">${knop}</div>`}</div>`;
/* Knop voor iets dat even kan duren: dubbel tikken telt één keer en na een ogenblik zie je dat hij bezig is */
function DoeKnop({ doe, icoon, kl = K.tweede, children }) {
  const [bezig, setBezig] = useState(false), slot = useRef(false), leeft = useRef(true);
  useEffect(() => { leeft.current = true; return () => { leeft.current = false; }; }, []);
  const tik = async () => {
    if (slot.current) return; slot.current = true;
    const t = setTimeout(() => leeft.current && setBezig(true), 150);
    try { await doe(); } finally { clearTimeout(t); slot.current = false; leeft.current && setBezig(false); }
  };
  return html`<button type="button" className=${kl} aria-disabled=${bezig} onClick=${tik}>${bezig ? html`<span className="draai" aria-hidden="true"></span>Even geduld` : html`<${Ico} n=${icoon}/>${children}`}</button>`;
}
/* Keuze tussen weergaven. Op een telefoon even brede vakken onder of naast elkaar. */
const Weergave = ({ opties, nu, kies, naast }) => html`<div className=${'mt-6 bg-kaart grid sm:inline-flex sm:flex-wrap rounded-knop border border-rand p-1 gap-1 ' + (naast ? 'grid-cols-2' : '')} role="group" aria-label="Weergave">${opties.map(([id, icoon, naam]) => html`
  <button type="button" key=${id} aria-pressed=${nu === id} onClick=${() => kies(id)} className=${'min-h-11 px-3 sm:px-4 rounded-lg inline-flex items-center text-left gap-2 ' + (nu === id ? 'bg-hoofdzacht font-bold' : 'hover:bg-hoofdzacht')}><${Ico} n=${icoon} m=${18} c=${'text-hoofd' + (naast ? ' max-[379px]:hidden' : '')}/>${naam}</button>`)}</div>`;
const SELECTEER = matchMedia('(pointer: coarse)').matches ? 'Hou de tekst ingedrukt en kies Kopiëren.' : 'Druk op Ctrl+C.';

/* Tekeningen bij kind, klas en school */
const KINDJES = [['#F2C6A5', '#6B3A2A', 'M-13 5C-14-13 14-13 13 5 9-2 4-4-2-3-7-3-11 0-13 5Z', '#94432F'], ['#8F5F41', '#2B1D22', 'M-13 7C-17-14 17-14 13 7 12-1 8-5 0-5S-12-1-13 7Z', '#1F6B66'], ['#D9A07A', '#B8662C', 'M-14 14C-19-15 19-15 14 14L11 12C12 2 9-3 0-3S-12 2-11 12Z', '#7D4E00']];
const Kindje = ({ n, x, y, s, trui }) => { const [huid, haar, kapsel, eigen] = KINDJES[n]; return html`<g transform=${`translate(${x} ${y}) scale(${s})`}><path d="M-19 40C-19 23-10 19 0 19S19 23 19 40Z" fill=${trui || eigen}/><circle cy="6" r="13" fill=${huid}/><path d=${kapsel} fill=${haar}/><circle cx="-4.5" cy="6" r="1.5" fill="#2E2029"/><circle cx="4.5" cy="6" r="1.5" fill="#2E2029"/><path d="M-4 11Q0 14.5 4 11" fill="none" stroke="#2E2029" strokeWidth="1.5" strokeLinecap="round"/></g>`; };
const TEKENING = {
  kind: () => html`<${Kindje} n=${0} x=${60} y=${28} s=${1.4}/>`,
  klas: () => html`<g><${Kindje} n=${1} x=${27} y=${42} s=${1.05}/><${Kindje} n=${2} x=${93} y=${42} s=${1.05}/><${Kindje} n=${0} x=${60} y=${34} s=${1.25} trui="#C0604A"/></g>`,
  school: () => html`<g><path d="M60 10V24" stroke="#6B3A2A" strokeWidth="2.5" strokeLinecap="round"/><path d="M61 10H76L72 14.5 76 19H61Z" fill="#1F6B66"/><path d="M12 48H108V84H12Z" fill="#F0BE5C"/><path d="M38 42 60 23 82 42V84H38Z" fill="#FFF7E6"/><path d="M33 45 60 22 87 45" fill="none" stroke="#94432F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="60" cy="46" r="6" fill="#fff" stroke="#6B3A2A" strokeWidth="2"/><path d="M60 43V46H62.5" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round"/><path d="M53 84V67A7 7 0 0 1 67 67V84Z" fill="#94432F"/>${[17, 89].map(x => html`<rect key=${x} x=${x} y="57" width="14" height="13" rx="2" fill="#FFF7E6"/>`)}</g>`,
};
const Tekening = ({ niveau }) => html`<svg viewBox="0 0 120 84" aria-hidden="true" className="block h-20 md:h-32 max-w-full mx-auto">${TEKENING[niveau]()}</svg>`;

function Venster({ titel, sluit, children, breed }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const d = ref.current, terug = document.activeElement;
    d.showModal();
    return () => { d.close(); terug?.isConnected && terug.focus?.(); };
  }, []);
  return html`<dialog ref=${ref} aria-label=${titel} onCancel=${e => { e.preventDefault(); sluit(); }}
      className=${'venster bg-kaart text-inkt rounded-kaart shadow-venster p-0 w-[calc(100%-2rem)] ' + (breed ? 'max-w-3xl' : 'max-w-xl')}>
    <div className="p-4 pt-0 sm:p-6 sm:pt-0"><div className="sticky top-0 z-10 bg-kaart -mx-4 px-4 sm:-mx-6 sm:px-6 pt-4 sm:pt-6 pb-3 mb-1 flex items-start justify-between gap-4"><h2 className=${K.h2}>${titel}</h2>
      <button type="button" className=${K.stil + ' -mt-2 shrink-0'} onClick=${sluit}><${Ico} n="x"/>Sluiten</button></div>${children}</div></dialog>`;
}

function Stappen({ i }) {
  return html`<ol className="space-y-2">${i.stappen.map((s, n) => html`<li key=${n} className="flex gap-3">
    <span className="shrink-0 w-7 h-7 rounded-full bg-hoofdzacht text-hoofd font-bold text-sm grid place-items-center">${n + 1}</span><span className="pt-0.5">${s}</span></li>`)}</ol>`;
}
/* Bronnen staan samen op één pagina. Hier enkel de weg ernaartoe. */
function Bronnen({ tekst, naarBron }) {
  const ids = [...new Set(refs(tekst).map(r => r.bron?.id).filter(Boolean))];
  return ids.length > 0 && html`<button type="button" className=${K.stil + ' text-sm text-left -ml-2'} onClick=${() => naarBron(ids)}><${Ico} n="library" m=${16}/>${ids.length === 1 ? 'Bekijk de bron' : `Bekijk de ${ids.length} bronnen`}</button>`;
}
const WAAROM = 'Waarom werkt dit? (Theoretisch kader)';
/* Uitklapmenu: standaard dicht. kaart = los blok, anders binnen een kaart */
const Uitklap = ({ titel, icoon, kaart, uitleg, children }) => html`<details className=${'voorstel uitklap ' + (kaart ? K.kaart : 'rounded-knop border border-lijn')}>
  <summary className=${'cursor-pointer flex items-center gap-3 min-h-11 ' + (kaart ? 'p-4 sm:px-6 rounded-kaart' : 'px-4 py-3 rounded-knop')}><${Ico} n=${icoon} c="text-hoofd shrink-0"/><span className="flex-1"><span className="font-bold block">${titel}</span>${uitleg && html`<span className="block text-sm text-zacht">${uitleg}</span>`}</span><span className="pijl shrink-0 text-hoofd" aria-hidden="true"><${Ico} n="chevron-down" m=${24}/></span></summary>
  <div className=${kaart ? 'px-4 pb-6 pt-2 sm:px-6 space-y-6' : 'px-4 pb-4 pt-1'}>${children}</div></details>`;
function Onderbouwing({ i, naarKader, naarBron }) {
  return html`<${Uitklap} titel=${WAAROM} icoon="graduation-cap"><p>${i.waarom}</p><p className="mt-3 text-sm"><strong>${BEWIJS[i.b]}.</strong></p>
    <p className="text-sm text-zacht mt-3">Kaders:</p><div className="flex flex-wrap gap-x-3">${i.k.map(k => html`<button type="button" key=${k} className=${K.stil + ' text-sm text-left -ml-2'} onClick=${() => naarKader(k)}>${KADER[k].naam}</button>`)}</div><${Bronnen} tekst=${i.bron} naarBron=${naarBron}/></${Uitklap}>`;
}

/* ---------- Tab 1 ---------- */
function Observatie({ ui, zet, naarKader, naarBron, naarSituaties, noteer }) {
  const kop = useRef(), eerste = useRef(true);
  useEffect(() => {
    if (eerste.current) { eerste.current = false; return; }
    scrollTo(0, 0); kop.current?.focus({ preventScroll: true });
  }, [ui.stap]);
  const effectief = ui.tags.length ? ui.tags : ui.uitTekst;
  const magNaar = n => n < 3 || effectief.length > 0;
  const stappen = ['Context', 'Observatie', 'Beeld', 'Advies'];
  return html`<div><${Band}>
    <nav aria-label="Stappen" className="mb-6 sm:mb-8"><ol className="grid grid-cols-4 max-w-2xl">${stappen.map((s, n) => { const nu = ui.stap === n + 1, klaar = ui.stap > n + 1; return html`<li key=${s} className="relative">
      ${n > 0 && html`<span aria-hidden="true" className=${'absolute top-[21px] right-1/2 w-full h-0.5 ' + (ui.stap > n ? 'bg-hoofd' : 'bg-rand')}></span>`}
      <button type="button" disabled=${!magNaar(n + 1)} aria-current=${nu ? 'step' : undefined} onClick=${() => zet({ stap: n + 1 })}
        className=${'relative z-[1] w-full min-h-11 grid justify-items-center gap-1 pt-1.5 text-sm sm:text-base rounded-knop disabled:cursor-not-allowed ' + (nu ? 'font-bold' : '')}>
        <span className=${'w-8 h-8 rounded-full grid place-items-center font-bold text-sm border-2 ' + (nu || klaar ? 'bg-hoofd border-hoofd text-ophoofd' : 'bg-kaart border-rand text-inkt')}>${klaar ? html`<${Ico} n="check" m=${18}/>` : n + 1}</span>${s}</button></li>`; })}</ol></nav>
    <h1 ref=${kop} tabIndex="-1" className="kop text-2xl sm:text-3xl outline-none">${ui.stap === 1 ? 'Voor wie zoek je hulp?' : ui.stap === 2 ? NIVEAUS[ui.niveau].vraag : ui.stap === 3 ? 'Maak het beeld volledig' : 'Dit kan je doen'}</h1>
    ${ui.stap === 1 && html`<p className="mt-2 text-lg max-w-[55ch]">Beschrijf wat je ziet en krijg in vier stappen een aanpak, met materiaal en onderbouwing.</p>`}
    ${ui.voorNaam && html`<p className="mt-2 flex flex-wrap items-center gap-x-3"><strong className="break-words">Voor ${ui.voorNaam}</strong><button type="button" className=${K.stil} onClick=${() => zet({ voorNaam: '' })}><${Ico} n="x" m=${16}/>Loskoppelen</button></p>`}
    ${ui.stap === 1 ? html`<${Stap1} ...${{ ui, zet }}/>` : ui.stap === 2 ? html`<p className="mt-2 text-lg max-w-[60ch]">Kies wat je herkent, of schrijf het in je eigen woorden.</p>` : ui.stap === 3 ? html`<p className="mt-2 text-lg max-w-[60ch]">Tik aan wat klopt. Hoe voller het beeld, hoe beter het advies past.</p>` : html`<${Samenvatting} ...${{ ui, tags: effectief }}/>`}</${Band}>
    ${ui.stap === 2 ? html`<${Stap2} ...${{ ui, zet, noteer, naarSituaties }}/>` : ui.stap === 3 ? html`<${StapBeeld} ...${{ ui, zet, tags: effectief }}/>` : ui.stap === 4 && html`<${Stap3} ...${{ ui, zet, naarKader, naarBron, tags: effectief }}/>`}
  </div>`;
}

function Stap1({ ui, zet }) {
  const niveaus = Object.entries(NIVEAUS), [fout, setFout] = useState({});
  const t2 = ui.type === 'buitengewoon' && ui.bt === 't2', gem = ui.niveau !== 'kind';
  const verder = e => {
    e.preventDefault();
    const f = {};
    if (t2) for (const v of ['lft', 'ontw']) if (String(ui[v]).trim() && jaren(ui[v], v) === null) f[v] = `Vul een getal in van ${GRENZEN[v][0]} tot ${GRENZEN[v][1]}, of laat dit leeg.`;
    setFout(f);
    const eerste = Object.keys(f)[0];
    if (eerste) document.getElementById(eerste).focus(); else zet({ stap: 2 });
  };
  const leeftijd = (v, naam, hulp) => html`<div><label className=${K.label} htmlFor=${v}>${naam}</label>
    <div className="flex items-center gap-2"><input id=${v} type="text" inputMode="decimal" autoComplete="off" maxLength="5" className=${K.veld + ' !w-24' + (fout[v] ? ' !border-fout' : '')} value=${ui[v]} aria-invalid=${!!fout[v]} aria-describedby=${v + '-hulp'} onChange=${e => { setFout({ ...fout, [v]: '' }); zet({ [v]: e.target.value }); }}/><span>jaar</span></div>
    <p id=${v + '-hulp'} aria-live="polite" className=${'text-sm mt-1 ' + (fout[v] ? 'text-fout font-bold' : 'text-zacht')}>${fout[v] || hulp}</p></div>`;
  return html`<div className="mt-6 space-y-6"><fieldset><legend className="sr-only">Niveau</legend><div className="grid md:grid-cols-3 gap-3 md:gap-6">${niveaus.map(([id, n]) => html`
      <label key=${id} className="keuze-niveau k-lift relative overflow-hidden bg-kaart rounded-kaart shadow-kaart border-2 cursor-pointer flex md:flex-col items-stretch" style=${{ '--k': KLEUR[id].vol, '--op': KLEUR[id].op }}>
        <input type="radio" id=${'niveau-' + id} name="niveau" checked=${ui.niveau === id} onChange=${() => zet({ niveau: id })} className="absolute inset-0 z-[1] opacity-0 cursor-pointer w-full h-full"/>
        <span className="beeld shrink-0 w-28 min-h-24 md:w-full md:min-h-36 pt-2 md:pt-4 self-stretch flex items-end" style=${{ background: KLEUR[id].zacht }}><${Tekening} niveau=${id}/></span>
        <span className="flex-1 flex items-center gap-3 p-3 md:p-4"><span className="flex-1"><span className="kop text-lg md:text-xl block">${n.kort}</span><span className="block text-sm md:text-base text-zacht">${n.uitleg}</span></span><span className="vink shrink-0 w-6 h-6 rounded-full grid place-items-center" aria-hidden="true"><${Ico} n="check" m=${16}/></span></span></label>`)}</div></fieldset>
    <form className=${K.kaart + ' p-4 sm:p-6 grid lg:grid-cols-2 gap-6 lg:gap-10 items-start'} noValidate onSubmit=${verder}><div className="space-y-6">
      <${Keuze} naam="type" legende="Onderwijstype" opties=${TYPES} waarde=${ui.type} kies=${type => zet({ type })}/>
      ${ui.type === 'gewoon' && html`<div><label className=${K.label} htmlFor="leerjaar">Leerjaar of graad <span className="font-normal text-zacht">Mag leeg blijven.</span></label>
        <select id="leerjaar" aria-describedby="leerjaar-uitleg" className=${K.veld} value=${ui.lj} onChange=${e => zet({ lj: e.target.value })}><option value="">${ui.niveau === 'school' ? 'Hele school' : 'Niet aangeduid'}</option>${LJGROEP.map(([naam, ids]) => html`<optgroup key=${naam} label=${naam}>${ids.map(id => html`<option key=${id} value=${id}>${id[0] === 'g' ? 'Hele ' + ljNaam(id) : LEERJAREN[id].naam}</option>`)}</optgroup>`)}</select>
        <p id="leerjaar-uitleg" className="text-sm text-zacht mt-1">Dan passen tips, aanpak en materiaal beter bij de leeftijd.</p></div>`}
      ${ui.type === 'buitengewoon' && html`<div><label className=${K.label} htmlFor="butype">Type</label>
        <select id="butype" aria-describedby="butype-uitleg" className=${K.veld} value=${ui.bt} onChange=${e => zet({ bt: e.target.value })}><option value="">Meerdere types of nog niet bepaald</option>${Object.entries(BUTYPES).map(([id, t]) => html`<option key=${id} value=${id}>${t.naam}</option>`)}</select>
        <p id="butype-uitleg" className="text-sm text-zacht mt-1" aria-live="polite">${ui.bt ? BUTYPES[ui.bt].wie : 'Kies een type voor advies op maat van die leerlingen.'}</p></div>`}
      ${t2 && html`<div className="rounded-kaart bg-hoofdzacht p-4 space-y-6"><${Keuze} naam="ass" legende="Diagnose autisme" opties=${{ met: 'Met', zonder: 'Zonder', '': 'Onbekend' }} waarde=${ui.ass} kies=${ass => zet({ ass })}/>
        <fieldset><legend className="font-bold">${gem ? 'Gemiddelde van de groep' : 'Leeftijd van het kind'} <span className="font-normal text-zacht">Mag leeg blijven.</span></legend><div className="grid min-[420px]:grid-cols-2 gap-4 mt-2">${leeftijd('lft', 'Leeftijd', 'Bijvoorbeeld: 9')}${leeftijd('ontw', 'Ontwikkelingsleeftijd', 'Bijvoorbeeld: 3,5')}</div></fieldset></div>`}
      </div><div className="space-y-6"><div><label className=${K.label} htmlFor="rol">Jouw rol</label>
        <select id="rol" className=${K.veld} value=${ui.rol} onChange=${e => { const rol = e.target.value, d = ROLLEN[rol].domein; zet({ rol, ...(d && !ui.tags.length ? { domein: d } : {}) }); }}>${Object.entries(ROLLEN).map(([id, r]) => html`<option key=${id} value=${id}>${r.naam}</option>`)}</select></div>
      <button className=${K.hoofd + ' w-full sm:w-auto'}>Naar observaties<${Ico} n="arrow-right"/></button></div>
    </form></div>`;
}

function Stap2({ ui, zet, noteer, naarSituaties }) {
  const [fout, setFout] = useState(''), vanzelf = useRef(() => {});
  const herkend = useMemo(() => herken(ui.tekst).filter(t => !ui.tags.includes(t)).slice(0, 4), [ui.tekst, ui.tags]);
  const lijkt = useMemo(() => ui.tekst.trim() ? vindSituaties(ui.niveau, [...new Set([...ui.tags, ...herken(ui.tekst)])], ui.tekst, { ...ui, ...doelgroepVelden(ui) }, [], true).filter(s => s.id !== ui.sit && s.re.test(ui.tekst)).slice(0, 2) : [], [ui.tekst, ui.tags, ui.sit]);
  const genereer = e => {
    e.preventDefault();
    const uitTekst = ui.tags.length ? [] : herken(ui.tekst);
    if (!ui.tags.length && !uitTekst.length) return setFout(ui.tekst.trim()
      ? 'We herkennen nog geen observatie in je tekst. Kies hierboven minstens één observatie.'
      : 'Kies minstens één observatie, of beschrijf wat je ziet.');
    zet({ uitTekst, stap: 3 }); // de beeldvorming vertrekt van deze observaties
  };
  const wis = () => zet({ tags: [], tekst: '', uitTekst: [], sit: '', beeld: LEEGBEELD });
  return html`<form onSubmit=${genereer} className="space-y-6">
    <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6 items-start"><section className=${K.kaart + ' p-4 sm:p-6'}><${TagKiezer} tags=${ui.tags} kies=${id => { setFout(''); zet({ tags: wissel(ui.tags, id) }); }} domein=${ui.domein} zetDomein=${domein => zet({ domein })}/></section>
    <section className=${K.kaart + ' p-4 sm:p-6'}>
      ${ui.tags.length > 0 && html`<div className="mb-6"><p className="font-bold mb-2">Gekozen</p><ul className="space-y-2">${ui.tags.map(t => html`<li key=${t} className=${'flex items-center gap-3 rounded-knop pl-3 ' + KLEURGROEP[groepVan(TAG[t].domein)]}><${Ico} n=${DOMEINEN[TAG[t].domein].icoon} m=${18}/><span className="flex-1 py-2 text-inkt">${TAG[t].naam}</span>
        <button type="button" className="min-h-11 min-w-11 grid place-items-center rounded-knop hover:bg-kaart" aria-label=${TAG[t].naam + ' weghalen'} onClick=${() => zet({ tags: wissel(ui.tags, t) })}><${Ico} n="x" m=${18}/></button></li>`)}</ul></div>`}
      <label className=${K.label} htmlFor="observatie">Beschrijf wat je concreet ziet</label>
      <p id="obs-hulp" className="text-zacht text-sm mb-2">Wat gebeurt er precies? De rest vragen we in de volgende stap. Gebruik geen volledige namen.</p>
      <textarea id="observatie" maxLength="4000" aria-describedby="obs-hulp" rows="5" className=${K.veld} value=${ui.tekst} onChange=${e => { setFout(''); zet({ tekst: e.target.value }); }}
        placeholder="Bijvoorbeeld: na de speeltijd duurt het lang voor M. begint. M. vraagt telkens opnieuw wat de opdracht is."/>
      <${Inspreken} veld="observatie" hulp waarde=${ui.tekst} zet=${tekst => { setFout(''); zet({ tekst }); }} max=${4000} na=${t => vanzelf.current(t)}/>
      <${VulAan} tekst=${ui.tekst} oud=${ui} zet=${zet} bereken=${t => vulWizard(ui, t)} vanzelf=${vanzelf}/>
      ${ERNST.test(ui.tekst) && html`<${Ernstig}/>`}
      ${herkend.length > 0 && html`<div className="mt-4"><p className="text-sm text-zacht mb-2">Misschien past dit bij je tekst. Tik om toe te voegen.</p>
        <div className="flex flex-wrap gap-2">${herkend.map(t => html`<button type="button" key=${t} className="min-h-11 px-4 py-2 rounded-tag border border-dashed border-hoofd text-hoofd text-left inline-flex items-center gap-2 hover:bg-hoofdzacht" onClick=${() => zet({ tags: [...ui.tags, t] })}><${Ico} n="plus" m=${18}/>${TAG[t].naam}</button>`)}</div></div>`}
      ${lijkt.length > 0 && html`<div className="mt-4"><p className="text-sm text-zacht mb-2">Lijkt op een uitgewerkte situatie</p><div className="flex flex-wrap gap-2">${lijkt.map(s => html`<button type="button" key=${s.id} className="min-h-11 px-4 py-2 rounded-tag border border-dashed border-hoofd text-hoofd text-left inline-flex items-center gap-2 hover:bg-hoofdzacht" onClick=${() => zet({ sit: s.id, tags: [...new Set([...ui.tags, ...s.tags.filter(t => herken(ui.tekst).includes(t) || t === s.tags[0])])], beeld: { ...ui.beeld, waar: [...new Set([...ui.beeld.waar, s.waar])] } })}><${Ico} n=${s.icoon} m=${18}/>${s.naam}</button>`)}</div></div>`}
      ${SITUATIE[ui.sit] ? html`<p className="mt-4 rounded-knop bg-hoofdzacht pl-4 flex items-center gap-2"><${Ico} n=${SITUATIE[ui.sit].icoon} m=${18}/><span className="flex-1 py-2">Situatie: <strong>${SITUATIE[ui.sit].naam}</strong></span><button type="button" className="min-h-11 min-w-11 grid place-items-center rounded-knop hover:bg-kaart" aria-label="Situatie weghalen" onClick=${() => zet({ sit: '' })}><${Ico} n="x" m=${18}/></button></p>`
        : html`<button type="button" className=${K.stil + ' mt-3 -ml-2 text-left'} onClick=${naarSituaties}><${Ico} n="book-open" m=${18}/>Bekijk herkenbare situaties</button>`}
    </section></div>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="text-zacht">${meervoud(ui.tags.length, 'observatie', 'observaties')} gekozen</span>
      ${(ui.tags.length > 0 || ui.tekst.trim()) && html`<button type="button" className=${K.tweede} onClick=${() => noteer({ niveau: ui.niveau, naam: ui.voorNaam, type: ui.type, bt: btVan(ui), ...doelgroepVelden(ui), rol: ui.rol, tags: ui.tags, notitie: ui.tekst.trim(), situatie: ui.beeld.waar[0] || '', uitWizard: true })}><${Ico} n="notebook-pen"/>Bewaar enkel als observatie</button>`}
      ${(ui.tags.length > 0 || ui.tekst) && html`<button type="button" className=${K.stil} onClick=${wis}><${Ico} n="rotate-ccw" m=${18}/>Alles wissen</button>`}
    </div>
    <div className="stapbalk"><div role="alert">${fout && html`<p className="mb-3 rounded-knop bg-foutzacht text-fout font-bold px-4 py-3">${fout}</p>`}</div><div className="flex items-center gap-3">
      <button type="button" className=${K.tweede} onClick=${() => zet({ stap: 1 })}><${Ico} n="arrow-left"/><span className="max-[479px]:sr-only">Vorige stap</span></button>
      <button className=${K.hoofd + ' flex-1 sm:flex-none'}>Naar beeldvorming<${Ico} n="arrow-right"/></button>
    </div></div></form>`;
}

/* Bovenaan het advies: voor wie en waarover */
function Samenvatting({ ui, tags }) {
  return html`<div className="mt-3 flex flex-wrap items-center gap-2"><span className=${'inline-flex items-center gap-2 rounded-full px-3 py-0.5 text-sm font-bold bg-kaart ' + KLEUR[ui.niveau].chip.split(' ')[1]}><${Ico} n=${NIVICOON[ui.niveau]} m=${16}/>${NIVEAUS[ui.niveau].naam}</span>
      <span>${TYPES[ui.type].naam}${typeContext(ui) && ', ' + typeContext(ui)}</span></div>
    <p className="mt-4 max-w-[75ch]"><strong>Jouw rol als ${ROLLEN[ui.rol].naam.toLowerCase()}:</strong> ${ROLLEN[ui.rol][ui.niveau]}</p>
    ${!ui.tags.length && html`<p className="mt-2 text-sm">De observaties zijn afgeleid uit je tekst: ${tags.map(t => klein(TAG[t].naam)).join(', ')}.</p>`}`;
}
/* Het advies voor dit type, bij type 2 en autisme per observatie */
function OpMaat({ tags, x, zet }) {
  const tips = maatwerk(tags, x), g = doelgroep(x), extra = leeftijdTips(x);
  if (!tips.length) return null;
  const mist = g.t2 && (!x.ass || g.ontw === null);
  return html`<section className="rounded-kaart bg-balk text-white p-4 sm:p-6" aria-labelledby="maat-kop"><h2 id="maat-kop" className="kop text-xl sm:text-2xl">Op maat van ${maatNaam(x)}</h2>
    <div className=${'mt-6 grid gap-6 ' + (tips.length > 1 ? 'md:grid-cols-2' : '')}>${tips.map(t => html`<div key=${t.kop} className="flex gap-4"><${Tegel} n=${t.icoon} kl="bg-white/15 text-white"/><div><h3 className="font-bold text-lg">${t.kop}</h3><p className="mt-1 max-w-[70ch]">${t.tekst}</p>${t.ass && html`<p className="mt-2 max-w-[70ch]"><strong>Bij autisme:</strong> ${t.ass}</p>`}</div></div>`)}</div>
    ${extra.length > 0 && html`<dl className="mt-6 pt-4 border-t border-white/30 grid md:grid-cols-2 gap-6">${extra.map(([k, v]) => html`<div key=${k}><dt className="font-bold">${k}</dt><dd>${v}</dd></div>`)}</dl>`}
    ${mist && html`<button type="button" className="balkknop mt-6 -ml-2 inline-flex items-center gap-2 min-h-11 px-2 rounded-knop font-bold underline underline-offset-4 text-left hover:bg-white/15" onClick=${() => zet({ stap: 1 })}><${Ico} n="pencil-line" m=${18}/>${!x.ass ? 'Duid autisme of leeftijd aan voor fijner advies' : 'Vul de ontwikkelingsleeftijd in voor fijner advies'}</button>`}</section>`;
}
/* Per observatie: wat herken je, en wat doe je dan eerst? */
function Gericht({ niveau, tags, herkend, kies }) {
  return html`<section aria-labelledby="gericht-kop">
    <h2 id="gericht-kop" className=${K.h2}>Wat herken je precies?</h2><p className="mt-1 text-zacht">Duid aan wat klopt. Het advies past zich aan.</p>
    <div className="divide-y divide-lijn">${tags.map(t => { const gekozen = tekens(t, herkend, niveau); return html`<div key=${t} className="py-4 last:pb-0" role="group" aria-label=${TAG[t].naam}>
      <h3 className="font-bold flex items-center gap-2"><${Ico} n=${DOMEINEN[TAG[t].domein].icoon} m=${18} c="text-hoofd shrink-0"/>${TAG[t].naam}</h3>
      <div className="mt-3 space-y-2">${punten(niveau, t).map((h, n) => { const aan = gekozen.includes(h); return html`<div key=${niveau + n} className=${'rounded-knop border ' + (aan ? 'bg-hoofdzacht border-hoofd' : 'border-lijn hover:bg-hoofdzacht')}>
        <label className=${'flex gap-3 items-center min-h-11 px-4 py-2 cursor-pointer ' + (aan ? 'font-bold' : '')}>
          <input type="checkbox" className="w-5 h-5 shrink-0 accent-hoofd" checked=${aan} onChange=${() => kies({ ...herkend, [t]: wissel(Array.isArray(herkend[t]) ? herkend[t] : [], h.zie) })}/>${h.zie}</label>
        ${aan && html`<p className="px-4 pb-4 pl-12 max-w-[70ch]"><strong>Doe dit eerst:</strong> ${h.doe}</p>
          ${!h.ids.length && html`<p className="mx-4 mb-4 rounded-knop bg-letopzacht text-letop px-4 py-3">Dit gaat voor op een interventie. Wacht niet tot een volgend overleg.</p>`}`}</div>`; })}</div>
      ${niveau !== 'kind' && !gekozen.length && html`<p className="mt-3 max-w-[70ch]"><strong>Nog niet zeker? Begin hiermee:</strong> ${GERICHT[t][niveau]}</p>`}</div>`; })}</div></section>`;
}
function Materiaal({ tags, x }) {
  const lijst = materiaalVoor(tags, x);
  return html`<section aria-labelledby="mat-kop"><h2 id="mat-kop" className=${K.h2}>Materiaal dat kan helpen</h2>
    <ul className="mt-4 space-y-6">${lijst.map(m => html`<li key=${m.id} className="flex gap-4"><${Tegel} n=${m.icoon} m=${26} maat="w-14 h-14" kl=${KLEURGROEP[groepVan(TAG[m.tag].domein)]}/>
      <div><h3 className="font-bold">${m.naam}</h3><p>${zin(m.hoe)}</p><p className="mt-1 text-sm text-zacht">${m.maak}</p></div></li>`)}</ul></section>`;
}
function Stap3({ ui, zet, naarKader, naarBron, tags }) {
  const herkend = ui.herkend || {}, bt = btVan(ui), beeld = schoonBeeld(ui.beeld, ui.niveau), x = { ...ui, ...doelgroepVelden(ui), bt, beeld };
  const lijst = useMemo(() => rangschik(zoekVoorstellen(ui.niveau, tags, [], 99, x, herkend), tags), [ui.niveau, tags.join(), bt, ui.ass, ui.ontw, ui.type, ui.lj, herkend, ui.beeld]);
  const [alles, setAlles] = useState(false), [tijd, setTijd] = useState(''), toon = alles ? lijst.filter(v => pastInTijd(v.i.id, tijd)) : lijst.slice(0, 3), rest = lijst.length - 3, klaar = beeldStand(beeld).klaar;
  const ernstig = [ui.tekst, beeld.stem].some(t => ERNST.test(t)) || tags.some(t => tekens(t, herkend, ui.niveau).some(h => !h.ids.length));
  const plan = uitwerking({ niveau: ui.niveau, tags, x, herkend, tekst: ui.tekst, beeld, eerste: lijst[0].i.id });
  return html`<div>
    ${ernstig ? html`<${Ernstig}/>` : html`<${Voorstel} ...${{ plan, tags }}/>`}
    <h2 id="aanpak-kop" tabIndex="-1" className=${K.h2 + ' mt-8 scroll-mt-32 outline-none'}>${alles ? `Alle ${lijst.length} passende aanpakken` : lijst.length > 1 ? `De ${Math.min(3, lijst.length)} best passende aanpakken` : 'De best passende aanpak'}</h2><p className="mt-1 mb-4 text-zacht max-w-[65ch]">Gekozen op hoe goed ze passen, hoe sterk ze onderbouwd zijn en hoe snel ze klaar zijn.</p>
    ${alles && html`<div className="max-w-xs mb-4"><${TijdKeuze} id="adviestijd" waarde=${tijd} kies=${setTijd}/><p className="mt-2 text-sm text-zacht" role="status">${toon.length} van ${lijst.length} getoond</p></div>`}
    ${!toon.length && html`<${Leeg} icoon="clock" titel="Niets binnen deze tijd" knop=${html`<button type="button" className=${K.tweede} onClick=${() => setTijd('')}>Alle voorbereidingstijden</button>`}><p>Bij deze observatie vraagt elke passende aanpak meer voorbereiding.</p></${Leeg}>`}
    <div className="space-y-4">${toon.map(({ i, match, hoog, tekens: tk }, n) => html`
      <details key=${i.id} name="voorstel" open=${n === 0} className=${K.kaart + ' voorstel'}>
        <summary className="p-4 sm:px-6 sm:py-6 cursor-pointer flex gap-4 items-start justify-between rounded-kaart">
          <span className="hidden sm:block"><${Tegel} n=${DOMEINEN[TAG[match[0]].domein].icoon} kl=${KLEURGROEP[groepVan(TAG[match[0]].domein)]}/></span>
          <span className="flex-1"><span className="kop text-xl block">${i.titel}</span><span className="block mt-1">${i.kort}</span>
            <span className="block mt-1 text-sm text-zacht">${'Past bij: ' + match.map(t => TAG[t].naam.toLowerCase()).join(', ')}</span>
            ${tk.length > 0 && html`<span className="mt-1 text-sm font-bold text-hoofd flex gap-2 items-start"><${Ico} n="check" m=${16} c="shrink-0 mt-0.5"/>Je herkent: ${tk.map(h => klein(h.zie)).join('; ')}</span>`}
            ${redenen(i.id, beeld).length > 0 && html`<span className="mt-1 text-sm font-bold text-hoofd flex gap-2 items-start"><${Ico} n="check" m=${16} c="shrink-0 mt-0.5"/>Past in jouw beeld: ${redenen(i.id, beeld).join('; ')}</span>`}<${Badges} id=${i.id} niveau=${i.n}/></span>
          <span className="pijl shrink-0 mt-1 text-hoofd" aria-hidden="true"><${Ico} n="chevron-down" m=${24}/></span></summary>
        <div className="px-4 pb-6 sm:px-6 sm:pb-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 pt-4 border-t border-lijn">
            <section><h3 className="font-bold text-lg mb-3 flex items-center gap-2"><${Ico} n="list-checks" c="text-hoofd"/>Wat te doen</h3><${Stappen} i=${i}/>
              ${hoog && html`<p className="mt-4 rounded-knop bg-letopzacht text-letop px-4 py-3">Dit vraagt vaak meer dan een ontwikkelingsleeftijd van ${jaarTekst(doelgroep(x).ontw)}. Neem enkel de eerste stap en doe ze samen.</p>`}
              ${ljNoot(i.id, x) && html`<p className="mt-4 rounded-knop bg-letopzacht text-letop px-4 py-3">${ljNoot(i.id, x)}</p>`}
              ${!opMaat(i.id, x) && html`<p className="mt-4"><strong>${ui.type === 'gewoon' ? 'In het gewoon onderwijs:' : 'In het buitengewoon onderwijs:'}</strong> ${i[ui.type === 'gewoon' ? 'go' : 'bo']}</p>`}
              ${opMaat(i.id, x) && html`<p className="mt-4 rounded-knop bg-hoofdzacht px-4 py-3"><strong>Voor ${typeNaam(x)}:</strong> ${opMaat(i.id, x)}</p>`}</section>
            <section><${Onderbouwing} i=${i} naarKader=${naarKader} naarBron=${naarBron}/></section></div>
          <button type="button" className=${K.hoofd + ' mt-6'} onClick=${() => zet({ start: { interventie: i.id, niveau: ui.niveau, type: ui.type, bt, ...doelgroepVelden(ui), rol: ui.rol, tags, herkend: Object.fromEntries(tags.map(t => [t, tekens(t, herkend, ui.niveau).map(h => h.zie)]).filter(([, l]) => l.length)), notitie: ui.tekst.trim(), naam: ui.voorNaam, doel: beeld.doel.trim().slice(0, 300), beeld, sit: ernstig ? '' : plan.s?.id || '', reflectie: plusDagen(28) } })}><${Ico} n="play"/>Start interventie & plan reflectie</button>
        </div></details>`)}</div>
    ${rest > 0 && html`<button type="button" aria-expanded=${alles} className=${K.tweede + ' mt-4 w-full sm:w-auto'} onClick=${() => { if (alles) { const e = document.getElementById('aanpak-kop'); e.scrollIntoView({ block: 'start' }); e.focus({ preventScroll: true }); } setTijd(''); setAlles(!alles); }}><${Ico} n=${alles ? 'minus' : 'plus'}/>${alles ? 'Toon enkel de beste 3' : `Toon alle ${lijst.length} suggesties`}</button>`}
    ${!klaar && html`<div className="mt-8"><${BeeldKaart} ...${{ beeld, niveau: ui.niveau, zet }}/></div>`}
    <div className=${'space-y-4 ' + (klaar ? 'mt-8' : '')}>
      ${!ernstig && html`<${Uitklap} kaart titel=${WAAROM} icoon="graduation-cap"><${Theorie} ...${{ plan, tags, eerste: lijst[0].i, naarKader }}/></${Uitklap}>`}
      <${Uitklap} kaart titel="Maak het advies gerichter" icoon="target" uitleg="Duid aan wat je precies herkent. De aanpakken passen zich aan."><${Gericht} ...${{ niveau: ui.niveau, tags, herkend, kies: herkend => zet({ herkend }) }}/></${Uitklap}>
      ${(klaar || maatwerk(tags, x).length > 0) && html`<${Uitklap} kaart titel=${klaar ? 'Jouw beeld en tips op maat' : 'Tips op maat'} icoon="search">${klaar && html`<${BeeldKaart} ...${{ beeld, niveau: ui.niveau, zet }}/>`}<${OpMaat} ...${{ tags, x, zet }}/></${Uitklap}>`}
      <${Uitklap} kaart titel="Materiaal en links" icoon="blocks"><${Materiaal} ...${{ tags, x }}/><${KantEnKlaar} ...${{ tags, x }}/></${Uitklap}></div>
    <p className="mt-4 text-sm text-zacht max-w-[75ch]">Voorbereidingstijd, haalbaarheid en de leeftijd waarop materiaal past, zijn inschattingen. Kijk altijd wat het kind zelf begrijpt.</p>
    <div className="flex flex-wrap gap-2 mt-6"><button type="button" className=${K.tweede} onClick=${() => zet({ stap: 3 })}><${Ico} n="arrow-left"/>Vorige stap</button>
    <button type="button" className=${K.tweede} onClick=${() => zet(behoud(ui))}><${Ico} n="plus"/>Nieuwe hulpvraag</button></div></div>`;
}

function StartVenster({ s, zet, klaar, dossiers }) {
  const bezig = useRef(false), [fout, setFout] = useState('');
  const w = x => zet({ start: { ...s, ...x } });
  const start = e => {
    e.preventDefault();
    if (bezig.current) return;
    if (!s.naam.trim() || !s.doel.trim() || !s.reflectie) return setFout('Vul in voor wie dit is, wat je wil bereiken en wanneer je reflecteert.');
    if (!isDatum(s.reflectie) || s.reflectie < vandaag()) return setFout('Kies een reflectiedatum vanaf vandaag.');
    bezig.current = true;
    klaar(s);
  };
  return html`<${Venster} titel="Start interventie & plan reflectie" sluit=${() => zet({ start: null })}>
    <form onSubmit=${start} noValidate className="space-y-6">
      <p className="flex flex-wrap items-center gap-2"><${Chip} niveau=${s.niveau}/> <strong>${INT[s.interventie].titel}</strong></p>
      <div><label className=${K.label} htmlFor="start-naam">Voor wie</label>
        <input id="start-naam" list="namen" className=${K.veld} value=${s.naam} maxLength="80" autoComplete="off" onChange=${e => w({ naam: e.target.value })} placeholder=${s.niveau === 'kind' ? 'M., derde leerjaar' : s.niveau === 'klas' ? 'Bijvoorbeeld: klas 3B' : 'Bijvoorbeeld: tweede en derde graad'}/>
        ${s.niveau === 'kind' && html`<p className="text-sm text-zacht mt-1">Gebruik een initiaal, geen volledige naam.</p>`}<${Bekend} naam=${s.naam} niveau=${s.niveau} dossiers=${dossiers}/></div>
      <div><label className=${K.label} htmlFor="start-doel">Wat wil je zien veranderen</label>
        <textarea id="start-doel" rows="2" className=${K.veld} value=${s.doel} maxLength="300" onChange=${e => w({ doel: e.target.value })} placeholder="Bijvoorbeeld: begint binnen twee minuten aan de taak, vier dagen op vijf."/><${Inspreken} veld="start-doel" waarde=${s.doel} zet=${doel => w({ doel })} max=${300}/></div>
      <div><label className=${K.label} htmlFor="start-datum">Datum van de reflectie</label>
        <input id="start-datum" type="date" min=${vandaag()} className=${K.veld} value=${s.reflectie} onChange=${e => w({ reflectie: e.target.value })}/>
        <div className="flex flex-wrap gap-2 mt-2">${[2, 4, 6].map(n => html`<button type="button" key=${n} className=${K.tweede + ' text-sm'} aria-pressed=${s.reflectie === plusDagen(n * 7)} onClick=${() => w({ reflectie: plusDagen(n * 7) })}>Over ${n} weken</button>`)}</div></div>
      <div role="alert">${fout && html`<p className="rounded-knop bg-foutzacht text-fout font-bold px-4 py-3">${fout}</p>`}</div>
      <button className=${K.hoofd}><${Ico} n="play"/>Start interventie</button></form></${Venster}>`;
}

/* ---------- Tab 2 ---------- */
function wanneer(t) {
  const n = dagenTot(t.reflectie);
  return n < 0 ? `Reflectie was gepland op ${datum(t.reflectie)}` : n === 0 ? 'Reflectie staat vandaag gepland' : `Reflectie op ${datum(t.reflectie)}, over ${meervoud(n, 'dag', 'dagen')}`;
}
function Trajecten({ lijst, dossiers, ui, zet, reflecteer, setReflecteer, toonMdo, exporteer, bewaar, verwijder, backup, naarKader, naarBron, naarNieuw, weergave, setWeergave, dossier, setDossier, noteer, ...acties }) {
  const [filter, setFilter] = useState('actief'), [aantal, setAantal] = useState(12);
  const open = lijst.find(t => t.id === reflecteer?.id);
  if (open) return html`<${Reflectie} key=${open.id} ...${{ t: open, ui, zet, bewaar, zetStart: s => zet({ start: s }), resultaat: reflecteer.resultaat, setReflecteer, naarKader, naarBron, exporteer }}/>`;
  const kaart = t => html`<${TrajectKaart} key=${t.id} ...${{ t, verwijder, toonMdo, exporteer, bewaar }} reflecteer=${() => setReflecteer({ id: t.id })} naarDossier=${dossier ? null : () => setDossier(sleutelVan(t))}/>`;
  const d = dossiers.find(x => x.sleutel === dossier);
  if (d) return html`<${DossierPagina} key=${d.sleutel} ...${{ d, dossiers, zet, noteer, kaart, setDossier, ...acties }}/>`;
  const getoond = lijst.filter(t => t.status === filter).sort((a, b) => a.reflectie.localeCompare(b.reflectie));
  return html`<div><${Band}>
    <h1 className=${K.h1}>Trajecten & opvolging</h1>
    <${Weergave} nu=${weergave} kies=${setWeergave} opties=${[['trajecten', 'route', `Interventies (${lijst.length})`], ['dossiers', 'folder-open', `Per kind, klas of school (${dossiers.length})`], ['klas', 'users', 'Mijn klas']]}/></${Band}>
    <${IosBewaar} aantal=${lijst.filter(t => !t.voorbeeld).length + dossiers.flatMap(x => x.observaties).filter(x => !x.voorbeeld).length}/>
    ${weergave === 'klas' ? html`<${MijnKlas} ...${{ dossiers, ui, zet, noteer }} klasAanpak=${acties.klasAanpak} setDossier=${s => setDossier(s, 'klas')}/>` : weergave === 'dossiers' ? html`<${Dossiers} ...${{ dossiers, setDossier, noteer }}/>` : html`
    ${lijst.length > 0 && html`<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-6 mb-6"><div className="flex flex-wrap gap-2" role="group" aria-label="Filter op status">${Object.entries(STATUS).map(([id, naam]) => html`
      <button type="button" key=${id} aria-pressed=${filter === id} onClick=${() => { setFilter(id); setAantal(12); }} className=${'min-h-11 px-4 rounded-tag border ' + (filter === id ? 'bg-hoofdzacht border-hoofd font-bold' : 'border-lijn hover:bg-hoofdzacht')}>${naam} (${lijst.filter(t => t.status === id).length})</button>`)}</div>
      <button type="button" className=${K.tweede} onClick=${() => toonMdo(getoond.length ? getoond.map(t => t.id) : lijst.map(t => t.id))}><${Ico} n="file-text"/>Overzicht voor MDO</button></div>`}
    ${!getoond.length && (filter === 'actief' ? html`<${Leeg} icoon="route" titel=${lijst.length ? 'Er loopt nu geen interventie' : 'Hier volg je je interventies op'} knop=${html`<button type="button" className=${K.hoofd} onClick=${naarNieuw}><${Ico} n="plus"/>Nieuwe hulpvraag</button>`}>
      ${lijst.length ? html`<p>Begin met een observatie en start een van de voorstellen.</p>` : html`<ol className="list-decimal pl-5 mt-2 space-y-1 marker:text-hoofd marker:font-bold"><li>Beschrijf wat je ziet.</li><li>Start een voorstel dat past.</li><li>Kijk na een paar weken of het werkt.</li></ol>${!dossiers.length && html`<p className="mt-3 text-sm text-zacht">Had je al notities op een ander toestel? Zet hieronder je back-up terug.</p>`}`}</${Leeg}>`
      : filter === 'geborgd' ? html`<${Leeg} icoon="shield-check" titel="Nog niets geborgd"><p>Een traject komt hier na een reflectie met goed resultaat.</p></${Leeg}>`
      : html`<${Leeg} icoon="arrow-right-left" titel="Nog niets vervangen"><p>Een traject komt hier als je voor een alternatief kiest.</p></${Leeg}>`)}
    <div className="grid lg:grid-cols-2 gap-6 items-start">${getoond.slice(0, aantal).map(kaart)}</div><${Meer} aantal=${aantal} van=${getoond.length} zet=${setAantal}/>`}
    ${backup}</div>`;
}

const Meer = ({ aantal, van, zet }) => van > aantal && html`<button type="button" className=${K.tweede + ' mt-6'} onClick=${() => zet(aantal + 24)}><${Ico} n="plus"/>Toon meer (${aantal} van ${van} getoond)</button>`;
const ThemaKeuze = ({ id, waarde, kies }) => html`<div><label className=${K.label} htmlFor=${id}>Thema</label><select id=${id} className=${K.veld} value=${waarde} onChange=${e => kies(e.target.value)}><option value="">Alle thema’s</option>${Object.values(GROEPEN).map(g => html`<optgroup key=${g.naam} label=${g.naam}>${g.d.map(d => html`<option key=${d} value=${d}>${DOMEINEN[d].naam}</option>`)}</optgroup>`)}</select></div>`;

function TrajectKaart({ t, reflecteer, toonMdo, exporteer, verwijder, bewaar, naarDossier }) {
  const i = INT[t.interventie], aan = dagenTot(t.reflectie) <= 0;
  const [ooit, setOoit] = useState(false), toon = () => setOoit(true); // de uitleg pas maken als je ze opent
  return html`<article className=${K.kaart + ' overflow-hidden'}>
    <div className="px-4 sm:px-6 py-4 flex gap-4 items-start" style=${{ background: KLEUR[t.niveau].zacht }}><${Tegel} n=${NIVICOON[t.niveau]} kl=${'bg-kaart ' + KLEUR[t.niveau].chip.split(' ')[1]}/><div>
      <p className="text-sm">${[NIVEAUS[t.niveau].naam, typeNaam(t), t.voorbeeld && 'voorbeeld'].filter(Boolean).join(', ')}</p><h2 className=${K.h2 + ' break-words'}>${t.naam}</h2><p>${i.titel}</p></div></div>
    <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-1">
    <p className="mt-3 break-words"><strong>Doel:</strong> ${t.doel}</p>
    <p className=${'mt-3 ' + (aan && t.status === 'actief' ? 'rounded-knop bg-letopzacht text-letop font-bold px-3 py-2' : 'text-zacht') + ' flex items-center gap-2'}><${Ico} n="calendar-days" m=${18}/>${t.status === 'actief' ? wanneer(t) : `${STATUS[t.status]}. Gestart op ${datum(t.start)}.`}</p>
    <div className="knoppen flex flex-wrap gap-2 mt-6">${t.status === 'actief'
      ? html`<button type="button" className=${K.hoofd} onClick=${reflecteer}><${Ico} n="refresh-cw"/>Reflecteer & stuur bij</button>`
      : html`<button type="button" className=${K.tweede} onClick=${() => bewaar({ ...t, status: 'actief', reflectie: plusDagen(28) }, `${t.naam} is weer actief`)}><${Ico} n="rotate-ccw"/>Weer actief maken</button>`}
      <button type="button" className=${K.tweede} onClick=${() => exporteer(t)}><${Ico} n="clipboard-copy"/>Exporteer MDO-samenvatting</button>
      ${naarDossier && html`<button type="button" className=${K.stil} onClick=${naarDossier}><${Ico} n="folder-open"/>Alle observaties bekijken</button>`}</div>
    <details className="mt-4 border-t border-lijn pt-1" onToggle=${toon}><summary onClick=${toon} className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">Stappen en verloop</summary>${ooit && html`<${TrajectUitleg} ...${{ t, i, toonMdo, verwijder }}/>`}</details></div></article>`;
}
function TrajectUitleg({ t, i, toonMdo, verwijder }) {
  const links = linksVoor(t.tags, t, 3), mat = materiaalVoor(t.tags, t, 4), maat = doelgroep(t).t2 || doelgroep(t).ass || doelgroep(t).lj ? maatwerk(t.tags, t) : [];
  return html`      <div className="space-y-6 pt-2 pb-1">${beeldVan(t).length > 0 && html`<div><h3 className="font-bold mb-1">Beeld bij de start</h3><ul className="space-y-1">${beeldVan(t).map((r, n) => html`<li key=${n} className="break-words">${r}</li>`)}</ul></div>`}${SITUATIE[t.sit] && html`<div><h3 className="font-bold mb-2">Voorstel: ${klein(SITUATIE[t.sit].naam)}</h3><${Fasen} stappen=${SITUATIE[t.sit].stappen}/></div>`}${eersteStappen(t.niveau, t.tags, t.herkend).length > 0 && html`<div><h3 className="font-bold mb-1">Doe dit eerst</h3><ul className="space-y-2">${eersteStappen(t.niveau, t.tags, t.herkend).map((e, n) => html`<li key=${n}><span className="block text-sm text-zacht">${TAG[e.tag].naam}${e.zie && ': ' + klein(e.zie)}</span>${e.doe}</li>`)}</ul></div>`}<${Stappen} i=${i}/>${(opMaat(i.id, t) || maat.length > 0) && html`<div><h3 className="font-bold mb-1">Voor ${maatNaam(t)}</h3><ul className="space-y-2">${maat.map(m => html`<li key=${m.kop}>${m.tekst} ${m.ass}</li>`)}${opMaat(i.id, t) && html`<li>${opMaat(i.id, t)}</li>`}</ul></div>`}
        ${mat.length > 0 && html`<div><h3 className="font-bold mb-2">Materiaal</h3><ul className="space-y-2">${mat.map(m => html`<li key=${m.id} className="flex gap-3"><${Ico} n=${m.icoon} c="text-hoofd mt-0.5"/><span>${materiaalRegel(m)}</span></li>`)}</ul>${links.length > 0 && html`<h3 className="font-bold mt-4 mb-1">Kant-en-klaar</h3><${LinkLijst} links=${links}/>`}</div>`}<${Verloop} t=${t}/>
        <div className="flex flex-wrap gap-2"><button type="button" className=${K.stil} onClick=${() => toonMdo([t.id])}><${Ico} n="file-text"/>Overzicht voor MDO</button>
        <button type="button" className=${K.stil + ' !text-fout'} onClick=${() => verwijder(t)}><${Ico} n="trash-2"/>Traject verwijderen</button></div></div>`;
}
function Verloop({ t }) {
  const items = [{ d: t.start, x: 'Gestart' }, ...t.reflecties.map(r => ({ d: r.datum, x: `${reflectieTekst(r)} Advies: ${ADVIES[r.advies].naam.toLowerCase()}.`, extra: [r.toelichting, r.tekst].filter(Boolean).join(' ') })),
    ...t.aanpassingen.map(a => ({ d: a.datum, x: 'Bijgestuurd: ' + a.tekst }))].sort((a, b) => a.d.localeCompare(b.d));
  return html`<div><h3 className="font-bold mb-2">Verloop</h3><ol className="space-y-3 border-l-2 border-lijn pl-4">${items.map((v, n) => html`<li key=${n}><span className="block text-sm text-zacht">${datum(v.d)}</span><span className="break-words">${v.x}</span>${v.extra && html`<span className="block text-zacht break-words">${v.extra}</span>`}</li>`)}</ol></div>`;
}

function Reflectie({ t, ui, zet, bewaar, zetStart, resultaat, setReflecteer, naarKader, naarBron, exporteer }) {
  const f = { ...LEEGFORM, ...(ui.formulieren[t.id] || {}) }, kop = useRef(), bezig = useRef(false);
  const w = x => { setFout(''); zet({ formulieren: { ...ui.formulieren, [t.id]: { ...f, ...x } } }); };
  const [fout, setFout] = useState('');
  useEffect(() => { scrollTo(0, 0); kop.current.focus({ preventScroll: true }); bezig.current = false; }, [!!resultaat]);
  const wie = { kind: 'het kind', klas: 'de klas', school: 'de school' }[t.niveau];
  const herkend = herkenDrempels(f.tekst).filter(d => !f.drempels.includes(d));

  const verstuur = e => {
    e.preventDefault();
    if (bezig.current) return;
    if (!f.uitvoering || !f.effectScore || !f.haalbaar) return setFout('Duid nog aan: ' + [!f.uitvoering && 'de uitvoering', !f.effectScore && 'het effect', !f.haalbaar && 'de haalbaarheid'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' en $1') + '.');
    f.effect = effectVan(f.effectScore);
    bezig.current = true;
    const a = bepaalAdvies(t, f);
    const reflectie = plusDagen({ behouden: 56, aanpassen: 21, vervangen: 14 }[a.soort]);
    const rest = { ...ui.formulieren }; delete rest[t.id];
    bewaar({ ...t, reflectie, reflecties: [...t.reflecties, { datum: vandaag(), ...f, advies: a.soort }] }, 'Reflectie toegevoegd',
      () => { zet({ formulieren: { ...rest, [t.id]: f } }); setReflecteer({ id: t.id }); });
    zet({ formulieren: rest });
    setReflecteer({ id: t.id, resultaat: a });
  };
  const terug = html`<button type="button" className=${K.stil + ' mb-3 -ml-2'} onClick=${() => setReflecteer(null)}><${Ico} n="arrow-left"/>Terug naar trajecten</button>`;

  if (resultaat) {
    const a = resultaat, alt = a.alternatief && INT[a.alternatief];
    const eens = fn => () => { if (bezig.current) return; bezig.current = true; fn(); };
    return html`<div className="max-w-3xl">${terug}
      <h1 ref=${kop} tabIndex="-1" className=${K.h1 + ' outline-none flex items-center gap-3'}><${Ico} n=${ADVICOON[a.soort]} m=${32} c="text-hoofd"/>${ADVIES[a.soort].naam}</h1>
      <p className="mt-1 text-lg text-zacht break-words">${INT[t.interventie].titel}, ${t.naam}</p>
      <p className=${'mt-6 rounded-kaart px-4 py-4 text-lg ' + ADVIES[a.soort].kleur}>${a.reden}</p>
      ${a.tips.length > 0 && html`<section className=${K.kaart + ' p-4 sm:p-6 mt-6'}><h2 className=${K.h2 + ' mb-4'}>${a.soort === 'aanpassen' ? 'Zo schaaf je bij' : a.soort === 'behouden' ? 'Zo hou je het vast' : 'Volgende stap'}</h2>
        ${a.uitTekst && html`<p className="text-sm text-zacht mb-3">De drempels zijn afgeleid uit je tekst.</p>`}
        <dl className="space-y-4">${a.tips.map(x => html`<div key=${x.titel}><dt className="font-bold">${x.titel}</dt><dd>${x.tekst}</dd></div>`)}</dl></section>`}
      ${alt && html`<section className=${K.kaart + ' p-4 sm:p-6 mt-6'}><h2 className=${K.h2}>Alternatief: ${alt.titel}</h2><p className="mt-1">${alt.kort}</p><div className="mb-6"><${Badges} id=${alt.id} niveau=${alt.n}/></div>
        ${opMaat(alt.id, t) && html`<p className="mb-6 rounded-knop bg-hoofdzacht px-4 py-3"><strong>Voor ${typeNaam(t)}:</strong> ${opMaat(alt.id, t)}</p>`}
        <div className="grid md:grid-cols-2 gap-8"><div><h3 className="font-bold mb-3">Wat te doen</h3><${Stappen} i=${alt}/></div><div><${Onderbouwing} i=${alt} naarKader=${naarKader} naarBron=${naarBron}/></div></div></section>`}
      <div className="mt-6"><label className=${K.label} htmlFor="volgende">Volgende reflectie</label>
        <input id="volgende" type="date" min=${vandaag()} className=${K.veld + ' !w-auto'} value=${t.reflectie} onChange=${e => isDatum(e.target.value) && bewaar({ ...t, reflectie: e.target.value })}/></div>
      <div className="flex flex-wrap gap-2 mt-6">
        ${a.soort === 'behouden' && html`<button type="button" className=${K.hoofd} onClick=${eens(() => { bewaar({ ...t, status: 'geborgd' }, `${t.naam} staat bij Geborgd`); setReflecteer(null); })}><${Ico} n="shield-check"/>Zet bij Geborgd</button>`}
        ${a.soort === 'aanpassen' && html`<button type="button" className=${K.hoofd} onClick=${eens(() => { bewaar({ ...t, aanpassingen: [...t.aanpassingen, ...a.tips.map(x => ({ datum: vandaag(), tekst: x.tekst }))] }, 'Bijsturing toegevoegd aan het traject'); setReflecteer(null); })}><${Ico} n="plus"/>Voeg bijsturing toe</button>`}
        ${alt && html`<button type="button" className=${K.hoofd} onClick=${() => zetStart({ interventie: alt.id, niveau: t.niveau, type: t.type, bt: btVan(t), ...doelgroepVelden(t), rol: t.rol, tags: t.tags, herkend: t.herkend, ...(t.beeld ? { beeld: t.beeld, sit: t.sit || '' } : {}), notitie: t.notitie, naam: t.naam, doel: t.doel, reflectie: plusDagen(28), vervangt: t.id })}><${Ico} n="play"/>Start alternatief</button>`}
        <button type="button" className=${K.tweede} onClick=${() => exporteer(t)}><${Ico} n="clipboard-copy"/>Exporteer MDO-samenvatting</button></div></div>`;
  }
  return html`<div className="max-w-3xl">${terug}
    <h1 ref=${kop} tabIndex="-1" className=${K.h1 + ' outline-none'}>Reflecteer & stuur bij</h1>
    <p className="mt-1 text-lg text-zacht break-words">${INT[t.interventie].titel}, ${t.naam}</p>
    <p className="mt-3 break-words"><strong>Doel:</strong> ${t.doel}</p>
    <form onSubmit=${verstuur} className="mt-6 space-y-6">
      <section className=${K.kaart + ' p-4 sm:p-6 space-y-8'}><${Keuze} naam="uitvoering" legende="Hoe is de interventie uitgevoerd?" opties=${UITVOERING} waarde=${f.uitvoering} kies=${uitvoering => w({ uitvoering })}/>
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          <${Schaal} naam="effect" legende=${`Effect op ${wie}`} waarde=${f.effectScore} kies=${effectScore => w({ effectScore })} kleuren=${KLEUR_EFFECT}/>
          <${Schaal} naam="haalbaar" legende="Haalbaarheid voor het team" waarde=${f.haalbaar} kies=${haalbaar => w({ haalbaar })} kleuren=${KLEUR_EFFECT}/></div>
        <div><label className=${K.label} htmlFor="toelichting">Waaraan zie je het effect? <span className="font-normal text-zacht">Mag leeg blijven.</span></label>
          <textarea id="toelichting" maxLength="2000" rows="1" className=${K.veld} value=${f.toelichting} onChange=${e => w({ toelichting: e.target.value })}/><${Inspreken} veld="toelichting" waarde=${f.toelichting} zet=${toelichting => w({ toelichting })} max=${2000}/></div></section>
      <section className=${K.kaart + ' p-4 sm:p-6'}><label className=${K.label} htmlFor="drempels">Welke drempels of successen zag je in de praktijk? <span className="font-normal text-zacht">Mag leeg blijven.</span></label>
        <textarea id="drempels" maxLength="2000" rows="2" className=${K.veld} value=${f.tekst} onChange=${e => w({ tekst: e.target.value })} placeholder="Bijvoorbeeld: op dagen met een vervanger viel het weg."/><${Inspreken} veld="drempels" waarde=${f.tekst} zet=${tekst => w({ tekst })} max=${2000}/>
        <p className="mt-4 mb-2" id="drempel-label">Was dit een drempel? <span className="text-zacht">Kies er hooguit twee.</span></p>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby="drempel-label">${Object.entries(DREMPELS).map(([id, d]) => { const aan = f.drempels.includes(id); return html`
          <button type="button" key=${id} aria-pressed=${aan} disabled=${!aan && f.drempels.length >= 2} onClick=${() => w({ drempels: wissel(f.drempels, id) })}
            className=${'min-h-11 px-4 py-2 rounded-tag border text-left inline-flex items-center gap-2 disabled:opacity-50 ' + (aan ? 'bg-hoofd border-hoofd text-ophoofd font-bold' : herkend.includes(id) ? 'border-dashed border-hoofd text-hoofd' : 'border-rand hover:bg-hoofdzacht')}>${aan && html`<${Ico} n="check" m=${18}/>`}${d.naam}</button>`; })}</div></section>
      <div role="alert">${fout && html`<p className="rounded-knop bg-foutzacht text-fout font-bold px-4 py-3">${fout}</p>`}</div>
      <button className=${K.hoofd}><${Ico} n="lightbulb"/>Toon vervolgadvies</button></form></div>`;
}

/* ---------- Overzicht voor MDO ---------- */
const obsNaam = (t, x) => TAG[x].naam + (tekens(x, t.herkend, t.niveau).length ? ': ' + tekens(x, t.herkend, t.niveau).map(h => klein(h.zie)).join('; ') : '');
const maatRegels = t => { const g = doelgroep(t); return [...(g.t2 || g.ass || g.lj ? maatwerk(t.tags, t).flatMap(m => [m.tekst, m.ass]) : []), opMaat(t.interventie, t)].filter(Boolean); };
const beeldVan = t => t.beeld ? beeldRegels(schoonBeeld(t.beeld, t.niveau), t.niveau) : [];
const mdoVelden = t => {
  const i = INT[t.interventie];
  return [['Status', `${STATUS[t.status]}, gestart op ${datum(t.start)}` + (t.status === 'actief' ? `, volgende reflectie op ${datum(t.reflectie)}` : '')],
    ['Context', `${TYPES[t.type].naam}${typeContext(t) && ', ' + typeContext(t)}, ${NIVEAUS[t.niveau].naam.toLowerCase()}, ingevuld door ${ROLLEN[t.rol].naam.toLowerCase()}`],
    ['Observaties', [...t.tags.map(x => obsNaam(t, x)), ...(t.notitie ? [t.notitie] : [])]], ...(beeldVan(t).length ? [['Beeldvorming', beeldVan(t)]] : []),
    ['Doel', t.doel], ['Interventie', i.titel], ...(eersteStappen(t.niveau, t.tags, t.herkend).length ? [['Eerst doen', eersteStappen(t.niveau, t.tags, t.herkend).map(e => e.doe)]] : []), ['Stappen', i.stappen],
    ...(maatRegels(t).length ? [['Voor ' + maatNaam(t), maatRegels(t)]] : []), ['Materiaal', [...materiaalVoor(t.tags, t, 4).map(materiaalRegel), ...linksVoor(t.tags, t, 3).map(linkRegel)]], ...(SITUATIE[t.sit] ? [['Voorstel', SITUATIE[t.sit].stappen.map((s, n) => `${FASEN[n]}: ${s}`)]] : []),
    ['Onderbouwing', `${i.waarom} (${BEWIJS[i.b]}. Bron: ${i.bron})`],
    ...(t.aanpassingen.length ? [['Bijsturing', t.aanpassingen.map(a => `${datum(a.datum)}: ${a.tekst}`)]] : []),
    ...(t.reflecties.length ? [['Reflecties', t.reflecties.map(r => `${datum(r.datum)}: ${reflectieTekst(r)} ${[r.toelichting, r.tekst].filter(Boolean).join(' ')} Advies: ${ADVIES[r.advies].naam.toLowerCase()}.`)]] : []),
    ['Afspraken op dit MDO', '\n\n\n']];
};
/* Gestructureerde tekst voor het leerlingvolgsysteem */
const mdoTekst = lijst => lijst.map(t => { const i = INT[t.interventie], nt = maatNaam(t); return [
  `MDO-samenvatting: ${t.naam}`,
  `Datum: ${datum(vandaag())}`,
  `Context: ${TYPES[t.type].naam}${typeContext(t) && ', ' + typeContext(t)}, ${NIVEAUS[t.niveau].naam.toLowerCase()}, ingevuld door ${ROLLEN[t.rol].naam.toLowerCase()}`,
  '', 'OBSERVATIE', ...t.tags.map(x => `- ${obsNaam(t, x)}`), ...(t.notitie ? [t.notitie.trim()] : []), ...(beeldVan(t).length ? ['', 'BEELDVORMING', ...beeldVan(t).map(r => '- ' + r)] : []),
  '', 'AANPAK', `Interventie: ${i.titel}`, `Doel: ${t.doel}`, `Status: ${STATUS[t.status].toLowerCase()}, gestart op ${datum(t.start)}`, ...eersteStappen(t.niveau, t.tags, t.herkend).map(e => `Eerst: ${e.doe}`), ...i.stappen.map((x, n) => `${n + 1}. ${x}`),
  ...maatRegels(t).map(m => `Voor ${nt}: ${m}`), ...materiaalVoor(t.tags, t, 4).map(m => `Materiaal: ${materiaalRegel(m)}`), ...linksVoor(t.tags, t, 3).map(l => `Kant-en-klaar: ${linkRegel(l)}`), ...(SITUATIE[t.sit] ? SITUATIE[t.sit].stappen.map((s, n) => `${FASEN[n]}: ${s}`) : []), ...t.aanpassingen.map(a => `Bijsturing op ${datum(a.datum)}: ${a.tekst}`),
  '', 'LITERATUURKADER', `Kader: ${i.k.map(k => KADER[k].naam).join(', ')}`, i.waarom, `${BEWIJS[i.b]}. Bron: ${i.bron}`, ...refs(i.bron).filter(r => r.bron).map(r => '- ' + verwijzing(r.bron)),
  '', 'REFLECTIE-UITKOMST', ...(t.reflecties.length ? t.reflecties.map(r => `${datum(r.datum)}: ${reflectieTekst(r)} ${[r.toelichting, r.tekst].filter(x => x?.trim()).map(x => punt(x) + ' ').join('')}Vervolgadvies: ${ADVIES[r.advies].naam.toLowerCase()}.`) : ['Nog geen reflectie.']),
  ...(t.status === 'actief' ? [`Volgende reflectie: ${datum(t.reflectie)}`] : [])].join('\n'); }).join('\n\n----------\n\n');

/* bestanden opslaan binnen claude.ai; op de website doet de browser het zelf */
function useDownloads() {
  const [dl, setDl] = useState(null), inArtifact = !!window.claude?.use;
  useEffect(() => { let leeft = true; inArtifact && claude.use('downloads').then(d => leeft && setDl(d), () => {}); return () => { leeft = false; }; }, []);
  return [inArtifact, dl];
}
function Mdo({ bladen, tekst, sluit, meld }) {
  const blad = useRef(), [inArtifact, dl] = useDownloads();
  const kopieer = async () => {
    try { await navigator.clipboard.writeText(tekst); meld('Overzicht gekopieerd'); }
    catch {
      const s = getSelection(), r = document.createRange(); r.selectNodeContents(blad.current); s.removeAllRanges(); s.addRange(r);
      meld('Kopiëren is hier geblokkeerd. De tekst is al geselecteerd. ' + SELECTEER);
    }
  };
  const printversie = async () => {
    const doc = `<!DOCTYPE html><html lang="nl-BE"><head><meta charset="utf-8"><title>Overzicht voor MDO</title><style>body{font:12pt/1.45 Verdana,sans-serif;max-width:18cm;margin:1cm auto;padding:0 .5cm;color:#111}h2{font-size:15pt;margin:0 0 4mm}section{break-after:page}section:last-of-type{break-after:auto}dl{margin:0}dl>div{break-inside:avoid}dt{font-weight:bold;margin-top:4mm}dd{margin:0;white-space:pre-line}ol,ul{margin:0;padding-left:6mm}button{font:inherit;padding:3mm 6mm}@media print{button{display:none}}</style></head><body><button onclick="print()">Afdrukken</button>${blad.current.innerHTML}</body></html>`;
    try { await dl.save({ filename: `mdo-overzicht-${vandaag()}.html`, data: doc }); meld('Open de printversie en kies Afdrukken'); }
    catch (e) { meld(e?.code === 'declined' ? 'Printversie niet opgeslagen' : 'De printversie opslaan lukt hier niet. Gebruik Kopieer overzicht.'); }
  };
  return html`<${Venster} titel="Overzicht voor MDO" sluit=${sluit} breed>
    <div className="flex flex-wrap gap-2 mb-3"><button type="button" className=${K.hoofd} onClick=${kopieer}><${Ico} n="clipboard-copy"/>Kopieer overzicht</button>
      ${inArtifact ? dl && html`<${DoeKnop} doe=${printversie} icoon="printer">Printversie opslaan</${DoeKnop}>`
        : html`<button type="button" className=${K.tweede} onClick=${() => print()}><${Ico} n="printer"/>Afdrukken</button>${IOS && navigator.share && html`<button type="button" className=${K.tweede} onClick=${() => deel({ text: tekst }).catch(() => {})}><${Ico} n="upload"/>Delen</button>`}`}</div>
    <p className="text-sm text-zacht mb-6">${inArtifact ? (dl ? 'Open de opgeslagen printversie in je browser om ze af te drukken.' : 'Plak de tekst in Word of een mail om af te drukken.') : ''} Kijk na of er geen volledige namen in staan.</p>
    <div ref=${blad} id="mdo-blad" className="mdo border border-lijn rounded-knop p-4 sm:p-6">${bladen.map(t => html`<section key=${t.id}><h2>${t.naam}</h2><dl>${t.velden.map(([k, v]) => html`<div key=${k}><dt>${k}</dt>
      <dd>${Array.isArray(v) ? html`<ul>${v.map((r, n) => html`<li key=${n}>${r}</li>`)}</ul>` : v}</dd></div>`)}</dl></section>`)}</div></${Venster}>`;
}

/* ---------- Back-up ---------- */
async function geefBestand(naam, data, dl) {
  if (dl) return dl.save({ filename: naam, data });
  if (IOS && await deel({ files: [new File([data], naam, { type: 'application/json' })] })) return;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = naam; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
const backupNaam = () => `zorgkompas-backup-${vandaag()}.json`;
function Backup({ meld }) {
  const [fout, setFout] = useState(''), [leest, setLeest] = useState(false);
  const [inArtifact, dl] = useDownloads(), [items, setItems] = useState(null), [dicht, setDicht] = useState(null), veilig = Opslag.beveiligd(), bezig = useRef(false);
  const bewaar = async () => {
    const veiligNu = veilig;
    try {
      await geefBestand(backupNaam(), await Opslag.backup(), dl);
      meld(veiligNu ? 'Back-up aangeboden, versleuteld met je wachtwoord.' : 'Back-up aangeboden. Bewaar het bestand op een beveiligde plek, niet enkel op dit toestel.');
    } catch (e) { meld(e?.code === 'declined' ? 'Back-up niet opgeslagen' : 'De back-up opslaan lukt hier niet. Probeer het in een andere browser.'); }
  };
  const kies = async e => {
    const best = e.target.files[0]; e.target.value = '';
    if (!best) return;
    let tekst = ''; setFout(''); const t = setTimeout(() => setLeest(true), 150);
    try { bezig.current = false; tekst = await best.text(); setItems(await Opslag.leesBackup(tekst)); }
    catch (e) { if (e.code === 'vraag') setDicht(tekst); else setFout((best.size ? 'Dit is geen leesbare back-up van ZorgKompas.' : 'Dit bestand is leeg.') + ' Er is niets gewijzigd. Kies een bestand met een naam die begint met zorgkompas-backup.'); }
    clearTimeout(t); setLeest(false);
  };
  const zetTerug = async vervangen => { if (bezig.current) return; bezig.current = true; const r = Opslag.zetTerug(items, vervangen), ok = await r.gelukt; setItems(null); meld(ok ? 'Back-up teruggezet' : 'Back-up ingelezen, maar nog niet opgeslagen. We proberen het opnieuw.', r.terug); };
  return html`<section className="mt-12 pt-6 border-t border-lijn max-w-3xl"><h2 className="font-bold text-lg">Back-up</h2>
    <p className="text-zacht mt-1 mb-3">Je trajecten en observaties staan enkel in deze browser. Collega’s zien ze niet, en wie de browsergegevens wist, is ze kwijt.${veilig ? ' Een back-up is versleuteld met je wachtwoord van dat moment.' : ' Een back-up zonder wachtwoord kan iedereen lezen die het bestand heeft.'}</p>
    <div className="knoppen flex flex-wrap gap-2">${(dl || !inArtifact) && html`<${DoeKnop} doe=${bewaar} icoon="download">Back-up opslaan</${DoeKnop}>`}
      <label className=${K.tweede + ' cursor-pointer bestand'}>${leest ? html`<span className="draai" aria-hidden="true"></span>` : html`<${Ico} n="upload"/>`}<span>${leest ? 'Bestand wordt gelezen' : 'Back-up terugzetten'}</span><input id="backup-bestand" type="file" accept=".json,application/json" className="sr-only" onChange=${kies}/></label></div>
    <div role="alert" id="backup-fout">${fout && html`<p className="mt-3 rounded-knop bg-foutzacht text-fout px-4 py-3">${fout}</p>`}</div>
    ${dicht && html`<${Venster} titel="Beveiligde back-up" sluit=${() => setDicht(null)}><${WachtwoordForm} velden=${[['nu', 'Wachtwoord van deze back-up']]} knop="Openen" doe=${async ({ nu }) => { const l = await Opslag.leesBackup(dicht, nu); setDicht(null); setItems(l); }}/></${Venster}>`}
    ${items && html`<${Venster} titel="Back-up terugzetten" sluit=${() => setItems(null)}><p className="mb-6">Deze back-up bevat ${meervoud(items.filter(i => !i.verwijderd && i.data.soort !== 'observatie').length, 'traject', 'trajecten')} en ${meervoud(items.filter(i => !i.verwijderd && i.data.soort === 'observatie').length, 'observatie', 'observaties')}. Samenvoegen behoudt wat hier al staat en neemt telkens de laatste wijziging. Vervangen verwijdert wat niet in de back-up zit.</p>${!veilig && Slot.kan() && html`<p className="mb-6 rounded-knop bg-letopzacht text-letop px-4 py-3">Op dit toestel is nog geen wachtwoord ingesteld. Wat je terugzet, staat hier dus leesbaar.</p>`}
      <div className="knoppen flex flex-wrap gap-2"><${DoeKnop} doe=${() => zetTerug(false)} kl=${K.hoofd} icoon="check">Samenvoegen</${DoeKnop}><${DoeKnop} doe=${() => zetTerug(true)} icoon="arrow-right-left">Alles vervangen</${DoeKnop}></div></${Venster}>`}</section>`;
}

/* ---------- App ---------- */
function App({ begin, vergrendel }) {
  const naamUitHash = () => TABS[location.hash.slice(1)] ? location.hash.slice(1) : 'observatie';
  const [tab, setTab] = useState(naamUitHash);
  const [ui, setUi] = useState(() => netjes(begin?.ui));
  const [reflecteer, setReflecteer] = useState(null);
  const [mdo, setMdo] = useState(null);
  const [melding, setMelding] = useState(() => begin?.melding || null), [slotVenster, setSlotVenster] = useState('');
  const [doel, setDoel] = useState(null), [zoek, setZoek] = useState(''), [kennis, setKennis] = useState('kaders');
  const [weergave, setWeergave] = useState('trajecten'), [dossier, setDossierRuw] = useState(null);
  useSyncExternalStore(Opslag.volg, Opslag.foto); const offline = useSyncExternalStore(volgNet, () => !navigator.onLine);
  const status = Opslag.status(), foto = Opslag.foto(), [lijst, waarnemingen] = useMemo(() => [Opslag.lijst(), Opslag.observaties()], [foto]);
  const dossiers = useMemo(() => maakDossiers(lijst, waarnemingen), [lijst, waarnemingen]);
  // een ander niveau kiezen betekent ook: niet meer voor dezelfde naam
  const zet = x => setUi(u => ({ ...u, ...(x.niveau && x.niveau !== u.niveau && !('voorNaam' in x) ? { voorNaam: '' } : {}), ...x }));
  const setDossier = (s, van) => { setDossierRuw(s); if (s && !van) setWeergave('dossiers'); scrollTo(0, 0); };

  useEffect(() => { Opslag.zetUi(ui); window.claude?.hot?.snapshot?.(() => Opslag.beveiligd() ? {} : { ui }); }, [ui]);
  // tweede tik van een dubbele tik telt niet als het scherm intussen veranderd is
  useEffect(() => {
    let vorig = null;
    const f = e => { if (e.detail > 1 && vorig && !vorig.isConnected) { e.preventDefault(); e.stopPropagation(); return; } vorig = e.target; };
    addEventListener('click', f, true); return () => removeEventListener('click', f, true);
  }, []);
  useEffect(() => { const f = () => { setTab(naamUitHash()); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { if (!melding) return; const t = setTimeout(() => setMelding(null), Math.max(melding.terug ? 9000 : 5000, melding.tekst.length * 90)); return () => clearTimeout(t); }, [melding]);
  useEffect(() => { if (status !== 'fout') return; const t = setInterval(() => Opslag.opnieuw(), 5000); return () => clearInterval(t); }, [status]);

  const sluitAf = async () => { if (!await vergrendel(true)) meld('Nog niet alles is opgeslagen. We proberen het opnieuw.'); };
  // een kwartier niets gedaan: vergrendelen
  useEffect(() => {
    if (!Opslag.beveiligd() || Opslag.blijft()) return;
    let laatst = Date.now(); const leeft = () => { laatst = Date.now(); }, kijk = () => Date.now() - laatst > 15 * 60000 && vergrendel(), wat = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    const eerst = e => { if (Date.now() - laatst > 15 * 60000) { e.preventDefault(); e.stopPropagation(); kijk(); } else leeft(); };
    wat.forEach(w => addEventListener(w, eerst, { capture: true, passive: false })); document.addEventListener('visibilitychange', kijk); const t = setInterval(kijk, 15000);
    return () => { wat.forEach(w => removeEventListener(w, eerst, { capture: true })); document.removeEventListener('visibilitychange', kijk); clearInterval(t); };
  }, [Opslag.beveiligd(), Opslag.blijft()]);
  const ga = naam => { setTab(naam); if (location.hash !== '#' + naam) location.hash = naam; scrollTo(0, 0); };
  const meld = (tekst, terug) => setMelding({ tekst, terug, id: Math.random() });
  // pas zeggen dat het bewaard is als het zo is; met een wachtwoord duurt dat even
  const naBewaren = async (rs, tekst, terug) => { const ok = (await Promise.all(rs.map(r => r.gelukt))).every(Boolean); meld(ok || Opslag.status() === 'geen' ? tekst : 'Nog niet opgeslagen. We proberen het opnieuw.', terug); };
  const bewaar = (t, tekst, naTerug) => {
    const r = Opslag.zet(t.id, t);
    if (tekst) naBewaren([r], tekst, () => { r.terug(); naTerug?.(); });
  };
  const verwijder = t => { const r = Opslag.verwijder(t.id); naBewaren([r], `${t.naam} verwijderd`, r.terug); };
  const start = s => {
    const { vervangt, ...rest } = s, id = nieuwId('t');
    const oud = lijst.find(t => t.id === vervangt);
    const a = Opslag.zet(id, { ...rest, id, naam: s.naam.trim(), doel: s.doel.trim(), start: vandaag(), status: 'actief', eerder: oud ? [...(oud.eerder || []), oud.interventie] : [], aanpassingen: [], reflecties: [] });
    const b = oud && Opslag.zet(oud.id, { ...oud, status: 'vervangen' });
    zet({ start: null, voorNaam: '' }); setReflecteer(null); if (!oud) { setDossier(null); setWeergave('trajecten'); } ga('trajecten');
    naBewaren(b ? [a, b] : [a], `${INT[s.interventie].titel} gestart`, () => { a.terug(); b && b.terug(); });
  };
  const naarKader = id => { setZoek(''); setKennis('kaders'); setDoel({ id }); ga('kennisbank'); };
  const naarBron = ids => { setDoel({ bron: ids }); ga('wetenschap'); };
  const naarSituaties = () => { setKennis('situaties'); setDoel(null); ga('kennisbank'); };
  const gebruik = s => { // vertrek van een herkenbare situatie; wat al ingevuld was, kan terug
    const oud = ui, niveau = s.niv.includes(ui.niveau) ? ui.niveau : s.niv[0];
    zet({ niveau, tags: s.tags, tekst: s.zin, uitTekst: [], herkend: {}, sit: s.id, beeld: { ...LEEGBEELD, waar: [s.waar] }, domein: TAG[s.tags[0]].domein, stap: 2 });
    ga('observatie'); meld('Situatie overgenomen. Pas ze aan tot ze klopt.', () => setUi(oud));
  };
  const samen = (acties, tekst) => { // meerdere wijzigingen met één keer ongedaan maken
    const rs = Opslag.samen(() => acties.map(f => f()));
    naBewaren(rs, tekst, () => Opslag.samen(() => rs.slice().reverse().forEach(r => r.terug())));
  };
  const noteer = o => zet({ obs: { naam: '', niveau: 'kind', type: ui.type, bt: btVan(ui), rol: ui.rol, datum: vandaag(), situatie: '', tags: [], vaak: {}, notitie: '', domein: ui.domein, ...o } });
  const bewaarObs = ({ vast, uitWizard, domein, ...o }) => {
    const id = o.id || nieuwId('o'), data = { ...o, id, soort: 'observatie', naam: o.naam.trim(), notitie: o.notitie.trim(), vaak: Object.fromEntries(Object.entries(o.vaak).filter(([t]) => o.tags.includes(t))) };
    zet({ obs: null, ...(uitWizard ? behoud(ui) : {}) });
    setReflecteer(null); setDossier(sleutelVan(data)); ga('trajecten');
    samen([() => Opslag.zet(id, data)], o.id ? 'Observatie aangepast' : 'Observatie toegevoegd');
  };
  const verwijderObs = o => samen([() => Opslag.verwijder(o.id)], 'Observatie verwijderd');
  const verwijderDossier = d => { samen([...d.trajecten, ...d.observaties].map(x => () => Opslag.verwijder(x.id)), `Alles van ${d.naam} verwijderd`); setDossier(null); };
  const hernoem = (d, naam) => { samen([...d.trajecten, ...d.observaties].map(x => () => Opslag.zet(x.id, { ...x, naam })), 'Naam aangepast'); setDossier(sleutelVan({ niveau: d.niveau, naam })); };
  const zoekAanpak = d => {
    const tags = tagsVoorAdvies(d), obs = [...d.observaties].sort((a, b) => b.datum.localeCompare(a.datum))[0];
    zet({ ...LEEG, formulieren: ui.formulieren, niveau: d.niveau, type: d.type, bt: d.bt, ass: d.ass, lj: d.lj, lft: String(d.lft).replace('.', ','), ontw: String(d.ontw).replace('.', ','), rol: ui.rol, tags, tekst: obs?.notitie || '', voorNaam: d.naam, domein: tags.length ? TAG[tags[0]].domein : LEEG.domein, stap: tags.length ? 3 : 2,
      sit: d.sit, beeld: { ...schoonBeeld(d.beeld, d.niveau), ...(obs?.situatie ? { waar: [obs.situatie] } : {}) } });
    ga('observatie');
  };
  const klasAanpak = (tags, { type, bt, lj, ass }) => {
    zet({ ...LEEG, formulieren: ui.formulieren, niveau: 'klas', type, bt, lj, ass, rol: ui.rol, tags, domein: TAG[tags[0]].domein, stap: 3 }); ga('observatie');
  };
  const exporteerDossier = async d => {
    try { await navigator.clipboard.writeText(dossierTekst(d)); meld('MDO-samenvatting gekopieerd. Plak ze in het leerlingvolgsysteem.'); }
    catch { setMdo({ dossier: d.sleutel }); meld('Kopiëren is hier geblokkeerd. Selecteer de tekst in dit overzicht. ' + SELECTEER); }
  };
  const aanDeBeurt = lijst.filter(t => t.status === 'actief' && dagenTot(t.reflectie) <= 0).length;
  const exporteer = async t => {
    try { await navigator.clipboard.writeText(mdoTekst([t])); meld('MDO-samenvatting gekopieerd. Plak ze in het leerlingvolgsysteem.'); }
    catch { setMdo([t.id]); meld('Kopiëren is hier geblokkeerd. Selecteer de tekst in dit overzicht. ' + SELECTEER); }
  };
  const mdoDossier = mdo?.dossier && dossiers.find(d => d.sleutel === mdo.dossier), mdoLijst = Array.isArray(mdo) ? lijst.filter(t => mdo.includes(t.id)) : [];
  const bladen = mdoDossier ? [{ id: mdoDossier.sleutel, naam: mdoDossier.naam, velden: dossierVelden(mdoDossier) }] : mdoLijst.map(t => ({ id: t.id, naam: t.naam, velden: mdoVelden(t) }));

  return html`<div className="min-h-full">
    <header className="balk sticky top-0 z-10 bg-grond border-b border-lijn"><div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center gap-x-8 sm:min-h-[4.5rem]">
      <div className="flex items-center gap-3 h-14"><${Merk}/><span className="kop leading-tight"><span className="text-lg sm:text-xl">ZorgKompas</span> <span className="block text-sm font-normal">Lager Onderwijs</span></span></div>
      ${Opslag.beveiligd() && html`<button type="button" className="ml-auto md:order-last md:-ml-4 min-h-11 px-3 rounded-tag inline-flex items-center gap-2 hover:bg-hoofdzacht" onClick=${sluitAf}><${Ico} n="lock" m=${18}/><span className="max-[400px]:sr-only">Vergrendel</span></button>`}<nav aria-label="Hoofdnavigatie" className="w-full md:w-auto md:ml-auto"><ul className="flex justify-between md:justify-start gap-1 pb-2 md:pb-0">${Object.entries(TABS).map(([id, [lang, kort]]) => html`<li key=${id} className="flex-auto md:flex-none">
        <a href=${'#' + id} aria-label=${(id === 'wetenschap' ? 'Bronnen: over de wetenschappelijke basis' : lang) + (id === 'trajecten' && aanDeBeurt > 0 ? ', ' + meervoud(aanDeBeurt, 'reflectie', 'reflecties') + ' aan de beurt' : '')} aria-current=${tab === id ? 'page' : undefined} onClick=${e => { e.preventDefault(); if (id === 'trajecten') { setReflecteer(null); setDossier(null); } setDoel(null); ga(id); }}
          className=${'flex items-center justify-center gap-2 min-h-11 px-1 min-[380px]:px-2 xl:px-3 max-[379px]:text-sm rounded-tag text-center leading-tight ' + (tab === id ? 'bg-hoofdzacht text-hoofd font-bold' : 'text-zacht hover:bg-hoofdzacht')}>
          <${Ico} n=${TABICOON[id]} m=${18} c="hidden sm:block"/><span className=${id === 'wetenschap' ? 'hidden xl:inline' : 'hidden lg:inline'}>${lang}</span><span className=${id === 'wetenschap' ? 'xl:hidden' : 'lg:hidden'}>${kort}</span>${id === 'trajecten' && aanDeBeurt > 0 && html`<span className="rounded-full bg-letopvol text-black text-sm font-bold min-w-6 h-6 px-1.5 grid place-items-center" aria-label=${meervoud(aanDeBeurt, 'reflectie', 'reflecties') + ' aan de beurt'}>${aanDeBeurt}</span>`}</a></li>`)}</ul></nav></div><${NieuweVersie}/></header>
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10">
      ${offline && html`<p role="status" className="mb-6 rounded-knop bg-hoofdzacht px-4 py-3">Je bent offline. ZorgKompas werkt gewoon verder, enkel links naar andere websites openen niet.</p>`}
      ${status === 'geen' && html`<p role="alert" className="mb-6 rounded-knop bg-letopzacht text-letop font-bold px-4 py-3">Deze browser laat niet toe om gegevens te bewaren. Wat je invult, verdwijnt als je de pagina sluit.</p>`}
      ${status === 'fout' && html`<div role="alert" className="mb-6 rounded-knop bg-foutzacht text-fout px-4 py-3 flex flex-wrap items-center gap-3"><strong>Je laatste wijziging is nog niet opgeslagen. Laat deze pagina open of maak een back-up.</strong><${DoeKnop} icoon="refresh-cw" doe=${async () => meld(await Opslag.opnieuw() ? 'Alles is opgeslagen' : 'Het lukt nog niet. Maak plaats vrij op je toestel of sla een back-up op.')}>Opnieuw proberen</${DoeKnop}></div>`}
      ${Opslag.onleesbaar() > 0 && html`<p role="alert" className="mb-6 rounded-knop bg-letopzacht text-letop px-4 py-3">${meervoud(Opslag.onleesbaar(), 'traject kan', 'trajecten kunnen')} niet gelezen worden. Er is niets overschreven. Zet een back-up terug als je er een hebt.</p>`}
      ${tab === 'trajecten' && status !== 'geen' && Slot.kan() && !Opslag.beveiligd() && [lijst, waarnemingen].some(l => l.some(x => !x.voorbeeld)) && html`<div className="mb-6 rounded-knop bg-letopzacht text-letop px-4 py-3 flex flex-wrap items-center gap-3"><strong className="flex-1 basis-60">Je notities zijn nog niet beveiligd met een wachtwoord.</strong><button type="button" className=${K.tweede} onClick=${() => setSlotVenster('nieuw')}><${Ico} n="lock" m=${18}/>Wachtwoord instellen</button></div>`}
      ${tab === 'observatie' && html`<${Observatie} ...${{ ui, zet, naarKader, naarBron, naarSituaties, noteer }}/>`}
      ${tab === 'trajecten' && html`<${Trajecten} ...${{ lijst, dossiers, ui, zet, reflecteer, setReflecteer, bewaar, verwijder, naarKader, naarBron, exporteer, weergave, setWeergave, dossier, setDossier, noteer, verwijderObs, verwijderDossier, hernoem, zoekAanpak, klasAanpak, exporteerDossier }} toonDossier=${d => setMdo({ dossier: d.sleutel })} toonMdo=${setMdo} backup=${html`<div><${Beveiliging} open=${setSlotVenster} meld=${meld}/><${Backup} meld=${meld}/></div>`} naarNieuw=${() => { zet({ ...LEEG, formulieren: ui.formulieren }); ga('observatie'); }}/>`}
      ${tab === 'kennisbank' && html`<${Kennisbank} ...${{ doel, zoek, setZoek, kennis, setKennis, naarBron, naarKader, gebruik }}/>`}
      ${tab === 'wetenschap' && html`<${Wetenschap} doel=${doel}/>`}
    </main>
    <footer className="mx-auto max-w-6xl px-4 sm:px-6 pb-28 text-sm text-zacht"><${Installeren}/><${OfflineKlaar}/><${SpraakUit}/><p className="border-t border-lijn pt-4 max-w-[80ch]">De voorstellen komen uit een vaste, ingebouwde kennisbank. Ze ondersteunen je overleg en vervangen geen diagnostiek of advies van het CLB.</p></footer>
    ${ui.start && html`<${StartVenster} s=${ui.start} zet=${zet} klaar=${start} dossiers=${dossiers}/>`}
    ${ui.obs && html`<${ObsVenster} o=${ui.obs} zet=${zet} klaar=${bewaarObs} dossiers=${dossiers}/>`}
    <datalist id="namen">${dossiers.filter(d => d.niveau === (ui.start || ui.obs || ui).niveau).map(d => html`<option key=${d.sleutel} value=${d.naam}/>`)}</datalist>
    ${bladen.length > 0 && html`<${Mdo} bladen=${bladen} tekst=${mdoDossier ? dossierTekst(mdoDossier) : mdoTekst(mdoLijst)} sluit=${() => setMdo(null)} meld=${meld}/>`}
    ${slotVenster && html`<${SlotVenster} soort=${slotVenster} sluit=${() => setSlotVenster('')} meld=${meld}/>`}
    <${Melding} melding=${melding} sluit=${() => setMelding(null)}/>
  </div>`;
}

/* Als de app vastloopt: rustig zeggen wat er is, en altijd een weg naar de notities */
function Noodscherm() {
  const [fout, setFout] = useState(''), [inArtifact, dl] = useDownloads();
  const bewaar = async () => { setFout(''); try { await geefBestand(backupNaam(), await Opslag.backup(), dl); } catch { setFout('De back-up opslaan lukt nu niet. Herlaad de app en probeer het daarna opnieuw.'); } };
  return html`<main className="mx-auto max-w-xl px-4 py-10"><div role="alert"><${Leeg} icoon="triangle-alert" titel="Er ging iets mis" knop=${html`<button type="button" className=${K.hoofd} onClick=${() => location.reload()}><${Ico} n="refresh-cw"/>Herlaad de app</button>${(dl || !inArtifact) && html`<${DoeKnop} doe=${bewaar} icoon="download">Back-up opslaan</${DoeKnop}>`}`}>
    <p>Het ligt niet aan jou. Wat je bewaarde, is niet gewist.</p></${Leeg}>${fout && html`<p className="mt-3 rounded-knop bg-foutzacht text-fout px-4 py-3">${fout}</p>`}</div>
    <details className="mt-6"><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">Blijft dit terugkomen?</summary><p className="mb-3">Maak dan het invulformulier leeg. Je trajecten en observaties blijven staan.</p><button type="button" className=${K.tweede} onClick=${() => { Opslag.zetUi(LEEG); setTimeout(() => location.reload(), 300); }}><${Ico} n="rotate-ccw"/>Begin met een leeg formulier</button></details></main>`;
}
class Vangnet extends React.Component {
  constructor(p) { super(p); this.state = { stuk: false }; }
  static getDerivedStateFromError() { return { stuk: true }; }
  render() { return this.state.stuk ? html`<${Noodscherm}/>` : this.props.children; }
}
const volgNet = f => { addEventListener('online', f); addEventListener('offline', f); return () => { removeEventListener('online', f); removeEventListener('offline', f); }; };

/* Popover, zodat de melding ook boven een open venster zichtbaar is */
function Melding({ melding, sluit }) {
  const ref = useRef();
  useLayoutEffect(() => { const e = ref.current; try { e.hidePopover(); } catch {} if (melding) try { e.showPopover(); } catch {} }, [melding]);
  return html`<div ref=${ref} popover="manual" role="status" className="melding rounded-knop bg-inkt text-kaart shadow-venster px-4 py-2">
    ${melding && html`<div className="flex flex-wrap items-center gap-x-3 min-h-11"><span className="flex-auto max-w-full break-words">${melding.tekst}</span>
      ${melding.terug && html`<button type="button" className="min-h-11 px-2 font-bold underline underline-offset-4 shrink-0" onClick=${() => { melding.terug(); sluit(); }}><span className="inline-flex items-center gap-2"><${Ico} n="undo-2" m=${18}/>Ongedaan maken</span></button>`}</div>`}</div>`;
}

