import re,json,os
from pathlib import Path
os.chdir(Path(__file__).parent)
rows=Path('../briefs/matrix/MATRIX-ROTEIRO-V03.md').read_text().splitlines()[18:47]
designs='''cap ff553a 251f37 1 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22
wave 00b78e 74332a 0 3,21
crop 7751cd 1c1833 2 3,21
quiff 309cf0 30213b 0 4,21
bob f45487 471d32 1 4,21
curl 61bdb6 2a1b2a 2 5,21
tail f79433 562039 1 5,21
long 805ddb 292038 2 5,12,14,21
puff ffba24 442136 2 5,21
bob ed4665 241b37 0 5,20,21
beanie 09acae 292239 1 4,5,17,20,21
long 66bbeb 733129 0 10,14,21
crop e48425 372036 1 10,14,21
wave e44e85 965036 0 9,12,13,14,21
tail 358cc9 261930 2 8,12,20,21
paper 995037 301823 0 12,13
quiff 41bc8a 522536 1 10,12,21
beanie ed4368 242135 2 4,9,14,20,21
bob b27dec 643024 1 10,15,20,21
wave 239aac 241831 2 10,15,21
puff e93f66 663027 0 3,21
cap 3ea36b 2a1934 1 8,14,20,21
long e14264 1d1c34 1 16,21
curl 4581e9 692634 0 16,21
bob c92f4b 342038 2 9,21
beanie 8c66ed 34202d 1 6,7,17,20,21
curl 15bdd5 201834 2 10,11,12,13,14,15,16,17,18,19,20,22
cap 94bc34 622729 0 8,14,17,21
quiff d6a12a 23253a 1 10,18,21'''.splitlines()
cast={};seen=set()
for j,(row,d) in enumerate(zip(rows,designs,strict=True)):
 _,id,n,code,*_=map(str.strip,row.split('|'));name=n.split(' (')[0];aliases=re.findall(r'\((.*?)\)',n);aliases=aliases[0].split(' / ') if aliases else []
 if id=='santine':aliases=['Asant']
 if id=='gigica':code=''
 if id=='pedrin':code=' / BA'
 if id=='nico':code=''
 if id=='santana':code='+351 / PT'
 if id=='uiu':code='041* / PR'
 if id=='cacau':code=' / RJ'
 for a in [name,*aliases]:assert a.lower() not in seen|{'kanji','leonardo'};seen.add(a.lower())
 hair,coat,ink,skin,scenes=d.split();assert id not in cast
 cast[id]=dict(displayName=name,aliases=aliases,code=code.split('/')[0].strip(),flag=code.split('/')[-1].strip(),hair=hair,coat='#'+coat,ink='#'+ink,skin=int(skin),scenes=list(map(int,scenes.split(','))),j=j,rig='recorte'+str(j),voice=[])
assert len(cast)==29 and not {'kanji','leonardo'}&cast.keys()
for a in json.load(open('timing.json'))['cuts']:
 if a['actor'] in ['locutor','intertitulo','nave']:continue
 c=cast[a['actor']];assert a['s'] in c['scenes'],a['i'];c['voice'].append(a['i'])
 if a['actor']=='joao':assert a['v']=='Puck'
Path('cast.js').write_text('const cast='+json.dumps(cast,ensure_ascii=False,indent=1))
