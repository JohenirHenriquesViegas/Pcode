import os,json,time,urllib.request,urllib.error,base64,io,wave,re
from pathlib import Path
import numpy as np
from scipy.io import wavfile
import warnings
warnings.simplefilter('ignore',wavfile.WavFileWarning)
os.chdir(Path(__file__).parent)
cuts={a['i']:a for a in json.load(open('cuts.json'))}
groups=[[162,176,184,189],[169,172],[193,196,207,217],[221],[222,228,236,244,248],[251,253],[252,254],[264,423],[266,277,279,285],[278,280,295,337],[290,293,296,299,302],[310,311,313],[318],[321,327,330,334],[335],[338,339,342,348],[349,351,352,353],[350,356,369,373,376],[359,371,374,393],[379,391,394,399],[406],[411,419,430,432],[431,448,475],[439,442,444,449,451],[466,468,476,478],[482]]
mods=['gemini-3.8-flash-lite-tts','gemini-3.8-flash-tts','gemini-3.1-flash-tts-preview','gemini-2.5-flash-preview-tts','gemini-2.5-pro-preview-tts']
cache=Path('lotes');cache.mkdir(exist_ok=True)
def record(model,ids):
 a=cuts[ids[0]];assert all(cuts[i]['v']==a['v'] for i in ids)
 text='\n\n'.join(cuts[i]['text'] for i in ids).replace(' q ',' que ').replace('vc','você').replace('n sei','não sei').replace('!namorar','namorar').replace('henrikkk','Henrik').replace('QC','quê cê')
 style=a['style']+' Read exactly once. Each paragraph is a separate take. Pause for one full second of silence between paragraphs. Shout capitalized sentences with explosive comic disbelief, then return to natural speech.'
 key=os.environ['GEMINI_API_KEY'];v=a['v'];new=model.startswith('gemini-3.8')
 payload=dict(model=model,input=[dict(type='user_input',content=[dict(type='text',text=text,annotations=[dict(type='speech_metadata',style=style)])])],response_format=dict(type='audio'),generation_config=dict(speech_config=[dict(voice=v)])) if new else dict(contents=[dict(parts=[dict(text=style+'\n\nSCRIPT:\n'+text)])],generationConfig=dict(responseModalities=['AUDIO'],speechConfig=dict(voiceConfig=dict(prebuiltVoiceConfig=dict(voiceName=v)))))
 url='https://generativelanguage.googleapis.com/v1beta/'+('interactions' if new else 'models/'+model+':generateContent')
 try:
  res=json.load(urllib.request.urlopen(urllib.request.Request(url,json.dumps(payload).encode(),{'Content-Type':'application/json','x-goog-api-key':key}),timeout=150))
 except urllib.error.HTTPError as e:
  s=e.read().decode().replace(key,'...');print(model,e.code,re.findall('(?:[pP]erDay|[pP]erMinute|RESOURCE_EXHAUSTED|UNAVAILABLE|INVALID_ARGUMENT|retry in [0-9.]+s)',s)[:4],flush=True)
  return None,max(float(e.headers.get('Retry-After',0)),61 if e.code==429 else 15)
 if new:
  parts=res.get('outputs',[])+[k for j in res.get('steps',[]) for k in j.get('content',[])]
  data=res.get('output_audio',{}).get('data') or next((k.get('data') for k in parts if k.get('type')=='audio'),None)
 else:data=next((k['inlineData']['data'] for j in res.get('candidates',[]) for k in j.get('content',{}).get('parts',[]) if 'inlineData' in k),None)
 if not data:return None,30
 b=base64.b64decode(data)
 return (wavfile.read(io.BytesIO(b))[1] if b[:4]==b'RIFF' else np.frombuffer(b,'<i2')),0
def split(ids,y,manual=None):
 a=np.std(y[:len(y)//240*240].reshape(-1,240),axis=1)
 mask=a<max(45,np.percentile(a,90)*.017)
 bounds=np.flatnonzero(np.diff(np.r_[0,mask,0])).reshape(-1,2)
 gaps=[(int((b+e)/2),e-b) for b,e in bounds if b>15 and e<len(a)-15 and e-b>4]
 sizes=np.array([len(cuts[i]['text'])+8 for i in ids]);expected=len(a)*sizes/sizes.sum()
 dp={0:(0,[])}
 for k in range(len(ids)):
  opts=gaps if k<len(ids)-1 else [(len(a),100)]
  dp={t:min((cost+3.6*np.log((t-h)/expected[k])**2-min(g,95)/45,seq+[t]) for h,(cost,seq) in dp.items() if h+24<t) for t,g in opts if any(h+24<t for h in dp)}
 if manual:ts=manual+[len(a)]
 elif dp:ts=dp[len(a)][1]
 else:print('revisar',ids);return
 print(ids,ts,flush=True)
 start=0
 for i,t in zip(ids,ts):
  wavfile.write(f'takes/{i}.wav',24000,y[start*240:t*240]);start=t
if __name__=='__main__':
 cool={m:0 for m in mods}
 for group in groups:
  ids=[i for i in group if not Path(f'takes/{i}.wav').exists()]
  if not ids:continue
  name=cache/('-'.join(map(str,ids))+'.wav')
  if name.exists():y=wavfile.read(name)[1]
  else:
   for attempt in range(7):
    m=next((m for m in mods if time.time()>=cool[m]),None)
    if not m:time.sleep(max(1,min(cool.values())-time.time()+1));continue
    y,retry=record(m,ids)
    if y is not None:break
    cool[m]=time.time()+retry
   else:raise SystemExit('Limite atingido')
   print(m,name,flush=True);wavfile.write(name,24000,y)
   with open('modelos.tsv','a') as f:print(name,m,file=f,sep='\t')
  split(ids,y)
