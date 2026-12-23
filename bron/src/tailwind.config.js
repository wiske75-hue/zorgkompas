const v = n => `var(--${n})`;
const namen = 'balk hoofd hoofdsterk hoofdzacht ophoofd grond kaart inkt zacht lijn rand kind kindzacht klas klaszacht school schoolzacht letop letopzacht fout foutzacht leren lerenzacht werken werkenzacht voelen voelenzacht lichaam lichaamzacht'.split(' ');
module.exports = { future: { hoverOnlyWhenSupported: true }, content: ['./app.js', './app-opvolging.js', './app-beeld.js', './installeren.js', './app-slot.js', './start.js', './data.js', './sjabloon.html'],
  theme: { extend: {
    colors: { ...Object.fromEntries(namen.map(n => [n, v(n)])), letopvol: '#E2BD80' },
    borderRadius: { knop: '10px', kaart: '14px', tag: '22px' },
    boxShadow: { kaart: '0 1px 2px rgb(20 50 45 / .04), 0 4px 16px rgb(20 50 45 / .04)', venster: '0 20px 60px rgb(10 25 22 / .3)' },
    fontSize: { sm: ['14px', '1.5'], base: ['16px', '1.6'], lg: ['18px', '1.55'], xl: ['21px', '1.3'], '2xl': ['28px', '1.2'], '3xl': ['36px', '1.15'] } } } };
