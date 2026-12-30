import json,sys,os
from faster_whisper import WhisperModel
from pathlib import Path
os.chdir(Path(__file__).parent)
m=WhisperModel('base',device='cpu',compute_type='int8',cpu_threads=2)
file=sys.argv[1]
seg,_=m.transcribe(file,language='pt',word_timestamps=True,beam_size=2,condition_on_previous_text=False)
w=[]
for s in seg:
 print(round(s.start,2),s.text,flush=True)
 w.extend([dict(word=t.word,start=round(t.start,3),end=round(t.end,3)) for t in s.words])
Path(sys.argv[2]).write_text(json.dumps(w,ensure_ascii=False))
