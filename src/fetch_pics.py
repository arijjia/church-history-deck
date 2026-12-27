"""Скачивает заглавные иллюстрации статей Википедии в src/pics_src/ и пишет meta.json
(имя файла на Wikimedia Commons, автор, лицензия). Запуск: python3 src/fetch_pics.py
"""
import json,urllib.request,urllib.parse,sys,os,time
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pics_src'))
UA={'User-Agent':'deck-builder/1.0 (educational slide deck; python-urllib)'}
P = {  # ключ картинки: статья Википедии (en; префикс ru: — русская)
    'schleiermacher': 'Friedrich Schleiermacher',
    'hus': 'Jan Hus',
    'leo1': 'Pope Leo I',
    'benedict': 'Benedict of Nursia',
    'loyola': 'Ignatius of Loyola',
    'alexis': 'Alexis of Russia',
    'pius9': 'Pope Pius IX',
    'cromwell': 'Oliver Cromwell',
    'bartholomew': 'Bartholomew I of Constantinople',
    'john23': 'Pope John XXIII',
    'moses': 'Moses',
    'origen': 'Origen',
    'leo14': 'Pope Leo XIV',
    'calvin': 'John Calvin',
    'nikon': 'Patriarch Nikon of Moscow',
    'mullally': 'Sarah Mullally',
    'augustine': 'Augustine of Hippo',
    'justinian': 'Justinian I',
    'constantine': 'Constantine the Great',
    'zwingli': 'Huldrych Zwingli',
    'tikhon': 'Patriarch Tikhon of Moscow',
    'luther': 'Martin Luther',
    'gregory1': 'Pope Gregory I',
    'kirill': 'Patriarch Kirill of Moscow',
    'francis': 'Francis of Assisi',
    'wesley': 'John Wesley',
    'barth': 'Karl Barth',
    'maimonides': 'Maimonides',
    'aquinas': 'Thomas Aquinas',
    'henry8': 'Henry VIII',
    'irenaeus': 'Irenaeus',
    'gregory7': 'Pope Gregory VII',
    'cranmer': 'Thomas Cranmer',
}
def api(host,params):
    url=f'https://{host}/w/api.php?'+urllib.parse.urlencode(params)
    return json.load(urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=30))
meta=json.load(open('meta.json')) if os.path.exists('meta.json') else {}
for k,t in P.items():
    if k in meta and os.path.exists(meta[k]['file']): continue
    try:
        host='en.wikipedia.org'
        if t.startswith('ru:'): host='ru.wikipedia.org'; t=t[3:]
        r=api(host,{'action':'query','titles':t,'prop':'pageimages','piprop':'thumbnail|name','pithumbsize':800,'format':'json','redirects':1})
        pg=list(r['query']['pages'].values())[0]
        name=pg['pageimage']; src=pg['thumbnail']['source']
        r2=api('commons.wikimedia.org',{'action':'query','titles':'File:'+name,'prop':'imageinfo','iiprop':'extmetadata','format':'json'})
        em=list(r2['query']['pages'].values())[0].get('imageinfo',[{}])[0].get('extmetadata',{})
        ext=os.path.splitext(src.split('?')[0])[1].lower() or '.jpg'
        fn=k+ext
        open(fn,'wb').write(urllib.request.urlopen(urllib.request.Request(src,headers=UA),timeout=60).read())
        import re
        strip=lambda v: re.sub('<[^>]+>','',v or '').strip()[:80]
        meta[k]={'file':fn,'name':name,'lic':strip(em.get('LicenseShortName',{}).get('value')),'artist':strip(em.get('Artist',{}).get('value'))}
        print('ok',k,name,'|',meta[k]['lic'])
    except Exception as e: print('FAIL',k,t,repr(e)[:100])
    time.sleep(6)
json.dump(meta,open('meta.json','w'),ensure_ascii=False,indent=1)
