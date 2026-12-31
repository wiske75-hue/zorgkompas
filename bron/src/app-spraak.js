/* ---------- Inspreken met de spraakherkenning van de browser ----------
   Kan het toestel zelf Nederlands herkennen, dan blijft het geluid daar. Anders gaat het via de maker van de browser,
   en dat gebeurt nooit zonder dat iemand er één keer ja op zei. */
const Spraak = (() => {
  const Herkenner = window.SpeechRecognition || window.webkitSpeechRecognition, PLEK = 'zorgkompas:spraak', LOS = /Android/i.test(navigator.userAgent); // Android herhaalt woorden als hij doorlopend luistert
  let nu = null, eens = false;
  const mag = () => { try { return eens || localStorage.getItem(PLEK) === '1'; } catch { return eens; } };
  const zetMag = aan => { eens = aan; try { aan ? localStorage.setItem(PLEK, '1') : localStorage.removeItem(PLEK); } catch {} dispatchEvent(new Event('zk-spraak')); };
  const TALEN = ['nl-BE', 'nl-NL'], keuze = taal => ({ langs: [taal], processLocally: true, quality: 'dictation' });
  /* { taal, stand } waarbij stand 'available' of 'downloadable' is, of null als het toestel het niet zelf kan */
  async function opToestel() {
    if (!Herkenner?.available) return null; let laden = null;
    for (const taal of TALEN) try { const stand = await Herkenner.available(keuze(taal)); if (stand === 'available') return { taal, stand }; if (stand === 'downloadable') laden ||= { taal, stand }; } catch {}
    return laden;
  }
  const FOUT = { 'not-allowed': 'De microfoon mag niet gebruikt worden. Sta ze toe in de instellingen van je browser voor deze site.', 'audio-capture': 'We vinden geen microfoon op dit toestel.', network: 'Inspreken heeft internet nodig op dit toestel. Typen kan altijd.', 'language-not-supported': 'Deze browser herkent geen Nederlands. Gebruik de microfoon op je toetsenbord.' };
  FOUT['service-not-allowed'] = 'Inspreken werkt hier niet. Gebruik de microfoon op je toetsenbord.' + (IOS ? ' Zie je die niet? Zet Dicteren aan bij Instellingen, Algemeen, Toetsenbord.' : '');
  /* zegt(tekst) = een afgewerkt stuk, tussen(tekst) = wat nu gezegd wordt, klaar(fout) = gestopt */
  function start({ lokaal, taal, zegt, tussen, klaar }) {
    nu?.stop(); let wil = true, stil = 0, gemeld = false, fout = '', h = null;
    const einde = f => { if (gemeld) return; gemeld = true; wil = false; if (nu === ik) nu = null; document.removeEventListener('visibilitychange', weg); klaar(f || ''); };
    const weg = () => { if (document.hidden) ik.stop(); };
    const maak = () => {
      h = new Herkenner(); h.lang = taal || 'nl-BE'; h.continuous = !LOS; h.interimResults = true; if (lokaal) h.processLocally = true;
      let gehoord = false, rest = ''; const klaarTot = new Set();
      h.onresult = e => { let voorlopig = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i], t = r[0].transcript.trim(); if (!r.isFinal) voorlopig += ' ' + t; else if (t && !klaarTot.has(i)) { klaarTot.add(i); gehoord = true; zegt(t); } } rest = voorlopig.trim(); tussen(rest); };
      h.onerror = e => { if (e.error !== 'no-speech' && e.error !== 'aborted') { fout = FOUT[e.error] || 'Inspreken lukte niet. Probeer opnieuw of typ je tekst.'; wil = false; } };
      h.onend = () => { if (rest && !gemeld) { gehoord = true; zegt(rest); } rest = ''; tussen(''); // Safari rondt het laatste stuk niet altijd af
        stil = gehoord ? 0 : stil + 1; if (!wil || stil > 1) return einde(fout); try { maak(); } catch { einde('Inspreken lukte niet. Probeer opnieuw of typ je tekst.'); } };
      h.start();
    };
    // stop: het laatste stuk komt nog binnen; geeft de browser geen teken, dan ronden we zelf af. weg: meteen niets meer.
    const ik = nu = { stop: () => { wil = false; try { h.stop(); } catch {} setTimeout(() => einde(fout), 2500); }, weg: () => { gemeld = true; wil = false; if (nu === ik) nu = null; document.removeEventListener('visibilitychange', weg); if (h) { h.onresult = null; try { h.abort(); } catch {} } } };
    document.addEventListener('visibilitychange', weg);
    try { maak(); } catch { einde('Inspreken lukte niet. Probeer opnieuw of typ je tekst.'); }
    return ik;
  }
  return { kan: () => !!Herkenner, mag, zetMag, opToestel, start, laad: async taal => { try { return await Herkenner.install(keuze(taal)); } catch { return false; } } };
})();

