# Miolonário — Missão Impossível: Antimatéria

Episódio de sugestões dos seguidores. Data: 28/12/2026. [MP4 v01](../../../out/antimateria-bananas_v01.mp4) · [direção](SPEC.md) · [validação](REVIEW.md) · [aprendizados](LEARNINGS.md).

## Reproduzir a montagem
Na raiz, com as dependências do estúdio instaladas:

```sh
P=miolonario/videos/antimateria-bananas
node "$P/build.mjs"
.venv/bin/python "$P/sound.py"
npm run check -- "$P" --no-browser-gpu
node .agents/skills/hyperframes/scripts/plugin-cli.mjs --cli-version 0.10.15 render "$P" --fps 30 --workers 2 --no-browser-gpu --strict --crf 16 --output out/antimateria-bananas_v02.mp4
.venv/bin/python "$P/verify.py"
```

`verify.py` valida o master v01. As duas tomadas Gemini estão preservadas; o render reutiliza `narracao.wav` sem acesso à API. `build.mjs` prepara fonte, SVG, GSAP, HTML e legendas a partir do roteiro e das transcrições. `art.js` desenha a rig e os objetos, `film.js` dirige os planos. `--test` em `build.mjs` gera apenas os cinco segundos iniciais; executar sem essa opção para restaurar o episódio.

## Pacote de produção
- [roteiro.md](roteiro.md): texto integral aprovado, final com piada da banana.
- [direcao-audiovisual.md](direcao-audiovisual.md): beats, arte, atuação, câmera, som e autonomia artística.
- [pesquisa.md](pesquisa.md): fatos, referências, cálculos e premissas fictícias.
- Autor da sugestão confirmado por João: **@arthurcasimirorodrigues**. Exibir esse crédito na abertura. Se o print verdadeiro estiver disponível, usar; caso contrário, exibir o nick como crédito editorial, sem fabricar comentário ou captura de tela. Não bloquear produção por esse item.

## Entrega
Produzir no ambiente existente do Pcode, usando HyperFrames e o pipeline de TTS aprovado. Preservar trabalhos anteriores. Organizar fontes/assets desse episódio, composição, áudio, timestamps e arquivos necessários no repositório; respeitar gitignore e política de segredos. Entregar MP4 final em `out/antimateria-bananas_v01.mp4` (720 × 1280, 30 fps, áudio claro). Medir duração real, validar check, snapshots de cenas e transições, render, ffprobe e revisão visual/sonora da reprodução quando possível. Corrigir falhas antes da entrega e informar limitações reais, sem afirmar revisão não feita. Registrar aprendizados e decisões artísticas resumidos; commitar os arquivos necessários conforme fluxo do projeto, sem chaves ou dados privados.

A liberdade artística é explícita. As sugestões de planos são ponto de partida, não roteiro de execução mecânico. Prioridade: história cinematográfica, informação correta, continuidade, retenção, humor final. Não entregar somente planejamento, protótipo, slide ou trecho curto.
