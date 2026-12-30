"""Gera a cópia integral com navegação por capítulos para o repositório."""
from pathlib import Path
import subprocess as sp,sys,tempfile
master,out=map(Path,sys.argv[1:3])
if out.exists():raise FileExistsError(out)
with tempfile.TemporaryDirectory(dir='/tmp/opencode') as tmp:
 chapters=Path(tmp)/'chapters.txt'
 chapters.write_bytes(sp.check_output([sys.executable,Path(__file__).with_name('chapters.py')]))
 args=['ffmpeg','-nostdin','-loglevel','error','-n','-i',master,'-i',chapters,'-map','0:v','-map_metadata','1','-map_chapters','1']
 if master.stat().st_size>100000000:
  args+=['-c:v','libx264','-preset','fast','-tune','animation','-b:v','1300k','-passlogfile',str(Path(tmp)/'film')]
  sp.run(args+['-pass','1','-an','-f','null','-'],check=True)
  args+=['-pass','2']
 else:args+=['-c:v','copy']
 sp.run(args+['-map','0:a','-c:a','copy','-movflags','+faststart',out],check=True)
 print(out,out.stat().st_size)
