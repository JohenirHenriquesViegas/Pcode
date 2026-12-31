import sys,os
from pathlib import Path
root=Path(__file__).resolve().parent
sys.path.insert(0,str(root.parent/'matrix'))
import lotes as l
os.chdir(root)
lines='''Puck|Esse é o Léo, também chamado de Kannon. E essa é a Gigica, namorada dele.|Esse é o Santi, namorado da Nath. A Nath é essa daqui.
Puck|Ah, legal. Um grupinho de WhatsApp.|Um GRUPO de WhatsApp!|O único componente que ele não conseguiu programar foi o bom senso.|A Rebecca não perde um pronunciamento do Dash. Nem quando ele não pronuncia nada.|Tá tudo bem?
Puck|Ah. A resenha é desse nível.|OITO da manhã, porra!|É, e eu não tô ficando pra ouvir.|Eu ia fazer um documentário pra família. Vou ter que escolher outra família.
Leda|Bom dia, gostosa!|É resenha!
Aoede|Bom dia nada, vem cá.|Eu nem falei nada ainda.
Sadachbia|Só pode ser o outro João Paulo.|Não me mete nisso.
Fenrir|Opa, mano. Minha opinião é que devia ter um botão pra desfazer minha opinião.|Calma aí, mano! Era resenha!
Puck|E esse aí é o Tavinho. Ele consegue anular qualquer julgamento simplesmente dizendo que era resenha.|A gente tava decidindo o sabor da pizza. Do nada, cachorro Orelha. Duas mensagens depois, Oliver Tree.|Eu voltei cinco mensagens pra tentar entender a sequência. Voltei mais cinco. Continuo sem saber como o assunto chegou aqui.
Orus|E agora, as palavras do vencedor.|Palavras fortes.
Puck|Essa é a Nana, ela...|Era.|É!|A gente vai ter que pôr uma porta giratória aqui.|O Roger vai, volta, e traz uma mudança inteira de figurinhas.
Puck|O Vini é persistente. Se um dia o WhatsApp cobrar por mensagem, o cara vai entrar em recuperação judicial.|Calma. Era o bot.|Essa é a Kay. A mina é tão fã do Capitão Pátria que o Mineiro arrumou briga com ele.|Depois eu volto nesse aí.
Puck|Que merda é essa?|Esse aqui.|Eu devia ter feito isso em formato de série. Tinha roteiro pro resto da vida.|Não é possível.|Tá. Então já acabou.
Orus|Qual dos dois é o rival?|Eles discutem, bloqueiam, voltam a conversar, e daqui a pouco tão brigando de novo.|Espera.|Agora vai.|Ué?
Puck|Até o computador aprendeu a resenha.|E o Nico... cara, olha essa figurinha.|O CARA INTEIRO, porra!|E não é que o Nico fez uma outra pérola?|Não. Essa aqui vocês interpretam.
Puck|Pra quem não é do grupo: o cara tá falando de fazer o grupo virar um caos de bot e notificação.|UÉ?|Até o meu Gêmeo não quer olhar na minha cara.|ESSA NÃO, CARALHO!|Eu fiz um documentário sobre o grupo e virei uma prova no meu próprio documentário.
Puck|O cara criou um negócio de assistir junto. Dá pra fazer sala, chamar os amigos e sincronizar o filme.|Peraí. Se tá todo mundo vendo o mesmo filme, por que que tem três pessoas no meu lugar?|A pipoca entrou antes de mim.|Esse é o Pedrin. Tu tá conversando de boa e do nada o cara tá falando de rinha de galo.
Algenib|Chocolate branco.|Sujeito a novas temporadas. Para consultar o preço, consulte o histórico.'''
import json,time
cool={m:0 for m in l.mods}
for n,row in enumerate(lines.splitlines()):
 v,*texts=row.split('|');ids=[1000+n*10+i for i in range(len(texts))]
 for i,text in zip(ids,texts):l.cuts[i]=dict(i=i,text=text,v=v,style=l.cuts[108]['style'] if v=='Puck' else l.cuts[310]['style'] if v=='Algenib' else 'Brazilian Portuguese, playful young adult, spontaneous fast-paced comic acting among friends, clear diction.')
 Path('novas.json').write_text(json.dumps([a for i,a in l.cuts.items() if i>=1000],ensure_ascii=False,indent=1))
 file=Path('/tmp/opencode/casais.wav' if not n else f'/tmp/opencode/voz{n}.wav')
 if file.exists():y=l.wavfile.read(file)[1]
 else:
  for m in l.mods:
   if time.time()<cool[m]:continue
   y,r=l.record(m,ids)
   if y is not None:break
   cool[m]=time.time()+r
  else:raise SystemExit('cota')
  print(m,flush=True);l.wavfile.write(file,24000,y)
  with open('modelos.tsv','a') as f:print(ids,m,file=f)
 l.split(ids,y)
