/* ---------- Schermen voor het wachtwoord ---------- */
/* velden: [id, naam, hulp?]. 'nieuw' en 'nog' horen samen. doe(waarden) mag een fout gooien met code 'wachtwoord'. */
const BLIJFUITLEG = 'Enkel op je eigen toestel, met een code of vingerafdruk op het scherm. Wie dit toestel kan openen, kan dan je notities lezen.';
const Blijf = ({ aan, zet }) => html`<div><label className="min-h-11 flex items-center gap-3"><input type="checkbox" id="blijf" aria-describedby="blijf-uitleg" className="w-5 h-5 shrink-0 accent-[var(--hoofd)]" checked=${aan} onChange=${e => zet(e.target.checked)}/>Ingelogd blijven op dit toestel</label><p id="blijf-uitleg" className="text-sm text-zacht">${BLIJFUITLEG}</p></div>`;
function WachtwoordForm({ velden, knop, icoon = 'lock', doe, extra, metBlijf, children }) {
  const [blijf, setBlijf] = useState(Opslag.wilBlijven);
  const [w, setW] = useState({}), [zie, setZie] = useState(false), [fout, setFout] = useState(null), [bezig, setBezig] = useState(false), ref = useRef(), slot = useRef(false);
  useEffect(() => { ref.current.querySelector('input:not([hidden])').focus(); }, []); // na het openen van het venster
  const naar = (id, tekst) => { setFout({ id, tekst }); requestAnimationFrame(() => ref.current?.querySelector('#ww-' + id)?.focus()); };
  const klaar = async e => {
    e.preventDefault(); if (slot.current) return;
    for (const [id] of velden) { if (!w[id]) return naar(id, 'Vul dit wachtwoord in.'); const z = id === 'nieuw' && zwak(w.nieuw); if (z) return naar(id, z); }
    if (w.nieuw !== undefined) { if (w.nieuw !== w.nog) return naar('nog', 'De twee wachtwoorden zijn niet gelijk.'); }
    slot.current = true; setBezig(true); setFout(null);
    try { await doe(w, blijf); } catch (f) { f.code === 'wachtwoord' ? naar('nu', 'Dit wachtwoord klopt niet.') : naar(velden[0][0], f.code === 'kapot' ? 'De beveiliging is beschadigd. Er is niets overschreven. Zet een back-up terug als je er een hebt.' : 'Dit lukte niet. Er is niets gewijzigd. Probeer opnieuw.'); }
    slot.current = false; setBezig(false);
  };
  return html`<form ref=${ref} onSubmit=${klaar} className="space-y-4"><input type="text" name="gebruiker" autoComplete="username" value="ZorgKompas" readOnly hidden/>
    ${children}${velden.map(([id, naam, hulp]) => html`<div key=${id}><label className=${K.label} htmlFor=${'ww-' + id}>${naam}</label>${hulp && html`<p id=${'wh-' + id} className="text-sm text-zacht mb-1">${hulp}</p>`}
      <input id=${'ww-' + id} type=${zie ? 'text' : 'password'} className=${K.veld} value=${w[id] || ''} autoComplete=${id === 'nu' ? 'current-password' : 'new-password'} autoCapitalize="none" spellCheck="false" aria-invalid=${fout?.id === id} aria-describedby=${fout?.id === id ? 'ww-fout' : hulp ? 'wh-' + id : undefined} onChange=${e => setW({ ...w, [id]: e.target.value })}/></div>`)}
    <button type="button" className=${K.stil + ' -ml-2'} aria-pressed=${zie} onClick=${() => setZie(!zie)}><${Ico} n=${zie ? 'eye-off' : 'eye'} m=${18}/>${zie ? 'Verberg wachtwoord' : 'Toon wachtwoord'}</button>${metBlijf && html`<${Blijf} aan=${blijf} zet=${setBlijf}/>`}
    <div role="alert" id="ww-fout">${fout && html`<p className="rounded-knop bg-foutzacht text-fout font-bold px-4 py-3">${fout.tekst}</p>`}</div>${extra}
    <button className=${K.hoofd} aria-disabled=${bezig}>${bezig ? html`<span className="draai" aria-hidden="true"></span>` : html`<${Ico} n=${icoon}/>`}${bezig ? 'Even geduld' : knop}</button></form>`;
}