/* Knop bij een tekstveld. waarde/zet = het veld, max = langste tekst, na(tekst) = na het inspreken */
function Inspreken({ veld, waarde, zet, max, na, hulp }) {
  const [stand, setStand] = useState(''), [tussen, setTussen] = useState(''), [fout, setFout] = useState(''), [laden, setLaden] = useState(null), sessie = useRef(null), nu = useRef(waarde), doe = useRef({}), begonnen = useRef(false);
  nu.current = waarde; doe.current = { zet, na };
  useEffect(() => () => sessie.current?.weg(), []);
  if (!Spraak.kan()) return hulp ? html`<p className="text-sm text-zacht mt-2">Liever inspreken? Gebruik de microfoon op je toetsenbord.</p>` : null;
  const luister = (lokaal, taal) => {
    setFout(''); setStand('luistert'); begonnen.current = false;
    sessie.current = Spraak.start({ lokaal, taal, tussen: setTussen,
      zegt: t => { const voor = nu.current.trimEnd(), los = !voor || /[.!?]$/.test(voor), tekst = (voor + (voor ? ' ' : '') + (los ? t[0].toUpperCase() + t.slice(1) : t)).slice(0, max); nu.current = tekst; begonnen.current = true; doe.current.zet(tekst); },
      klaar: f => { sessie.current = null; setTussen(''); setStand(''); setFout(f || (begonnen.current ? '' : 'We hoorden niets. Probeer opnieuw, dicht bij de microfoon.')); if (begonnen.current) doe.current.na?.(nu.current); } });
  };
  const tik = async () => {
    if (stand === 'luistert') { setStand('stopt'); return sessie.current?.stop(); }
    if (stand) return; setStand('kijkt'); setFout('');
    const t = await Spraak.opToestel();
    if (t?.stand === 'available') return luister(true, t.taal);
    if (Spraak.mag()) return luister(false); setLaden(t); setStand('vraag');
  };
  const haal = async () => { setStand('laadt'); if (await Spraak.laad(laden.taal)) luister(true, laden.taal); else { setLaden(null); setStand('vraag'); setFout('Het downloaden lukte niet.'); } };
  const aan = stand === 'luistert', K2 = stand === 'kijkt' || stand === 'stopt' || stand === 'laadt';
  return html`<div className="mt-2">
    ${stand !== 'vraag' && html`<button type="button" aria-pressed=${aan} aria-describedby=${veld + '-spraak'} disabled=${K2} onClick=${tik} className=${aan ? 'min-h-11 px-4 py-2 rounded-knop bg-hoofdzacht border border-hoofd font-bold inline-flex items-center gap-2' : K.stil + ' -ml-2'}>${K2 ? html`<span className="draai" aria-hidden="true"></span>` : html`<${Ico} n=${aan ? 'check' : 'mic'} m=${18}/>`}${aan ? 'Klaar met inspreken' : stand === 'laadt' ? 'Nederlands wordt gedownload' : stand === 'stopt' ? 'Even afronden' : 'Inspreken'}</button>`}
    ${stand === 'vraag' && html`<div className="rounded-knop bg-letopzacht text-letop px-4 py-3" role="group" aria-label="Inspreken toestaan"><p className="font-bold">Je stem gaat via je browser</p><p className="mt-1">Je browser stuurt wat je zegt meestal naar zijn maker, zoals Google of Apple, om er tekst van te maken. ZorgKompas bewaart geen geluid. Noem geen namen of andere gegevens waaraan iemand het kind herkent.</p>
      <div className="knoppen flex flex-wrap gap-2 mt-3">${laden && html`<button type="button" className=${K.tweede} onClick=${haal}><${Ico} n="download" m=${18}/>Op dit toestel houden</button>`}<button type="button" className=${K.tweede} onClick=${() => { Spraak.zetMag(true); luister(false); }}>Akkoord, inspreken</button><button type="button" className=${K.stil} onClick=${() => setStand('')}>Niet nu</button></div></div>`}
    <div id=${veld + '-spraak'} role="status" className="text-sm">${aan && html`<p className="mt-2 text-zacht">Spreek maar, we luisteren. Noem geen volledige namen.</p>`}${fout && html`<p className="mt-2 text-fout font-bold">${fout}</p>`}</div>
    ${tussen && html`<p className="mt-1 text-zacht break-words" aria-hidden="true">… ${tussen}</p>`}</div>`;
}
/* Na het inspreken, of met de knop: velden invullen en tonen wat er veranderde. bereken(tekst) geeft { zet, namen }, oud = de velden nu */
function VulAan({ tekst, oud, zet, bereken, vanzelf }) {
  const [gedaan, setGedaan] = useState(null), voorstel = useMemo(() => tekst.trim() ? bereken(tekst) : { namen: [] }, [tekst, oud]);
  const vul = t => { const v = bereken(t); if (!v.namen.length) return setGedaan({ namen: [] }); const terug = Object.fromEntries(Object.keys(v.zet).map(k => [k, oud[k] ?? ''])); zet(v.zet); setGedaan({ namen: v.namen, terug, na: v.zet }); };
  vanzelf.current = vul;
  const zelfde = gedaan?.na && Object.keys(gedaan.na).every(k => JSON.stringify(oud[k]) === JSON.stringify(gedaan.na[k])); // intussen zelf iets veranderd: niet meer terugdraaien
  return html`<div role="status">${gedaan && (gedaan.namen.length ? html`<div className="mt-4 rounded-knop bg-hoofdzacht px-4 py-3"><p className="font-bold">Ingevuld uit je tekst</p><ul className="list-disc pl-5 mt-1 marker:text-hoofd">${gedaan.namen.map(n => html`<li key=${n}>${n}</li>`)}</ul><p className="mt-1 text-sm">Kijk na of het klopt.</p>${zelfde && html`<button type="button" className=${K.stil + ' -ml-2'} onClick=${() => { zet(gedaan.terug); setGedaan(null); }}><${Ico} n="undo-2" m=${18}/>Ongedaan maken</button>`}</div>` : html`<p className="mt-4 text-sm text-zacht">We herkennen in je tekst niets nieuws om in te vullen. Kies zelf wat past.</p>`)}</div>
    ${voorstel.namen.length > 0 && html`<button type="button" className=${K.tweede + ' mt-3'} onClick=${() => vul(tekst)}><${Ico} n="sparkles" m=${18}/>Vul in uit mijn tekst (${voorstel.namen.length})</button>`}`;
}
function SpraakUit() {
  const [, teken] = useState(0); useEffect(() => { const f = () => teken(n => n + 1); addEventListener('zk-spraak', f); return () => removeEventListener('zk-spraak', f); }, []);
  return Spraak.kan() && Spraak.mag() ? html`<p className="mb-3 max-w-[80ch]">Inspreken via je browser staat aan. <button type="button" className="min-h-11 text-hoofd font-bold underline underline-offset-4" onClick=${() => Spraak.zetMag(false)}>Toestemming intrekken</button></p>` : null;
}
