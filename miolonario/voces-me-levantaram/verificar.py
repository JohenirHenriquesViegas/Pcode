"""Inspeção do master; execute da raiz com .venv/bin/python."""
import json,subprocess
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np
from scipy.io import wavfile
from scipy.signal import correlate,correlation_lags
root=Path(__file__).resolve().parent
file=root.parents[1]/'out/voces-me-levantaram_v01.mp4'
out=Path('/tmp/opencode')
out.mkdir(exist_ok=True)
probe=json.loads(subprocess.check_output(['ffprobe','-loglevel','error','-show_streams','-show_format','-of','json',file]))
v,a=[next(s for s in probe['streams'] if s['codec_type']==kind) for kind in ['video','audio']]
print({k:v[k] for k in ['codec_name','width','height','r_frame_rate','nb_frames','duration','bit_rate']})
print({k:a[k] for k in ['codec_name','channels','sample_rate','duration','bit_rate']})
assert (v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']))==(720,1280,'30/1',2205)
def decode(*args):
    return subprocess.Popen(['ffmpeg','-v','error','-xerror','-i',file,*args,'-'],stdout=subprocess.PIPE)
vid=decode('-an','-vf','scale=180:320:flags=area','-pix_fmt','rgb24','-f','rawvideo')
prev=None
diff=[];light=[];i=0
frames=[.1,.6,1.03,1.28,1.51,2.6,3.5,4.1,4.58,4.75,5.34,5.9,6.48,6.68,6.78,6.97,7.4,8,9.5,11.5,12.85,13.75,14.65,15.99,16.55,17.12,18.5,19.36,20.18,21.5,22.6,23.65,24.3,26.4,28,30,31.9,33.2,34.6,36.24,38.3,39.12,40.2,40.89,41.4,42.5,43.13,43.91,44.58,45.28,46.55,47.4,48.25,48.85,49.18,50.46,51.65,52.87,53.49,54.18,55.02,55.4,55.65,56.5,57,58,59,60,60.9,61.55,62.78,64,65.77,66.16,66.54,67.21,68.1,69.2,70.2,71.01,72,73.43]
samples={round(x*30):k for k,x in enumerate(frames)}
pages=[Image.new('RGB',(1080,1360)) for _ in range((len(frames)+23)//24)]
while raw:=vid.stdout.read(180*320*3):
    img=np.frombuffer(raw,np.uint8).astype('float32')
    light.append(img.mean())
    if prev is not None:diff.append(np.abs(img-prev).mean())
    prev=img
    if i in samples:
        k=samples[i];page=pages[k//24];x=k%6*180;y=k%24//6*340
        page.paste(Image.frombytes('RGB',(180,320),raw),(x,y))
        ImageDraw.Draw(page).text((x+10,y+322),str(frames[k]))
    i+=1
assert vid.wait()==0 and i==2205
for n,page in enumerate(pages):page.save(out/f'master{n}.jpg',quality=94)
print('frames',i,'média RGB mínima',min(light),'pares iguais',sum(np.array(diff)==0))
assert min(light)>8
audio=decode('-vn','-ar','24000','-ac','1','-f','f32le')
pcm=np.frombuffer(audio.stdout.read(),'<f4')
assert audio.wait()==0
rate,w=wavfile.read(root/'assets/mix.wav')
ref=w.mean(axis=1)/32768
for t in [0,6,14,24,33,43,49,54,60.6,63.15,70]:
    lo=int(t*rate);hi=lo+rate*2
    x=pcm[lo:hi];y=ref[lo:hi]
    c=correlate(x,y,method='fft')
    lag=correlation_lags(len(x),len(y))[np.argmax(c)]
    sim=c.max()/(np.linalg.norm(x)*np.linalg.norm(y))
    print(f'{t}s: correlação {sim:.4f}, diferença {lag/rate*1000:.2f}ms')
    assert abs(lag)<rate/30 and sim>.90
