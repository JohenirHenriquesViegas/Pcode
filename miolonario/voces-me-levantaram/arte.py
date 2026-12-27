from pathlib import Path
import json,os,html,shutil,urllib.request,io
from PIL import Image,ImageOps
os.chdir(Path(__file__).parent)
a=Path('assets')
shutil.copy('../../node_modules/gsap/dist/gsap.min.js',a)
shutil.copy('../videos/001-riqueza-mundial/assets/fonts/manrope.woff2',a)
im,im2=map(Image.open,sorted(Path('.').glob('Screenshot*.png')))
for i,(top,bottom,right) in enumerate([(202,345,702),(1116,1286,702),(669,928,702),(533,617,364),(397,482,372),(985,1062,405),(1245,1325,434)]):
    (im if i<6 else im2).crop((8,top,right,bottom)).save(a/f'c{i}.png')
profiles=json.loads(Path('followers.json').read_text())
assert len(set(p['username'].lower() for p in profiles))==83
order=list(range(83))
for k,i in enumerate([9,31,40,60,72,76,8,80]):
    j=[38,39,32,33,44,45,37,43][k]
    ix=order.index(i)
    order[ix],order[j]=order[j],order[ix]
cards=[]
for k,i in enumerate(order):
    p=profiles[i]
    u=html.escape(p['username'])
    name=bio=''
    avatar=u.lstrip('_.')[:1].upper()
    if not p['isPrivate'] and i in [5,8,9,15,16,18,30,31,36,41,43,44,46,47,49,51,53,54,57,58,59,60,62,65,66,68,70,72,74,76,78,80,81,82]:
        dest=a/f'p{i}.jpg'
        if not dest.exists():
            cache=Path(f'/tmp/opencode/{i}.jpg')
            try:
                if cache.exists():shutil.copy(cache,dest)
                else: ImageOps.fit(Image.open(io.BytesIO(urllib.request.urlopen(p['profilePicUrl'],timeout=6).read())).convert('RGB'),(140,140)).save(dest,quality=94)
            except OSError:pass
        if dest.exists():avatar=f'<img src="{dest}" alt="">'
    if i in [9,31,40,60,76,72,44,48,69]:
        name=html.escape(p['fullName'] or '')
        bio=html.escape('\n'.join(p['biography'].splitlines()[:{9:2,40:3,76:2}.get(i,1)]).split('   ')[0].strip(' 🍀🐟🧥👗📸').replace('🤖 ',''))
        if i==48:bio=p['biography'].splitlines()[1][2:].strip()
        if i==72:bio=bio.split(' 🧥')[0]
    cards.append(f'<article class="tone{(k*3+k//6+k//9)%4}"><i>{avatar}</i><b style="font-size:{min(24,410/len(u)):.1f}px">@{u}</b><strong>{name}</strong><small>{bio}</small></article>')
Path('grid.inc').write_text(''.join(cards))
