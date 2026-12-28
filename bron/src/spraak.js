/* ---------- Gegevens uit een vrije of ingesproken tekst halen. Geen schermen ---------- */
const RANGWOORD = { eerste: 1, tweede: 2, derde: 3, vierde: 4, vijfde: 5, zesde: 6 };
const CIJFER = { een: 1, twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6, zeven: 7, acht: 8, negen: 9, tien: 10, elf: 11, twaalf: 12, dertien: 13 };
const HOORWAAR = { speelplaats: /speelplaats|speeltijd|koertje|\bkoer\b|pauze buiten/, refter: /refter|middageten|tijdens het eten|naschoolse opvang|\bopvang\b/, turnen: /turnles|turnzaal|\bturnen\b|zwemmen|zwemles|zwembad/,
  groep: /groepswerk|\bkring\b|kringgesprek|in groep werken/, instructie: /(tijdens|bij|onder) (de |mijn )?(uitleg|instructie|les\b)/, zelfstandig: /zelfstandig (werk|aan het werk)|(alleen|zelfstandig) werken/, overgang: /tussen (de |twee )?lessen|overgang|(wissel|wisselen) van (les|lokaal|activiteit)/,
  aankomst: /'s (morgens|ochtends)|(begin|einde|start) van de (school)?dag|bij het binnenkomen/, therapie: /\btherapie\b|zorgmoment|bij de (logo|kine)/, thuis: /volgens (de )?(ouders|mama|papa)|\bthuis (is|zegt|doet|ook)\b/, heledag: /de hele dag|heel de dag|hele dag door/ };
const HOORVOORAF = { moeilijk: /(te |een )?(moeilijke?|lange) (taak|taken|oefening|opdracht)|(taak|oefening|opdracht|les) (te )?(moeilijk|lang) (is|wordt|duurt)|als het moeilijk wordt/, wachten: /moet(en)? wachten|bij het wachten/, wissel: /onverwacht|als er iets verandert|bij (een |elke )?(verandering|wissel|overgang)/, drukte: /lawaai|drukte|als het (te )?druk (is|wordt)/,
  neen: /iets niet (mag|krijgt)|niet zijn zin|neen? (zeg|krijg)|geen zin krijgt/, vraag: /als ik (iets|het) vraag|bij (een |elke )?(opdracht|opmerking)|na een opmerking/, leeg: /niets te doen/, lijf: /honger|slecht geslapen|te weinig slaap/ };
const HOORERNA = { kind: /(anderen?|kinderen|klas|klasgenoten) (lachen|lacht|kijken|kijkt)/, straf: /straf|apart gezet|in de gang|nota gekregen/, rust: /(mag|gaat) naar (de rusthoek|een rustige plek|het rustige)/ };
const HOORPROEF = { beelden: /pictogram|picto|stappenplan|stappenkaart/, timer: /timer|time ?timer|zandloper/, belonen: /beloon|beloning|beloningskaart|stickers?\b|spaarkaart/, straf: /\bstraf/, praten: /gepraat|gesprek/, uitleg: /extra uitleg|extra oefen/, plaats: /andere plaats|andere plek|vooraan gezet|verplaatst/, bewegen: /beweegmoment|beweegpauze|bewegingstussendoor/, rust: /rusthoek|time-?out|pauzekaart/ };
/* Hooguit wat er echt gezegd is: vermoedens over waarom een kind iets doet, vult de app nooit zelf in. */
function uitTekst(tekst) {
  const t = plat(tekst), uit = { tags: herken(tekst).slice(0, 5) }, raak = l => Object.keys(l).filter(k => l[k].test(t));
  const r = t.match(/\b(eerste|tweede|derde|vierde|vijfde|zesde|[1-6](?:e|de|ste)) (leerjaar|graad)\b/);
  if (r) { const n = RANGWOORD[r[1]] || parseInt(r[1], 10); if (r[2] === 'leerjaar') uit.lj = String(n); else if (n <= 3) uit.lj = 'g' + n; }
  const b = t.match(/\btype (basisaanbod|\d|een|twee|drie|vier|vijf|zes|zeven|negen)\b/), bt = b && (b[1] === 'basisaanbod' ? 'ba' : 't' + (CIJFER[b[1]] || b[1]));
  if (bt && Object.hasOwn(BUTYPES, bt)) uit.bt = bt;
  if (uit.bt || /buitengewoon/.test(t)) uit.type = 'buitengewoon';
  if (uit.bt === 't2') {
    if (/(zonder|geen) (diagnose )?autisme/.test(t)) uit.ass = 'zonder'; else if (/autisme|\bass\b/.test(t)) uit.ass = 'met';
    const getal = s => String(CIJFER[s] || s).replace('.', ','), jaar = '(\\d+(?:[.,]\\d)?|' + Object.keys(CIJFER).join('|') + ')';
    const ontw = t.match(new RegExp('ontwikkelingsleeftijd (?:is |van |ongeveer )*' + jaar + '\\b')), lft = t.replace(/ontwikkelingsleeftijd.{0,25}jaar/, '').match(new RegExp('\\b' + jaar + ' jaar(?: oud)?\\b'));
    if (ontw && jaren(getal(ontw[1]), 'ontw') !== null) uit.ontw = getal(ontw[1]); if (lft && jaren(getal(lft[1]), 'lft') !== null) uit.lft = getal(lft[1]);
  }
  uit.waar = raak(HOORWAAR); uit.vooraf = raak(HOORVOORAF); uit.erna = raak(HOORERNA);
  uit.proef = /geprobeerd|al gedaan|hielp|helpt|werkte|werkt niet/.test(t) ? raak(HOORPROEF) : [];
  uit.vaak = /voortdurend|constant|de hele tijd|elke dag|altijd/.test(t) ? 5 : /\bvaak\b|telkens|dikwijls|regelmatig/.test(t) ? 4 : /\bsoms\b|af en toe/.test(t) ? 3 : /zelden|bijna nooit/.test(t) ? 2 : 0;
  return uit;
}
/* Wat kan er nog bij? Enkel lege velden, nooit iets overschrijven wat iemand zelf koos.
   Geeft { zet, namen }: zet = enkel de velden die veranderen, namen = wat we aan de gebruiker tonen. */
function vulWizard(ui, tekst = ui.tekst) {
  const u = uitTekst(tekst), zet = {}, namen = [], beeld = { ...ui.beeld }; let b = false;
  const tags = u.tags.filter(t => !ui.tags.includes(t)); if (tags.length) { zet.tags = [...ui.tags, ...tags]; namen.push(...tags.map(t => TAG[t].naam)); }
  if (u.type && ui.type === 'gewoon' && !ui.lj) { zet.type = u.type; if (!u.bt) namen.push(TYPES[u.type].naam); }
  const type = zet.type || ui.type;
  if (u.bt && type === 'buitengewoon' && !ui.bt) { zet.bt = u.bt; namen.push(BUTYPES[u.bt].naam); }
  if ((zet.bt || ui.bt) === 't2' && type === 'buitengewoon') { if (u.ass && !ui.ass) { zet.ass = u.ass; namen.push(AUTISME[u.ass]); } for (const [v, n] of [['lft', 'Leeftijd'], ['ontw', 'Ontwikkelingsleeftijd']]) if (u[v] && !String(ui[v]).trim()) { zet[v] = u[v]; namen.push(`${n} ${u[v]} jaar`); } }
  if (u.lj && type === 'gewoon' && !ui.lj) { zet.lj = u.lj; namen.push(LEERJAREN[u.lj].naam); }
  const lijstVeld = (v, nieuw, naam) => { const l = nieuw.filter(k => !beeld[v].includes(k)); if (l.length) { beeld[v] = [...beeld[v], ...l]; b = true; namen.push(...l.map(naam)); } };
  lijstVeld('waar', u.waar, k => SITUATIES[k]); if (ui.niveau !== 'school') { lijstVeld('vooraf', u.vooraf, k => 'Vooraf: ' + klein(VOORAF[k][0])); lijstVeld('erna', u.erna, k => 'Daarna: ' + klein(ERNA[k][0])); }
  const proef = u.proef.filter(k => !beeld.geprobeerd[k]); if (proef.length) { beeld.geprobeerd = { ...beeld.geprobeerd, ...Object.fromEntries(proef.map(k => [k, 'weet'])) }; b = true; namen.push(...proef.map(k => 'Al geprobeerd: ' + klein(PROBEER[k][0]))); }
  if (b) zet.beeld = beeld;
  return { zet, namen };
}
function vulObservatie(o, tekst = o.notitie) {
  const u = uitTekst(tekst), zet = {}, namen = [];
  const tags = u.tags.filter(t => !o.tags.includes(t)); if (tags.length) { zet.tags = [...o.tags, ...tags]; namen.push(...tags.map(t => TAG[t].naam)); }
  if (u.waar.length && !o.situatie) { zet.situatie = u.waar[0]; namen.push(SITUATIES[u.waar[0]]); }
  const alle = zet.tags || o.tags; if (u.vaak && alle.length === 1 && !o.vaak[alle[0]]) { zet.vaak = { ...o.vaak, [alle[0]]: u.vaak }; namen.push(VAAK[u.vaak - 1]); }
  if (u.lj && !o.vast && o.niveau === 'kind' && !o.lj) { zet.lj = u.lj; namen.push(LEERJAREN[u.lj].naam); }
  return { zet, namen };
}
