import os,json
from pathlib import Path
os.chdir(Path(__file__).parent)
film=Path('timing.json').read_text()
d=json.loads(film)['dur']
Path('index.html').write_text(f'''<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8">
<style>@font-face{{font-family:Anton;src:url("assets/Anton-Regular.ttf")}}@font-face{{font-family:Plex;src:url("assets/Plex.ttf")}}@font-face{{font-family:Punch;src:url("assets/impact.ttf")}}body{{margin:0;background:#17112e}}canvas{{display:block}}</style>
<script src="assets/gsap.min.js"></script></head><body>
<main id="matrix" data-composition-id="matrix" data-width="1280" data-height="720" data-fps="30" data-start="0" data-duration="{d}">
<canvas id="praca" class="clip" width="1280" height="720" data-track-index="0" data-track-kind="graphics" data-start="0" data-duration="{d}"></canvas>
<audio id="master" src="assets/mix.wav" data-start="0" data-track-index="1" data-duration="{d}"></audio>
</main><script>const film={film};</script>
<script src="assets/atlas.js"></script><script src="assets/shake.js"></script><script src="cast.js"></script><script src="arte.js"></script><script src="filme.js"></script>
<script>
const clock={{t:0}},tl=gsap.timeline({{paused:true}});
tl.to(clock,{{t:{d},duration:{d},ease:'none',onUpdate:()=>draw(clock.t)}},0);
window.__timelines=window.__timelines||{{}};window.__timelines.matrix=tl;
window.addEventListener('hf-seek',e=>draw(e.detail.time));
window.__hf=window.__hf||{{}};window.__hf.buildReady=window.__hf.buildReady||{{}};
window.__hf.buildReady.arte=Promise.all([document.fonts.load("50px Anton"),document.fonts.load("50px Plex"),document.fonts.load("50px Punch"),...Object.values(flags).map(im=>im.decode())]).then(()=>draw(clock.t));
draw(0);
</script></body></html>''')
