/* ---------- Beeldvorming, uitgewerkte situaties en links ---------- */
const chip = aan => 'min-h-11 px-4 py-2 rounded-tag border text-left inline-flex items-center gap-2 ' + (aan ? 'bg-hoofd border-hoofd text-ophoofd font-bold' : 'border-rand bg-kaart hover:bg-hoofdzacht');
/* Eén vakje met keuzes. waarde is een lijst (meer dan één) of een id (hooguit één). */
function Vakje({ id, legende, hulp, kern, opties, waarde, kies, stel = [], children }) {
  const meer = Array.isArray(waarde), aan = k => meer ? waarde.includes(k) : waarde === k;
  return html`<div role="group" aria-labelledby=${'v-' + id} id=${'vak-' + id}><h3 id=${'v-' + id} className="font-bold">${legende}${kern && html` <span className="font-normal text-sm text-hoofd">Belangrijk</span>`}</h3>
    ${hulp && html`<p className="text-sm text-zacht">${hulp}</p>`}
    <div className="flex flex-wrap gap-2 mt-2">${opties.map(([k, naam]) => html`<button type="button" key=${k} aria-pressed=${aan(k)} onClick=${() => kies(meer ? wissel(waarde, k) : aan(k) ? '' : k)}
      className=${chip(aan(k)) + (!aan(k) && stel.includes(k) ? ' !border-dashed !border-hoofd text-hoofd' : '')}>${aan(k) && html`<${Ico} n="check" m=${18}/>`}${naam}</button>`)}</div>
    ${stel.some(k => !aan(k)) && html`<p className="text-sm text-hoofd mt-2">Stippellijn: past bij wat je al invulde. Tik aan als het klopt.</p>`}${children}</div>`;
}
const Vrij = ({ id, naam, hulp, waarde, zet, voorbeeld, max = 300 }) => html`<div><label className=${K.label} htmlFor=${id}>${naam}</label>${hulp && html`<p className="text-sm text-zacht mb-1">${hulp}</p>`}<textarea id=${id} rows="2" maxLength=${max} className=${K.veld} value=${waarde} onChange=${e => zet(e.target.value)} placeholder=${voorbeeld}/><${Inspreken} veld=${id} waarde=${waarde} zet=${zet} max=${max}/></div>`;

