"""Foley e ambientes originais. Executar na venv do estúdio."""
from pathlib import Path
import os, numpy as np
from scipy import signal
from scipy.io import wavfile
os.chdir(Path(__file__).parent)
sr=24000
bus=np.zeros((round(sr*153.2),2))
rng=np.random.default_rng(40)
def sound(at,d,level,a,b=None,kind='tone',pan=0,attack=.005,decay=4):
    i=round(at*sr)
    x=np.arange(round(sr*d))/sr
    k=x/d
    if kind=='tone':
        phase=2*np.pi*(a*x+((b or a)-a)*x*k/2)
        y=np.sin(phase)+.18*np.sin(2*phase)+.09*np.sin(3*phase)
    else:
        y=signal.sosfilt(signal.butter(2,[a,b],fs=sr,btype='bandpass',output='sos'),rng.normal(size=len(x)))
        y/=max(.0001,np.std(y)*2.8)
    env=np.minimum(1,x/attack)*np.minimum(1,(d-x)/min(.25,d/4))*np.exp(-k*decay)
    bus[i:i+len(x)] += (level*env*y)[:,None]*np.array([1-pan*.65,1+pan*.65])
def clack(at,level=.05,pan=0):
    sound(at,.09,level,360,2900,'noise',pan)
    sound(at+.009,.16,level,180,72,pan=pan)
def air(at,d,level,a,b):
    sound(at,d,level,a,b,'noise',attack=min(.8,d*.4),decay=0)
def chime(at,a,level=.04):
    for j in range(3):sound(at,.63,level/(j+1),a*(1+j*1.015),pan=.2)
for at,d in [(0,25.6),(47.4,17.2),(70,31.7),(109.1,8.2),(120,18),(150.3,2.88)]:
    air(at,d,.017,110,950)
    sound(at,d,.009,98,99,attack=.3,decay=0)
for at in (1.96,32.64,40,61.7,62.42,63.29):
    sound(at,.24,.038,540,1370,pan=.4)
for at in (3.38,7.97,10.06,14.3,22.48,48.48,54.2,110.2,129.8,151.73):air(at,.35,.051,520,4800)
for at in (8.83,9.18,15.72,15.98):sound(at,.22,.042,152,135,decay=1)
for at,a in [(10.56,585),(16.79,710),(17.04,1040),(75.12,550),(77.05,880),(82.33,720),(82.53,1080),(125.65,860)]:chime(at,a)
for at in (0.03,4.06,10.94,20.1,23.89,50.93,51.89,55.52,56.42,57.38,60.93,65.48,87.21,96.78,97.25,98.05,112.1,114.42,117.08,152.57):clack(at,.067)
for at,d,f,g in [(24.7,2.26,80,403),(26,21.5,166,135),(28.4,9,250,209),(45.36,.65,90,420),(58.1,6,135,195),(110.7,6.6,66,190),(116.1,3.82,98,830),(119.9,12.2,163,146),(131.08,7.3,124,39)]:
    sound(at,d,.019 if d>4 else .034,f,g,attack=d*.61,decay=.3)
for at in [39,39.6,40.2,40.8,41.4,42,42.6,99.6,100.6,101.6,102.6,103.6,104.6,105.6,106.6,107.6,108.6]:
    sound(at,.08,.046,1350,930)
    sound(at+.02,.11,.032,640,655)
for at,l in [(45.74,.082),(117.4,.088),(138.43,.165)]:
    sound(at,.73,l,143,32,decay=3)
    sound(at,.58,l,90,5400,'noise',decay=6)
    for side in [-1,1]:sound(at+.04,.58,l*.27,1100,480+side*80,pan=side)
for i in range(10):
    clack(53.04+i*.24,.032,(-1)**i*.6)
    sound(55.62+i*.16,.4,.026,1140+i*33,pan=.2)
air(64.5,5.9,.041,280,2600)
for i in range(5):sound(66.1+i*.29,.17,.016,2080,3150-i*173,pan=-.6)
sound(68.25,2.74,.052,63,136,attack=.94,decay=0)
for at,d in [(55.6,8.9),(70,14.62),(89.46,12.1),(115.66,1.86),(131.7,6.69)]:
    air(at,d,.029,85,445)
    for i in range(int(d*4)):clack(at+i/4,.018,(-1)**i*.35)
for i in range(23):clack(80+i*.102,.026)
for i in range(5):clack(89.65+i*.77,.068)
for i in range(25):clack(114+3.51*(1-(1-i/25)**2),.037)
air(117.1,2.95,.091,120,2500)
for i in range(5):sound(131.92+i*.79,.28,.038,466,498,decay=.8)
air(135.85,2.62,.068,380,4400)
for i in range(3):sound(152.49+i*.051,.089,.058,400,6500,'noise')
wavfile.write('som.wav',sr,(np.clip(bus,-.32,.32)*32767).astype('<i2'))
