"""Faixa opcional em português, com o texto do roteiro e as pausas da montagem."""
import unicodedata,json,re,sys
from pathlib import Path
from difflib import SequenceMatcher
def key(w):
 return re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',w.lower()))
def tc(t):
 s,ms=divmod(round(1000*t),1000)
 return f'{s//3600:02}:{s//60%60:02}:{s%60:02},{ms:03}'
src=Path(__file__).parent
words=json.load(open(sys.argv[1]))
clips=json.loads((src/'timing.json').read_text())['cuts']
events=[]
for a in clips:
 t=a['t'];end=t+a['d']
 if a['i']==98:
  events.extend([(0,1.98,'O Brasil possui 26 estados,'),(1.98,6.46,'um Distrito Federal e milhões de pessoas\ncom acesso à internet.'),(6.56,9.64,'Infelizmente, algumas delas\nse encontraram.'),(9.68,12.69,'Dessa colisão surgiu o Matrix.')])
  continue
 ref=a['text'].split()
 if not ref:continue
 speech=[w for w in words if t-.12<=(w['start']+w['end'])/2<end+.1]
 idx={0:t,len(ref):end}
 for i,j,n in SequenceMatcher(None,list(map(key,ref)),[key(w['word']) for w in speech],autojunk=False).get_matching_blocks():
  for k in range(n):
   if i+k and t+.5<speech[j+k]['start']<end-.5:idx[i+k]=speech[j+k]['start']
 # Cada quebra interna se apoia em uma palavra reconhecida.
 def lines(start,stop):
  text=' '.join(ref[start:stop])
  if len(text)<=41:return text
  return min((' '.join(ref[start:j])+'\n'+' '.join(ref[j:stop]) for j in range(start+1,stop)),key=lambda s:max(map(len,s.splitlines())))
 best={0:(0,[])}
 for b in sorted(idx)[1:]:
  scores=[]
  for x,(cost,arr) in best.items():
   dur=idx[b]-idx[x];s=lines(x,b);length=max(map(len,s.splitlines()))
   if dur<.92 and (x!=0 or b<len(ref)):continue
   val=cost+1.5+max(0,length-42)**2+max(0,dur-5.4)**2+max(0,len(s)/dur-21)**2*.02
   if s[-1] not in '!?.,:;':val+=.84
   scores.append((val,arr+[(idx[x],idx[b],s)]))
  if scores:best[b]=min(scores)
 events+=best[len(ref)][1]
 if a['i']==254:events.append((end+.65,end+3.96,'[eco] Eu não sou de ninguém.'))
with (src/'matrix.pt.srt').open('w') as f:
 for k,(t,e,s) in enumerate(events,1):
  print(f'{k}\n{tc(t)} --> {tc(e)}\n{s}\n',file=f)
  if max(map(len,s.splitlines()))>44:print('Linha extensa:',t,s)
print(len(events),'legendas')