function StapBeeld({ ui, zet, tags }) {
  const b = schoonBeeld(ui.beeld, ui.niveau), n = ui.niveau, stand = beeldStand(b), [vraag, setVraag] = useState(false), melding = useRef();
  const w = x => { setVraag(false); zet({ beeld: { ...b, ...x } }); };
  const wie = { kind: 'het kind', klas: 'de kinderen', school: 'het team' }[n], B = betekenissen(n), school = n === 'school';
  const sit = vindSituaties(n, tags, ui.tekst, { ...ui, ...doelgroepVelden(ui) }, b.waar)[0], naam0 = o => Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v.zeg || v]);
  const verder = e => { e.preventDefault(); if (stand.mist.length && !vraag) { setVraag(true); requestAnimationFrame(() => melding.current?.focus()); } else zet({ beeld: b, stap: 4 }); };
  const proef = Object.entries(b.geprobeerd), kaart = (kop, icoon, inhoud) => html`<section className=${K.kaart + ' p-4 sm:p-6 space-y-8'}><h2 className=${K.h2 + ' flex items-center gap-3'}><${Tegel} n=${icoon} m=${22} maat="w-11 h-11"/>${kop}</h2>${inhoud}</section>`;
  return html`<form onSubmit=${verder} className="space-y-6">
    <div className="max-w-xl"><p className="font-bold" aria-live="polite">${stand.klaar} van ${VAKJES.length} vakjes ingevuld</p><div aria-hidden="true" className="mt-2 h-2 rounded-full bg-lijn overflow-hidden"><div className="h-full bg-hoofd" style=${{ width: stand.klaar / VAKJES.length * 100 + '%' }}></div></div></div>
    <div className="grid lg:grid-cols-2 gap-6 items-start">
      ${kaart('Het moment', 'clock', html`
        <${Vakje} id="waar" kern legende="Waar en wanneer gebeurt het?" opties=${naam0(SITUATIES).filter(([k]) => !(school && k === 'thuis'))} waarde=${b.waar} kies=${waar => w({ waar })} stel=${sit && !b.waar.length ? [sit.waar] : []}/>
        <${Vakje} id="hoevaak" legende="Hoe vaak?" opties=${naam0(HOEVAAK)} waarde=${b.hoevaak} kies=${hoevaak => w({ hoevaak })}/>
        <${Vakje} id="vooraf" kern legende="Wat gaat eraan vooraf?" hulp="Denk aan de laatste twee keer." opties=${naam0(VOORAF)} waarde=${b.vooraf} kies=${vooraf => w({ vooraf })}/>`)}
      ${kaart('Wat erachter zit', 'brain', html`
        <${Vakje} id="erna" legende="Wat gebeurt er daarna?" opties=${naam0(ERNA)} waarde=${b.erna} kies=${erna => w({ erna })}/>
        <${Vakje} id="betekenis" kern legende=${school ? 'Waardoor blijft het bestaan?' : `Wat zou${n === 'klas' ? 'den' : ''} ${wie} zeggen?`} hulp=${school ? 'Kies wat het best past.' : 'Dit is een vermoeden, geen oordeel. Kies er liefst één of twee.'} opties=${naam0(B)} waarde=${b.betekenis} kies=${betekenis => w({ betekenis })} stel=${vermoeden(b, n)}>
          ${b.betekenis.includes('lijf') && html`<p className="mt-3 rounded-knop bg-letopzacht text-letop px-4 py-3">Bespreek een mogelijke lichamelijke oorzaak eerst met de ouders, vóór je een aanpak start.</p>`}</${Vakje}>`)}
      ${kaart('Wat al werkt', 'sparkles', html`
        <${Vakje} id="lukt" kern legende="Wanneer lukt het wél?" opties=${naam0(LUKT)} waarde=${b.lukt} kies=${lukt => w({ lukt })}/>
        <${Vrij} id="sterk" naam="Sterktes en interesses" waarde=${b.sterk} zet=${sterk => w({ sterk })} voorbeeld=${school ? 'Bijvoorbeeld: het toezicht is goed bemand.' : 'Bijvoorbeeld: helpt graag, houdt van treinen.'}/>
        <${Vakje} id="geprobeerd" legende="Wat is al geprobeerd?" opties=${naam0(PROBEER)} waarde=${proef.map(([k]) => k)} kies=${l => w({ geprobeerd: Object.fromEntries(l.map(k => [k, b.geprobeerd[k] || 'weet'])) })}>
          ${proef.length > 0 && html`<ul className="mt-4 space-y-2">${proef.map(([k, r]) => html`<li key=${k} className="grid min-[420px]:grid-cols-[1fr_11rem] items-center gap-x-4 gap-y-1"><label htmlFor=${'proef-' + k}>${PROBEER[k][0]}</label><select id=${'proef-' + k} className=${K.veld} value=${r} onChange=${e => w({ geprobeerd: { ...b.geprobeerd, [k]: e.target.value } })}>${Object.entries(RESULTAAT).map(([v, t]) => html`<option key=${v} value=${v}>${t}</option>`)}</select></li>`)}</ul>`}</${Vakje}>`)}
      ${kaart('Waar je naartoe wil', 'target', html`
        <${Vrij} id="stem" naam=${school ? 'Wat zeggen kinderen en ouders hierover?' : n === 'klas' ? 'Wat zeggen de kinderen of ouders zelf?' : 'Wat zeggen het kind en de ouders zelf?'} waarde=${b.stem} zet=${stem => w({ stem })} voorbeeld="Bijvoorbeeld: “Het is te luid daar.”"/>
        <${Vrij} id="doel" naam="Wat wil je over vier weken zien?" hulp="Beschrijf wat dan wél gebeurt." waarde=${b.doel} zet=${doel => w({ doel })} voorbeeld="Bijvoorbeeld: staat twee minuten op de stip, vier dagen op vijf."/>
        <${Vakje} id="nodig" legende="Wat heb jij nodig om dit te doen?" opties=${naam0(NODIG)} waarde=${b.nodig} kies=${nodig => w({ nodig })}/>`)}
    </div>
    <div role="alert">${vraag && html`<div ref=${melding} tabIndex="-1" className="rounded-knop bg-letopzacht text-letop px-4 py-3 max-w-3xl"><p className="font-bold">Nog leeg: ${opsomming(stand.mist)}.</p><p>Zonder die vakjes blijft het advies algemener. Vul ze aan, of ga toch verder.</p></div>`}</div>
    <div className="stapbalk flex items-center gap-3"><button type="button" className=${K.tweede} onClick=${() => zet({ stap: 2 })}><${Ico} n="arrow-left"/><span className="max-[479px]:sr-only">Vorige stap</span></button>
      <button className=${K.hoofd + ' flex-1 sm:flex-none'}><${Ico} n="lightbulb" c="max-[479px]:hidden"/>${vraag ? 'Toch verder naar advies' : 'Genereer onderbouwde aanpassingen'}</button></div></form>`;
}

