"""Metadados para a cópia de distribuição, nos tempos da montagem efetiva."""
import json
from pathlib import Path
film=json.loads(Path(__file__).with_name('timing.json').read_text())
titles=[
'A colisão','Entrar no Matrix','A torre da Akame','A rua da resenha',
'A passiva do Tavin','Arena dos Galos','Lizy Move','O corredor amoroso',
'O rival do Mineiro','O arauto','A investigação','Restaurar backup',
'Uma breve passagem pelo Acre','O suspeito','Quem é Henrik?',
'Movimento perpétuo','O arquivo QC','A ciência e o Nico',
'Elias e o time Astry','O investigador','A praça','O próximo integrante']
edges=[next(a['t'] for a in film['cuts'] if a['s']==i) for i in range(1,23)]+[film['dur']]
print(';FFMETADATA1\ntitle=Matrix — O universo da resenha\nartist=João • colaboração de Elias')
for t,a,b in zip(titles,edges,edges[1:]):
 print(f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(a*1000)}\nEND={round(b*1000)}\ntitle={t}')
