/* ---------- iPhone en iPad ---------- */
/* een iPad noemt zich soms Mac, maar heeft wel een aanraakscherm */
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const ALSAPP = () => matchMedia('(display-mode: standalone)').matches || !!navigator.standalone;
/* Bewaren gaat op iPhone en iPad via het deelvenster ("Bewaar in Bestanden"): een gewone download werkt niet altijd vanaf het beginscherm.
   true = gedeeld, false = kan hier niet. Annuleren geeft een fout met code 'declined'. */
async function deel(inhoud) {
  if (!IOS || !navigator.canShare?.(inhoud)) return false;
  try { await navigator.share(inhoud); return true; }
  catch (e) { if (e.name === 'AbortError') throw Object.assign(Error('geannuleerd'), { code: 'declined' }); return false; }
}
