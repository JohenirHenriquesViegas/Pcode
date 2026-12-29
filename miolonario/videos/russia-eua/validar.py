"""Validate the decoded movie and alignment. Usage: .venv/bin/python .../validar.py out/russia-eua_v01.mp4"""
from pathlib import Path
import sys,json,subprocess as sp,wave
import numpy as np
from scipy.signal import correlate,correlation_lags

p=Path(__file__).parent
movie=Path(sys.argv[1])
info=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',movie]))
v=next(x for x in info['streams'] if x['codec_type']=='video')
a=next(x for x in info['streams'] if x['codec_type']=='audio')
print(v['codec_name'],v['width'],v['height'],v['avg_frame_rate'],v['nb_frames'],a['codec_name'],a['sample_rate'],info['format']['duration'])
assert (v['width'],v['height'],v['avg_frame_rate'],int(v['nb_frames']))==(720,1280,'30/1',4800)
assert abs(float(info['format']['duration'])-160)<.05
assert abs(float(a['duration'])-160)<.1
def decode(args):
 return sp.check_output(['ffmpeg','-v','error','-xerror','-i',movie,*args,'-'])
pix=np.frombuffer(decode(['-an','-vf','scale=54:96:flags=area,format=gray','-f','rawvideo']),np.uint8).reshape(-1,96,54)
assert len(pix)==4800
light=pix.mean((1,2))
diff=np.mean(np.abs(np.diff(pix.astype('i2'),axis=0)),axis=(1,2))
print('luma min/max',light.min(),light.max(),'lowest 1s motion',np.convolve(diff,np.ones(30)/30,'valid').min())
print('low contrast frames',np.where(pix.std((1,2))<8)[0][:24])
assert light.min()>9 and light.max()<241 and pix.std((1,2)).min()>8
audio=np.frombuffer(decode(['-vn','-ac','1','-ar','24000','-f','f32le']),np.float32)
with wave.open(str(p/'assets/voz.wav')) as src:
 voice=np.frombuffer(src.readframes(src.getnframes()),np.int16)/32768
assert np.isfinite(audio).all()
results=[]
for sec in list(range(0,157,4))+[59.7,61.1,156.5]:
 i=int(24000*sec)
 x=voice[i:i+43200]
 y=audio[i:i+len(x)]
 score=correlate(y,x,method='fft')/np.sqrt(sum(x*x)*np.dot(y,y))
 lag=correlation_lags(len(y),len(x))[score.argmax()]
 results.append([float(score.max()),int(lag),sec])
print('lowest voice correlation, lag in samples, second',min(results))
print('max absolute lag (ms)',max(abs(r[1]) for r in results)/24)
assert min(results)[0]>.68 and max(abs(r[1]) for r in results)<800
