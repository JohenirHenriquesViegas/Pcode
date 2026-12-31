"""Monta as duas metades por índice de quadro e insere a mix contínua e os capítulos."""
from pathlib import Path
import json,subprocess as sp,sys,os
root=Path(__file__).resolve().parent
film=json.loads((root/'timing.json').read_text())
labels='Colisão|O portal|Torre Akame|Lizy Move|Oito da manhã|A passiva do Tavin|Orelha e Oliver Tree|Arena e porta giratória|Recuperação judicial|O arauto|O pacto|O cache do Uiu|50% Cacau, 50% Nana|Eu não sou de ninguém|Quem é Henrik?|Último episódio|O que é QC?|Nico|O informante|O suspeito 022|De volta à praça|Mais um'.split('|')
starts=[next(a['t'] for a in film['cuts'] if a['s']==i) for i in range(1,23)]+[film['dur']]
work=Path('/tmp/opencode');meta=work/'capitulos.txt'
meta.write_text(';FFMETADATA1\ntitle=Matrix — Bem-vindo ao caos\nartist=João e Elias\n'+''.join(f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(a*1000)}\nEND={round(b*1000)}\ntitle={label}\n' for label,a,b in zip(labels,starts,starts[1:])))
parts=work/'partes.txt';files=[Path(f).resolve() for f in sys.argv[1:]]
assert len(files)==2
for f,n in zip(files,[10276,7345]):
 assert int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',f]))==n
parts.write_text(''.join(f"file '{p}'\nduration {n/30:.9f}\n" for p,n in zip(files,[10276,7345])))
out=root.parent/'out/matrix-completo_v03.mp4'
args=['ffmpeg','-n','-nostdin','-loglevel','error','-f','concat','-safe','0','-i',parts,'-i',root/'assets/mix.wav','-i',meta,'-map','0:v:0','-map_chapters','2','-map_metadata','2']
if sum(f.stat().st_size for f in files)>100000000:
 args+=['-c:v','libx264','-preset','veryfast','-tune','animation','-threads','3','-b:v','1230k','-passlogfile',work/'enc','-fps_mode','passthrough']
 sp.run(args+['-pass','1','-an','-f','null','-'],check=True)
 args+=['-pass','2']
else:args+=['-c:v','copy']
sp.run(args+['-map','1:a:0','-c:a','aac','-b:a','112k','-ar','48000','-movflags','+faststart',out],check=True)
# O demuxer concat pode levar o priming AAC das partes para a PTS de vídeo.
start=float(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=start_time','-of','csv=p=0',out]))
if start:
 corrected=out.with_suffix('.aligned.mp4')
 sp.run(['ffmpeg','-nostdin','-loglevel','error','-n','-itsoffset',str(-start),'-i',out,'-i',out,'-map','0:v','-map','1:a','-map_metadata','1','-map_chapters','1','-c','copy','-movflags','+faststart',corrected],check=True)
 corrected.replace(out)
print(out,out.stat().st_size)