/* Bovenaan het advies: wat uit de vakjes blijkt */
function BeeldKaart({ beeld: b, niveau, zet }) {
  const t = beeldTekst(b, niveau), { mist, klaar } = beeldStand(b), [eerst, rest] = [t.doe.slice(0, 3), t.doe.slice(3)];
  const terug = html`<button type="button" className=${K.stil + ' -ml-2 text-left'} onClick=${() => zet({ stap: 3 })}><${Ico} n="pencil-line" m=${18}/>${klaar ? 'Vul je beeld aan' : 'Vul de vakjes in'}</button>`;
  if (!klaar) return html`<section className="mb-6 rounded-kaart bg-letopzacht text-letop px-4 py-4"><p><strong>Dit advies steunt enkel op je observatie.</strong> Met een ingevuld beeld wordt het gerichter.</p>${terug}</section>`;
  const blok = (kop, icoon, regels) => regels.length > 0 && html`<div><h3 className="font-bold flex items-center gap-2 mb-1"><${Ico} n=${icoon} m=${18} c="text-hoofd"/>${kop}</h3>${regels.map((r, n) => html`<p key=${n} className="mt-1 break-words">${r}</p>`)}</div>`;
  const plan = l => html`<ul className="mt-3 space-y-3">${l.map(([k, v]) => html`<li key=${k + v}><span className="block text-sm text-zacht">${k}</span>${v}</li>`)}</ul>`;
  const extra = [...rest, ...t.anders, ...t.steun.map(([k, v]) => ['Jouw vraag: ' + klein(k), v])];
  return html`<section aria-labelledby="beeld-kop"><h2 id="beeld-kop" className=${K.h2}>Jouw beeld</h2>
    <div className="mt-4 grid md:grid-cols-3 gap-6">${blok('Wat je ziet', 'search', t.zien)}${blok('Wat er wellicht achter zit', 'brain', [...t.dus, ...t.nodig])}${blok('Waar je op bouwt', 'sparkles', t.sterk)}</div>
    ${eerst.length > 0 && html`<div className="mt-6 pt-4 border-t border-lijn"><h3 className="font-bold">Daarom begin je hier</h3>${plan(eerst)}</div>`}
    ${extra.length > 0 && html`<details className="mt-4"><summary className="min-h-11 flex items-center cursor-pointer text-hoofd font-bold underline underline-offset-4">Meer uit jouw beeld (${extra.length})</summary>${plan(extra)}</details>`}
    ${mist.length > 0 && html`<p className="mt-6 text-sm text-zacht">Nog leeg: ${opsomming(mist)}.</p>`}<div className="mt-1">${terug}</div></section>`;
}

const Fasen = ({ stappen }) => html`<ol className="grid sm:grid-cols-2 gap-x-8 gap-y-6">${stappen.map((s, n) => html`<li key=${n} className="flex gap-3"><span aria-hidden="true" className="shrink-0 w-8 h-8 rounded-full bg-hoofd text-ophoofd font-bold text-sm grid place-items-center">${n + 1}</span><span><strong className="block">${FASEN[n]}</strong>${s}</span></li>`)}</ol>`;
const Puntjes = ({ l }) => html`<ul className="list-disc pl-5 space-y-1.5 marker:text-hoofd">${l.map(r => html`<li key=${r}>${r}</li>`)}</ul>`;
const KaderKnop = ({ id, naarKader }) => html`<button type="button" className=${K.stil + ' text-sm text-left -ml-2 mt-1'} onClick=${() => naarKader(id)}><${Ico} n="graduation-cap" m=${16}/>${KADER[id].naam}</button>`;

