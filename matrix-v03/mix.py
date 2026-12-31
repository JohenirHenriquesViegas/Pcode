from pathlib import Path
import json,numpy as np,os,warnings,subprocess
from scipy.io import wavfile
from scipy import signal
os.chdir(Path(__file__).parent)
warnings.filterwarnings('ignore',category=wavfile.WavFileWarning)
R=24000
rng=np.random.default_rng(303)
source={a['i']:a for p in ['../matrix/cuts.json','novas.json'] for a in json.load(open(p))}
seq=[[98],[108,1010,129,113,1011],[125,141,1012,130,134,1013,1014,138],[1000,1150,1151,1152],[1001,154,155,1020,156,149,1030,1040,1021,1031,1041,1022,1023,1050,162],[1060,1061,1070,176],[169,1071,1072,172],[1153,1080,1081,1090,1091,1092,1094,1093],[1100,1101,217,228],[1102,248,244,1103,264,266],[277,278,279,280],[290,293,295,296,299,1110],[310,1160,311,313,1161,321],[327,330,251,252,253,254,1120,1111,342,334,335,337,339],[348,349,350,352,356,359,353,1130],[1121,1114,1122,1113,1123,376,1112],[391,393,394,449,399],[1131,1132,1133,1134],[419,423,1140,430,1124,1141],[439,442,1051,1142,444,448,339,451,1143,1144],[466,468],[157,475,476,478,482]]
gaps={98:.23,129:.8,113:.45,138:.85,1152:1,155:.72,1041:.58,1060:1.55,1061:.7,176:.9,1072:.45,1080:1.9,1090:.8,1091:.75,1092:.65,1093:1,1100:.84,228:1.4,244:3.7,1103:.65,266:1,280:1,1110:.67,311:.7,1161:1,254:5.4,1111:.55,356:.72,1122:4.2,1113:2.9,1112:.7,449:2,399:1,1131:1.45,1133:5.7,1134:.62,423:.5,1141:.84,451:1.2,1144:1,468:2,476:.8,478:.76,482:10}
actors=dict(J='joao',E='elias',S='santine',N='nathally',I='isa',K='kaylane',M='mineiro',A='nave',P='locutor',T='tavin',D='dash')
new={'Leda':'sol','Aoede':'julia','Sadachbia':'john','Puck':'joao','Orus':'elias','Algenib':'locutor','Fenrir':'tavin'}
cuts=[];audio={};t=0
# Alternativas de montagem: falas equivalentes da V02 ou intertítulo de quadrinhos
subs={1150:207,1153:184,1121:369,1122:371,1123:374,1134:411,1124:431,1141:432}
for s,group in enumerate(seq,1):
 for i in group:
  k=subs.get(i,i)
  if k>=1120 or k==1081:
   d={1081:1.6,1151:3.9,1152:2.7,1160:1.8,1161:4,1120:2,1130:2.6,1131:3,1132:2.15,1133:3,1140:5.5,1142:2.6,1143:2.1,1144:5.4}[i]
   cuts.append(dict(i=i,t=t,s=s,d=d,actor='intertitulo',lip=[],text=''));t+=d+gaps.get(i,.18);continue
  a=source[k].copy();a['i']=i;path=Path('takes' if k>=1000 else '../matrix/takes')/f'{k}.wav'
  r,y=wavfile.read(path);assert r==R
  if i==1080:y=np.r_[y,wavfile.read("takes/1081.wav")[1]]
  if i==1011:y=np.r_[y,wavfile.read("takes/1012.wav")[1][:168*240]]
  if i==1012:y=y[168*240:]
  if i==1030:y=y[:321*240]
  if k==432:y=y[:int(1.414*R)]
  if i not in [129,157,310,311,313]:
   amp=np.std(y[:len(y)//240*240].reshape(-1,240),axis=1);nz=np.where(amp>max(34,amp.max()*.012))[0]
   start=max(0,nz[0]-(1 if i==98 else 6));stop=nz[-1]+12
   keep=np.ones(len(y),bool)
   for b,e in np.flatnonzero(np.diff(np.r_[0,amp<max(30,amp.max()*.009),0])).reshape(-1,2):
    if b>start and e<stop-11 and e-b>41:keep[(b+16)*240:(e-14)*240]=False
   keep[:start*240]=False;keep[stop*240:]=False;y=y[keep]
   if i==98 or len(y)>R*6:y=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-f','s16le','-ar','24000','-i','-','-af','atempo='+('1.13' if i==98 else '1.055'),'-f','s16le','-'],input=y.tobytes()),'<i2')
  y=y.astype(float)/32768;y=np.tanh(y*.137/np.sqrt(np.mean(y*y)))
  y[:80]*=np.linspace(0,1,80);y[-260:]*=np.linspace(1,0,260)
  audio[i]=y
  a.update(actor=actors[a['w']] if k<1000 else 'locutor' if i in [1080,1081] else new[a['v']],s=s,t=round(t,4),d=round(len(y)/R,4),lip=[round(min(1,np.std(y[k:k+800])*6),2) for k in range(0,len(y),800)])
  cuts.append(a);t+=len(y)/R+gaps.get(i,.25)
  print(i,round(a['t'],2),round(a['d'],2))
dur=np.ceil(t*30)/30
B={a['i']:a for a in cuts}
def at(i,k=0):return B[i]['t']+k
def end(i,k=0):return at(i,B[i]['d']+k)
cards=[]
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
 i=a['i']
 if i not in audio:continue
 y=audio[i]
 put(voice,a['t'],y)
 if i in (264,423):
  for j in range(1,6):put(voice,a['t']+.13*j,y*.41**j)
json.dump(dict(cuts=cuts,dur=dur),open('timing.json','w'),ensure_ascii=False)
for i in [129,141,154,155,157,1010,1150,1041,1091,1092,1101,293,356,359,394,451,475,1143]:ping(at(i))
for i in [113,1012,1061,176,1153,248,264,266,290,310,339,376,423,1143]:boom(at(i))
for i in [108,125,134,1000,1001,149,1050,1071,1090,228,1102,277,293,311,327,348,1121,391,1131,419,439,466,482]:hit(at(i)-.31,2200,.4,.085,'air')
for i in [290,293,327,330,348,356,1133,419,1144]:
 for j in range(4):hit(at(i,.067*j),4400,.16,.055,'air')
for j in range(13):hit(at(1061,-1.26+j*.26),650+j*94,.23,.18,'air');hit(at(1061,-1+j*.26),130,.21,.08,'drum')
for j in range(10):ping(at(98,3.8+j*.17),440+44*j)
boom(end(98,-.78));boom(end(482));ping(end(1161,-.33));ping(end(1122,3.25));ping(end(1113,1.6));ping(end(1113,2.4))
for j in range(2):put(fx,end(254,.65+j*1.86),audio[254]*(.78-.17*j))
put(fx,end(482,7.2),audio[254]*.75);put(fx,at(466,9),audio[172]*.32)
# Ações curtas sem locução e reprises do arquivo de João.
for i in [1081,1151,1152,1160,1161,1120,1130,1131,1132,1133,1140,1142,1143,1144]:
 hit(at(i),266,.18,.067,'drum');hit(at(i),2650,.21,.058,'air')
for j in range(7):hit(at(1152,j*.16),500+56*j,.16,.052,'slide')
for j in range(13):hit(at(1131,1.44+j*.082),380+45*j,.06,.042)
hit(at(1132),960,.44,.099,'slide');hit(at(1133,2.23),72,.61,.17,'drum')
for j in range(6):ping(at(1140,j*.77),590+j*45)
for j in range(4):ping(at(1143,.3+j*.32),490+j*135)
put(fx,at(1144,.3),audio[449]*.68)
for j in range(3):put(fx,at(1144,1.51+j*.76),audio[449][-17300:]*(.4-.1*j))
for j in range(3):hit(at(1144,3.7+j*.14),[165,249,330][j],1.83,.05,'pad')
hit(at(1081,.38),1200,1.32,.06,'air');hit(at(1081,.21),95,.4,.11,'drum')
for j in range(6):hit(at(1093,j*.43),600+j*137,.36,.055,'slide')
for j in range(3):hit(at(1161,1.3+j*.17),1180,.1,.04)
for j in range(7):hit(at(423,j*1.02),41,1.54,.147,'drum')
for j in range(4):
 x=np.arange(round(R*(.15 if j<3 else .72)))/R
 put(fx,end(1080,.18+.22*j),.15*np.sin(2*np.pi*(480+j*55+9*np.sin(45*x)-120*x)*x)*abs(np.sin(np.pi*x/x[-1]))**.6)
for j in range(8):hit(at(1153,j*.95),1500,1.6,.082,'air')
for j in range(6):put(fx,end(228,-2+j*.31),wave(900-80*j,.46)[::-1]*.05)
for j in range(7):hit(at(310,j*.57),1320+j*44,1.67,.015,'pluck')
for start,stop,bpm,key,mode in [(0,5.8,112,38,0),(end(98,-2),at(129),115,41,1),(at(113),at(138),121,40,1),(at(1000),at(1021),109,43,2),(at(1022),end(1060),124,40,1),(at(1061),at(176),139,39,4),(at(169),at(172),117,42,3),(at(1153),at(1080),150,43,4),(at(1094),at(1101),129,41,1),(at(217),at(248),97,43,2),(at(244),at(264),119,41,3),(at(264),at(277),114,38,4),(at(277),at(280),107,42,3),(at(290),at(1110),115,41,3),(at(310),at(321),82,45,2),(at(327),at(254),121,42,3),(at(1120),at(339),121,42,3),(at(348),at(353),126,39,3),(at(1121),at(376),82,45,4),(at(391),at(1131),109,41,3),(at(1133),at(1134),82,42,4),(at(419),end(1140),109,38,4),(at(439),at(442),116,42,3),(at(444),at(1143),118,42,3),(at(466),at(157),112,41,1),(at(478),dur-3.5,94,38,0)]:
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
