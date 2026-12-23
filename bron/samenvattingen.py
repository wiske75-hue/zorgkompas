import json,re,html,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
O=json.load(open('bronnen-nagekeken.json'))
def haal(o):
    c=o.get('c')
    if not c: return
    for p in range(4):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request('https://api.crossref.org/works/'+urllib.parse.quote(c['doi']),headers={'User-Agent':'bibliography-check/1.0'}),timeout=20))['message']
            return re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',d.get('abstract','')))).strip()
        except Exception: time.sleep(1+p*2)
with ThreadPoolExecutor(3) as ex: A=list(ex.map(haal,O))
for o,a in zip(O,A):
    if a: print('##',o['r'][1][:18],o['r'][2],'| KERN:',o['r'][6],'\n  ',a[:900])
