const v = n => `var(--${n})`;
const namen = 'balk hoofd hoofdsterk hoofdzacht ophoofd grond kaart inkt zacht lijn rand kind kindzacht klas klaszacht school schoolzacht letop letopzacht fout foutzacht leren lerenzacht werken werkenzacht voelen voelenzacht lichaam lichaamzacht'.split(' ');
module.exports = { content: ['./app.js', './app-opvolging.js', './app-beeld.js', './installeren.js', './app-slot.js', './start.js', './data.js', './sjabloon.html'],
  theme: { extend: {
    colors: { ...Object.fromEntries(namen.map(n => [n, v(n)])), letopvol: '#F5C26B' },
    borderRadius: { knop: '10px', kaart: '18px', tag: '22px' },
    boxShadow: { kaart: '0 1px 2px rgb(20 50 45 / .05), 0 6px 20px rgb(20 50 45 / .06)', venster: '0 20px 60px rgb(10 25 22 / .3)' },
    fontSize: { sm: '14px', base: '16px', lg: '18px', xl: '21px', '2xl': '28px', '3xl': '36px' } } } };
