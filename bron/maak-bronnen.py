# Maakt src/bronnen.js uit bronnen-ontwerp.txt + bronnen-nagekeken.json + bronnen-extra.txt
import json,re,unicodedata
naakt=lambda s:re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',s.lower().replace('ø','o')).encode('ascii','ignore').decode()).strip('-')
uit=[];ids=set()
def erbij(b):
    i=naakt(b['aut'].split(',')[0]+' '+(b['jaar'] or b['titel']))
    while i in ids:i+='b'
    ids.add(i);uit.append(dict(id=i,**{k:v for k,v in b.items() if v not in('',None)}))
for o in json.load(open('bronnen-nagekeken.json')):
    s,a,j,t,ti,d,k=o['r'];c=o.get('c');b=dict(soort=s,aut=a,jaar=j,titel=t,tijd=ti,d=d.split(',') if d else [],kern=k)
    if c and o.get('goed'): b.update(doi=c['doi'],vol=c.get('vol'),nr=c.get('nr'),pag=c.get('pag') if s!='boek' else None,na='crossref')
    elif o.get('na'): b.update(na=o['na'],url=o.get('url',''))
    uitkomst=erbij(b)
for l in open('bronnen-extra.txt'):
    if l[0]=='#' or not l.strip(): continue
    s,a,j,t,ti,d,k,na,url,*x=l.rstrip('\n').split('|');v=(x[0] if x else ';;').split(';');doi=url[16:] if url.startswith('https://doi.org/') else ''
    erbij(dict(soort=s,aut=a,jaar=j,titel=t,tijd=ti,d=d.split(',') if d else [],kern=k,doi=doi,vol=v[0],nr=v[1],pag=v[2],na=na,url='' if doi else url))
kop='''/* ---------- Bronnenbibliotheek ----------
   Gemaakt met maak-bronnen.py. na: 'crossref' = auteurs, titel, jaar en DOI vergeleken met het register Crossref,
   'web' = bestaan bevestigd via zoekresultaten, geen na = nog niet nagekeken. */
'''
open('src/bronnen.js','w').write(kop+'const BRONNEN = [\n'+''.join('  '+json.dumps(b,ensure_ascii=False)+',\n' for b in uit)+'];\n')
print(len(uit),{n:sum(b.get('na')==n for b in uit) for n in('crossref','web',None)})
