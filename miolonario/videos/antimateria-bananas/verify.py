"""Verifica o master contra a voz montada e o texto aprovado."""
import subprocess as sp, json
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import correlate

base=Path(__file__).resolve().parent
movie=base.parents[2]/'out/antimateria-bananas_v01.mp4'
def run(*args):
    return sp.check_output(args)

words=[w for g in json.loads((base/'cues.json').read_text()) for w in g]
assert [w['word'] for w in words]==(base/'roteiro.md').read_text().split('## Narração')[1].split()
assert all(0<=w['start']<w['end']<=n['start'] for w,n in zip(words,words[1:]))
streams=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',movie))['streams']
video,audio=[next(s for s in streams if s['codec_type']==kind) for kind in ('video','audio')]
print(*(video[k] for k in ('codec_name','width','height','r_frame_rate','nb_frames','duration')),audio['codec_name'],audio['duration'])
assert (video['width'],video['height'],video['r_frame_rate'],int(video['nb_frames']))==(720,1280,'30/1',4596)
assert abs(float(audio['duration'])-153.2)<.06
sr,voice=wavfile.read(base/'narracao.wav')
pcm=np.frombuffer(run('ffmpeg','-v','error','-xerror','-i',movie,'-vn','-ac','1','-ar',str(sr),'-f','f32le','-'),'<f4')
for sec in [1,16,31,54,72,86,102,117,126,134,143,151]:
    x=voice[sec*sr:(sec+1)*sr]/32768.
    y=pcm[sec*sr-2400:(sec+1)*sr+2400]
    lag=correlate(y,x,'valid').argmax()
    similarity=np.corrcoef(x,y[lag:lag+sr])[0,1]
    print('%3ds: %+5.1f ms, r %.3f'%(sec,1000*(lag-2400)/sr,similarity))
    assert abs(lag-2400)<sr/30 and similarity>.8
run('ffmpeg','-v','error','-xerror','-i',movie,'-f','null','-')
