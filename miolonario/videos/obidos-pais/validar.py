"""Check the encoded episode, including both ends of the narration."""
from pathlib import Path
from subprocess import run,PIPE
import hashlib,json,sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import correlate

here=Path(__file__).resolve().parent
file=Path(sys.argv[1]) if len(sys.argv)>1 else here.parents[2]/'out/obidos-pais_v01.mp4'
def cmd(*args):
 return run(args,stdout=PIPE,check=True).stdout
def decode(*args):
 return cmd('ffmpeg','-v','error','-xerror','-i',str(file),*args,'-')
meta=json.loads(cmd('ffprobe','-v','error','-show_streams','-show_format','-of','json',str(file)))
v=next(x for x in meta['streams'] if x['codec_type']=='video')
a=next(x for x in meta['streams'] if x['codec_type']=='audio')
print(v['codec_name'],v['width'],v['height'],v['avg_frame_rate'],v['duration'],v['nb_frames'],a['codec_name'],a['channels'],a['duration'])
assert (v['width'],v['height'],v['avg_frame_rate'])==(720,1280,'30/1')
assert int(v['nb_frames'])==4395 and abs(float(a['duration'])-146.5)<.1
picture=np.frombuffer(decode('-an','-vf','scale=54:96:flags=area,format=gray','-f','rawvideo'),np.uint8).reshape(-1,96,54)
assert len(picture)==4395
brightness=picture.mean(axis=(1,2))
motion=np.max(np.abs(np.diff(picture.astype(np.int16),axis=0)),axis=(1,2))
still=np.where(motion>2)[0]
print('Luma mín/máx',brightness.min(),brightness.max(),'maior intervalo sem mudança >2',np.diff(np.r_[0,still,len(motion)]).max(),'quadros')
assert brightness.min()>10
mix=np.frombuffer(decode('-vn','-ac','1','-ar','24000','-f','f32le'),'<f4')
rate,voice=wavfile.read(here/'assets/voz.wav')
voice=voice.astype(float)/32768
assert rate==24000
for start,end in [(0,10),(25,32),(46,54),(82,91),(111,120),(138,145)]:
 i,j=start*rate,end*rate
 x=voice[i:j];y=mix[i:j]
 c=correlate(y,x,mode='full',method='fft')
 lag=np.argmax(c)-len(x)+1
 score=c.max()/np.sqrt((x@x)*(y@y))
 print(f'{start}–{end} s: correlação {score:.4f}, deslocamento {lag} amostras')
 assert score>.86 and abs(lag)<rate/30
print('SHA256',hashlib.file_digest(file.open('rb'),'sha256').hexdigest())
