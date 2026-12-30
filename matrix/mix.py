from pathlib import Path
import json,numpy as np,os,warnings
from scipy.io import wavfile
from scipy import signal
os.chdir(Path(__file__).parent)
warnings.filterwarnings('ignore',category=wavfile.WavFileWarning)
R=24000
rng=np.random.default_rng(22)
cuts=json.load(open('cuts.json'))
audio={};t=0
for a in cuts:
 i=a['i'];r,y=wavfile.read(f'takes/{i}.wav');assert r==R
 y=signal.sosfilt(signal.butter(2,74,'highpass',fs=R,output='sos'),y.astype(float)/32768)
 if i==432:y=y[:int(1.414*R)]
 nz=np.where(abs(y)>.012*max(abs(y)))[0]
 y=y[max(0,nz[0]-2200):nz[-1]+4300] if i!=98 else y
 y=np.tanh(y*.145/np.sqrt(np.mean(y*y)))
 y[:160]*=np.linspace(0,1,160);y[-300:]*=np.linspace(1,0,300)
 audio[i]=y
 a.update(t=round(t,4),d=round(len(y)/R,4),lip=[round(min(1,np.std(y[k:k+800])*6),2) for k in range(0,len(y),800)])
 t+=len(y)/R+a['gap']
dur=np.ceil(t*30)/30
B={a['i']:a for a in cuts}
def at(i,k=0):return B[i]['t']+k
def end(i,k=0):return at(i,B[i]['d']+k)
cards=[]
for i,k,j in [(113,.1,0),(125,.25,1),(134,.1,2),(134,3,10),(149,.2,6),(149,3,17),(149,-1.9,3),(154,-.25,9),(156,-.4,8),(162,.25,4),(172,.3,16),(184,.4,11),(189,.15,24),(193,-.15,23),(196,-3.5,28),(196,-1.8,14),(207,.12,21),(217,.15,18),(221,0,19),(228,0,15),(228,-7.5,12),(228,-6,13),(228,-4.5,25),(228,-3,22),(228,-1.5,26),(236,0,27),(236,-2,5),(244,.12,20),(264,.05,7),(290,2,29)]:
 cards.append([round(at(i,k) if k>=0 or k>-.5 else end(i,B[i]['gap']+k),3),j])
json.dump(dict(cuts=cuts,cards=cards,dur=dur),open('timing.json','w'),ensure_ascii=False)
print('Duration',dur,[(a['s'],a['t']) for a in cuts if not any(b['s']==a['s'] and b['i']<a['i'] for b in cuts)])
music=np.zeros(int(dur*R),np.float32);fx=music.copy();voice=fx.copy()
def put(bus,start,y):
 n=round(R*start);m=min(len(y),len(bus)-n)
 if n>=0 and m>0:bus[n:n+m]+=y[:m]
def wave(f,d,kind='pluck'):
 x=np.arange(round(d*R))/R;p=2*np.pi*f*x
 if kind=='pad':y=.54*np.sin(p)+.28*np.sin(1.004*p)+.23*np.sin(2.001*p)+.1*np.sin(3*p);return y*np.sin(np.pi*x/d)**1.35
 if kind=='drum':return np.sin(p+16*(1-np.exp(-55*x)))*np.exp(-9*x)
 if kind=='air':return signal.sosfilt(signal.butter(2,f,fs=R,output='sos'),rng.normal(size=len(x)))*np.sin(np.pi*x/d)**2
 if kind=='slide':return np.sin(p*(1-.43*x/d))*np.sin(np.pi*x/d)
 return (np.sin(p)+.35*np.sin(2.003*p)+.19*np.sin(3.01*p)+.08*np.sin(5*p))*np.minimum(1,300*x)*np.exp(-5*x/d)
def hit(t,f,d=.32,g=.09,k='pluck'):put(fx,t,wave(f,d,k)*g)
def boom(t):
 hit(t,57,1,.33,'drum');hit(t,1000,.38,.24,'air');hit(t-.32,3300,.33,.1,'air')
def ping(t,f=780):
 hit(t,f,.21,.09);hit(t+.09,f*1.5,.4,.056)
for a in cuts:
 i=a['i'];y=audio[i]
 put(voice,a['t'],y)
 if i in [264,423,129,157]:
  for j in range(1,6):put(voice,at(i,j*(.102 if i in (264,423) else .034)),y*.38**j)
for t,j in cards:hit(t,1900,.12,.09,'air');hit(t+.06,300+j*11,.25,.065)
for t in [13.35,at(113)-.1,end(138),end(162)-.35,at(184),at(248),at(264),at(310),at(339),end(399),at(423),at(432),end(482),end(482,9.8)]:boom(t)
for j in range(12):ping(8.65+j*.19,590+(j%4)*146)
for i in [109,129,141,157,172,193,196,207,221,285,293,356,359,394,449,475]:ping(at(i),650)
for i in [113,125,134,169,189,228,244,266,290,311,327,348,369,391,406,419,466,482]:hit(at(i)-.38,2200,.5,.083,'air')
for i in [371,374,376,379]:hit(end(i),760,.36,.09,'slide')
for j in range(3):
 hit(at(236,j*.32),330,.17,.08);hit(end(439,.65+j*.23),3670,.12,.034,'slide')
