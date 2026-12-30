# Matrix — O universo da resenha

Projeto independente de `index.html` da raiz. Fonte: `../briefs/matrix/MATRIX-ROTEIRO-FINAL.md`. O arquivo `index.html` local já contém a montagem, com o som em `assets/mix.wav`. Não precisa de credencial para abrir, revisar ou renderizar.

## Montagem

- `timing.json`: número da linha canônica (`i`), cena (`s`), ator, voz, intenção, texto, início, duração e energia da voz por quadro. `cards` associa tempos aos 30 registros de `cast` em `arte.js`, pela ordem da tabela do roteiro.
- `arte.js`: personagens, expressões, figurino, cartões e espaços. `filme.js`: cortes, ações, enquadramentos e cenas, com uma só câmera no canvas. No Studio a imagem aparece em uma faixa; edite as cenas nos arquivos JS. `SPEC.md` reúne as decisões e fontes.
- `takes/`: gravações por turno usadas na montagem. As primeiras 16 usam `gemini-3.8-flash-tts`. `modelos.tsv` indica o modelo dos demais lotes. O modelo varia conforme a cota, mantendo o identificador da voz. `voz.py`, `lotes.py` e `edl.py` documentam a captação e separação. Os arquivos brutos dos lotes ficaram no ambiente da produção. Para remontar, use diretamente os takes já separados; não é necessário sintetizar de novo.
- `mix.py` aplica edição, pausas, trilha, motivos, ecos e efeitos antes de calcular a duração. `build.py` atualiza o HTML. Na raiz, com o ambiente do projeto:

```sh
.venv/bin/python matrix/mix.py
.venv/bin/python matrix/build.py
npm run check -- matrix
node .agents/skills/hyperframes/scripts/plugin-cli.mjs snapshot matrix --at 5,32,110,145,311,444,460,535
node .agents/skills/hyperframes/scripts/plugin-cli.mjs render matrix --fps 30 -o out/matrix_nova-versao.mp4
```

`export.mjs` é a alternativa local usada para o master longo. Usa o Chrome do HyperFrames, a timeline registrada e o mesmo canvas das prévias, captura a superfície diretamente e a envia ao FFmpeg. Defina `HF_CHROME` com o caminho do Chrome headless shell e `PUPPETEER_CORE` com o diretório do módulo do CLI. Use `node matrix/export.mjs ../out/matrix_nova-versao.mp4` (saída relativa à pasta `matrix/`). `chapters.py` emite metadados FFmpeg com os 22 capítulos.

## Revisão

`audit.py` recebe um MP4 e uma pasta de saída para inspecionar timestamps, dimensões, quadros uniformes, pausas, contato visual e correspondência entre a faixa AAC e a mixagem em cada fala. `transcreve.py` recebe caminhos absolutos de mídia e JSON para a revisão textual com faster-whisper. A transcrição automática pode aproximar nomes, palavrões e grafia dos bordões. Consulte o roteiro para a grafia aprovada.
