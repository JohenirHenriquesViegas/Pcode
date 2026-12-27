from pathlib import Path
import os,json,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
os.chdir(Path(__file__).parent)
R=24000
starts=[0,3,5.8,13.85,23.45,42.95,46.55,48.7,54.5,60.6,63.15,70.5]
D=73
def track():return np.zeros((R*D,2))
music,voice,fx=track(),track(),track()
rng=np.random.default_rng(84)
def add(tr,t,v,pan=0):
    i=round(t*R); z=tr[i:i+len(v)]
    z+=v[:len(z),None]*np.sqrt([1-pan,1+pan])
def time(d):return np.arange(round(d*R))/R
def noise(d,lo,hi):
    v=sosfilt(butter(2,[lo,hi],fs=R,btype='band',output='sos'),rng.normal(size=round(d*R)))
    return v/v.std()
def env(x,a,b):return (1-np.exp(-x/a))*np.exp(-x/b)*np.clip((x[-1]-x)*20,0,1)
words=json.loads(Path('assets/tempos.json').read_text())
lines=[]
duck=np.ones(len(music))
for i,t in enumerate(starts):
    r,v=wavfile.read(f'assets/v{i}.wav')
    assert r==R
    v=sosfilt(butter(2,75,fs=R,btype='highpass',output='sos'),v/32768.)
    v=.79*np.tanh(v*.158/np.mean(v*v)**.5)
    v[-120:]*=np.linspace(1,0,120)
    add(voice,t,v,[0,0,.12,-.12,-.05,.1,-.13,0,0,0,0,0][i])
    amp=np.sqrt(np.mean(v.reshape(-1,240)**2,axis=1))
    lines.append(dict(t=t,d=len(v)/R,w=words[i],amp=np.round(amp,3).tolist()))
    x=time(D)-t;duck=np.minimum(duck,1-.42*np.clip(np.minimum((x+.2)/.2,(len(v)/R+.45-x)/.45),0,1))
Path('assets/cues.js').write_text('window.cues='+json.dumps(lines,ensure_ascii=False)+';')
# Piano feutré, cordes et résonance sympathique
def note(t,n,level,pan=0,pad=False,d=4.8):
    x=time(d);p=2*np.pi*x*440*2**((n-69)/12)
    if pad:
        v=sum(np.sin(p*f+.12*np.sin(x*14+i)) for i,f in enumerate([.997,1.003,1,2.001]))*.35
        v*=np.sin(x*np.pi/d)**1.55
    else:
        v=sum(np.sin(p*f)*a*np.exp(-x*b) for f,a,b in [(1,1,.52),(1.001,.32,.6),(2.002,.31,1.3),(3.007,.16,2.2),(4.02,.05,3.3)])
        v*=env(x,.007,2.7)
        v+=noise(d,600,2100)*env(x,.002,.017)*.048
    add(music,t,level*v,pan)
chords=[[38,57,60,65,69],[34,53,57,60,65],[41,55,57,60,64],[36,52,55,62,67],[43,53,58,62,69],[38,53,57,64,69],[34,53,60,62,69],[36,55,60,64,67]]
for j,t in enumerate(np.arange(.08,69,3.4)):
    ch=chords[([0,0,1,2,4,3,5,6,2,4,1,3,0,6,2,3,1,2,4,7,2])[j]]
    gain=.024 if j<4 else .029 if j<16 else .045
    note(t,ch[0],gain)
    for k,h in enumerate([2,4,1,3,2,4,3,1]):
        if (j<4 and k not in [0,3]) or (j<12 and k%2):continue
        note(t+k*.425+.02,ch[h]+(12 if k==5 else 0),gain*(.83-.046*k),(-1)**h*.38)
    if j>=3:
        for k,n in enumerate(ch[:4]):note(t-.6,n,gain*.65,(-1)**k*.56,True,5.3)
for j,n in enumerate([41,48,57,60,67,69,72]):note(69+j*.105,n,.027,.1*j-.32)
for delay,g in [(.11,.13),(.213,.105),(.407,.09),(.612,.08)]:
    o=int(R*delay);music[o:]+=music[:-o,::-1]*g
music*=duck[:,None]
def rustle(t,d,g,pan=0,lo=340,hi=3100):
    x=time(d);add(fx,t,noise(d,lo,hi)*np.sin(np.pi*x/d)**2*g*(.8+.2*np.sin(59*x)),pan)
def hit(t,g,pan=0):
    x=time(.36)
    add(fx,t,g*env(x,.002,.066)*(np.sin(2*np.pi*x*(88+53*np.exp(-x*30)))+.52*noise(.36,85,430)+.14*noise(.36,1000,4100)),pan)
    rustle(t-.065,.167,.084*g,pan)
for t,g,p in [(1.03,.24,-.15),(1.29,.14,.2),(6.74,.11,.18),(10.6,.085,0),(15.9,.09,-.23),(19.5,.13,0),(48.55,.08,.2)]: hit(t,g,p)
for t,p in [(2.32,.52),(11.9,-.56),(21.35,-.33),(39.15,.45),(41.65,.28),(43.66,-.55),(45.2,-.52)]:
    for k in range(5):hit(t+k*.51,.044+.017*k,p*(1-.1*k))
for t in [0.32,1.04,3.8,5.48,6.37,9.4,11.95,15.48,17.37,19,22.5,26.4,32,38.4,40.8,42.55,44.5,46,48,54.85,55.89]:
    rustle(t,.54,.011,.27*np.sin(t))
for t in [1.87,4.95,10.27,17.92,22.18,47.82,59.55,68.98]:rustle(t,.62,.014,0,520,1540)
for k in range(2):add(fx,0,noise(D,75,480)*.002,(-1)**k*.85)
mix=music+voice+fx
mix*=np.clip((D-time(D))/1.24,0,1)[:,None]
mix*=.72/np.max(abs(mix))
wavfile.write('assets/mix.wav',R,np.int16(32767*mix))
