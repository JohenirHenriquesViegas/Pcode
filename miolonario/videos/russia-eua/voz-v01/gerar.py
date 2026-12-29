from pathlib import Path
import subprocess as sp
import wave

base = Path(__file__).resolve().parent
style = ('Brazilian Portuguese, energetic very fast-paced Reels storytelling by a confident adult documentary narrator. '
         'Crisp hook, incisive and conversational, very brief natural pauses, continuous forward momentum. '
         'Aim for a combined 158 seconds across the entire 980-word episode. Read only this excerpt in full, '
         'clear diction even on names and numbers, varied emphasis, no long silences, no shouting, lively and controlled.')
with wave.open(str(base/'original.wav'), 'wb') as out:
    for i in (1, 2, 3):
        path = base/f'{i}.wav'
        if not path.exists():
            sp.run(['node', base.parents[3]/'scripts/gemini_tts.mjs', path, 'Charon', style],
                   input=path.with_suffix('.txt').read_bytes(), check=True)
        with wave.open(str(path), 'rb') as part:
            if i == 1:
                out.setparams(part.getparams())
            assert part.getparams()[:3] == out.getparams()[:3]
            out.writeframes(part.readframes(part.getnframes()))
            print(i, part.getnframes()/part.getframerate(), flush=True)
