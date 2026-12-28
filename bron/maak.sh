#!/bin/sh
# Voegt src/ samen tot één bestand: index.html
set -e
cd "$(dirname "$0")/src"
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i stijl.css -o /tmp/zk.css
node -e '
const fs=require("fs"),r=f=>fs.readFileSync(f,"utf8");
const js=["iconen.js","observaties.js","data.js","interventies-t2.js","interventies2.js","materiaal.js","gericht.js","gericht2.js","types.js","tips.js","doelgroep.js","leerjaar.js","kaders.js","bronnen.js","links.js","situaties.js","beeldvorming.js","logica.js","opvolging.js","zoeken.js","klas.js","spraak.js","slot.js","opslag.js","app.js","app-opvolging.js","app-beeld.js","app-klas.js","app-spraak.js","app-slot.js","versie.js","installeren.js","start.js"].map(r).join("\n");
if(js.includes("</"+"script"))throw Error("script-tag in code");
fs.writeFileSync("../index.html",r("sjabloon.html").replace("%%CSS%%",()=>r("/tmp/zk.css")).replace("%%JS%%",()=>js));'
cd .. && node maak-los.js
wc -c index.html ZorgKompas.html site/index.html
