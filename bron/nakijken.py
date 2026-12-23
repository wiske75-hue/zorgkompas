# Kijkt elke bron na bij Crossref. Uitvoer: bronnen-nagekeken.json. Geen persoonlijke gegevens in het verzoek.
import json,sys,re,difflib,urllib.parse,urllib.request,time,unicodedata
from concurrent.futures import ThreadPoolExecutor
norm=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFKD',re.sub('<[^>]+>','',s).lower().replace('ø','o').replace('-',' ')).encode('ascii','ignore').decode()).strip()
def zoek(r):
    soort,aut,jaar,titel,tijd,dom,kern=r
    if soort=='decreet': return dict(r=r,score=0)
    q=urllib.parse.urlencode({'query.bibliographic':f'{titel} {aut.split(",")[0]} {jaar}','rows':4,'select':'title,subtitle,author,published-print,published-online,issued,container-title,DOI,volume,issue,page,article-number,type'})
    for p in range(5):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request('https://api.crossref.org/works?'+q,headers={'User-Agent':'bibliography-check/1.0'}),timeout=25));break
        except Exception as e: err=str(e);time.sleep(2+p*2)
    else: return dict(r=r,score=0,fout=err)
    best=None
    for i in d['message']['items']:
        t=(i.get('title') or [''])[0]; st=(i.get('subtitle') or [''])[0]
        sc=max(difflib.SequenceMatcher(None,norm(titel),norm(x)).ratio() for x in (t,t+' '+st))
        fam=[a.get('family',a.get('name','')) for a in i.get('author',[])]
        a_ok=bool(fam) and norm(fam[0]).split()[-1:]==norm(aut.split(',')[0]).split()[-1:]
        jr=sorted({i[k]['date-parts'][0][0] for k in('published-print','published-online','issued') if i.get(k) and i[k]['date-parts'][0][0]})
        c=dict(sc=round(sc,2),a_ok=a_ok,jr=jr,titel=t+(': '+st if st else ''),tijd=(i.get('container-title') or [''])[0],doi=i['DOI'],aut=fam,vol=i.get('volume'),nr=i.get('issue'),pag=i.get('page') or i.get('article-number'),type=i['type'])
        key=(sc+.3*a_ok+.1*(int(jaar) in jr)+.05*(norm(tijd)==norm(c['tijd'])))
        if not best or key>best[0]: best=(key,c)
    return dict(r=r,score=best[0] if best else 0,c=best and best[1])
R=[l.rstrip('\n').split('|') for l in open('bronnen-ontwerp.txt') if l.strip() and l[0]!='#']
bad=[r for r in R if len(r)!=7]
if bad: print('KOLOMMEN',bad)
with ThreadPoolExecutor(3) as ex: O=list(ex.map(zoek,R))
json.dump(O,open('bronnen-nagekeken.json','w'),ensure_ascii=False,indent=1)
for o in O:
    r=o['r'];c=o.get('c')
    if not c: print('GEEN',r[0],r[1][:20],r[3][:50],o.get('fout'));continue
    n=len([x for x in re.split(r'\., (?:& )?|& ',r[1]) if x.strip()])
    f=[]
    if c['sc']<.93:f.append('titel')
    if not c['a_ok']:f.append('auteur')
    if int(r[2]) not in c['jr']:f.append('jaar')
    if norm(r[4])!=norm(c['tijd']):f.append('tijdschrift')
    if len(c['aut'])!=n:f.append(f'aantal {n}/{len(c["aut"])}')
    if f: print('AFW',f,'|',r[1][:22],r[2],r[3][:60],r[4],'=>',c['aut'][:3],c['jr'],c['titel'][:110],'|',c['tijd'],c['doi'])
print(len(O))
