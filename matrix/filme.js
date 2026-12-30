const byId=Object.fromEntries(film.cuts.map(a=>[a.i,a]))
function draw(time){
 T=time;A=film.cuts.findLast(a=>a.t<=time)||film.cuts[0];I=A.i;S=A.s;u=T-A.t;d=A.d;l=d+A.gap;p=u/l;tail=u-d;mouth=A.lip[floor(u*30)]||0
 c.resetTransform();c.lineCap=c.lineJoin='round';c.globalAlpha=1;rect(0,0,1280,720,ink)
 at(640,360)
 let slam=[113,248,264,339,376,423,432].includes(I),shake=csSample(CS_PROFILES['handheld-normal-mild'],T,slam?1:0,4)
 let z=slam?1.07+.14*exp(-u*6):1
 c.scale(z,z);c.translate(-640+shake.yaw*6,-360+shake.pitch*4)
 // Contraplanos: a resposta ocupa a lente até a próxima batida.
 const close={125:[.55,544,340,1.34],134:[.73,690,316,1.38],149:[.43,690,272,1.22],162:[.38,500,254,1.19],169:[.34,640,280,1.31],176:[.59,907,364,1.28],189:[.74,751,359,1.24],217:[.54,693,319,1.21],266:[.45,354,372,1.35],278:[0,1024,372,1.55],279:[0,204,361,1.68],295:[0,1025,363,1.43],302:[.36,394,355,1.34],321:[0,282,356,1.55],334:[0,244,342,1.49],337:[0,1052,339,1.52],359:[.32,634,293,1.27],391:[.54,325,329,1.28],393:[.27,896,367,1.26],431:[0,1024,367,1.47],432:[0,233,314,1.72],476:[0,278,353,1.51]}
 Object.assign(close,{125:[.55,762,366,1.18],134:[.73,890,290,1.17],149:[.43,640,195,1.14],169:[.34,640,151,1.21],189:[.74,694,530,1.13],266:[.45,361,437,1.23],432:[0,248,383,1.48]})
 if(I===321&&tail>0)delete close[I]
 if(close[I]&&p>=close[I][0]){
  let [when,x,y,w]=close[I],a=w+.08*exp(-(p-when)*23)
  c.translate(x,y);c.scale(a,a);c.translate(-x,-y)
 }
 if(I===98)atlas(u)
 else if(S<=10)tour()
 else if(S<=16)cases()
 else if(S<=20)archive()
 else ending()
 pop()
 if(S>1&&I!==482){cards();let label=S===3&&I===141?'ILUSTRAÇÃO VOXEL':I===406?'EXAME FICTÍCIO  /  RECONSTITUIÇÃO':S===13?'PARÓDIA  /  RECONSTITUIÇÃO':S===19&&I===423?'QC  /  RAGE DE RESENHA':S>=11&&S<=20?'RECONSTITUIÇÃO  /  RESENHA':'MATRIX  /  FICÇÃO CÔMICA'
  rect(42,32,298,33,'#100c29de',8);text(label,191,49,22,paper,277)}
}
function logo(v,invite=false){
 let z=.69+.31*back(v*3)+.014*sin(3*v)
 at(640,invite?265:348,z,-.073)
 for(let j=18;j>=0;j-=3)text('MATRIX',-j,j,255,j?j>9?red:aqua:paper,1020,ink)
 sign(invite?'BEM-VINDO.':'O UNIVERSO DA RESENHA',103,140,invite?390:616,76,gold,.018)
 for(let j of [-1,1])spark(408*j,0,1.7+sin(T*6),gold)
 pop()
}
function atlas(t,returning=false){
 bg('#06071a','#1d1855','#0a0f2b')
 for(let j=0;j<300;j++)oval(rand(j)*1280,rand(j+23)*720,rand(j+4)*2,1,'#f0fdffaa')
 let v=returning?t-3.6:t-13.36
 if(v>=0){glow(640,357,707,'#176cf4');rays(640,360,'#57fff320');burst(640,360,v);logo(v,returning);rect(0,0,1280,720,`rgba(255,248,202,${exp(-v*13)})`);return}
 let dive=returning?1:ease((t-1.72)/2.4)
 let r=245+min(5,t)*46+540*dive
 glow(640,356,r*1.18,'#2eabff')
 oval(640,356,r,r,grad(0,720,'#287fe7','#103a8f','#070c40'),aqua,4)
 at(640,356,r);oval(0,0,1,1,null);c.clip()
 function proj(x,y){let a=(x+53-(1-dive)*(23-t*5))*PI/180,b=y*PI/180;return [cos(b)*sin(a),-sin(b)*.97-.242*cos(a)*cos(b),cos(a)*cos(b)]}
 function geo(ring,f,b,n){c.beginPath();let off=false;for(let [x,y] of ring){let [a,h,z]=proj(x,y);if(z<0){off=true;continue}if(off)c.moveTo(a,h);else c.lineTo(a,h);off=false}paint(f,b,n)}
 for(let r of land)geo(r,'#276685')
 for(let j=0;j<36;j++){oval(0,0,1,j/36,null,'#a2f6ff19',.001)}
 for(let [name,areas] of Object.entries(br))for(let a of areas)geo(a,name==='AC'?'#51e6ba':'#179e99','#96ffe9',.00135)
 let pts=[[-42,-22],[-47,-15],[-51,-29],[-38,-12],[-68,-9],[-46,-23],[-57,-15],[-40,-5],[-44,-19],[-50,-24],[-52,-17]]
 let k=returning?clamp((t-2.7)/.88):clamp((t-11.28)/2)
 for(let j=0;j<pts.length;j++){
  let a=returning?1:ease((t-3.3-j*.31)*2);if(!a)continue
  let [x,y]=proj(...pts[j]);x*=1-k*k;y*=1-k*k
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x*.6,y*.5-.06,0,0);paint(null,'#ffe695a8',.0017*a)
  glow(x,y,.035*a,'#ffd84c');oval(x,y,.006*a,.006*a,paper)
 }
 if(returning){let a=ease(t/2.5);line([.46*(1-a),-.2*(1-a),0,0],gold,.004);spark(.46*(1-a),-.2*(1-a),.0017,gold)}
 pop()
 if(!returning&&t>7.4&&t<11.8){
  for(let j=0;j<21;j++){let a=t-7.8-j*.125;if(a<0)continue;at(634+(rand(j)-.5)*910,536-rand(j+4)*305-a*78,back(a*5),(rand(j)-.5)*.43);rect(-60,-36,120,75,j%3?aqua:gold,23,ink,6);path([-39,34,-45,57,-4,34],ink);text(j===0?'10':j%2?'•••':'?!',0,0,43,ink);oval(54,-30,21,21,red,ink,3);text('1',54,-30,26);pop()}
 }
 glow(640,360,700*k+.01,'#fff4b4')
 if(!returning&&t<.55)rect(0,0,1280,720,`rgba(0,0,0,${1-ease(t/.55)})`)
}
function portal(x,y,t,z=1){
 at(x,y,z);glow(0,0,394,'#15ffe7aa');oval(0,0,145,220,ink,aqua,12)
 for(let j=0;j<9;j++){let a=(t*1.6+j/9)%1;oval(0,0,144*a,218*a,null,j%2?violet:aqua,5*a)}
 for(let j=0;j<21;j++)spark(157*cos(t+j*3),237*sin(t+j*3),rand(j)*.8,paper)
 pop()
}
function phone(x,y,z,press){
 at(x,y,z,-.09);rect(-137,-250,274,500,ink,37,paper,5);rect(-122,-228,244,451,grad(-200,205,'#643bd2','#232053'),22);oval(0,-111,63,63,gold,ink,6);text('M',0,-111,105,ink);text('MATRIX',0,0,68);text('300+ integrantes',0,55,29,aqua)
 rect(-100,105,200,68,press?paper:aqua,18);text('ENTRAR',0,140,42,ink)
 pop()
}
function bot(x,y,z){
 at(x,y+sin(T*5)*12,z);glow(0,0,210,'#4affe5aa');path([-112,0,-32,-93,78,-75,119,17,27,91,-79,66],aqua,ink,9);rect(-82,-39,172,84,ink,39)
 for(let k of [-1,1])oval(k*33,0,12,18+mouth*10,aqua);sign('AKAME',0,107,159,44,paper);pop()
}
function voxel(){
 bg('#2176e5','#70eee4');rect(822,88,107,107,gold)
 for(let j=0;j<16;j++)rect((rand(j)*1480+T*19)%1480-140,rand(j+3)*271,162,29,'#ffffff7a')
 for(let j=0;j<22;j++){let y=450+floor(2*sin(j*.82+1))*68;for(let b=0;b<7;b++){rect(j*68,y+b*68,68,68,b?'#975542':'#77da37',0,ink);rect(j*68+7,y+7+b*68,33,12,b?'#b97d46':'#cdff56')}}
 for(let j=0;j<4;j++){let x=90+j*363;rect(x,197,42,228,'#683736');rect(x-63,105,176,154,'#17a568',0,ink);rect(x-18,55,104,95,'#30dd71',0,ink)}
 actor(0,S===21?288+(p-.73)*5170:317+u*96,461+42*sin(7*u),.86,1,'w');sign('MINE  /  SERVIDOR MATRIX',680,607,635,77)
}
function tour(){
 let v=T*89
 if(I===108||I===109){
  room('bed');rect(0,492,1290,300,'#321d48');rect(58,320,591,266,'#8149ac',57,ink,12)
  let f=I===108?ease((p-.42)*1.8):1
  actor(0,400-f*200,660+f*185,1.48+f*.66,1,'a');phone(601+f*148,354,.36+f*.81,tail>0)
  if(I===109){let a=ease((p-.4)*3);at(1260-415*a,748-210*a,1.42,-.76);rect(-56,-179,112,490,'#ffb177',54,ink,8);rect(-36,-153,72,76,'#ffd8be',28);pop()
   if(tail>0){portal(750,430,T,tail*4);rays(760,420,'#b8fffe55');actor(0,620,576-tail*110,max(0,1.6-tail),1,'?',T*5)}}
  return
 }
 if(I===141){voxel();return}
 city(v)
 if(I===113){portal(640,-35,T,.8);actor(0,640,630-780*(1-clamp(u*4))**2,1.36,1,'?',-.29*exp(-u*2));if(u>.22)burst(640,609,u-.22)}
 if(I===119){actor(0,174+p*693,684,1.25,1,'w');if(p>.68)actor(14,1650-(p-.68)*6400,945,2.3,-1,'w')}
 if(I===125||I===129||I===130){
  let a=I===125?p:1
  for(let j=0;j<20;j++){let y=489-94*floor(j/4)-920*(1-ease((a*26-j)*.58));rect(630+j%4*130,y,126,90,'#33326d',10,ink,6);rect(644+j%4*130,y+11,98,12,j%2?aqua:gold,3);oval(657+j%4*130,y+63,8,8,red)}
  actor(1,737-232*a,632,1.39,-1,'aw');actor(0,97+a*99,673,.97,1,I===130?'?':'')
  if(a>.32){let z=back((a-.32)*6);bot(940,251,z*(I===129?1.61:1));sign(I===129?'SOLICITAÇÃO RECEBIDA':'ACESSO: HUMANOS',887,489,437,56,aqua)}
  if(I===130&&tail>0)for(let j=0;j<4;j++)rect(0,-820+j*215+tail*3890,1280,92,ink,8,aqua)
 }
 if(I===134||I===138){
  rect(543,103,474,473,'#29204e',86,ink,11);rect(564,137,429,399,'#563787',68)
  for(let j=0;j<5;j++){let a=I===138?ease((p-.22)*3):0;at(904+155*sin(j)+a*398,137+j*79,1-a*.96,.1*sin(T+j));sign('ALERTA  !',0,0,225,59,j%2?red:gold);pop()}
  actor(2,687,563,1.17,-1,'',.16);rect(343,503,1100,61,ink,12,aqua);actor(10,220,705,1,1,'a');heart(276,285-60*sin(u*2),1.43)
  if(I===138&&tail>-.16){for(let j=0;j<9;j++){at(1016+sin(j)*148,75+j*55+(tail+.16)**2*466,1,j+T*4);rect(-47,-36,92,82,red,6,ink,5);pop()}burst(1008,396,tail+.16)}
 }
 if(I===149&&tail<.1){
  let a=clamp(p*2);actor(6,376+42*a,633,1.34,1,p>.48?'h':'a');actor(17,919-58*a,643,1.29,-1,p>.64?'h':'a')
  sign(p<.52?'BOM DIA!':p<.77?'BOM...  O QUÊ?':'CENSURADO',642,119,498,94,p<.77?paper:red)
  if(p>.73){for(let j=0;j<11;j++){let k=(p-.73)*6;heart(640+sin(j*4)*460*k,256+cos(j*4)*297*k,1.1)}}
 }else if([149,154,155].includes(I)){
  rect(140,493,641,57,'#e57444',7,ink,8);actor(3,260,577,1.1,1,'',I===155?-.17:0);actor(9,576,595,1.13,1,I===155?'a':'');actor(8,1126-(I===149?0:145),622,1.21,-1,'aw')
  if(I!==149)sign(I===154?'OI, BB!':'OI, AMOR!',I===154?923:536,142,320,77,I===154?aqua:gold)
 }
 if([156,157].includes(I)){bg('#14163c','#294994');rays(700,360,'#fff6dc19');at(760,326,1+.23*ease(u*3),-.11);c.drawImage(flags.AC,-280,-190,560,380);pop();if(I===157||u>1.16)sign('ACRE  •  ONLINE',745,597,556,90);if(I===156)actor(0,187,787,1.72,1,'?');else bot(224,343,1.1)}
 if(I===162){
  actor(4,331,616,1.45,1,'a');actor(0,935,637,1.45,-1,p>.82?'?':'',p>.82?.56:0)
  if(p<.58){for(let x of [332,925])sign('JOÃO PAULO',x,105,342,75,x===332?gold:red);text('VS',639,309,113,paper,222,ink)}
  else if(p<.75)sign('FARPA',1010-653*(p-.58)/.17,268,143,49)
  else{at(364+1172*(p-.75)/.25,313,1+5*(p-.75),.06);sign('FARPA + JUROS',0,0,436,97,red);pop()}
 }
 if(S===5)tavin()
 if(S===6)plaza()
 if(S===7)cinema()
 if(S===8)corridor()
 if(S===9)rival()
 if(S===10){rect(430,467,437,293,'#36256e',6,ink,9);actor(7,639,469,1.1,1,'a!');if(I===264){rays(637,190,'#fff37330');sign('TIME ASTRY',635,515,349)}else{actor(0,268,723,1.57,1,'a');folder(545,513,.74);portal(1060,366,T,.77)}}
}
function tavin(){
 let ghost=I!==169||tail>0,b=T-byId[169].t
 for(let k of [-1,1])actor(k>0?0:14,640+k*451,658,1.22,-k,k>0?'?':'a!')
 if(ghost){glow(640,350,420,'#61ffffbc');c.globalAlpha=.5}
 actor(16,640,606,1.47,1,'a');c.globalAlpha=1
 if(ghost){
  for(let j=0;j<7;j++){let x=(b*1090+j*423)%1840-280;at(x,273+138*sin(j*13),1,j+T*7);rect(-34,-34,68,68,[gold,red,aqua][j%3],11,ink,6);pop()}
  for(let j=0;j<19;j++)rect(497,187+(T*338+j*21)%395,282,2,'#8fffffc0')
  sign('PASSIVA  /  ERA RESENHA',630,99,633,84,aqua)
  if(I===176){let x=982-482*ease(u*2);line([1012,524,x,391],ink,61);line([1012,524,x,391],red,43);oval(x,391,38,33,'#ffb177',ink,7);spark(x-30,370,1.45)}
 }else sign('ELE TEVE UMA IDEIA.',640,113,610,84,red)
 let x=1429-b*170
 at(x,665-9*abs(sin(T*10)),.75);oval(0,-42,75,37,'#c9783f',ink,7)
 for(let k of [-1,1]){rect(k*41,-31+sin(T*10)*k*8,22,39,'#fea455',9,ink,6);oval(-52+k*51,-107,19,53,'#7f402f',ink,6)}
 oval(-53,-95,51,54,'#ffa452',ink,8);oval(-92,-91,18,12,ink);oval(-67,-109,8,10,ink);rect(-118,-159,126,43,ink,18);pop()
}
function rooster(x,y,z,h){
 at(x,y,z,.12*sin(T*10));line([-17,-55,-20,0,-2,0],gold,12);line([19,-55,24,0,42,0],gold,12)
 for(let j=0;j<3;j++){at(-45,-85,1,-.4-j*.37);oval(0,-36,20,69,j%2?aqua:violet,ink,6);pop()}
 oval(0,-82,83,61,paper,ink,7);oval(42,-138,49,51,paper,ink,7)
 for(let j=0;j<3;j++)oval(j*25+8,-186,15,20+10*sin(j),red,ink,5)
 path([79,-158,127,-137,78,-123],gold,ink,6);oval(58,-150,9,13,ink);line([37,-172,73,-162],ink,7)
 at(-18,-84,1,h?T*15:-.16);oval(-16,0,48,26,gold,ink,6);pop();pop()
}
function folder(x,y,z){
 at(x,y,z,.08*sin(4*T));rect(-156,-103,169,46,gold,10,ink,6);rect(-155,-82,310,181,gold,10,ink,7);rect(-134,-69,274,109,paper,5,ink);path([-156,100,-184,-44,173,-44,156,100],gold,ink,8);text('QC',0,28,84,ink);pop()
}
function files(t){
 for(let j=0;j<42;j++){let k=t-j*.035;if(k<0||k>1.9)continue;at(660+sin(j*76)*630*k,473-k*780*rand(j)+470*k*k,.53+rand(j+4)*.73,k*j*.7);rect(-56,-61,112,122,paper,12,ink,4);oval(0,-13,21,23,violet);oval(0,26,38,17,violet);pop()}
}
function doors(b,j){
 for(let k of [-1,1]){let x=640+k*296;rect(x-165,100,330,499,ink,27,k===1?aqua:red,10);sign(k===1?'ENTRADA':'SAÍDA',x,133,253,73,k>0?aqua:red)}
 let a=b%1,x=a<.5?640-296*ease(a*2):936-296*ease(a*2-1),z=.22+.94*abs(cos(a*PI))
 actor(j,x,575,z,-1,'w');if(j===24)folder(x+56*z,472,z);else sign('VOL. 2',x+98,468,137,58,sky)
}
function plaza(){
 if(I===184){
  bg('#161145','#572790','#fc5372');rays(659,486,'#ffffff15')
  for(let j=0;j<140;j++){let x=rand(j)*1300;oval(x,291+rand(j+4)*215+sin(T*10+j)*21,12,18,j%4?ink:gold)}
  oval(740,686,780,236,'#cd3975',ink,22);oval(740,661,721,178,'#6743c2',paper,10)
  sign('ARENA DOS GALOS',639,99,695,95,gold,.01);sign('GALO 1    '+(p>.7?'1':'0')+'  :  0    GALO 2',642,204,434,68,paper,.01)
  actor(11,197,684,1.19,1,'a!');rooster(590,584-abs(sin(u*6))*63,p>.7?1.42:1,p>.7);rooster(986,570-24*sin(T*7),.86,false)
  if(p>.69){burst(595,269,(p-.69)*5);sign('CAMPEÃO!',890,334,335,83,red)}
 }else if(I===189){doors(p*1.25,24);if(p>.32&&p<.8)files((p-.32)*6);if(p>.58)sign('ARMAZENAMENTO CHEIO',646,603,620,69,red)}
 else if(I===193){doors(.5*p,23);if(tail>0){bg('#241637','#090918');text('FIM',640,326,183,paper);text('Uma produção  •  Porta da Rua',640,487-48*tail,32,paper)}}
 else if(tail<.3){doors(.53+.46*p*3,23);sign('TEMPORADA 2',657,125,510,91,aqua)}
 else{actor(28,87+tail*141,607,1.24,1,'w');actor(14,1412-176*tail,653,1.34,-1,'aw');sign('LIZY MOVE   ›',671,150,440,105)}
}
function screen(x,y,z,t){
 at(x,y,z);rect(-291,-165,582,330,'#3b2084',13,gold,10)
 if(t<.44)sign(t<.24?'+  CRIAR SALA':'SALA CRIADA',0,0,421,90,t<.24?gold:aqua)
 else{c.beginPath();c.rect(-285,-160,570,320);c.clip();rays(0,0,'#c77ff050');rooster(136*sin(t*19),119-31*abs(sin(t*37)),1.16,true);text('O GALO • II',-124,-107,60,paper,281,ink)}
 pop()
}
function cinema(){
 bg('#0e0921','#551132','#1a0d27')
 for(let k=0;k<14;k++)rect(k<7?k*36-68:1253-(k-7)*36,-60,69,700,k%2?'#a51946':'#69113c',34,ink,5)
 sign('LIZY MOVE',640,96,486,100,gold,.013)
 screen(635,345,1.12,p);path([463,678,875,678,958,175,310,175],'#ffedd422')
 actor(21,191,618,1.23,1,'a')
 for(let j=0;j<5;j++){
  if(p>.31+j*.05)actor([0,8,4,11,6][j],321+j*185,780,1,1,p>.72?'h':'')
  rect(228+j*185,623,185,153,'#c41644',42,ink,8)
 }
 if(p>.45)for(let k of [-1,1]){let z=back((p-.45)*8)*.48;screen(641+462*k,196,z,p);text('SYNC',641+462*k,302,32,aqua,185,ink)}
}
function scan(j){
 actor(j,648,613,1.5,1,'?');let h=363+212*sin(u*3)
 rect(354,112,585,533,null,22,aqua,6);rect(362,h,568,9,aqua);glow(663,h,198,'#4affec63')
}
function corridor(){
 if(I===217){actor(18,335+376*p,626,1.44,1,'aw');for(let j=0;j<4;j++){let t=(u+j*.52)%2;heart(492+382*p+t*92,298-132*t+182*t*t,1.26);if(t>.9)sign('NÃO',931,181,196,95,red)}}
 if(I===221||I===222){
  actor(19,314,651,1.6,1,'a');rect(534,128,624,415,ink,16,paper,4)
  let a=I===221?p:1
  for(let j=0;j<8;j++){let h=(37+j*31)*ease(a*2-j/8);rect(581+j*66,433-h,51,h,aqua);heart(606+j*66,407-h,.52)}
  sign('RETORNO   '+'.'.repeat(1+floor(T*4)%3),853,495,452,71);if(I===222)sign('ATACADO',788,267,528,135,red,-.24)
 }
 if(I===228&&tail<.1){
  let p=clamp(u/d)
  room('bed')
  for(let j=0;j<5;j++)path([890,58+j*77,749-j*33,236+j*77,1032+j*33,236+j*77],'#008755',ink,8)
  for(let j=0;j<32;j++)oval(891+(rand(j+4)-.5)*328,158+rand(j)*343,12,12,(j+floor(T*3))%2?gold:red)
  spark(890,75,2,gold);actor(15,425,626,1.47,1,p>.4?'?':'a');rect(0,526,1280,210,'#a72449',1,ink,7)
  for(let j=0;j<3;j++){let t=clamp((p-.37)*6);oval(363+j*155,516-sin(PI*t)*284,79,38,gold,ink,7)}
  if(p>.48){rect(272,587-ease((p-.48)*7)*244,326,326,'#d7904b',8,ink,7);sign('A CEIA VOLTOU',466,477,460,78)}
  if(p>.66){for(let j of [-1,1])rect(640+j*(1300-661*ease((p-.66)*5))-642,-20,1284,780,'#a31342',0,ink,10);sign('CLASSIFICAÇÃO: SOCORRO',640,333,810,122,gold)}
 }else if(I===228){
  let t=tail
  if(t<3.1){actor(12,336,629,1.26,1,'a');actor(13,928,610,1.28,-1,'!');rect(640-86*abs(sin(t*3)),86,172*abs(sin(t*3)),537,'#9257de',5,ink,7);heart(627,268,2);if(t>1.37)sign('CONVERSA ENCERRADA',640,322,531,79,red)}
  else if(t<4.65){actor(25,248+138*(t-3),632,1.39,1,'w');actor(8,1072-228*(t-3),644,1.22,-1,'w')}
  else{actor(22,334,620,1.33,t>5.3?-1:1,'');actor(26,930,645,1.44,-1,'a');sign('!namorar',666,168,359,92,aqua)}
 }
 if(I===236&&tail<0){room('lab');scan(27);sign(p<.42?'DDD  /  BUSCANDO':'ERRO  •  DDD  —',653,116,535,81,red)}
 else if(I===236){actor(5,336,626,1.39,1,'a');poster()}
}
function poster(){
 rect(678,72,487,540,grad(80,616,'#282166','#c71b42'),22,ink,10);spark(927,281,6.6,gold);text('?',927,283,224,paper,238,ink);sign('CAPITÃO PÁTRIA',913,514,465,77,paper)
 for(let j=0;j<6;j++)heart(568+68*sin(T+j),487-(j*89+T*83)%426,.84)
}
function rivalry(){
 bg('#100f38','#a62753');rays(482,305,'#ff8f4730');poster();actor(20,297,733,1.91,1,'!')
 path([631,-56,499,344,592,301,471,772,740,223,635,271,760,-30],paper,ink,5)
 text('VS',596,339,143,gold,221,ink)
}
function rival(){
 if(I===244){actor(20,814,623,1.38,-1,'!');actor(5,305,644,1.27,1,'a');heart(459,272,1.39);sign(p<.43?'MINEIRO':'MINEIRO  /  PARANÁ ?',721,120,610,88);return}
 if(I===248){rivalry();if(p>.67)sign('QUE PORRA É ESSA?',630,563,823,126,red,.087);return}
 let a=[251,253].includes(I);actor(8,304,676,a?1.62:1.14,1,a?'a':'?');actor(20,939+(I===254?max(0,tail)*81:0),651,a?1.19:1.52,-1,I===254&&tail>0?'w':'a')
 if(I!==254||tail<0)sign(A.text,632,115,Math.min(1055,206+A.text.length*22),83,a?paper:gold)
 else for(let j=0;j<7;j++){let k=tail-.38*j;if(k>0)sign('EU NÃO SOU DE NINGUÉM',-434+ease(k*1.53)*1091+j*34,118+78*j,701,79,j%2?aqua:gold,.079*sin(j))}
}
function pair(gesture='',focus=0){
 let j=focus===0?A.w==='J':focus===1
 actor(0,224,694,j?1.55:1.17,1,j?gesture:'',j?-.04:.06)
 actor(7,1055,682,j?1.18:1.55,-1,j?'':gesture,j?-.08:.03)
}
function pin(j,x,y,z=1,r=0){
 at(x,y,z,r);rect(-107,-139,214,286,paper,4,ink,7);rect(-94,-123,188,198,'#'+cast[j][3])
 if(j===29)text('?',0,-15,154,ink)
 else actor(j,0,81,.62,1,'')
 rect(-101,74,202,65,paper);text(cast[j][0],0,106,47,ink,189);oval(0,-127,14,14,red,ink,5);pop()
}
function cord(x,y,X,Y,progress,dots=false){
 c.save();if(dots)c.setLineDash([12,14])
 line([x,y,x+(X-x)*progress,y+(Y-y)*progress],ink,13);line([x,y,x+(X-x)*progress,y+(Y-y)*progress],dots?aqua:red,7);pop()
}
function quote(name,words,y=169,z=1,col=gold){
 at(640,y,z,-.025);rect(-462,-80,936,173,col,21,ink,6);rect(-466,-86,928,165,'#141023',22,paper,4)
 text(name,0,-47,32,col,858);text(words,0,17,60,paper,858);pop()
}
function duoCase(){
 if(I===277){
  let v=clamp((p-.18)*1.44),j=floor(v*4)
  pair('a')
  if(j<4&&v>0){at(640,318,back((v*4-j)*5),-.12);oval(0,0,196,196,ink,gold,13)
   if(!j)rooster(0,120,1,true)
   if(j===1)screen(0,0,.56,.76)
   if(j===2){c.globalAlpha=.62;actor(16,0,145,.98);c.globalAlpha=1}
   if(j===3){actor(20,0,151,1,1,'!');text('?!',120,-121,105,gold,156,ink)}
   pop()}
  for(let k of [-1,1])rect(640+k*ease(u*1.45)*680+(k<0?-680:0),0,680,720,ink)
 }else if(I===280){
  pair('a');let x=1550-940*ease(p*1.33);for(let k of [-1,1])oval(x+k*117,634,34,34,ink,paper,6)
  rect(x-182,562,364,49,sky,6,ink,7)
  for(let j=0;j<5;j++)folder(x+13*sin(j),518-j*53,.8)
 }else if(I===285){
  bot(284,287,1.17);rect(511,137,632,356,ink,18,paper,7);text('!namorar',817,244,111,aqua)
  if(p>.4){text('ESTABILIDADE EMOCIONAL',827,339,43,paper,557);rect(577,394,501,40,'#423562',11);rect(577,394,14+11*sin(T*14),40,red,8);text('1%',827,416,32)}
  sign('RELACIONAMENTOS',638,601,544,85)
 }else pair(I===279?'?':'a')
}
function novela(){
 if(I===290){
  let j=p<.36?0:p<.49?1:p<.74?2:3
  let left=[18,18,18,8][j],right=[29,23,8,25][j],a=ease((p-[0,.36,.49,.74][j])*11)
  cord(363,262,895,262,a);pin(left,363,288,1.31,-.095);pin(right,898,289,1.28,a*.18-.09)
  heart(630,266,a*1.4);if(j||u>3.58)sign(['CACAU  /  KAKÁ • RJ','DEPOIS: NANA','UIU + SANTINE','ANTES: SANTINE + REGGIE'][j],646,568,661,77)
 }else if(I===293||I===296){
  bg('#501659','#ff6a64','#62245c');rays(654,356,'#ffecdd1a');sign(I===293?'SEGUNDO OS RELATOS':'RESTAURAR BACKUP',640,109,682,98)
  for(let j=0;j<2;j++){let y=272+j*243,a=I===296?1:ease((p-.46*j)*3);if(!a)continue
   cord(287,y,993,y,a,j);pin(j?8:18,287,y,.76,-.08);pin(j?25:23,993,y,.76,.09)
   sign(j?'VOLTARAM A CONVERSAR':'VOLTOU PRA NANA',640,y,490,65,j?aqua:gold)}
 }else if(I===299){pair('a');at(647,295,1,T*3);for(let j=0;j<8;j++){c.rotate(PI/4);rect(146,0,48,13,aqua,5)}pop();pin(18,642,304,.95,.12*sin(T*5));sign('CACHE  /  NÃO LIMPAR',645,537,448,71)}
 else{pair(I===302?'?':'a');if(I===302)can(642,381,back(u*2)*.67,T)}
}
function can(x,y,z,r){
 at(x,y,z,-.13+.09*sin(r*2));c.scale(.84+.16*cos(r*2),1)
 rect(-178,-224,356,451,'#9d1020',20,ink,8);oval(0,218,177,37,'#6e2523',ink,7)
 rect(-178,-213,356,420,grad(-213,189,'#ff352e','#c61021','#681424'),15)
 oval(0,-216,180,39,gold,ink,7);oval(0,-217,152,24,'#ab4624',paper,5)
 text('UIU',0,-113,115,gold,285,ink);text('CHOCOLATE BRANCO',0,-53,25,paper)
 rect(-173,-25,346,148,paper);text('50% CACAU',0,14,69,'#681424',320);text('50% NANA',0,81,69,'#681424',320)
 path([-122,158,-39,125,34,159,31,211,-120,210],'#542125',gold,5);line([-115,174,29,174],paper,8)
 c.beginPath();c.moveTo(14,142);c.quadraticCurveTo(105,209,146,126);c.quadraticCurveTo(113,267,14,142);paint(gold,ink,5)
 rect(-156,-172,23,354,'#fff4cc36',10);rect(119,-175,47,373,'#290d2c26',13)
 pop()
}
function commercial(){
 if(I===318||I===321){room();pair(I===321?'?':'');if(I===318)quote('UIU   /   REGISTRO',A.text,162,back(u*6));else{actor(7,1047,685,1.2,-1,'h');if(tail>0)text('HA HA!',902,184,97,gold,322,ink)}return}
 bg('#120510','#781b18','#250512');glow(651,365,502,'#ffb65e');oval(640,656,539,109,'#521414',gold,6)
 for(let j=0;j<114;j++){let x=rand(j)*1390,y=(rand(j+31)*938+T*(34+88*rand(j+63)))%910-100,z=rand(j+9);if(j%8===1)spark(x,y,z,gold);else oval(x,y,z*8,z*7,'#ffb26296')}
 let x=I===313?488:642,z=I===310?2.45-1.44*ease(p):I===311?1.14+.09*p:1.1
 can(x,372,z,T);spark(x+108,178+93*sin(T),1.8,gold)
 if(I===313){at(960,319,back(u*2.1),.14);oval(0,0,184,184,gold,'#651021',11);oval(0,0,161,161,null,ink,4);c.drawImage(flags.AC,-72,-105,144,89);text('SUJEITO A NOVAS',0,27,40,ink,275);text('TEMPORADAS',0,77,46,ink,272);pop()}
}
function kay(){
 if(I===327){pin(20,469,287,1.31,-.11);pin(18,886+ease((p-.47)*3)*770,308,1.29,.14);sign('MINEIRO   /   Мендес',580,555,546,85);if(p>.36)text('×',870,329,282,red,333,ink,'sans-serif')}
 else if(I===330){
  pin(5,322,252,1.05,-.09);pin(20,948,260,1.08,.08);heart(598,233,.9);line([393,213,539,224],ink,6)
  if(p>.32){pin(8,618,409,back((p-.32)*6)*.91);sign('AMIGAS',400,448,229,58,aqua)}
  if(p>.68)quote('MINEIRO  /  30.11 • RECONSTITUIÇÃO','Eu não sou de ninguém.',581,.9)
 }else if(I===342)rivalry()
 else if(I===335){actor(5,651,728,1.51,-1,'a');quote('KAYLANE   /   REGISTRO',A.text,134,.98)}
 else{pair(I===339?'?':'a');if(I===338)quote('JOÃO  /  REGISTRO',A.text,138);if(I===339){pin(0,640,312,1.4);sign('SUSPEITO',648,345,443,100,red,-.21)}}
}
function memory(){
 room('lab')
 if(I===348){pin(26,640,310,1.56,.1*sin(T*2));sign('BUSCANDO: HENRIK',639,591,627,78);if(p>.65)sign('!namorar',753,399,386,87,red,.16)}
 else if(I<356){actor(22,841,658,1.44,-1,'?');actor(0,358,661,1.35,1,'a');quote((I===350?'JOÃO':'ISA')+'  /  REGISTRO',A.text,154,.88)}
 else if(I===356){bot(284,324,1.26);sign('!namorar',841,217,519,107);if(p>.44){sign('ACEITAÇÃO RELATADA',839,362,641,88,aqua);text('Comando ≠ namoro confirmado',839,484,46,paper,622,ink)}}
 else{pair('a');rect(384,127,516,335,ink,22,paper,5);text('Salvar: henrik',640,224,63);if(tail>-.1)sign('QUEM?',646,333,329,117,red)}
}
function physics(){
 room('lab')
 let v=T-byId[369].t,a=I===369?v*.84:v*2.45
 oval(638,370,382,204,null,aqua,9)
 for(let j=0;j<40;j++)oval(638+382*cos(a+j*.157),370+204*sin(a+j*.157),7,7,paper)
 for(let j of [-1,1]){let x=638+j*382*cos(a),y=370+j*204*sin(a);pin(j===1?12:13,x,y,.76+.12*j*sin(a),sin(a)*.14)}
 let label=['DISCUSSÃO','BLOQUEIO','TENTATIVA DE CONTATO','DESBLOQUEIO','NOVA DISCUSSÃO'][floor(v*1.04)%5]
 if(I!==369)label=[371,374].includes(I)&&tail<0?'CONVERSA ENCERRADA':'CONVERSA REABERTA'
 sign(label,636,356,513,74,label.includes('ENCERRADA')?red:gold);text('MOVIMENTO PERPÉTUO',640,93,68,paper,737,ink)
 if(I!==369&&I!==379)actor(A.w==='E'?7:0,A.w==='E'?1061:204,754,1.38,A.w==='E'?-1:1,I===376?'?':'a')
 if(I===379){actor(13,377,665,1.56,1,'a');rect(644,99,554,498,ink,38,paper,8);oval(915,298,130,90,'#cc8547',gold,8);oval(918,332,64,71,null,'#f5bf76',24);sign('MODO CRIANÇA',919,497,425,76,aqua);if(p>.53)sign('MUTE',417,423-600*(1-ease((p-.53)*5)),361,96,red)}
}
function cases(){
 if(S<=12||S===14)room()
 ;({11:duoCase,12:novela,13:commercial,14:kay,15:memory,16:physics})[S]()
}
function archive(){
 if(I===391||I===393){
  room();pair(I===391&&p>.53?'?':'a');folder(643,462,.93)
  if(I===391&&p>.55)files((p-.55)*5)
  if(I===393){let x=693+135*sin(p*4-1);line([665,576,x,284+188*p],ink,36);oval(x,284+188*p,41,41,red,ink,7);sign('QC',647,153,242,102)}
 }else if(I===394){
  room('museum');actor(7,222,680,1.33,1,'a');actor(0,1091,668,1.3,-1,'?')
  if(p<.42){sign('O GALO GANHOU.',641,227,508,89,paper);if(p>.13)sign('RESPONDER: QC',789,368,385,82,aqua);sign('EXEMPLO FICTÍCIO',646,573,371,52)}
  else{quote('EXEMPLO  /  FICTÍCIO','O galo ganhou.',344,back((p-.42)*7)*.86)
   if(p>.65)sign('ARQUIVADO',677,438,407,81,red,-.21)}
 }else if(I===399){
  room('museum');actor(24,152+u*107,674,1.38,1,'w');for(let j=0;j<5;j++)folder(247+u*107,546-j*78,.9)
  sign('ROGER ENTROU',637,104,450,69,aqua)
  if(tail>-.7)files(tail+.7)
  if(tail>.89){rect(453,392,404,400,paper,8,gold,12);actor(8,650,427,.91)
   for(let k of [-1,1]){oval(650+k*82,178,33,18,paper,ink);path([650+k*27,167,650+k*63,115,650+k*61,177],gold,ink,5)}
   oval(666,265,53,23,'#ffa0ad',ink,5);for(let k of [-1,1])oval(666+k*19,263,6,9,ink)
   sign('SANTINE  /  FILTRO BOVINO',649,493,507,65)}
 }else if(I===406){room('lab');scan(27)
  if(tail<0){sign('NICO  /  DDD  —',646,109,440,67)
   let h=397+88*sin(T*3);rect(535,h-76,221,153,'#091f47dd',6,aqua,5)
   for(let k=0;k<5;k++)oval(647,h+24*k-47,63-4*k,14,null,'#82f7ff',6);line([647,h-68,647,h+63],aqua,10)}
  else{glow(640,339,512,'#53d7ffa5');quote('NICO  /  QC','Soltandoporrapelabunda',343,back(tail*3)*1.17);spark(1099,241,1.8+sin(T*5))}
 }else if(I===411){room('lab');actor(0,646,914,2.42,1,'?',.03);text('...',1000,185,123,paper,240,ink)}
 else if(I===419){room();pair('?');pin(7,644,280,1.09+ease(p)*.32,-.07);sign('PROVA  /  071',630,500,423,83,red)}
 else if(I===423){
  room('hall');let f=clamp(u/d)
  for(let j=0;j<2;j++){let x=181+921*j;path([x-107,0,x+107,0,x+104,350+14*sin(T*7),x,452,x-105,351],'#63102b',gold,8);text('ASTRY',x,232,63,gold,181,ink)}
  for(let j=0;j<76;j++)spark(1280*rand(j),(812+rand(j+4)*770-T*51%811)%811,.14+rand(j+9)*.4,gold)
  glow(641,294,460,'#ffbc5d99');actor(7,619,652+f*102,1.45+.51*f,1,'!a')
  let h=652+f*102-287*(1.45+.51*f)
  at(619,h,1.44+.51*f,.05*sin(T*5));path([-86,26,-103,-56,-47,-27,-5,-88,31,-27,96,-59,76,24],gold,ink,7);oval(-4,-10,14,21,red,ink,5);pop()
  at(874,386,1.09,.28+.2*sin(T*4));path([-28,42,-23,-190,0,-241,26,-190,28,42],paper,ink,7);rect(-71,18,142,26,gold,7,ink,6);rect(-13,44,26,95,'#ad773d',5,ink);spark(22,-157,1.3+sin(T*7));pop()
  if(f>.64)sign('eu odeio TODOS DO TIME ASTRY...',640,589,973,94,gold,-.04)
  else quote('ELIAS   /   QC','...nunca tive tanta convicção q essa porra deveria ser nukada,',583,.97)
 }else if([430,431,432].includes(I)){
  room();pair(I===432?'?':'');rect(-100,555,1480,230,'#814135',4,ink,10)
  let sip=I===430?sin(p*PI):0;at(928+91*sip,501-48*sip,1,-.18+.85*sip);path([-50,-71,50,-71,33,49,-35,49],'#b9fffaad',ink,6);rect(-35,-24,69,62,sky);pop();sign('ASTRY',694,597,162,46,paper)
  if(I===432)burst(686,603,u)
 }else if(I===439||I===442){
  city(1,true);for(let j=0;j<12;j++){let x=133+204*(j%6),y=420+192*floor(j/6);actor([10,8,21,3,9,14,25,17,4,16,28,2][j],x,y,.88,j%2?-1:1,tail<0&&I===439?'a':'')}
  at(639,819-269*ease((p-.48)*3),1,.18);rect(-34,-106,68,342,ink,12);oval(0,-126,72,86,'#574d77',ink,11);for(let j=-2;j<3;j++)line([-49,-126+21*j,49,-126+21*j],ink,9);pop()
  if(I===439&&u>.48&&u<3.9){
   at(640,124,back((u-.48)*4));rect(-266,-41,532,96,ink,17,gold,6);text('SANTINE  /  OPINIÃO',0,-19,29,aqua);text('“a maioria é panela”',0,23,53);pop()
  }
  if(I===439&&tail>0)sign('...',642,146,201,73)
  if(I===442){actor(4,624,683,1.58,1,'!');sign('NÃO ME METE NISSO',643,121,571,84,gold)}
 }else if(I===444){room();actor(7,633,671,1.57,1,'a');folder(800,504,1.18);spark(890,374,1.84,gold)}
 else{room();pair(I===451&&tail>.2?'h':I===451?'?':'a')
  if(I===448){pin(0,636,278,1.34);sign('022  /  SUSPEITO',626,385,509,86,red,-.17)}
  if(I===449&&tail<0)sign('EU TAVA PESQUISANDO.',650,128,640,74)
  if(I===451||tail>0){quote('JOÃO  /  QC FICTÍCIO','eu tava pesquisando',186,I===451?.99:back(tail*5));if(I===451&&p>.37)sign('ERRO: PERMANENTE',667,327,527,77,red,.1)}
  if(I===451&&tail>.2){actor(7,1059,688,1.18,-1,'h');actor(0,230,694,1.56,1,'h')}
 }
}
function ending(){
 if(I===482){
  if(tail<4.5){
   atlas(u*3.6/d,true)
   if(tail>0){text('O próximo personagem pode ser você.',640,533,57,paper,951,ink);sign('ENTRA AÍ',640,617,351,76,aqua)}
  }else if(tail<9.65){
   bg('#211850','#14112e');rays(640,350,'#8876ff12');text('MATRIX',640,128,131,gold,700,ink)
   ;['Idealização e apresentação   /   João','Colaboração na produção   /   Elias','Ecossistema Matrix   /   Mateus e Dash','Lizy Move   /   Léo • Canão'].forEach((s,j)=>text(s,640,269+j*78,49,paper,836))
   text('Reconstituição cômica  •  Vozes interpretadas com Gemini TTS',640,617,30,aqua,1000)
  }else{bg('#ffa43b','#ff515f');rays(640,350,'#ffffff25');quote('JOÃO  /  QC FICTÍCIO','eu tava pesquisando',305);sign('ARQUIVADO',739,437,555,113,red,-.16)}
  return
 }
 city(T*122,true)
 if(I===466){
  if(p<.21){rooster(383,623-45*abs(sin(T*7)),1.38,true);actor(11,194,626,1.11,1,'a');actor(6,805,654,1.35,1,'h');actor(17,1080,659,1.23,-1,'h')}
  else if(p<.4){actor(2,254,643,1.44,1,'');sign('ALERTA',304,212,350*(1-.8*ease((p-.21)*6))+90,65,red);c.globalAlpha=.49;actor(16,852,643,1.52,-1,'a');c.globalAlpha=1;sign('ERA RESENHA',1640-(p-.21)*9000,396,405,76,aqua)}
  else if(p<.58){doors((p-.4)*5.6,24);actor(23,1424-5374*(p-.4),695,1.23,-1,'w');bot(632,295,.84)}
  else if(p<.73){screen(645,247,1.18,p);actor(21,370,656,1.35,1,'a');actor(28,971,667,1.39,-1,'h');sign('LIZY MOVE',650,562,409,87)}
  else if(p<.85){voxel()}
  else{actor(8,292,601,1.16,1,'a');actor(9,693,610,1.21,-1,'a');can(1051,248,.74,T);sign('EU NÃO SOU DE NINGUÉM',486,132,626,73)}
 }else{
  portal(638,338,T,.96);actor(0,291,650,1.35,1,I===478?'h':'a');actor(7,982,640,1.29,-1,'a')
  if(I!==468){let a=ease((T-byId[475].t)*.89);at(640,539-630*(1-a),a*.83);oval(0,-189,91,89,ink,paper,7);rect(-55,-111,110,121,ink,34,paper,7);text('?',0,-183,118,gold);pop()}
  if(I===478&&tail>0)portal(641,329,T,1+tail**3*2)
 }
}
