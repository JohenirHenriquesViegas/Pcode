"""Original score and foley, each cue measured from voz.wav. PCM stereo."""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
R=24000
r=np.random.default_rng(1697)
bus=np.zeros((int(R*146.5),2))
def add(at,x,pan=0):
 i=int(at*R); y=x[:len(bus)-i];bus[i:i+len(y)]+=y[:,None]*np.sqrt([1-pan,1+pan])
def tone(at,d,f,v,dec=4,p=0,bend=0,attack=.005):
 t=np.arange(int(R*d))/R
 add(at,v*np.sin(6.283185*(f*t+bend*(1-np.exp(-t*27))/27))*np.exp(-dec*t/d)*np.minimum(1,t/attack)*np.minimum(1,(d-t)/.05),p)
def air(at,d,f,v,p=0,shape=1):
 t=np.arange(int(R*d))/R
 x=sosfilt(butter(2,[f*.3,f],fs=R,btype='band',output='sos'),r.normal(size=len(t)))
 add(at,v*x/x.std()*np.sin(t/d*np.pi)**shape,p)
def chime(at,f,v=.023,p=0):
 for k,a in [(1,1),(2.01,.43),(3.94,.19),(5.23,.12)]:tone(at,1.2/k**.5,k*f,v*a,6,p)
def clack(at,f=280,v=.045):
 p=r.uniform(-.45,.45)
 tone(at,.21,f,v,9,p,1.2*f,.001);air(at,.054,4300,v*.46,p)
for j in range(73):
 a=j*2
 if 52<=a<56 or a>=142:continue
 f=[146.83,174.61,130.81,98,116.54,130.81][(j//2)%6]
 dark=46<=a<76
 for k in [1,1.501,2.003]:
  tone(a,3.6,f*k,.009 if k==1 else .0045,2,(k-1.4)*.45,0,.68)
 for i in range(4):
  t=a+i*.5
  if 21<=t<32 or 131<t<138:continue
  if i%2==0 or 80<t<97:
   tone(t,.39,63,.045,6,0,105)
   air(t+.235,.10,9000,.004,-.32)
  if i%2:clack(t,193,.014)
  if not dark and (i+j)%3!=1:chime(t+.13,f*[2,3,4,2.25,3,4,2,1.5][(j*3+i)%8],.009,(-1)**i*.5)
for a,d in [(17,24),(79,18),(105,7),(115,15),(134,12.5)]:
 for p in [-.6,.6]:
  for i in np.arange(a,a+d-1.8,1.4):air(i,2.6,1320,.006,p)
for a in [19.4,22.4,24.5,92,95.2,125.3,127,142.8]:
 for j in range(3):tone(a+j*.16,.18,1720+j*215,.012,3,.5,-700,.04)
for a in [1.8,4.2,5.85,7.45,12.6,15.6,19,21.32,25.97,31.75,35.2,39,46.3,53.45,57.36,65.1,70.3,75.4,79.76,85,91,95.9,97.9,103,105.36,110.3,113,117.7,122.3,131.54,135,139,142.4]:
 air(a-.39,.64,r.uniform(410,1700),.016,-.3,2);air(a-.16,.38,3100,.009,.45,3)
for a in [2.95,5.9,13.2,26.2,33.7,41.4,47.2,53.45,60,62.25,67.6,78.5,82.7,88.5,97.95,103.1,111.6,131.6,143.85]:
 tone(a,1,59,.089,5,0,138);air(a,.21,590,.035)
for a in [1.17,4.52,9.96,10.71,11.63,16.4,16.82,19.42,28.35,29.3,30.2,32.3,33.45,43.8,50.9,53.44,55.4,61.4,71.8,73,73.82,80.45,82.1,82.4,82.7,83,83.41,83.74,84.2,86.2,87.1,88.42,90.1,100.4,102.4,111.6,113.46,114.45,115.6,120.2,123.6,127.6,137.5,142.42]:
 clack(a,r.uniform(125,520))
for a in [7.45,13,40.5,46.5,58.75,65.32,81.7]:
 for i in range(11):clack(a+i**1.4*.046,480+29*i,.013)
for a in [6.1,7,20.4,26.35,53.5,76.1,78.6,96.2,101.5,110.8,135.4,143]:
 for i in range(5):air(a+i*.085,.11,2200,.009,i*.2-.4)
for a in [35.4,84.7,89,107.3,118.2,129,143.9]:
 tone(a,1.55,167,.023,2,0,-3,.19);tone(a,1.4,251,.016,2,.2,-3,.22)
for a in [76.3,77,78.6,83.5,84.1,88.57,91.5,112.1,130,144.1]:
 chime(a,r.choice([587,880,1174]),.033)
for i in range(63):tone(80+i*.16,.28,85,.022,3,-.3,21)
for i in range(18):clack(95.85+.107*i,180+(i%3)*98,.032)
tone(53.45,.75,79,.063,3,0,750)
for k in [1,1.5,2,3]:tone(143.76,2.65,146.83*k,.019/k,2,.12,0,.23)
bus*=np.clip(np.arange(len(bus))[::-1]/(R*.76),0,1)[:,None]
print('peak/rms',abs(bus).max(),np.sqrt(np.mean(bus**2)))
write('assets/som.wav',R,np.int16(bus*32767))