/* Ernstig signaal: gaat voor op elke aanpak */
const Ernstig = () => html`<div role="alert" className="my-6 rounded-kaart bg-foutzacht text-fout px-4 py-4"><p className="font-bold text-lg">Dit gaat eerst</p><p className="max-w-[70ch]">Je beschrijft een ernstig signaal. Laat het kind niet alleen en bespreek dit vandaag nog met de zorgcoördinator of directie en het CLB. Bel 112 bij direct gevaar.</p></div>`;
/* Concreet voorstel, met vragen, theorie en mogelijkheden */
const Bril = ({ tags, naarKader }) => html`<section aria-labelledby="bril-kop"><h3 id="bril-kop" className="font-bold text-lg">Met een andere bril</h3>
  <ul className=${'mt-3 grid gap-6 ' + (tags.length > 1 ? 'md:grid-cols-2' : '')}>${tags.map(t => html`<li key=${t}><h4 className="font-bold">${TAG[t].naam}</h4><p className="mt-1 max-w-[70ch]">${BRIL[t].zie}</p><${KaderKnop} id=${BRIL[t].k} naarKader=${naarKader}/></li>`)}</ul></section>`;
/* Alles wat uitlegt waarom, samen in het uitklapmenu */
const Theorie = ({ plan: { s }, tags, eerste, naarKader }) => html`<section><h3 className="font-bold text-lg">Nuttige theorie</h3><p className="mt-1 max-w-[70ch]">${s ? s.theorie : eerste.waarom}</p><${KaderKnop} id=${s ? s.kader : eerste.k[0]} naarKader=${naarKader}/></section><${Bril} ...${{ tags, naarKader }}/>`;
/* Praktisch eerst: wat doe je, van klaarzetten tot na twee weken */
function Voorstel({ plan: { s, stappen }, tags }) {
  return html`<section className=${K.kaart + ' p-4 sm:p-6 mb-6'} aria-labelledby="voorstel-kop"><h2 id="voorstel-kop" className=${K.h2}>Uitgewerkt voorstel${s ? ': ' + klein(s.naam) : ''}</h2>
    <div className="mt-4"><${Fasen} stappen=${stappen}/></div>
    <div className="mt-6 space-y-3">${s && html`<${Uitklap} titel="Meer over deze situatie" icoon="hand"><p className="max-w-[70ch]">${s.advies}</p><h3 className="font-bold mt-4 mb-2">Praktische mogelijkheden</h3><${Puntjes} l=${s.mogelijk}/></${Uitklap}>`}
      <${Uitklap} titel="Vragen om bij stil te staan" icoon="message-circle"><${Puntjes} l=${s ? s.vragen : vragenBij(tags)}/></${Uitklap}></div></section>`;
}

