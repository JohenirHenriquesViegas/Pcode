from pathlib import Path
import subprocess,json,os
os.chdir(Path(__file__).parent)
cast=[
('Charon','young adult, intimate low voice, tired, admitting a hard truth, subdued','Eu tava quase desistindo.'),
('Charon','young adult, intimate low voice, surprised, hint of hope','Até que alguém apareceu.'),
('Achird','young adult, friendly, spontaneous encouragement, start with conviction then gentle and sincere, conversational','Não desista! Você vai conseguir! Eu sei como é, então vou te seguir. Boa sorte, você vai crescer!'),
('Orus','mature warm male, confident, talking to a friend, calm and reassuring','Não desiste! Sei que editar dá trabalho e exige paciência, mas nunca deixe de fazer o que você gosta. Seu esforço vai valer a pena!'),
('Puck','young light male voice, sharing own experience, casual, quick connected speech, shy then earnest, no announcer','Primeiro, acabei de seguir porque eu sei como é difícil fazer um vídeo de IA. Eu comecei a usar o Chat GPT, o Claud e o Dola juntos porque eu quero começar a fazer vídeos de IA infantil pra postar no YouTube. Mas até agora fiz um vídeo só, porque eu não tenho dinheiro para assinar os Premium.'),
('Fenrir','youthful, animated, encouraging a buddy with a smile','Continua, irmão!'),
('Algenib','adult male, husky, relaxed, friendly grin','Já tô seguindo.'),
('Charon','young adult, intimate low voice, grateful, give the number weight, then thoughtful','Hoje, somos oitenta e quatro pessoas. Parece pouco na tela de um celular.'),
('Charon','young adult, intimate low voice, quiet wonder inviting a friend to look','Mas olha isso...'),
('Charon','young adult, intimate low voice, slow, reflective, a realization','Eu tava contando seguidores.'),
('Charon','young adult, intimate low voice, moved, slow, emphasize pessoas gently','Esqueci que tava contando pessoas.'),
('Charon','young adult, intimate low voice, very sincere, relieved and grateful, almost a whisper','Obrigado.')]
for i,(v,s,t) in enumerate(cast):
    f=Path(f'assets/v{i}.wav')
    if not f.exists():
        p=subprocess.run(['node','../../scripts/gemini_tts.mjs',f,v,'Brazilian Portuguese, natural acting, close mic, clear diction, '+s],input=t,text=True,capture_output=True)
        if p.returncode:
            print(i,p.stderr.replace(os.environ['GEMINI_API_KEY'],'***')[:700],flush=True)
            break
        print(i,f.stat().st_size,flush=True)
if all(Path(f'assets/v{i}.wav').exists() for i in range(len(cast))):
    from faster_whisper import WhisperModel
    m=WhisperModel('base',device='cpu',compute_type='int8',local_files_only=True)
    words=[]
    for i,(_,_,t) in enumerate(cast):
        seg,_=m.transcribe(f'assets/v{i}.wav',language='pt',word_timestamps=True,initial_prompt=t)
        w=[[a.word.strip(),a.start,a.end] for b in seg for a in b.words]
        print(i,w)
        words.append(w)
    Path('assets/tempos.json').write_text(json.dumps(words,ensure_ascii=False))
