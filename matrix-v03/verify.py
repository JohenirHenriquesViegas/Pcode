"""Conferência do corte: créditos, papéis de voz, fontes, IDs e tempos."""
import json, re
from pathlib import Path
root=Path(__file__).resolve().parent
cast=json.loads((root/'cast.js').read_text().split('=',1)[1])
film=json.loads((root/'timing.json').read_text())
clips=film['cuts']
assert len(cast)==29 and len({p['rig'] for p in cast.values()})==29
assert [a['s'] for a in clips]==sorted(a['s'] for a in clips)
assert {a['s'] for a in clips}==set(range(1,23))
assert {a['v'] for a in clips if a['actor']=='joao'}=={'Puck'}
assert [(a['v'],a['i']) for a in clips if a['actor']=='nave']==[('Kore',129),('Kore',157)]
assert all(cast[x]['skin']==0 for x in ('mateus','leo','uiu'))
assert cast['gigica']['aliases']==['Kanjika','Jijika']
assert cast['sol']['aliases']==['Sophia'] and cast['tai']['displayName']=='TAI'
assert len({cast[x]['displayName'] for x in ('santana','santi','santine','uiu','mineiro','carol','cacau')})==7
for a,b in zip(clips,clips[1:]):assert a['t']+a['d']<=b['t']
assert clips[0]['t']==0 and clips[0]['text']=='O Brasil possui 26 estados, um Distrito Federal e milhões de pessoas com acesso à internet. Infelizmente, algumas delas se encontraram. Dessa colisão surgiu o Matrix.'
assert all(any(s in a['text'] for a in clips) for s in ['Gigica, namorada dele','Santi, namorado da Nath','cachorro Orelha','Oliver Tree','voltou a conversar com o Reggie','Cinquenta por cento Nana','E ESSE FILHO DA PUTA AÍ VAI ME AJUDAR A ENTENDER A PORRA TODA.'])
assert (root/'assets/nico.webp').read_bytes()==(root.parent/'matrix/file_00000000b724920e83e179f4048510cb.webp').read_bytes()
assert 'const film='+(root/'timing.json').read_text() in (root/'index.html').read_text()
assert not re.search(r'\b(kanji|leonardo|thay|thai|red)\b',(root/'matrix.pt.srt').read_text(),re.I)
print('29 registros, 22 sequências,',len(clips),'deixas,',sum(bool(a['lip']) for a in clips),'com voz direta.')
