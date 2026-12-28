# Direção geográfica e geopolítica — Miolonário

Guia reutilizável para vídeos de geografia, história territorial, economia regional, comparações internacionais e simulações do tipo “E se X fosse um país?”. Complementa a direção artística, a estratégia de retenção e o contrato técnico do HyperFrames. Não é um motor já implementado nem obriga todos os vídeos a adotar a mesma estética.

## 1. Linguagem visual e narrativa

- Preferir uma experiência imersiva: o espectador acompanha a transformação de um território e entende suas decisões, consequências e limitações.
- A geografia é parte da cena, não uma imagem aleatória por cima de locução documental. Combinar mapa 2D, mapa extrudado, câmera isométrica/3D, gráficos, elementos diegéticos e fotografias reais quando fizer sentido.
- Em uma simulação de independência: gancho com uma comparação surpreendente; localização e território; breve história que explique a geografia atual; economia/população; primeiro problema concreto; tentativa de solução; consequência e conclusão. Adaptar ordem, duração e estilo ao tema.
- Exemplo: destacar um território no Brasil, aproximar a câmera, animar a nova fronteira fictícia, comparar silhuetas proporcionais, mostrar fluxos monetários e construir infraestrutura sobre o mapa.
- Vincular a história à hipótese principal. Mostrar datas e fotografias contextualizadas em vez de narrar todas as datas; não apagar a história dos povos locais anteriores à colonização.
- Não criar efeitos sem função narrativa. Usar som motivado (obras, água, motores, interface, carimbos, impactos discretos); trilha própria/licenciada e mix com voz inteligível. Direção criativa livre dentro do briefing.

## 2. Fontes cartográficas e bandeiras — aquisição automatizada

| Fonte | Aplicação | URL |
| --- | --- | --- |
| IBGE — API de malhas | Municípios, estados e Brasil; contorno oficial simplificado | https://servicodados.ibge.gov.br/api/docs/malhas |
| IBGE — Cidades e Estados | Códigos, área, população, PIB e metadados | https://www.ibge.gov.br/cidades-e-estados |
| Natural Earth | Países e limites vetoriais, visão mundial | https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/ |
| OpenStreetMap | Hidrografia, vias, edificações e infraestrutura local | https://www.openstreetmap.org/ |
| FlagCDN / Flagpedia | Bandeiras nacionais em SVG, PNG, WebP; código ISO alfa-2 | https://flagcdn.com/ |
| Tesouro Nacional / SICONFI | Finanças municipais (RREO, DCA) | https://siconfi.tesouro.gov.br/ |

FlagCDN é gratuito, sem chave para as imagens públicas. Exemplos: Israel `il`, Catar `qa`, Jamaica `jm`, Eslovênia `si`, Brasil `br`. Lista: https://flagcdn.com/en/codes.json.

```bash
mkdir -p assets/geo/flags assets/geo/maps
curl -fL https://flagcdn.com/il.svg -o assets/geo/flags/il.svg
curl -fL https://flagcdn.com/w640/il.png -o assets/geo/flags/il.png
# IBGE: exemplo de município (Óbidos, PA; código 1505106)
curl -fL 'https://servicodados.ibge.gov.br/api/v3/malhas/municipios/1505106' -o assets/geo/maps/obidos.svg
# Para geometria com coordenadas (confirmar contrato da API e validar resposta):
curl -fL 'https://servicodados.ibge.gov.br/api/v3/malhas/municipios/1505106?formato=application%2Fvnd.geo%2Bjson&qualidade=maxima' -o assets/geo/maps/obidos.geojson
```

Os comandos são exemplos para preparação, não prova de download ou de disponibilidade já testada. Conferir formato recebido, geometria válida, identificação da feição, CRS, extensão, data e conteúdo visual. Se a API não entregar detalhe suficiente, usar as malhas territoriais oficiais do IBGE em formato vetorial e converter. Natural Earth fornece dados em diferentes escalas; escolher resolução adequada. Para hidrografia detalhada consultar dados oficiais ou OSM, sem desenhar rios imaginários. Evitar scraping indiscriminado de tiles; usar extrações/vetores e serviços permitidos. Observar atribuição e ODbL quando aplicável: https://www.openstreetmap.org/copyright .

