# Matrix • Bem-vindo ao caos

Versão independente da V02, 1280 × 720, 30 fps, 17.621 quadros. A fonte é `briefs/matrix/MATRIX-ROTEIRO-V03.md`. `mix.py` contém a ordem, as pausas de atuação, os cortes de áudio e os motivos musicais; `timing.json` tem início e duração medidos e a energia por quadro. O campo `s` identifica a sequência e `i`, a deixa (339 é reprise). O desenho muda pelo tempo absoluto da mesma timeline GSAP em prévia e exportação. `elenco.py` cruza a tabela com os diálogos antes da montagem. `cast.js` define 29 identidades, incluindo Cacau só em papel. Figurantes anônimos não têm ficha. O 041* é provisório, os códigos indicam região de numeração e +351 é DDI. Gigica sem DDD, Pedrin só BA, Nico sem localização.

## Plano de montagem

| Sequências | Decisão visual e sonora |
|---|---|
| 1–2 | Atlas de estados extrudidos e DF em ouro, conexões colidem, M no telefone e no portal; voz de entrada original, queda e abertura de câmera. |
| 3–5 | Descoberta da torre pela luz, mirante, cinema, namorados em dupla, contraplano de João. Cartões com bandeiras por tiras e Plex/Anton/Barlow. A pipoca tem lugar VIP. |
| 6–7 | Travelling em arco na praça, pedras e transparência. A cadeira cai. A conversa muda de assunto e a linha atravessa o próprio Tavin. |
| 8–10 | Galo e microfone, breve silêncio, porta giratória, corações e recibo, ceia em reverso, Kay e Mineiro, entrada de Elias em contraplongée. |
| 11–13 | Mesa em 3D, passagem ao papel visto de cima, fios e cache, lata com rótulo animado, anúncio em vermelho e ouro. Preservar os três takes do locutor V02. |
| 14–16 | Recortes separam os casos; praça, meme propagado em eco, documento; busca de Henrik e loop de novela interrompido pelo alerta. |
| 17–20 | QC demonstrado, biblioteca, foto de Nico e retorno ao tamanho do arquivo, pausa na frase, vitrais, volta para a água. A voz de João é restaurada pelo próprio sistema que investigava. |
| 21–22 | Percurso entre os grupos, sinal da nave e espectador, volta ao mapa, convite, créditos e a lata vendida. |

## Recursos e limites

- Referências internas: `miolonario/videos/russia-eua/` (montagem absoluta, recortes, texto e bandeiras) e `miolonario/videos/lavagem-de-dinheiro/roteiro-final.md` (mesa, fio, explicação e dramatização). `arte.js` projeta sólidos em perspectiva por software em Canvas, com faces sombreadas, câmera com posição e ângulo e sombras de contato desenhadas. Os personagens usam curvas vetoriais articuladas em planos, expressões, boca por energia do WAV e poses compartilhadas. A lata é uma ilustração de volume com rótulo móvel, posicionada também no mundo 3D. Sem simulação física. A animação é estilizada; alguns encaixes de mãos, pés e objetos são aproximados.
- Catálogo oficial HyperFrames: `camera-shake` via sampler determinístico de `matrix/assets/shake.js`, usado nos impactos. `world-map` não tem o recorte por UF do roteiro e `lottie-character-walk` não tem os rigs deste elenco. Usamos projeção própria, papel, recortes, transições diagonais e lettering no mesmo canvas para preservar a ordem de desenho.
- Mapa via `matrix/assets/atlas.js` (Code for America, click_that_hood); bandeiras e licenças conforme `matrix/assets/CREDITOS.md` e `matrix/SPEC.md`. GSAP local, fontes OFL. Foto fornecida pelo produtor: `matrix/file_00000000b724920e83e179f4048510cb.webp`, reproduzida sem completar a imagem. Pôster do Capitão Pátria reservado tipograficamente por ausência de imagem fornecida. Nenhum print privado nem QR inventado.
- João/narração: Puck, jovem, conversa e ironia. Voz original da nave: Kore, takes 129 e 157; locução comercial: Algenib, 310, 311 e 313. Originais em `../matrix/takes`. Novos lotes locais: Gemini 3.8 Flash Lite (inclusive 1000 e 1001), 3.1 Flash TTS Preview e 2.5 Flash Preview TTS. A cota foi esgotada. `vozes.py` registra o roteiro de captação, inclusive pedidos não atendidos. Não repetir a captação para remontar. `mix.py` usa exclusivamente os WAVs já presentes e produz trilha e efeitos procedurais próprios, adaptando a síntese de `matrix/mix.py`. As falas de encenação em balões e as cartelas sem take têm `actor: intertitulo`. Não há clonagem de voz nem canções de terceiros.

## Reprodução local a partir da raiz

```sh
.venv/bin/python matrix-v03/mix.py
.venv/bin/python matrix-v03/elenco.py
.venv/bin/python matrix-v03/build.py
npm run check -- matrix-v03
bash matrix-v03/qa.sh
bash matrix-v03/run.sh /tmp/opencode/parte1.mp4 0 342.5333333333
bash matrix-v03/run.sh /tmp/opencode/parte2.mp4 342.5333333333
.venv/bin/python matrix-v03/entrega.py /tmp/opencode/parte1.mp4 /tmp/opencode/parte2.mp4
.venv/bin/python matrix-v03/audit.py out/matrix-completo_v03.mp4 /tmp/opencode/revisao
```

O exportador usa o Chrome do HyperFrames e a timeline registrada. No fechamento, uma só faixa de áudio substitui o som das duas partes para evitar lacunas de AAC. Use caminhos livres em uma nova exportação; a entrega recusa sobrescrita. `frames.sh 1 13` e `frames.sh 14 22` produzem contatos do animatic. `qa.sh` verifica o elenco e compara pixels após buscas fora de ordem. O preview também abre diretamente com `index.html`.
