"""Trilha original e efeitos sintetizados, em segundos da montagem."""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
from pathlib import Path
S=32000
rng=np.random.default_rng(53)
music=np.zeros(S*160);fx=music.copy()
def tone(a,d,f,g,k=0,drop=3,atk=.008,noise=0,bus=fx):
 start=round(S*a);n=min(round(S*d),len(bus)-start)
 t=np.arange(n)/S
 if noise:
  y=sosfilt(butter(2,noise,fs=S,output='sos'),rng.normal(size=n))
  y/=max(.01,np.std(y))*2
 else:y=np.sin(6.283185*(f*t+k*(1-np.exp(-16*t))/16))
 bus[start:start+n]+=y*g*np.minimum(1,t/atk)*np.exp(-drop*t/d)*np.minimum(1,(d-t)/.025)
def hit(a,v=1):
 tone(a,.86,53,.17*v,142,5)
 tone(a,.62,0,.16*v,noise=870)
 tone(a,.18,0,.07*v,noise=7500)
def sweep(a):
 tone(a-.32,.49,0,.08,drop=.4,atk=.31,noise=2100)
 tone(a-.3,.48,138,.033,-99,1,.28)
def engine(a,d):
 tone(a,d,0,.107,drop=.7,atk=.37,noise=480)
 for i in range(4):tone(a,d,66+i*33,.025,37,.8,.24)
def tick(a,p=1):
 tone(a,.1,820*p,.046,370,6)
 tone(a,.18,1370*p,.024,120)
for j in range(80):
 a=2*j
 root=[73.42,73.42,65.41,77.78,58.27,65.41,55,69.30][j%8]
 if j>=78:root=73.42
 for h in [1,1.5,2,3.01]:
  tone(a,2.45,root*h,.034/h,0,1.7,.22,bus=music)
 if j in [29,42,71,75,79]:continue
 for i in range(8):
  b=a+i*.25
  if i in [0,3,6] or 21<=j<42 and i==5:
   tone(b,.32,58,.09,126,5,bus=music)
   tone(b,.38,root*2,.043,5,4,bus=music)
  if i%2 and j>12:tone(b,.08,0,.027,noise=7400,bus=music)
  if i==4:tone(b,.24,0,.06,noise=2450,bus=music)
  if (j%3!=1 and i in [0,2,3,6]) or j in [21,35,50,56,69]:
   f=root*[3,4,4.5,3,2,4,6,2][(i+j//4)%8]
   for lag in [0,.36]:tone(b+lag,.32,f,.025 if not lag else .009,2,4,bus=music)
for a in [0,1.4,5.48,9.36,13.52,20.58,23.72,26.78,28.36,32.06,37.32,41.64,42.69,44.6,47.1,49.1,52.72,56.6,59.86,62.44,65.28,70.43,71.15,75.22,77.45,78.66,83.12,84.56,95.5,101.14,104.3,106.26,107.3,110.16,117.68,119.92,121.74,125.4,126.68,132.48,142.52,144.2,149.86,153.64,157.72]:hit(a)
for a in [2.34,5.48,10.04,15.36,19.86,23.72,28.36,31.52,33.86,37.32,41.64,45.58,48,50.8,53.84,56.22,57.68,59.86,63.64,66.38,70.38,72.12,76.58,80.14,82.24,84.56,89.52,92.6,97.32,101.9,105.38,107.02,110.16,112.48,115.34,118.74,121,123,126.68,129.5,130.92,132.48,135.14,136.8,138.98,143.46,145.68,151.46,155.72]:sweep(a)
for a,d in [(0,2.15),(15.4,3.4),(31.5,2.3),(33.87,2.9),(42,3),(68.4,3.5),(80,2),(97.35,2.8),(102,2.8),(108,1.7),(114,4.5),(123,2.6),(146,2)]:engine(a,d)
for a in [3.9,12.18,18.64,21.7,29.7,34.56,36.18,38.16,50.26,55.78,66.76,73.52,74.02,87.24,89.74,91.16,93.6,98.24,98.96,99.36,111.66,116.58,117.68,119.22,119.92,121.74,128.16,130.44,131.64,137.4,157.72]:
 tick(a);tick(a+.088,1.43)
for a in [42.62,46.68,72.12,102.04,142.52]:
 for i in range(3):tone(a+.31*i,.245,466,.041,88,1)
for a in [44.1,52,65,70.55,77.6,104.3]:
 for i in range(9):tone(a+i*.071,.16,0,rng.uniform(.04,.13),noise=3500)
for i,f in enumerate([293.66,440,587.33]):tone(157.72+i*.18,1.8,f,.046,0,3,.02)
for name,y in [('trilha',music),('efeitos',fx)]:
 y[-S:]*=np.linspace(1,0,S)
 write(Path(__file__).parent/'assets'/f'{name}.wav',S,(32767*np.tanh(y)*.62).astype('int16'))
