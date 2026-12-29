import json,subprocess,wave,tempfile
from pathlib import Path
p=Path(__file__).parent
w=json.loads((p/'voz-condensada-v01/final.json').read_text())['words']
with tempfile.TemporaryDirectory() as folder:
 f=Path(folder)/'correcao.wav'
 subprocess.run(['ffmpeg','-v','error','-i',p/'assets/armisticio.wav','-af','atempo=1.11,volume=-1.5dB',f],check=True)
 with wave.open(str(f)) as part,wave.open(str(p/'voz-condensada-v01/final.wav')) as src,wave.open(str(p/'assets/voz.wav'),'wb') as out:
  assert src.getparams()[:3]==part.getparams()[:3]==(1,2,24000)
  out.setparams(src.getparams())
  out.writeframes(src.readframes(round(59.65*24000)))
  out.writeframes(part.readframes(part.getnframes()))
  out.writeframes(bytes(2*(round(3.75*24000)-part.getnframes())))
  src.setpos(round(63.4*24000))
  out.writeframes(src.readframes(src.getnframes()-src.tell()))
# Índice de início de cada grupo na transcrição final. Hífens e numerais reunidos.
lines="""0 E se a|1 Rússia atacasse|4 os Estados Unidos|7 hoje?
8 Esse vídeo foi|11 uma sugestão|13 do nosso seguidor|16 @wyllianx_z
20 Mas, antes de|23 simular esse confronto,|26 você precisa saber|29 que essas duas|32 potências já estão|35 envolvidas em guerras.
38 De um lado,|41 uma Rússia|45 desgastada por|47 quase cinco anos|50 de guerra|52 contra a Ucrânia,|55 sofrendo sanções|57 e precisando|59 de recursos.
61 Do outro,|63 os Estados Unidos|66 bombardeando diferentes países,|69 disputando mercados,|71 petróleo e tecnologia,|74 enquanto acumulam|76 uma dívida absurda|79 de mais de|82 40 trilhões|84 de dólares.
86 Recentemente, os americanos|89 atacaram Cuba,|91 parceiro histórico|93 da Rússia,|95 provocando condenações|97 de governos|99 como o brasileiro.
101 Ambos possuem|103 cerca de|105 1,3 milhão|109 de militares ativos.
112 Os russos têm|115 mais tanques,|117 artilharia e reservistas.
120 Os americanos possuem|123 três vezes mais|126 aeronaves militares|128 e 11 porta-aviões.
132 Mesmo gastando|134 cinco vezes mais,|137 essa diferença diminui|140 quando consideramos|142 os custos|144 de produção russos.
147 Na nossa simulação,|150 um incidente militar|153 e a escalada|155 diplomática desencadeiam|158 a ofensiva russa.
160 A cidade|162 de Nome,|164 no Alasca,|166 é temporariamente ocupada.
169 Uma semana depois,|172 os americanos recuperam|175 a cidade|177 e acionam|179 a OTAN.
181 A Ucrânia aproveita|184 a divisão|186 dos recursos russos|189 para recuperar território.
193 Pressionada em|195 duas frentes,|198 Moscou recebe apoio|201 da China,|203 que entra|205 em confronto|207 com Taiwan.
209 Mas existe|211 uma guerra|213 que nunca|215 terminou oficialmente.
217 Em 1953,|219 houve um armistício|222 na Coreia,|225 não um tratado|227 de paz.
229 Nesta simulação,|232 a Coreia|234 do Norte|236 inicia uma ofensiva|239 contra o Sul.
242 Possui quase|245 três vezes mais|248 militares ativos,|250 mas os sul-coreanos|253 têm equipamentos|255 mais modernos.
257 Os norte-coreanos|260 conquistam território.|262 Seul entra|263 em emergência|264 e recebe assistência|267 americana e japonesa.
270 A ofensiva|271 é contida|273 antes da capital.
276 No Oriente Médio,|279 o Irã|281 retoma os confrontos|284 contra Israel|286 e os|288 Estados Unidos.
290 As restrições|292 no estreito|294 de Ormuz|297 se intensificam|298 e o barril|301 de petróleo|303 chega a|305 150 dólares.
307 E a guerra|310 chega à|312 América do Sul.
315 O Brasil tenta|318 permanecer neutro,|320 apesar das|322 tensões comerciais|324 com Washington.
327 Mas a China|330 é seu maior|333 parceiro comercial|335 e a Rússia|338 fornece fertilizantes.
340 Os americanos exigem|343 que Brasília reduza|346 essas relações.
348 O Brasil recusa,|351 aproxima-se do bloco|355 russo-chinês e|358 continua fornecendo|360 alimentos, petróleo|362 e matérias-primas.
365 Washington responde|368 com sanções.
370 Um incidente militar|373 envolvendo uma|375 embarcação comercial brasileira|378 provoca uma ruptura.
381 O Congresso autoriza|384 a mobilização|386 e o Brasil|389 entra no conflito,|392 concentrado na defesa|395 de seu território.
398 Seis meses depois,|401 o dólar chega|404 a 9 reais.
407 Fertilizantes, peças importadas,|410 combustível e transporte|413 encarecem.
414 Uma máquina agrícola|417 de R$ 500 mil|421 ultrapassa R$ 800 mil.
424 O arroz|426 de R$ 25|428 chega a|430 R$ 55.
432 A gasolina passa|435 de R$ 12|438 por litro.
440 E enquanto fábricas|442 reduzem sua produção,|445 o governo precisa|448 financiar uma guerra.
451 Um ano depois,|454 os Estados Unidos|457 preservaram seu território,|460 os sul-coreanos|463 mantiveram Seul|465 e Taiwan|467 continua resistindo.
469 Mas a Rússia|472 mantém parte|474 dos territórios|476 ucranianos ocupados,|478 a China evita|481 a derrota|482 de seu bloco|485 e o Irã|488 continua exigindo concessões.
491 Diante do|493 desgaste econômico,|495 da pressão popular,|498 das divergências|500 entre aliados|502 e do|504 risco nuclear,|506 Washington aceita|508 um cessar-fogo desfavorável.
511 Os americanos|513 venceram batalhas.|515 Mas Moscou|517 não precisava|519 conquistar Washington:|521 precisava tornar|523 a guerra insustentável.
525 E o Brasil,|528 apesar das concessões|531 ao seu bloco,|534 termina o conflito|537 em uma enorme|541 crise econômica.
543 Se você quer|546 ficar mais inteligente|549 a cada dia,|552 siga o Miolonário."""
groups=[g.split(' ',1) for g in lines.replace('\n','|').split('|')]
data=[]
for i,(n,s) in enumerate(groups):
 a=int(n);b=int(groups[i+1][0]) if i+1<len(groups) else len(w)
 times=[x['start'] for x in w[a:b]]
 end=w[b-1]['end']
 if a==0:times=[0,.04,.08]
 if a==1:times=[.1,.44]
 if a==41:times=[10.58,10.68]
 if a==105:times=[29.7,29.8]
 if a==217:times,end=[59.65,59.81],60.69
 if a==219:times,end=[61.07,61.23,61.31],61.73
 if a==222:times,end=[61.73,61.85],62.23
 if a==225:times,end=[62.27,62.39,62.46],62.79
 if a==227:times,end=[62.79,62.89],63.09
 if a==262:times=[72.12,72.26]
 if a==263:times=[72.43,72.57]
 if a==294:times=[81.06,81.2]
 if a==297:times=[81.34,81.48]
 if a==351:times=[96.12,96.56,96.66]
 if a==355:times=[96.82,97.32]
 if a==537:times=[154,154.12,154.24]
 data.append([times[0],end,s.replace('R$ ','R$ '),times])
for first,second in zip(data,data[1:]):
 first[1]=min(second[0],max(first[1]+.09,first[0]+.24))
(p/'assets/cues.js').write_text('const cues='+json.dumps(data,ensure_ascii=False)+';\n')
