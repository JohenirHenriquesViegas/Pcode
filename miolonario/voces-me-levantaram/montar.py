from pathlib import Path
import os,re,json
os.chdir(Path(__file__).parent)
svg=Path('../personagens/miolonario/miolonario-rig.svg').read_text()
def paths(key,end):return re.findall(r' d="([^"]+)"',svg.split('id="'+key+'"')[1].split(end)[0])
rig={'head':paths('head','<g id="eyes"'),'coat':paths('torso','<g id="upperArmL"')}
Path('assets/rig.js').write_text('window.model='+json.dumps(rig)+';window.nicks='+json.dumps([c['username'] for c in json.loads(Path('comentarios.json').read_text())['comments']])+';')
Path('index.html').write_text(Path('filme.in').read_text().replace('<!--PRINTS-->',''.join(f'<img id="post{i}" src="assets/c{i}.png" alt="">' for i in range(7))))
