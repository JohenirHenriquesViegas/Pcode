function duel(a){
 let u=e(a,.9),intro=a===0
 space('#20364f');glow(0,405,520,'#c33326');glow(720,803,479,'#006cbe')
 atlas('pacific',660+90*u,360,622,-.15+.09*sin(t))
 for(let j of [-1,1]){
  let c=j<0?R:B
  group(360+j*179,560+j*140,1,()=>{
   glow(0,0,210,c+'b0');shadow(()=>flag(j<0?'ru':'us',0,0,198,j*.12))
  })
  jet(355+j*(291-110*u),630-j*84,.78+.14*u,c,j<0?-.32:PI-.32)
 }
 flash(360,623,a+.38,.85)
 group(360,605,1+.07*sin(t*6),()=>{
  path([-65,63,-33,-57,68,-72,36,48],K);txt('×',0,2,111,G,112,true)
 },-.08)
 title(intro?'E SE A RÚSSIA ATACASSE HOJE?':'O SALDO MILITAR',intro?'RÚSSIA × EUA':'DEFESA DOS EUA',a,W,91)
 tag(intro?'CENÁRIO HIPOTÉTICO':'TERRITÓRIO PRESERVADO')
}
function stamp(text,a,y=711){
 if(t<a)return
 let u=e(a,.24)
 fade(u,()=>group(360,y,1+(1-u)*1.5,()=>{
  rect(-244,-58,488,116,'#b8221c',8);rect(-235,-50,470,100,W);rect(-231,-46,462,92,'#b8221c')
  txt(text,0,0,60,W,439,true)
 },-.145))
}
function chart(a,title1,va,vb,fa='ru',fb='us',y=730){
 label(title1,360,y-60,23,W)
 let hi=max(va,vb)
 ;[va,vb].forEach((n,i)=>{
  let Y=y+i*76,c=i?B:R
  flag(i?fb:fa,123,Y,81);rect(184,Y-18,291,36,'#ffffff26')
  rect(184,Y-18,291*n/hi*e(a+i*.12,1),36,grad(180,0,480,0,i?'#0084b9':'#bd2b2b',c))
  txt(n.toLocaleString('pt-BR'),566,Y,30,W,145)
 })
}
function press(a,header,sub,lines,country,seal,when){
 space('#52342a');grid('#d3ba7324')
 group(360,600+210*(1-e(a)),.95+.05*e(a,2),()=>{
  shadow(()=>rect(-244,-259,506,555,'#c3b399'))
  rect(-250,-280,500,560,grad(0,-280,0,280,W,'#e3d6b8'))
  for(let i=0;i<70;i++)rect(-244,rnd(i)*550-277,482,1,'#92723919')
  flag(country,0,-210,116);txt(header,0,-118,52,K,460,true)
  rect(-209,-77,418,4,K);txt(sub,0,-43,21,'#82241b',421)
  lines.forEach((v,i)=>txt(v,0,28+i*45,28,K,447))
  for(let i=0;i<4;i++)rect(-202,157+i*18,400-rnd(i)*98,5,'#61543e66')
 },-.055+.022*sin(t*2))
 stamp(seal,when,755)
}
function sky(a,sea=false){
 rect(-90,-100,900,1500,grad(0,0,0,930,K,'#234466','#af6754','#ffd387'))
 dot(509,465,104,'#ffdf94');glow(509,465,250,'#ffb350a0')
 for(let i=0;i<36;i++)dot((rnd(i)*1200+t*(6+i%6)*3)%1200-240,rnd(i+60)*460+186,55+rnd(i)*160,'#f9cbb328',5+rnd(i+9)*18)
 if(sea){
  rect(-50,650,820,720,grad(0,650,0,1100,'#407694','#051629'))
  for(let i=0;i<180;i++)rect((i*79-t*(14+i%25)%880+880)%880-85,654+rnd(i)*380,8+rnd(i+5)*82,1+i%4,i%4?'#b8ffff57':'#fff1bd8c')
 }else{
  for(let j=0;j<3;j++)for(let i=0;i<24;i++){
   let X=i*49-185-80*q(a,5)*j,Y=527+113*j-rnd(i+40*j)*148
   rect(X,Y,50,812,['#705761','#443f54','#152438'][j])
   for(let k=0;k<10;k++)if(rnd(k*31+i)>.38)rect(X+6+(k%2)*19,Y+11+Math.floor(k/2)*22,11,8,'#ffcd837a')
  }
 }
 shade()
}
function formation(a,north=false){
 space('#1d3a51');grid()
 for(let j=0;j<2;j++)for(let i=0;i<(north&&j?10:30);i++){
  let X=114+275*j+53*(i%5),Y=384+46*Math.floor(i/5)
  person(X,Y+(1-e(a+i*.013,.4))*122,.41+.014*Math.floor(i/5),j?B:R,i)
 }
 if(north)chart(a,'MILITARES ATIVOS',1320000,450000,'kp','kr')
 else chart(a,'MILITARES ATIVOS',1320000,1333030)
 title('GLOBAL FIREPOWER  •  2026',north?'NORTE × SUL':'1,3 MILHÃO CADA',a)
 tag(north?'EFETIVO DO NORTE ≈ 2,9×':'EFETIVOS ESTIMADOS')
}
function opening(){
 if(t<2.34)duel(0)
 else if(t<5.48){
  space();atlas('pacific',945-230*e(2.34,2),360,600,.14*sin(t))
  title('PERGUNTA DO SEGUIDOR','E SE…?',2.34)
  flag('ru',199,468,164,-.12);flag('us',527,478,174,.12)
  group(360,680,1+.05*sin(4*t),()=>{
   shadow(()=>rect(-277,-64,554,128,W,19));path([-224,60,-159,60,-216,103],W)
   txt('@wyllianx_z',0,0,57,K,495)
  },-.055)
  tag('RÚSSIA  ×  ESTADOS UNIDOS')
 }else if(t<10.04){
  space('#423442');grid()
  for(let j of [-1,1]){
   glow(360+j*275,583,330,j<0?'#ad3229':'#145994')
   flag(j<0?'ru':'us',360+j*156,419,198,j*.08)
   tank(360+j*(295-132*e(5.48,2.4)),727,1.04,j<0?.47+.15*sin(t):2.66,j<0?R:B)
   person(360+j*208,858,1.11,j<0?R:B,j)
  }
  title('DEZEMBRO DE 2026','DUAS POTÊNCIAS',5.48)
  stamp('JÁ EM GUERRA',8.3,598)
 }else if(t<15.36){
  space();atlas('ua',840+195*m(10.04,5),360,615)
  pin(297,643,B,'ua');flag('ru',550,417,127)
  title('INVASÃO EM GRANDE ESCALA  •  2022','UCRÂNIA',10.04)
  tag('QUASE 5 ANOS DE GUERRA');stamp('SANÇÕES DA UE',13.52)
 }else if(t<19.86){
  sky(15.36);let u=q(15.36,4.5)
  for(let i of [-1,1,0])jet(-130+1180*u-139*abs(i),644+165*i-u*154,i?.61:1.14,B,-.17)
  flag('us',157,413,172,-.1)
  title('ESTADOS UNIDOS','BOMBARDEIOS',15.36)
  if(t>=17.78)tag(t<18.64?'MERCADOS':t<19.12?'PETRÓLEO':'TECNOLOGIA')
 }else if(t<23.72){
  space();atlas('west',827,360,670,.045*sin(t))
  for(let i=0;i<19;i++)group(86+(i%5)*135,825-59*Math.floor(i/5)-575*(1-e(19.86+i*.073,.75)),1,()=>{
   rect(-73,-39,146,87,'#194b39');rect(-73,-45,146,79,'#9dd69b');rect(-65,-38,130,64,'#377757')
   dot(0,-6,28,'#a5d598');txt('$',0,-8,41,K)
  },.18*sin(i))
  title('DÍVIDA FEDERAL BRUTA  •  EUA','US$ 40,87 TRI',19.86)
  tag('TESOURO DOS EUA  •  24/12/2026');flag('us',358,432,207)
 }else if(t<28.36){
  space();atlas('cu',836+150*q(23.72,4.64),360,603)
  pin(282,579,G,'cu');title('CARIBE  •  DEZEMBRO DE 2026','ATAQUES A CUBA',23.72)
  if(t<26.54){flag('ru',539,773,125);tag('PARCEIRA DA RÚSSIA')}
  else{flag('br',170,785,139);stamp('BRASIL CONDENA',26.7,702);tag('ITAMARATY  •  28/12/2026')}
 }else if(t<31.52)formation(28.36)
 else if(t<33.86){
  space();grid();tank(337,565,1.36,.28+(t-31.52)*.49,R)
  title('GLOBAL FIREPOWER  •  2026','TANQUES',31.52);chart(31.52,'INVENTÁRIO ESTIMADO',5630,4666)
  tag('RÚSSIA  •  2 MILHÕES NA RESERVA')
 }else if(t<37.32){
  space();grid()
  for(let i=0;i<13;i++)jet(149+(i%5)*99+32*sin(2*t),365+95*Math.floor(i/5),.37,B,-1.26)
  title('GLOBAL FIREPOWER  •  2026','AERONAVES',33.86)
  chart(33.86,'INVENTÁRIO ESTIMADO',4237,13032)
  if(t>=36.04){ship(360,559,.88,true);tag('EUA  •  11 PORTA-AVIÕES')}
  else tag('EUA  •  CERCA DE 3×')
 }else{
  space('#204548');grid()
  for(let i=0;i<5;i++)for(let j=0;j<10;j++){
   let x=142+i*110,y=552-14*j-280*(1-e(37.32+i*.09+j*.024,.45))
   dot(x,y,46,'#aa6219',18);dot(x,y-7,46,G,18);dot(x,y-8,37,'#c48a20',13,2)
  }
  title('SIPRI  •  2025','GASTO MILITAR',37.32)
  chart(37.32,'BILHÕES DE DÓLARES',190,954)
  if(t>39.1){tank(355,577,1.09,.48+.3*(t-39.1),R);tag('CUSTO LOCAL REDUZ A DIFERENÇA')}
  else tag('EUA  •  CERCA DE 5×')
 }
}
function battle(a,first='ru',second='us'){
 sky(a);glow(240,560,441,'#e749206e')
 let p=t-a
 for(let i=0;i<64;i++){
  let z=(rnd(i)+p*.44)%1
  dot(720*rnd(i+74)+z*128,860-z*550,1+4*rnd(i),i%3?G:R)
 }
 for(let i=0;i<3;i++)jet(1420-590*p+i*156,367+i*70,.48,B,3)
 for(let j of [-1,1]){
  flag(j<0?first:second,360+j*179,426,148,.09*j)
  tank(360+j*(250-91*m(a,2.4)),780+27*j,1.15,j<0?.3:2.83,j<0?R:B)
 }
 for(let i=0;i<6;i++)flash(188+rnd(i)*332,528+rnd(i+7)*130,a+.26+i*.53,.65+.61*rnd(i))
}
function war(){
 if(t<45.58){
  battle(41.64);title('INCIDENTE MILITAR','A OFENSIVA',41.64)
  tag(t<44.08?'ESCALADA DIPLOMÁTICA':'RÚSSIA × ESTADOS UNIDOS',G)
 }else if(t<50.8){
  let usa=t>=49.08,u=m(45.58,2.2),z=840+270*u-214*m(48.4,1.7)
  space();atlas('nome',z,360,635)
  glow(360,635,195,usa?'#1380f899':'#fe3323a1')
  pin(360,635,usa?B:R,usa?'us':'ru',155)
  if(t<49.08)flash(360,635,46.68,.68)
  title(t<47.94?'ALASCA  •  ESTADOS UNIDOS':'UMA SEMANA DEPOIS','NOME',45.58)
  tag(usa?'CIDADE RETOMADA':'OCUPAÇÃO TEMPORÁRIA',usa?B:G)
  if(t>49.68)label('OTAN  /  ARTIGO 5',360,786,36,W)
 }else if(t<53.84){
  space();atlas('ua',1090-246*m(50.8,3),360,614)
  pin(315,634,B,'ua',137);flag('ru',535,408,126)
  flash(432,639,51.84,.7);flash(496,575,52.57,.61)
  title('RECURSOS RUSSOS DIVIDIDOS','UCRÂNIA',50.8)
  tag('RECUPERAÇÃO PARCIAL')
 }else if(t<56.22){
  space();atlas('east',702+214*q(53.84,2.38),360,649,-.11+.05*(t-53.84))
  flag('ru',251,429,166,-.08);flag('cn',435,692,182,.07)
  title('MOSCOU SOB PRESSÃO','DUAS FRENTES',53.84)
  tag('APOIO CHINÊS')
 }else if(t<57.68){
  space();atlas('tw',850+160*q(56.22,1.46));flag('cn',122,408,135);pin(376,617,G,'tw')
  title('LESTE ASIÁTICO','TAIWAN',56.22)
  flash(261,559,56.6,.64);tag('CONFLITO PELA ILHA')
 }else if(t<59.86){
  space();atlas('kr',824+128*q(57.68,2.18))
  flag('kp',250,475,140,-.1);flag('kr',461,741,159,.1)
  title('PENÍNSULA COREANA','GUERRA SEM FIM?',57.68)
  tag('NORTE  ×  SUL')
 }else if(t<63.64){
  press(59.86,'ARMISTÍCIO','27 DE JULHO DE 1953',['Comando da ONU,','Coreia do Norte e','voluntários chineses'],'kp','SEM TRATADO DE PAZ',62.34)
  title('ARQUIVO HISTÓRICO  •  RECONSTITUIÇÃO','1953',59.86)
  tag('O SUL NÃO ASSINOU O ACORDO')
 }else if(t<66.38){
  battle(63.64,'kp','kr');title('PENÍNSULA COREANA','NOVA OFENSIVA',63.64)
  tag('NORTE CONTRA SUL')
 }else if(t<68.36)formation(66.38,true)
 else if(t<70.38){
  space();grid();glow(460,536,351,'#1d70b0')
  flag('kr',181,418,147);jet(497,437,.89,B,-.67);tank(373,765,1.64,2.65+.48*sin(2*t),B)
  person(136,838,1.03,B);title('COREIA DO SUL','TECNOLOGIA',68.36);tag('EQUIPAMENTOS MODERNOS')
 }else if(t<72.12){
  space();atlas('kr',887,360,622)
  flag('kp',281,426,154);flag('kr',423,793,141)
  flash(316,583,70.43,.68);flash(426,592,71.15,.77)
  title('COREIA DO NORTE','AVANÇO INICIAL',70.38)
  tag('A CAPITAL SOB PRESSÃO')
 }else if(t<76.58){
  sky(72.12);let u=t-72.12
  fade(.62+.34*sin(t*12),()=>glow(132,608,300,'#f72e2d'))
  for(let j of [-1,1]){
   let h=j*460*sin(t*2)
   path([360+265*j,771,320+h,259,409+h,259],grad(0,760,0,259,'#fff5cf9e','#fff5cf00'))
  }
  flag('kr',360,483,179)
  for(let i of [-1,1])if(u>1.14)flag(i<0?'us':'jp',360+i*175,650,142)
  for(let i=0;i<3;i++)person(275+i*87,864,.92,B,i)
  title('COREIA DO SUL','SEUL',72.12)
  if(t>75.15)stamp('OFENSIVA CONTIDA',75.15,589)
  tag(t<73.3?'ESTADO DE EMERGÊNCIA':'APOIO DOS EUA E DO JAPÃO')
 }else if(t<80.14){
  space();atlas('ir',825+80*m(76.58,3.56))
  flag('ir',535,515,142);flag('il',153,665,128)
  flash(376,626,77.6,.88);flash(324,549,78.66,.71)
  title('NOVA FRENTE','ORIENTE MÉDIO',76.58)
  tag('IRÃ × ISRAEL E EUA')
 }else if(t<82.24){
  space();atlas('oil',838+72*m(80.14,2.1))
  ship(145+18*(t-80.14),663,.36,false,false)
  title('ESTREITO DE ORMUZ','RESTRIÇÕES',80.14)
  tag('NAVEGAÇÃO COMPROMETIDA')
 }else{
  sky(82.24,true);ship(364,644,.94,false,false)
  barrel(351,663,1.28*e(82.24))
  title('PETRÓLEO  /  BARRIL','US$ '+Math.round(150*e(82.24,1.03)),82.24,G,103)
  tag('PREÇO NO CENÁRIO FICTÍCIO')
 }
}
function congress(a){
 sky(a)
 group(359,737,1+.08*q(a,2),()=>{
  rect(-407,-86,814,194,'#284058')
  for(let j of [-1,1]){
   rect(j*39-34,-369,68,344,'#e3e4d7');rect(j*39-34,-369,12,344,steel)
   for(let i=0;i<27;i++)rect(j*39-18,-362+12*i,46,6,'#40617b')
  }
  rect(-353,-28,706,83,W);rect(-347,-13,697,44,'#183549')
  for(let i=0;i<28;i++)rect(-350+25*i,-23,7,71,'#cadad9')
  dot(-189,-33,92,W,78);rect(-290,-28,194,41,W)
  C.save();C.beginPath();C.rect(72,-115,245,84);C.clip();dot(192,-121,114,W,90);C.restore()
  dot(192,-113,114,'#b6d0dc',13);rect(-320,60,640,8,G)
  flag('br',0,-237,185)
 })
}
function links(a){
 for(let j of [-1,1]){
  let X=360+j*196
  for(let i=0;i<20;i++){
   let u=(i/20+(t-a)*.52)%1
   dot(X-j*196*u,459+260*u-57*sin(PI*u),3+3*u,G)
  }
  flag(j<0?'cn':'ru',X,433,161,j*.09)
 }
 flag('br',360,730,200)
}
function brazil(){
 if(t<87.6){
  space('#0b524e');atlas('south',629+294*m(84.56,2.93),329,629,.13-.17*m(84.56,3))
  flag('br',383,582,182,-.06)
  title('AMÉRICA DO SUL','BRASIL',84.56)
  tag(t<86.42?'A GUERRA SE EXPANDE':'NEUTRALIDADE MILITAR',V)
 }else if(t<89.52){
  sky(87.6)
  flag('br',220,430,184);flag('us',495,430,184)
  person(198,854,1.72,V,0,true)
  group(530,852,1,()=>{C.scale(-1,1);person(0,0,1.72,B,2,true)})
  rect(59,761,602,61,'#834133');rect(59,753,602,15,'#fbce89')
  title('BRASÍLIA × WASHINGTON','TENSÕES',87.6);tag('DISPUTA COMERCIAL')
 }else if(t<92.6){
  space('#0c5443');atlas('br',822,360,614);links(89.52)
  title('COMÉRCIO EXTERIOR','DEPENDÊNCIA',89.52)
  if(t<91.08)tag('CHINA  •  PRINCIPAL PARCEIRA')
  else tag('RÚSSIA  •  FERTILIZANTES')
 }else if(t<97.32){
  press(92.6,'NOTA DIPLOMÁTICA','WASHINGTON  →  BRASÍLIA',['Reduzir o comércio','com a China','e a Rússia.'],'us','PEDIDO RECUSADO',95.5)
  title('CENÁRIO HIPOTÉTICO','ULTIMATO',92.6)
  tag(t<95.5?'PRESSÃO DOS EUA':'BRASIL SE APROXIMA DO BLOCO',t<95.5?G:V)
 }else if(t<101.9){
  sky(97.32,true);ship(205+(t-97.32)*70,678,1.08)
  title('BRASIL  →  CHINA E RÚSSIA','EXPORTAÇÕES',97.32)
  tag(t<98.96?'ALIMENTOS':t<99.36?'PETRÓLEO':'MATÉRIAS-PRIMAS')
  stamp('SANÇÕES DOS EUA',100.68)
 }else if(t<105.38){
  sky(101.9,true)
  rect(0,0,720,1280,'#08193577')
  for(let i=0;i<98;i++){
   let x=(i*143-t*195%800+800)%800,y=(i*323+t*722)%1280
   path([x,y,x-10,y+37],'#d2f2ff73',1.5)
  }
  ship(354,670+9*sin(t*7),1.13)
  flash(526,606,104.26,1.24)
  title('EMBARCAÇÃO BRASILEIRA','INCIDENTE NO MAR',101.9)
  tag('RUPTURA DIPLOMÁTICA',G)
 }else if(t<107.02){
  congress(105.38);title('BRASÍLIA','CONGRESSO',105.38);stamp('AUTORIZADA',105.74,658);tag('MOBILIZAÇÃO NACIONAL')
 }else{
  space();atlas('br',822+68*q(107.02,3))
  flag('br',341,466,199)
  tank(338,760,1.19,.3+.4*sin(t*2),V)
  for(let j of [-1,1])person(360+j*186,823,1.19,V,j)
  jet(-162+(t-107.02)*355,487-64*(t-107.02),.83,V,-.16)
  title('ENTRADA DO BRASIL','DEFESA NACIONAL',107.02);tag('376 MIL ATIVOS  •  GFP 2026')
 }
}
function rice(x,y,s){
 group(x,y,s,()=>{
  path([-116,-167,116,-167,99,-127,124,79,111,152,-112,152,-124,79,-99,-127],grad(-115,0,116,0,'#a39373',W,'#eee9cc','#96886b'))
  rect(-117,-165,234,28,R);rect(-115,127,230,27,R)
  for(let i=0;i<198;i++)group(rnd(i)*183-92,rnd(i+250)*245-122,1,()=>dot(0,0,8,'#fffef6',3),i)
  dot(0,0,101,'#1a4474',84);dot(0,0,95,G,78,3);txt('ARROZ',0,0,54,W,175,true)
 },.085*sin(t*4))
}
function price(a,b,name,start,end,model){
 space('#62362b');grid('#d1a4562e')
 glow(360,584,379,'#fb873d9e')
 group(360,598,1+.08*e(a,1.4),model)
 title('PREÇO HIPOTÉTICO',name,a)
 if(t>=b)group(360,863,1+.32*(1-e(b,.32)),()=>{
  shadow(()=>rect(-265,-61,530,122,G,5));txt(end,0,0,71,K,495,true)
 },-.045)
 else label(start,360,865,51,W)
}
function factory(a){
 sky(a);rect(0,0,720,1280,'#13173160')
 for(let i=0;i<3;i++){
  let x=176+i*136
  for(let j=0;j<14;j++){let u=(j/14+.48*t)%1;dot(x+57*u,473-155*u,10+24*u,'#c7c5b966')}
  rect(x-26,454,52,284,'#a7473e');for(let j=0;j<3;j++)rect(x-26,473+j*48,52,19,'#e2e1ce')
 }
 for(let i=0;i<4;i++){
  let X=47+i*155
  path([X,674,X+155,581,X+155,826,X,826],'#3d5163')
  for(let j=0;j<3;j++)rect(X+14+j*45,696,33,72,t>a+.38+i*.29?K:G)
 }
 rect(0,809,720,47,'#232636')
 for(let i=0;i<24;i++)dot(10+i*31,834,10,steel)
 for(let i=0;i<6;i++){
  let x=(175*i+310*m(a,2))%960-120
  rect(x,743,81,66,'#be8347');rect(x+31,743,16,66,'#f3c885')
 }
}
function prices(){
 if(t<112.48){
  space('#115341');grid();flag('br',260,428,174);flag('us',454,430,167)
  let u=e(110.16,1.85)
  for(let i=0;i<18;i++){
   let X=60+34*i,Y=836-u*(i*16+sin(i*2)*38)
   rect(X,Y,26,851-Y,grad(0,530,0,862,G,'#fe4024'))
  }
  shadow(()=>txt('R$ '+(9*e(110.96,.85)).toFixed(2).replace('.',','),360,628,146,W,560,true))
  title('SEIS MESES DEPOIS','DÓLAR',110.16);tag('CÂMBIO FICTÍCIO')
 }else if(t<115.34){
  sky(112.48);group(360+122*sin((t-113.94)*1.29),676,.96,()=>{
   rect(-232,-163,322,182,'#36768f');for(let i=0;i<16;i++)rect(-227+20*i,-156,6,170,'#132b4e66')
   path([92,-119,181,-119,233,-47,233,21,92,21],G);path([118,-104,173,-104,212,-51,118,-51],K)
   rect(-238,4,483,39,'#495262')
   for(let x of [-176,-104,162]){dot(x,45,43,K);dot(x,45,23,steel);path([x,45,x+19*sin(t*14),45+19*cos(t*14)],K,5)}
   flag('br',-62,-78,137)
  })
  title('CUSTOS EM ALTA','FRETE E INSUMOS',112.48);tag(t<113.92?'FERTILIZANTES  +  PEÇAS':'COMBUSTÍVEL  +  TRANSPORTE')
 }else if(t<118.74)price(115.34,117.5,'MÁQUINA AGRÍCOLA','R$ 500 MIL','> R$ 800 MIL',()=>tractor(-70+126*q(115.34,3.4),128,1.23))
 else if(t<121)price(118.74,119.92,'SUPERMERCADO','R$ 25','R$ 55',()=>rice(0,-4,1.12))
 else if(t<123)price(121,121.67,'GASOLINA','POR LITRO','> R$ 12 / L',()=>{
  C.lineCap='round';path([74,-43,146,-16,148,111,167,132,191,109,185,-136,147,-182],K,19)
  rect(-154,-185,242,341,R,29);rect(-132,-148,199,108,K,6);txt('LITRO',-34,-92,38,V,174)
  rect(-178,138,294,29,'#832930');dot(-31,50,61,W);path([-31,4,-62,57,-55,77,-31,90,-7,77,-1,57],R)
 })
 else{
  factory(123);title('INDÚSTRIA BRASILEIRA','PRODUÇÃO EM QUEDA',123)
  tag('GASTOS MILITARES EM ALTA');if(t>124.76)tank(360,715,1.1*e(124.76),.4,V)
 }
}
function outcome(){
 if(t<138.98){
  let [a,map,fl,name,sub,x,y]=[
   [126.68,'west','us','ESTADOS UNIDOS','TERRITÓRIO PRESERVADO',324,527],
   [129.5,'kr','kr','COREIA DO SUL','SEUL SOB CONTROLE',359,654],
   [130.92,'tw','tw','TAIWAN','A ILHA RESISTE',370,599],
   [132.48,'ua','ru','UCRÂNIA','OCUPAÇÃO PARCIAL CONTINUA',516,426],
   [135.14,'east','cn','CHINA','O BLOCO RESISTE',384,686],
   [136.8,'ir','ir','IRÃ','EXIGÊNCIA DE CONCESSÕES',511,620]
  ].findLast(z=>z[0]<=t)
  space();atlas(map,956-166*e(a,1.6));flag(fl,x,y,190,-.09)
  title('UM ANO DEPOIS',name,a);tag(sub,t<132.48?V:G)
 }else if(t<142.3){
  sky(138.98)
  for(let j=0;j<3;j++)for(let i=0;i<8;i++)person(i*117-79+j*40,721+j*119,1+j*.23,(i+j)%2?B:R,i+j,true)
  for(let i=0;i<3;i++)group(130+221*i,475+61*sin(t*4+i),.88,()=>{
   rect(-6,28,12,219,'#ce906e');rect(-123,-51,246,111,W);txt(['PAZ','ATÉ QUANDO?','BASTA'][i],0,3,54,K,217,true)
  },sin(t*4+i)*.09)
  shade();title('CUSTO DA GUERRA','PRESSÃO POPULAR',138.98);tag('DIVERGÊNCIAS ENTRE ALIADOS')
 }else if(t<143.46){
  space('#73281c');glow(360,606,386,'#be3118');dot(360,605,210,G)
  group(360,605,1,()=>{
   dot(0,0,28,K)
   for(let i=0;i<3;i++)group(0,0,1,()=>{
    C.beginPath();C.arc(0,0,169,0,PI/3);C.arc(0,0,51,PI/3,0,true);C.fillStyle=K;C.fill()
   },i*2*PI/3)
  },.38*sin(t*4))
  title('AMEAÇA DE ESCALADA','RISCO NUCLEAR',142.3)
 }else if(t<145.68){
  press(143.46,'CESSAR-FOGO','NEGOCIAÇÃO EM WASHINGTON',['Fim das hostilidades','com concessões','ao bloco rival.'],'us','ACORDO ACEITO',144.25)
  title('WASHINGTON','NEGOCIAÇÃO',143.46);tag('TERMOS DESFAVORÁVEIS AOS EUA')
 }else if(t<147.4)duel(145.68)
 else if(t<151.46){
  space('#571821');atlas('pacific',775,360,602,.13*sin(t))
  flag('ru',202,469,168);flag('us',512,500,165)
  let u=1-m(147.4,3.5)
  rect(90,694,540,95,K);rect(103,706,514*u,71,u>.45?G:R)
  for(let i=1;i<12;i++)rect(103+514*i/12,706,5,71,K)
  title('OBJETIVO DE MOSCOU','DESGASTE',147.4)
  tag('GUERRA INSUSTENTÁVEL')
 }else if(t<155.72){
  space();atlas('br',961-133*q(151.46,4.26));flag('br',355,424,188)
  group(350,679,.82+.15*e(151.46),()=>{
   barrel(-144,52,.91);rice(123,0,.78)
   label('US$ 150',-136,157,30,W);label('R$ 55',122,157,30,W)
  })
  title('O PREÇO PARA O BRASIL','CRISE ECONÔMICA',151.46)
  stamp('R$ 9 POR DÓLAR',153.64,628)
  tag('CENÁRIO HIPOTÉTICO')
 }else{
  space('#0b3850');atlas('south',868-274*m(155.72,3.86),360,620,.19*sin(t))
  for(let i=0;i<42;i++){
   let a=i*PI/21+t*.36;dot(360+322*cos(a),620+322*sin(a),i%7?2:6,G)
  }
  shadow(()=>rect(54,535,612,154,K,8))
  txt('MIOLONÁRIO',360,609,105,W,551,true)
  txt('ENRIQUEÇA SUA MENTE',360,258,31,G)
  if(t>157.52)group(360,851,e(157.52,.35),()=>label('SIGA O MIOLONÁRIO',0,0,32,K,G))
 }
}
function draw(){
 C.save()
 let a=[.38,8.3,13.52,26.7,41.9,42.96,44.56,46.68,52.57,56.6,62.34,64.43,65.49,70.43,71.15,75.15,78.66,95.5,100.68,104.26,105.74,117.5,119.92,121.67,144.25,153.64].findLast(v=>v<=t)
 if(a!==undefined&&t-a<.42){
  let h=14*exp(-9*(t-a));C.translate(h*sin(77*t),h*cos(89*t))
 }
 if(t<41.64)opening()
 else if(t<84.56)war()
 else if(t<110.16)brazil()
 else if(t<126.68)prices()
 else outcome()
 C.restore()
}
const wipes=[5.48,10.04,19.86,23.72,28.36,37.32,41.64,50.8,57.68,59.86,63.64,66.38,76.58,84.56,92.6,97.32,105.38,110.16,115.34,123,126.68,138.98,143.46,151.46,155.72]
function frame(time){
 t=time;if(!ready)return
 rect(0,0,720,1280,K)
 let cut=wipes.find(a=>abs(a-t)<.21)
 if(cut){
  let u=gsap.parseEase('power3.inOut')(q(cut-.21,.42)),x=980*u-135
  t=min(cut-.001,time);group(-70*u,0,1+.1*u,draw)
  C.save();path([0,0,x+110,0,x-110,1280,0,1280],K);C.clip()
  t=max(time,cut);group(-60*(1-u),0,1+.09*(1-u),draw);C.restore()
  path([x+110,0,x-110,1280],G,12);path([x+135,0,x-85,1280],W,3)
  t=time
 }else draw()
 if(t>=41.64&&t<155.72&&!(t>=59.86&&t<63.64))label('SIMULAÇÃO FICTÍCIA',360,89,19,W,'#a82f27')
 captions()
}
const driver={get value(){return t},set value(v){frame(v)}}
const tl=gsap.timeline({paused:true}).to(driver,{value:160,duration:160,ease:'none'},0)
window.__timelines=window.__timelines||{}
window.__timelines.confronto=tl
Promise.all([...load,document.fonts.load('80px Anton'),document.fonts.load('700 32px Plex')]).then(()=>{
 ready=true;frame(t)
})