**Não depender de downloads manuais pelo produtor:** o agente baixa, nomeia, verifica e reutiliza os dados na preparação. Bandeiras municipais não fazem parte do FlagCDN; buscar prefeitura, legislação ou documento oficial, conferir visualmente (evitar confundir municípios homônimos), pedir arquivo ao produtor apenas se fonte legítima não estiver disponível. Em bandeiras e brasões, respeitar restrições de uso pertinentes. Fotos históricas/culturais: buscar fonte identificada, verificar local, data, licença e pertinência; não usar foto genérica como se fosse documento real.

## 3. Pipeline técnico reutilizável

1. Ler briefing e guias pertinentes do Miolonário e a skill HyperFrames. Pesquisar o catálogo oficial por mapa, extrusão, câmera, chart, callout e transição antes de construir manualmente; inspecionar candidatos e escolher os que realmente servem.
2. Preparar dados, bandeiras, fotos e números; baixar para arquivos locais, com manifesto simples contendo fonte/URL, data de referência, licença, código da região, caminho, status e eventuais simplificações. Não baixar em runtime; manter render seekável/determinístico.
3. Geometria: usar GeoJSON quando for necessário projetar coordenadas, alinhando todas as camadas no mesmo CRS e sistema de escala. SVG local é útil para animações vetoriais simples. Tratar Polygon/MultiPolygon, ilhas e vazios; não esticar independentemente as regiões. Simplificar apenas sem deformar elementos identificadores.
4. Comparação territorial: usar projeção equivalente (equal-area) apropriada; manter mesma escala de área e aspect ratio nas silhuetas. Se a área de referência for diferente da geometria adotada, explicitar a diferença ou evitar comparação enganosa. Limites internacionais disputados exigem critério declarado, fonte/data e comparações coerentes. Não confundir terra emersa com área total nem combinar números incompatíveis.
5. Cena 3D: usar Three.js ou solução integrada ao catálogo para converter polígonos projetados em shapes/meshes extrudadas e posicionar rio, terreno, miniaturas e infraestrutura. Vista ortográfica/isométrica para leitura cartográfica; perspectiva cinematográfica quando útil. Mesma transformação para camadas e coordenadas. Fora da cena, deixar rótulos e números legíveis.
6. Construções hipotéticas: encaixar porto na margem navegável, cais paralelo à água, guindastes, contêineres, armazéns, navios e rotas; revelar em etapas. Marcar claramente como projeção conceitual/fictícia, não fotografia ou obra existente. Não presumir viabilidade de engenharia, custo, soberania sobre rio ou direito de cobrança. Limitar complexidade de mesh/material para headless e testar antes de espalhar o sistema.
7. Implementar animações em timeline seekável; câmera, progresso de obra, navios, fluxo de dinheiro e destaques devem responder ao tempo da composição, não a timers, relógio real, aleatoriedade sem seed ou fetch durante render. Manter ativos locais e usar requisitos do projeto. Gerar áudio conforme pipeline vigente antes da montagem final. Validar styleframe, teste curto, snapshots em momentos críticos e check/render; verificar imagem real, sincronia, legendas e integridade do MP4.
8. Se solução construída for realmente reutilizável, registrar componente/contrato, inputs e limitações no catálogo/guia pertinente, com exemplo verificado. Não declarar motor pronto só porque há documentação.

## 4. Rigor editorial

