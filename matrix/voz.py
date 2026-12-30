import re,subprocess as sp,json,time,os
from pathlib import Path
os.chdir(Path(__file__).parent)
doc=['']+Path('../briefs/matrix/MATRIX-ROTEIRO-FINAL.md').read_text().splitlines()
cast={'J':('Puck','young adult from Rio, casual, witty, spontaneous comic commentary, amused then exasperated'),'E':('Orus','young adult male from Bahia, warm baritone, dry teasing delivery with a smile'),'A':('Kore','precise robotic female system announcement'),'D':('Umbriel','calm adult, almost sleepy'),'S':('Aoede','young adult, playful friendly teasing'),'N':('Leda','young adult, happy greeting'),'T':('Fenrir','young man, casual gamer, mischievous'),'P':('Algenib','deep luxurious seductive adult male commercial announcer, slow and velvety'),'M':('Achird','young man, deadpan serious, innocent'),'U':('Zubenelgenubi','young adult male, thoughtfully puzzled'),'I':('Callirrhoe','young woman confused and amused'),'C':('Charon','mature solemn scientific documentary narrator'),'K':('Sulafat','young woman from Minas, dry sarcasm')}
groups=dict(E=[264,278,280,295,337,359,371,374,393,423,431,448,475],A=[129,157],D=[138],S=[154,251,253],N=[155],T=[169,172],P=[221,310,311,313],M=[252,254],U=[318],I=[349,351,352,353],C=[406],K=[335])
lines={i:s.split('“')[1].split('”')[0] for i,s in enumerate(doc) if re.match(r'^(“|\*\*[^*]+\*\* “)',s) and 98<=i<=482 and i not in (332,408,426)}
lines.update({98:lines[98]+' '+doc[99][:-1],141:'Tem até servidor no Mine, mano.',154:'Oi, bb!',155:'Oi, amor!',335:'se vc fosse confiável eu te contaria a situação',338:'Mas força o sotaque de mineiro'})
gaps={98:2,109:2,113:.9,138:1.4,149:2.1,155:.8,162:1,169:1.2,172:1.4,184:1,193:1.6,196:3.7,207:1,228:7.6,236:2.2,248:1,254:3.4,266:1.5,280:1.2,293:.7,296:1,302:1,311:1.1,313:1,318:1.5,321:1.4,335:1.5,337:.8,339:1,353:.6,359:2,371:.8,373:.9,374:.8,376:1,379:1,393:.8,399:3,406:4.4,411:1,419:1,423:1.2,432:1,439:3,444:1.7,449:1.3,451:2,466:.9,468:2,476:1.2,478:1.6,482:11}
cuts=[]
for i,x in sorted(lines.items()):
 who=next((k for k,v in groups.items() if i in v),'J')
 style='Brazilian Portuguese, natural acting, clear diction. '+cast[who][1]+'. '
 if i in (264,423):style+='Grand theatrical medieval proclamation, booming, rage building into a furious shout on ASTRY.'
 if i in (248,266,339,376,432):style+='Explosive shocked comic outburst, shout the uppercase words!'
 if i in (98,369,482):style+='Slow, solemn, epic nature documentary with dramatic pauses.'
 if i in (113,156,176,321,411,476):style+='Stunned, quietly incredulous.'
 if i in (466,468,478):style+='Sincere, laugh a little, warm and intimate.'
 cuts.append(dict(i=i,s=sum(l.startswith('### CENA') for l in doc[:i]),w=who,v=cast[who][0],style=style,text=x,gap=gaps.get(i,.38)))
Path('cuts.json').write_text(json.dumps(cuts,ensure_ascii=False,indent=1))
for a in cuts:
 i=a['i'];f=f'takes/{i}.wav'
 if Path(f).exists():continue
 t=a['text'].replace(' q ',' que ').replace('vc','você').replace('bb!','bebê!').replace('n sei','não sei').replace('!namorar','namorar').replace('henrikkk','Henrik').replace('Uiu','Uiu').strip('.')
 for n in range(4):
  r=sp.run(['node','../scripts/gemini_tts.mjs',f,a['v'],a['style']],input=t,text=True,capture_output=True)
  if not r.returncode:break
  print(i,re.findall('429|503|400|403|500|WAV|áudio',r.stderr)[:5],flush=True)
  if '429' in r.stderr and 'PerDay' in r.stderr:raise SystemExit('quota diária')
  time.sleep(61 if '429' in r.stderr else 5)
 else:raise SystemExit(i)
 print(i,Path(f).stat().st_size,flush=True)
