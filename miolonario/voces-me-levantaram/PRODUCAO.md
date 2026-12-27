# Vocês me levantaram — v01

Composição vertical de 2.205 quadros. Entrada: `index.html` nesta pasta. Os arquivos de reprodução estão locais, inclusive a mixagem estéreo de 73 s, seguida por 0,5 s de respiro.

## Montagem

| Início | Ação e som |
|---:|---|
| 0,00 | Perda de equilíbrio. Joelho e mão no piso em 1,03 e 1,29; primeiro passo em 2,32. |
| 3,00 | Olhar, mão em primeiro plano e mudança de foco. |
| 5,80 | Samu. Detalhe do aperto entre 6,46 e 7,94. A primeira tentativa cede parcialmente. |
| 13,85 | Lucas sustenta o ombro. Arco de câmera e extensão das pernas. |
| 23,45 | Arthur. Fala completa do print atualizado; aproximação e reação dos ouvintes no mesmo espaço. |
| 40,38 | Joaquim ergue os braços, Wyllian fala em 42,95, Miguel ri por gesto e Gelado fala em 46,55. |
| 48,70 | Contagem editorial. Celular em 48,95; foco passa ao grupo. |
| 54,50 | Convite, celular desce, câmera recua e sobe. Sete autores dos comentários, 76 figurantes e o Miolonário. |
| 60,60 | Número em primeiro plano, aproximação e transição para Samu em “pessoas” (66,17). |
| 70,50 | Agradecimento com a grade aberta. |

## Fontes e reexecução

- `montar.py` extrai caminhos do SVG do canal na pasta de personagens. `atores.js` articula a figura no quadril, calcula ombros pelo tronco, cotovelos pelo destino das mãos e joelhos pela fase do passo. Olhos, cabeça e boca têm controles separados. A boca responde à energia medida a cada 10 ms; é uma aproximação, sem alinhamento fonético.
- `camera.js`: projeção 2,5D, céu e piso desenhados, planos, cortes, luz, atuação e letreiros. As seis referências oficiais do SPEC foram adaptadas matematicamente para o tempo da timeline GSAP. A versão local do GSAP vem da dependência do projeto. Manrope segue a licença OFL incluída.
- `vozes.py`: Gemini 3.8 Flash TTS, estilos e falas em português brasileiro. Charon para o relato, Achird, Orus, Puck, Fenrir e Algenib para as intervenções. As abreviações são pronunciadas por extenso. `assets/tempos.json` preserva a saída bruta do faster-whisper; a edição em `camera.js` descarta repetições espúrias de fim de segmento e usa a grafia do roteiro. `som.py` monta os WAVs, compõe e sintetiza o instrumental e o foley, aplica redução sob a voz e gera o mix e `cues.js`. Requer NumPy e SciPy no ambiente virtual.
- Os dois PNGs fornecidos são a fonte dos sete recortes. A contagem de 84 foi fornecida pelo produtor. As 83 contas únicas da exportação formam 83 fichas, sem completar a diferença com perfil fictício. Foram usados 34 avatares públicos e 49 iniciais. Nomes e trechos de bio limitados por privacidade e espaço. Não distribuir novamente a exportação, fotos individuais nem a grade de trabalho.
- `assets/grade.png` registra as fichas do CSS Grid em resolução nativa. A animação recorta cada célula pelo índice. Para uma revisão autorizada com nova exportação, revisar a seleção em `arte.py`, executar com Pillow e depois `node grade.mjs` com `puppeteer-core` e `HYPERFRAMES_BROWSER_PATH` apontando para o Chrome. O atlas existente permite render integral sem baixar fotos. `montar.py` produz o HTML a partir de `filme.in`.
- Render da raiz: HyperFrames 0.10.75, `render miolonario/voces-me-levantaram --quality delivery --crf 16 --fps 30 -w 2 --no-browser-gpu -o out/voces-me-levantaram_v01.mp4`. Preservar o arquivo ao refazer: incrementar a versão. Inspeção: `.venv/bin/python miolonario/voces-me-levantaram/verificar.py`.
- A v01 aproveita os primeiros 552 quadros e a faixa AAC da CLI. Depois do ajuste de horizonte, a captura a partir do quadro 552 percorreu a mesma timeline no Chrome, compondo os dois canvases diretamente, sem capturar o restante da página. `captura.mjs` reproduz esse método. Para reencodar uma sequência completa, usar `ffmpeg -framerate 30 -i frame_%06d.jpg -i audio.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -movflags +faststart arquivo.mp4`. A pasta do vídeo fixa a CLI usada na produção, independente da versão anterior do repositório.