const NIEUWVELD = [['nieuw', 'Nieuw wachtwoord', 'Minstens 10 tekens. Drie of vier losse woorden zijn sterk en goed te onthouden.'], ['nog', 'Herhaal het wachtwoord']];
function SlotVenster({ soort, sluit, meld }) {
  const klaar = tekst => { sluit(); meld(tekst); };
  if (soort === 'nieuw') return html`<${Venster} titel="Wachtwoord instellen" sluit=${sluit}><${WachtwoordForm} velden=${NIEUWVELD} knop="Wachtwoord instellen" metBlijf doe=${async (w, blijf) => { await Opslag.beveilig(w.nieuw); const ok = await Opslag.zetBlijf(blijf); klaar('Wachtwoord ingesteld. Je notities zijn nu versleuteld.' + (ok ? '' : ' Ingelogd blijven lukt in deze browser niet.')); }}
    extra=${html`<p className="rounded-knop bg-letopzacht text-letop px-4 py-3"><strong>Schrijf het op een veilige plek op.</strong> Niemand kan het herstellen. Vergeet je het, dan ben je je notities kwijt.</p>`}/></${Venster}>`;
  if (soort === 'wijzig') return html`<${Venster} titel="Wachtwoord wijzigen" sluit=${sluit}><${WachtwoordForm} velden=${[['nu', 'Huidig wachtwoord'], ...NIEUWVELD]} knop="Wachtwoord wijzigen" doe=${async w => { await Opslag.wijzig(w.nu, w.nieuw); klaar('Wachtwoord gewijzigd'); }}
    extra=${html`<p className="text-zacht">Oude back-ups houden hun oude wachtwoord.</p>`}/></${Venster}>`;
  return html`<${Venster} titel="Wachtwoord weghalen" sluit=${sluit}><${WachtwoordForm} velden=${[['nu', 'Huidig wachtwoord']]} knop="Wachtwoord weghalen" doe=${async w => { await Opslag.haalWeg(w.nu); klaar('Wachtwoord weggehaald. Je notities zijn weer leesbaar op dit toestel.'); }}>
    <p>Je notities blijven staan, maar iedereen die deze browser kan gebruiken, kan ze dan lezen.</p></${WachtwoordForm}></${Venster}>`;
}

function Beveiliging({ open, meld }) {
  const aan = Opslag.beveiligd(), blijft = Opslag.blijft();
  const kies = async nu => { const ok = await Opslag.zetBlijf(nu); meld(!ok ? 'Ingelogd blijven lukt in deze browser niet.' : nu ? 'Je blijft ingelogd op dit toestel' : 'Je wachtwoord is weer nodig bij het openen'); };
  return html`<section className="mt-12 pt-6 border-t border-lijn max-w-3xl"><h2 className="font-bold text-lg">Beveiliging</h2>
    <p className="text-zacht mt-1 mb-3">${!Slot.kan() ? 'Deze browser kan geen notities versleutelen. Schrijf hier niets over echte leerlingen.' : aan ? 'Je notities zijn versleuteld op dit toestel. ' + (blijft ? 'Je blijft ingelogd tot je op het slotje bovenaan tikt.' : 'Als je de app sluit of een kwartier niets doet, heb je je wachtwoord weer nodig.') + ' Back-ups van vóór het wachtwoord zijn niet versleuteld: wis die.' : 'Je notities staan leesbaar op dit toestel. Met een wachtwoord worden ze versleuteld, ook in je back-ups.'}</p>
    ${aan && html`<div className="mb-4"><${Blijf} aan=${blijft} zet=${kies}/></div>`}
    ${Slot.kan() && Opslag.status() !== 'geen' && html`<div className="flex flex-wrap gap-2">${aan ? html`<button type="button" className=${K.tweede} onClick=${() => open('wijzig')}><${Ico} n="pencil-line"/>Wachtwoord wijzigen</button><button type="button" className=${K.stil} onClick=${() => open('weg')}>Wachtwoord weghalen</button>`
      : html`<button type="button" className=${K.tweede} onClick=${() => open('nieuw')}><${Ico} n="lock"/>Wachtwoord instellen</button>`}</div>`}</section>`;
}

function Slotscherm({ open, wis }) {
  const [zeker, setZeker] = useState(false);
  return html`<div className="min-h-full"><header className="border-b border-lijn"><div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center gap-3 min-h-[4.5rem]"><${Merk}/><span className="kop leading-tight"><span className="text-lg sm:text-xl">ZorgKompas</span> <span className="block text-sm font-normal">Lager Onderwijs</span></span></div><${NieuweVersie}/></header>
    <main className="mx-auto max-w-xl px-4 sm:px-6 py-8 sm:py-12"><div className=${K.kaart + ' p-4 sm:p-6'}><h1 className=${K.h1}>ZorgKompas is vergrendeld</h1><p className="mt-2 mb-6">Geef je wachtwoord om verder te werken.</p>
      <${WachtwoordForm} velden=${[['nu', 'Wachtwoord']]} knop="Ontgrendelen" metBlijf doe=${({ nu }, blijf) => open(nu, blijf)}/></div>
      <details className="mt-6"><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">Wachtwoord vergeten?</summary>
        <p>Niemand kan je wachtwoord herstellen, ook de maker van de app niet. Je kan enkel opnieuw beginnen. Heb je een back-up waarvan je het wachtwoord kent, dan zet je die daarna terug.</p>
        <label className="mt-3 min-h-11 flex items-center gap-3"><input type="checkbox" className="w-5 h-5 shrink-0 accent-[var(--hoofd)]" checked=${zeker} onChange=${e => setZeker(e.target.checked)}/>Ik begrijp dat mijn notities op dit toestel verdwijnen.</label>
        ${zeker && html`<button type="button" className=${K.tweede + ' mt-2'} onClick=${wis}><${Ico} n="trash-2"/>Wis alles en begin opnieuw</button>`}</details></main></div>`;
}