const LinkLijst = ({ links }) => html`<ul className="space-y-4">${links.map(l => html`<li key=${l.url}><a href=${l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 min-h-11 py-2 text-hoofd font-bold underline underline-offset-4 break-words"><${Ico} n="external-link" m=${18} c="mt-0.5"/><span>${l.naam}<span className="sr-only"> (opent een nieuw tabblad)</span></span></a>
  <p>${l.wat}</p><p className="text-sm text-zacht">${[l.site !== l.naam && l.site, l.voor, l.kijk].filter(Boolean).join('. ')}</p>
  <p className="mt-2 text-sm">Werkt de link niet? Zoek naar “${zoekTitel(l)}”.</p><div className="flex flex-wrap gap-x-4">${[['Zoek dit op Google', zoekGoogle(l)], ['Zoek op KlasCement', zoekKlasCement(l)]].map(([n, u]) => html`<a key=${n} href=${u} target="_blank" rel="noopener noreferrer" className=${K.stil + ' text-sm -ml-2'}><${Ico} n="search" m=${16}/>${n}<span className="sr-only">: ${l.naam} (opent een nieuw tabblad)</span></a>`)}</div></li>`)}</ul>`;
const LINKNOOT = 'Niet elke pagina konden we vooraf zelf openen. Kijk inhoud, niveau en voorwaarden na. Soms moet je je aanmelden.';
function KantEnKlaar({ tags, x }) {
  const links = linksVoor(tags, x), zoek = [...new Map(tags.map(t => [ZOEKTERM[t], t])).values()].slice(0, 3);
  return html`<section aria-labelledby="link-kop"><h2 id="link-kop" className=${K.h2}>Kant-en-klaar van anderen</h2>
    ${links.length > 0 && html`<div className="mt-3"><${LinkLijst} links=${links}/></div>`}
    <h3 className="font-bold mt-6">Zoek verder op KlasCement</h3><div className="flex flex-wrap gap-x-4">${zoek.map(t => html`<a key=${t} href=${zoekLink(t, x)} target="_blank" rel="noopener noreferrer" className=${K.stil + ' -ml-2'}><${Ico} n="search" m=${18}/>${ZOEKTERM[t]}</a>`)}</div>
    <p className="mt-3 text-sm text-zacht">${LINKNOOT}</p></section>`;
}

/* Kennisbank: alle uitgewerkte situaties */
const zoekSituatie = zoekIn(s => [s.naam, s.zin, s.advies, SITUATIES[s.waar], ...s.tags.map(t => TAG[t].naam), ...s.bt.map(b => 'type ' + b.slice(1))].join(' '));
function Situaties({ gebruik, naarKader }) {
  const [zoek, setZoek] = useState(''), [niv, setNiv] = useState(''), woorden = zoekwoorden(zoek);
  const l = SITUATIES_LIJST.filter(s => (!niv || s.niv.includes(niv)) && zoekSituatie(s, woorden));
  return html`<div><div className="grid sm:grid-cols-2 gap-4 max-w-3xl"><div><label className=${K.label} htmlFor="sitzoek">Zoek een situatie</label><input id="sitzoek" type="search" className=${K.veld} value=${zoek} onChange=${e => setZoek(e.target.value)} placeholder="Bijvoorbeeld: refter"/></div>
      <div><label className=${K.label} htmlFor="sitniveau">Niveau</label><select id="sitniveau" className=${K.veld} value=${niv} onChange=${e => setNiv(e.target.value)}><option value="">Alle niveaus</option>${Object.entries(NIVEAUS).map(([id, n]) => html`<option key=${id} value=${id}>${n.naam}</option>`)}</select></div></div>
    <p className="text-sm text-zacht mt-3 mb-4" aria-live="polite">${l.length} van ${SITUATIES_LIJST.length} situaties</p>
    ${!l.length && html`<${Leeg} icoon="search" titel="Geen situatie gevonden" knop=${html`<button type="button" className=${K.tweede} onClick=${() => { setZoek(''); setNiv(''); }}>Toon alles</button>`}><p>Beschrijf ze zelf bij Observatie & advies, of probeer een korter woord.</p></${Leeg}>`}
    <div className="space-y-4">${l.map(s => html`<details key=${s.id} name="situatie" className=${K.kaart + ' voorstel'}>
      <summary className="p-4 sm:p-6 cursor-pointer flex gap-4 items-start justify-between rounded-kaart"><span className="hidden sm:block"><${Tegel} n=${s.icoon} kl=${KLEURGROEP[groepVan(TAG[s.tags[0]].domein)]}/></span><span className="flex-1"><span className="kop text-lg block">${s.naam}</span><span className="block mt-1">${s.zin}</span><span className="flex flex-wrap gap-2 mt-2">${s.niv.map(n => html`<${Chip} key=${n} niveau=${n}/>`)}</span></span>
        <span className="pijl shrink-0 mt-1 text-hoofd" aria-hidden="true"><${Ico} n="chevron-down" m=${24}/></span></summary>
      <div className="px-4 pb-6 sm:px-6"><p className="text-lg border-t border-lijn pt-4 max-w-[70ch]">${s.advies}</p><div className="mt-6"><${Fasen} stappen=${s.stappen}/></div>
        <div className="mt-6 grid md:grid-cols-3 gap-6"><div><h3 className="font-bold mb-2">Vragen om bij stil te staan</h3><${Puntjes} l=${s.vragen}/></div><div><h3 className="font-bold mb-2">Nuttige theorie</h3><p>${s.theorie}</p><${KaderKnop} id=${s.kader} naarKader=${naarKader}/></div><div><h3 className="font-bold mb-2">Praktische mogelijkheden</h3><${Puntjes} l=${s.mogelijk}/></div></div>
        <p className="mt-6"><strong>Materiaal:</strong> ${s.mat.map(m => klein(MATERIAAL[m].naam)).join(', ')}.</p>
        <button type="button" className=${K.hoofd + ' mt-6'} onClick=${() => gebruik(s)}><${Ico} n="arrow-right"/>Vertrek van deze situatie</button></div></details>`)}</div></div>`;
}