for i in [154,155,318,335,349,351,352,353,451]:hit(at(i),1070,.12,.06)
for i in [196,207,217,228,236,293,399,406,439,451]:
 for j in range(6):hit(end(i,j*.15),200+j*90,.28,.04)
hit(end(149,-1.3),915,.47,.09);hit(end(109),620,.95,.075,'slide')
for j in range(2):put(fx,end(254,.32+j*1.35),audio[254]*(.67-.19*j))
for i in (119,125,162,189,217,466):
 for j in range(int(B[i]['d']*2.5)):
  hit(at(i,.4*j),104+12*(j%2),.092,.034,'drum');hit(at(i,.4*j),940,.12,.032,'air')
for i in (172,196,207,313,406,475):
 for j,fr in enumerate([392,587,784,988,1175]):hit(at(i,.073*j) if i!=406 else end(i,.073*j),fr,.9,.039)
for i in (109,141,266,478):
 hit(end(i,-.65),980,1.32,.13,'air')
for i in (169,172,176,399):
 for j in range(5):hit(at(i,.4*j),1390+530*j,.27,.086,'air')
for j in range(10):hit(at(125,j*.78+.7),87+j*18,.26,.062,'drum')
for j in range(4):
 hit(end(228,.2+j*1.5),783,.25,.068);hit(end(228,.32+j*1.5),523,.25,.052)
for n in range(6):hit(at(184,-.9+n*.94),1700,1.95,.084,'air')
for f in [196,293.66,392,493.88,587]:hit(end(406,-.5),f,2.46,.035,'pad')
for j in range(7):hit(at(423,j*1.02),41,1.54,.147,'drum')
hit(end(423,.31),282,.22,.047,'slide')
for j in range(7):hit(at(310,j*.57),1320+j*44,1.67,.015,'pluck')
put(fx,at(466,4),audio[172]*.28)
for start,stop,bpm,key,mode in [(0,7.26,78,38,0),(10.8,at(108),85,38,0),(at(108),at(184),114,41,1),(at(184),at(189),152,43,4),(at(189),at(193),122,41,1),(at(196),at(217),95,43,0),(at(217),at(244),128,45,2),(at(244),at(251),94,36,4),(at(264),at(277),110,38,4),(at(277),at(290),115,42,3),(at(290),at(302),73,40,2),(at(310),at(318),84,45,2),(at(327),end(335),122,42,3),(at(339),at(348),107,36,4),(at(348),at(359),125,39,3),(at(369),at(379),134,45,1),(at(391),at(406),104,41,3),(at(406),end(406,2.5),68,43,0),(at(419),end(423),109,38,4),(at(430),end(439),116,42,3),(at(444),at(451),118,42,3),(at(466),at(475),112,41,1),(at(478),dur-1.5,84,38,0)]:
 b=60/bpm;bus=np.zeros(round((stop-start)*R),np.float32)
 for m in range(int((stop-start)/(4*b))+1):
  root=key+[0,-4,3,-2][m%4];ch=[0,3 if m%4==0 else 4,7,14]
  hz=lambda n:440*2**((root+n-69)/12)
  def note(z,n,d,g,k='pluck'):put(bus,(m*4+z)*b,wave(hz(n),d*b,k)*g)
  if mode!=3:
   for n in ch:note(0,n+12,4.4,.023 if mode!=4 else .033,'pad')
  for z,n in enumerate(([0,7,14,10,7,15,14,7],[12,7,0,19,7,15,10,3],[0,7,15,19,26,19,15,7],[0,12,3,7,19,12,7,15],[0,0,7,0,3,3,7,10])[mode]):
   if mode in [0,3] and z in [1,4,7]:continue
   note(z*.5,n+(12 if mode!=4 else 0),[2.8,.66,2,.48,.86][mode],.036)
  for z in ([0,1.5,2.75] if mode in (1,4) else [0,2]):
   note(z,0,1.45,.06)
   if mode in (1,4):put(bus,(4*m+z)*b,wave(58,.42,'drum')*.09)
  for z in ([1,3] if mode!=4 else [1,2.5,3,3.5]):put(bus,(4*m+z)*b,wave(4200,.12,'air')*.032)
 bus[-4800:]*=np.linspace(1,0,4800);put(music,start,bus)
duck=np.minimum(1,signal.fftconvolve(abs(voice),np.ones(7200,dtype='f')/420,mode='same'))
mix=voice+fx+music*(1.17-.49*duck)
mix=signal.sosfilt(signal.butter(4,9100,fs=R,output='sos'),mix)
for name,data in [('mix',mix),('dialog',voice)]:
 wavfile.write('assets/mix.wav' if name=='mix' else '/tmp/opencode/dialog.wav',R,(np.tanh(data*1.52)*23400).astype(np.int16))
