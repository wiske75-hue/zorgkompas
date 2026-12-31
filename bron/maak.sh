#!/bin/sh
# Voegt src/ samen tot één bestand: index.html
set -e
cd "$(dirname "$0")/src"
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i stijl.css -o /tmp/zk.css
node -e '
const fs=require("fs"),r=f=>fs.readFileSync(f,"utf8");
const js=["toestel.js","iconen.js","observaties.js","data.js","interventies-t2.js","interventies2.js","materiaal.js","gericht.js","gericht2.js","types.js","tips.js","doelgroep.js","leerjaar.js","kaders.js","bronnen.js","links.js","situaties.js","beeldvorming.js","logica.js","opvolging.js","zoeken.js","klas.js","spraak.js","slot.js","opslag.js","app.js","app-opvolging.js","app-beeld.js","app-klas.js","app-spraak.js","app-slot.js","versie.js","installeren.js","start.js"].map(r).join("\n");
if(js.includes("</"+"script"))throw Error("script-tag in code");
// Oudere iPhones en iPads (voor iOS 17.5) kennen light-dark() niet: dezelfde kleuren, maar dan apart voor licht en donker
const css=r("/tmp/zk.css"),kl=[...css.matchAll(/(--[\w-]+):\s*light-dark\(([^,()]+),([^,()]+)\)/g)];if(kl.length<30)throw Error("kleuren niet gevonden");
const set=n=>kl.map(k=>k[1]+":"+k[n].trim()).join(";"),oud=`@supports not (color:light-dark(#000,#fff)){:root{${set(2)}}@media screen and (prefers-color-scheme:dark){:root:not([data-theme=light]){${set(3)}}}@media screen{:root[data-theme=dark]{${set(3)}}}}`;
fs.writeFileSync("../index.html",r("sjabloon.html").replace("%%CSS%%",()=>css+oud).replace("%%JS%%",()=>js));'
cd .. && node maak-los.js
wc -c index.html ZorgKompas.html site/index.html
