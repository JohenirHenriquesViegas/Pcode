"""Revisão integral do arquivo entregue. Executar a partir da raiz do projeto."""
import av,json,sys,subprocess
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.io.wavfile import read
import numpy as np
root=Path(__file__).parent
f=sys.argv[1];out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
film=json.loads((root/'timing.json').read_text())
cuts=film['cuts']
vid=av.open(f)
st=vid.streams.video[0];st.thread_type='AUTO'
assert (st.width,st.height,st.average_rate)==(1280,720,30)
samples=set(range(12,int(film['dur']*30),75))
samples.update(round(30*(a['t']+a['d']*.5)) for a in cuts)
samples.update(round(30*(t+.68)) for t,j in film.get('cards',[]))
samples.add(round(30*film['dur'])-1)
print('Amostras visuais:',len(samples))
W,H=224,126
count=0;prev=None;flat=[];freeze=[];since=0
for n,frame in enumerate(vid.decode(st)):
 assert abs(frame.time-n/30)<.002
 lum=np.frombuffer(frame.planes[0],dtype=np.uint8).reshape(-1,frame.planes[0].line_size)[:720:8,:1280:8].astype(np.int16)
 if lum.max()<50 or lum.std()<3:flat.append(n)
 if prev is None or np.mean(np.abs(lum-prev))>.16:
  if n-since>=45:freeze.append((round(since/30,2),round(n/30,2)))
  since=n
 prev=lum
 if n in samples:
  k=count%48
  if k==0:sheet=Image.new('RGB',(6*W,8*(H+15)))
  x=(k%6)*W;y=(k//6)*(H+15)
  sheet.paste(frame.reformat(width=W,height=H,format='rgb24').to_image(),(x,y))
  a=next(a for a in reversed(cuts) if a['t']<=n/30)
  ImageDraw.Draw(sheet).text((x,y+H),f'{n/30:.2f}   C{a["s"]} / {a["i"]}',fill='white')
  if k==47 or n==max(samples):sheet.save(out/f'film-{count//48}.jpg',quality=92)
  count+=1
assert n+1==round(film['dur']*30) and len(samples)==count
print('Quadros:',n+1,'Escuros ou uniformes:',flat[:30],len(flat),'Baixo movimento:',freeze)
r,ref=read(root/'assets'/'mix.wav')
pcm=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',f,'-vn','-ar',str(r),'-ac','1','-f','s16le','-']),np.int16)
assert abs(len(pcm)-len(ref))<1024
scores=[]
for a in cuts:
 sl=slice(int(a['t']*r),int((a['t']+a['d'])*r))
 if np.std(ref[sl])>0:scores.append((np.corrcoef(pcm[sl],ref[sl])[0,1],a['i']))
print('Áudio:',len(pcm)/r,'s; pico PCM:',np.max(np.abs(pcm.astype(int))),'correlação mínima por fala:',min(scores),'falas:',len(scores))
assert min(scores)[0]>.93