- Diferenciar município, sede urbana, estado e país; distinguir cenário contrafactual de situação real.
- Informar ano, fonte e unidade dos dados. PIB per capita não é salário/renda individual; PIB não é receita pública. Não misturar população de 2026 com PIB de 2023 para recalcular per capita sem explicar.
- Dependência de transferências municipais não significa perda automática de todo o orçamento de um país fictício; novos tributos e novas obrigações nacionais modificariam o caixa. A hipótese exige acordos de transição, comércio, serviços públicos e reconhecimento. Não presumir independência legalmente disponível.
- Números devem ter função narrativa. Não sobrecarregar o vídeo com bandeira, moeda, hino e estatísticas sem consequência.
- Fontes e critérios precisam aparecer no manifesto/roteiro; qualificações importantes acompanham a informação no vídeo.

## 5. Caso de referência — “E se Óbidos (PA) fosse um país?”

Registro de desenvolvimento de 28/12/2026, não roteiro definitivo. Sugestão atribuída ao seguidor @yura_y_y (confirmar grafia no story antes de publicar). Gancho preferido pelo produtor: “A pedido do nosso seguidor @yura_y_y, hoje vamos transformar Óbidos, um município do Pará maior que Israel, em um país independente.” Validar o critério territorial de Israel e o ano; pode usar também Jamaica, Catar e Eslovênia. Não confundir Óbidos-PA com Óbidos em Portugal.

Dados de referência:
- IBGE: 28.009,656 km² (2025), 52.229 habitantes (Censo 2022), estimativa de 55.774 (2026). Densidade de 1,86 hab/km² (2022): https://www.ibge.gov.br/cidades-e-estados/pa/obidos.html
- PIB 2023 ~R$ 922 milhões; PIB per capita ~R$ 17,7 mil (reconferir em IBGE/SIDRA; não chamar de renda): https://www.caravela.info/caracteristicas/%C3%B3bidos-pa
- Receitas correntes realizadas em 2025: ~R$ 256 milhões, sendo ~R$ 234 milhões (91,5%, arredondável para 92%) de transferências correntes da União, estado e fundos, não apenas da União. Origem União e entidades ~60,2% do total. RREO Anexo 01, Siconfi, via https://www.numerospublicos.com.br/municipio/obidos-pa/ . Mostrar o choque hipotético sem tratá-lo como previsão exata da arrecadação independente.
- História: povos indígenas (Pauxis e outros) antes da colonização; forte estabelecido no fim do século XVII (1697, consultar divergências de data); posição estratégica no estreito do Amazonas; vila denominada Óbidos em 1758 em referência à localidade portuguesa; elevação a cidade em 1854. https://obidos.pa.gov.br/o-municipio/historia/ e https://lhs.unb.br/atlas/index.php?title=%C3%93bidos . Carnapauxis e Mascarado Fobó são patrimônio cultural estadual desde 2008: https://obidos.pa.gov.br/bloco-das-virgens-encerra-com-muita-irreverencia-o-carnapauxis-2024/
- O mesmo rio que motivou a fortificação pode conectar história à simulação de logística e comércio. A hidrovia é relevante para a região: https://www.gov.br/dnit/pt-br/assuntos/aquaviario/antiga-daq/hidrovia-do-amazonas . Óbidos não tem litoral oceânico; navegação depende de acordos internacionais e técnicos na hipótese fictícia. Confirmar limites e localização no mapa oficial, inclusive fronteira com Suriname.
- Bandeira municipal de referência: documento oficial da Prefeitura, página 32: https://obidos.pa.gov.br/wp-content/uploads/2022/08/LEI_PME_OBIDOS-1.pdf#page=32 . Verificar visualmente antes de usar; o produtor pode fornecer o arquivo se necessário.

Direção sugerida: gancho com mapa, comparação com Israel logo no início, zoom até o estreito, passado histórico brevemente encenado ou ilustrado, população e escala, fluxo financeiro que diminui ao simular a separação, porto 3D conceitual emergindo na margem com cais/guindastes/contêineres/navios e rotas, alternativas econômicas (turismo, pesca, produção local e bioeconomia), limites e conclusão. Não tratar obras ou projeções como fatos. A estética é simulador geopolítico cinematográfico, não slideshow; preservar liberdade artística, pesquisar aprofundadamente cada tema e não copiar interfaces de jogos existentes.
