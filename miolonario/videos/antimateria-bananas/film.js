;(()=>{
function phone(x,y){
 at(x,y-34,1,-.08)
 box(-48,-95,96,167,metal,15,ink,7);dot(-24,-71,12,ink);dot(-24,-71,5,ice)
 line(-23,49,20,49,ivory,4);end()
}
function mission(){
 let a=e(9.15,10.31)-e(20,21.2)
 lab(80-120*a)
 if(t<10.62||t>=19.48){
  let z=e(19.48,20.06)-e(20.4,21.36)
  actor(290,427,1.24+z*.6,t<19?'neutral':t<20.9?'shock':'sad',[394+56*a,586-245*a+5*sin(t*7)],[105,585],12*a,-.18*a,phone)
  bench(850);fruit(315,875,.62)
 }else{
  box(0,0,720,1280,'#11263799')
  const b=e(10.62,11.08),f=e(15.75,16.28)
  at(360+sin(t*3)*5,608+330*(1-b),.84+b*.16,.12*(1-b)+.018*sin(t*3))
  path('M-157 100Q-380 -25 -305 316L-217 820H147L245 191Z','#f1c38c',ink,8)
  box(-278,-470,556,957,'#426371',66,ink,11);box(-257,-451,514,920,ivory,52,ink,6)
  box(-75,-426,150,26,ink,19)
  txt('Experimento hipotético',0,-329,32,ink)
  line(-212,-281,212,-281,ink,3)
  if(f<1){
   txt('SUA MISSÃO',0,-218,41,ink)
   at(0,-77,.5+.5*e(11.59,12.18));txt('1 g',0,0,160,ink);end()
   txt('de antimatéria',0,52,47,ink)
   fruit(0,203,.53,e(13.28,14.39)*.22)
   txt('Só com bananas',0,305,32,ink)
  }
  if(f){
   at(0,660*(1-f))
   box(-243,-275,486,600,'#164750',30)
   dot(0,-154,58,'#86edc6');path('M-23 -153L-5 -132L29 -176',null,ink,12)
   txt('Depósito recebido',0,-43,39,ivory)
   if(t>=16.74)txt('R$ 100 bilhões',0,54,65,gold,445)
   txt('Origem: Governo',0,147,30,ivory)
   end()
  }
  txt('MIOLONÁRIO    /    PESQUISA',0,397,24,ink)
  for(let i=0;i<3;i++)oval(277,31+i*86,48,41,'#f1c38c',ink,6)
  oval(-274,193,58,117,'#f1c38c',ink,8);end()
 }
}
function lens(){
 let k=e(22.03,23.95),x=540-k*171,y=570+171*k
 lab(55*k);actor(299,355,1.34,'neutral',[423,540],[101,558],9,-.07-.09*k)
 bench(731);oval(341,890,227,24,'#15263455');fruit(341,775,1)
 line(x+89,y+100,x+336,y+387,ink,54)
 line(x+89,y+100,x+336,y+387,metal,32)
 at(x,y);dot(0,0,172,'#e0ffff44',ink,21);c.clip()
 at(0,0,1.53);fruit(341-x,775-y);end()
 charge(0,0,13+7*sin(t*5),true)
 path('M-136 -12Q-127 -98 -43 -125',null,'#ffffffa0',13)
 end()
}
function dust(f='#b2edff'){
 for(let i=0;i<96;i++){
  let x=360+375*sin(i*41.2+t*.025),y=(i*359+t*(i%5+2))%1310
  dot(x,y,i%4+.7,f+'57')
 }
}
function dial(x,y,r,angle){
 at(x,y,r/200)
 dot(0,0,200,ink,metal,12);dot(0,0,180,ivory)
 for(let i=0;i<60;i++){at(0,0,1,i*tau/60);line(0,-162,0,i%5?-153:-138,ink,i%5?2:8);end()}
 line(0,0,99*sin(angle/12),-99*cos(angle/12),ink,15)
 line(0,0,139*sin(angle),-139*cos(angle),hot,8);dot(0,0,13,ink);end()
}
function atom(){
 box(0,0,720,1280,grad(0,1280,'#091f33','#175366','#081932'));dust()
 const close=e(27.48,29.66),emit=e(32.42,33.36)
 if(t<33.96){
  at(360-213*emit,580+42*emit,.52+close*.85-.7*emit)
  for(let i=0;i<7;i++){at(0,0,1,i*.46+t*.075);oval(0,0,450,240,'#6edcff0a','#8df3ff31',2);end()}
  for(let i=0;i<19;i++){
   let a=i*2.4+t*.42,r=270+i%4*48
   charge(cos(a)*r,sin(a)*r,17,false)
  }
  glow(0,0,227,'#ffb531aa')
  for(let i=39;i>=0;i--){
   let a=i*2.399+t*.17,d=sqrt(i)*17,x=cos(a)*d,y=sin(a)*d
   dot(x,y,25,i%2?'#ffbe32':'#ed8141',ink,3)
   oval(x-7,y-10,9,5,'#fffac085')
  }
  end()
  box(150,164,420,92,'#0b2b41',44)
  txt(t<28?'ÁTOMO':'POTÁSSIO-40',360,212,54)
  if(close>.6&&emit===0){line(360,750,360,809,ivory);txt('Núcleo',360,857,40,gold)}
  if(emit>0){charge(340+169*emit,566-98*emit,66*emit);txt('Pósitron',493,330,40)}
  txt('Modelo ilustrativo',360,1131,27,'#abced1')
 }else if(t<38.88){
  let k=e(35.29,36.4),b=e(37,37.63)
  const x=508-148*b,y=561+18*sin(t*3)
  charge(x,y,76+k*17+39*b)
  txt('Pósitron',x,760,43,ivory)
  at(193-335*b,560-18*sin(t*3),.5+e(33.96,34.46)*.5)
  charge(0,0,76,false);txt('Elétron',0,201,43);end()
  if(t>=35)txt(t<37?'Carga positiva':'ANTIMATÉRIA',360,262,63,t<37?ivory:gold)
 }else if(t<43.12){
  let k=e(39.45,41.99)
  dial(360,489,230,k*2.5*Math.PI);fruit(281,802,.62)
  charge(327+162*e(39.54,40.22),761-19*sin(t*3),41)
  txt('Em média',360,180,36);if(t>41.12)txt('75 min',360,897,62,gold)
 }else{
  let a=e(43.12,45.76),r=289*(1-a)
  if(t<45.76){
   for(let i=9;i>=0;i--){
    let d=r+i*9;dot(360-d,580-d*.25,28-i*3,ice+'44');dot(360+d,580+d*.25,28-i*3,hot+'44')
   }
   charge(360-r,580-r*.25,60,false);charge(360+r,580+r*.25,60)
  }else{
   let q=t-45.76
   glow(360,580,290+q*240,`#ffdb6788`)
   at(360,580,1,.87)
   for(let j of [-1,1]){
    c.beginPath()
    for(let i=0;i<180;i++){let x=q*284-i;if(x>=0)c.lineTo(j*x,sin(x*.15-q*30)*18)}
    paint(null,gold,7)
   }
   end()
   txt('Energia',360,311,68)
  }
  txt('Aniquilação',360,854,48)
 }
}
function staff(x,y,s,id,work=0){
 at(x,y,s);c.translate(-256,-225)
 const skin=id?'#ac6248':'#ffcc9b',hair=id?'#342738':'#697990',coat=id?'#f7f5df':'#428896'
 for(let a of [-1,1]){
  line(256+a*46,532,256+a*56,795,ink,67)
  line(256+a*56,804,256+a*83,804,ink,41)
 }
 box(145,351,222,220,coat,58,ink,8)
 path('M211 360L255 449L303 360Z',gold,ink,7);box(260,464,66,56,coat,4,ink)
 at(256,310,1,.075*sin(t*4+id));c.translate(-256,-310)
 if(id)for(let i=0;i<9;i++)dot(256+108*cos(i*.7),185+107*sin(i*.7),66,hair,ink,4)
 box(138,105,235,247,skin,id?106:76,ink,8)
 if(id)path('M135 193Q125 62 253 78Q379 65 384 210Q344 201 307 141Q250 207 135 193',hair,ink,7)
 else path('M135 219Q91 92 184 85L167 52Q362 30 388 157L365 206L337 152L172 167Z',hair,ink,8)
 for(let a of [-1,1]){
  oval(256+a*46,231,27,30,ivory,ink,6);oval(256+a*46+(id?-7:7),237,9,13,ink)
  line(236+a*46,190,273+a*46,186,ink,6)
 }
 if(!id)path('M146 270Q240 337 366 259Q365 379 241 360Q152 356 146 270',hair,ink,6)
 path('M230 287Q257 310 283 283',null,ink,7);end()
 sleeve(101,550-work*112+17*sin(t*5),-1,skin,coat)
 sleeve(435,525-work*134+25*cos(t*4),1,skin,coat);end()
}
function crew(){
 lab(89*sin(t*.45))
 if(t<53.14){
  const grab=e(48.48,49.36),miss=e(50.6,51.01),drop=e(51.4,52.64)
  actor(226,405,1.18,t<50.95?'smile':'shock',[397+145*grab-123*drop,561-212*grab+131*drop],[116,570],13,.11*grab-.16*drop)
  if(!miss)charge(592,476+40*sin(3*t),34)
  else if(miss<1)dot(592,485,99*miss,null,ivory,7)
  bench(865);fruit(251,896,.6)
 }else{
  let a=e(53.15,54.16),b=e(53.56,54.58)
  staff(-110+231*a,549,.71,0,a);staff(845-253*b,545,.7,1,b)
  actor(357,493,.83,'smile',[430,508-102*b],[77,470-92*a],13*(b*2-1),.1*sin(t*5))
  bench(789);plan(360,871,.63)
 }
}
function plan(x,y,s){
 at(x,y,s,-.088,s*.53);box(-445,-220,890,440,'#216291',9,ivory)
 for(let i=-400;i<440;i+=40)line(i,-218,i,218,'#5391bf',2)
 for(let i=-200;i<220;i+=40)line(-444,i,444,i,'#5391bf',2)
 for(let i=-2;i<=2;i++)oval(i*83,0,86,155,null,ivory,5)
 box(-300,-113,600,226,null,35,ivory,6);end()
}
function chamber(x,y,s,alert=0){
 at(x,y,s)
 const f=alert?hot:ice
 for(let a of [-1,1]){
  box(215*a-42,-90,84,380,metal,24,ink,9);box(215*a-74,244,148,54,ink,9)
 }
 box(-273,-168,546,336,grad(-168,336,'#14304a','#226678','#0c2436'),87,ink,12)
 for(let i=0;i<12;i++){
  let k=(t*.66+i/12)%1
  oval((k-.5)*405,0,68,146,null,f+'50',4)
 }
 for(let j of [-1,1]){
  at(230*j,0)
  box(-50,-190,100,380,grad(-190,380,'#afdad6','#417880','#96cace','#224758'),30,ink,10)
  box(-21,-176,39,352,ink,17);box(-9,-143,18,286,f,9)
  for(let b of [-1,1])dot(0,b*162,6,ivory);end()
 }
 line(-165,-131,153,-131,'#ffffff66',10)
 const start=t<70?61.67:0
 for(let i=0;i<6;i++){
  let k=e(start+i*.34,start+i*.34+.51)
  if(k)charge(440*(1-k)+101*cos(t*2+i*1.37),65*sin(3*t+i)*k,23)
 }
 end()
}
function buildLab(){
 lab(-92)
 if(t<57.09){
  box(0,0,720,1280,'#20455499')
  plan(360,724-205*e(55.5,56.64),1.25)
  for(let j=0;j<4;j++){
   let a=e(55.61+j*.26,56+j*.26)
   box(-20,1260-150*j*a-430*a,760,36,metal,5,ink,6)
  }
  txt('Meses depois',360,237,57)
 }else{
  let k=e(59.29,60.56)
  at(360,526,1.42-.57*k);c.translate(-360,-526)
  box(-310,807,1340,245,metal,10,ink,9)
  chamber(360,516-850*(1-e(57.09,57.53)),1)
  end()
  if(k){staff(704-129*k,745,.59,1,1);actor(154,780,.53,'smile',[520,339],[107,579],11,-.1)}
  if(t>60.48){box(85,155,550,87,ink,12);txt('Captura experimental',360,199,40)}
 }
}
function leaf(x,y,s,r,f){
 at(x,y,s,r)
 path('M0 0Q-37 -93 66 -135Q142 -170 191 -98Q142 -113 116 -85L97 -99L104 -78Q97 -63 67 -55L51 -68L58 -47Z',f,ink,4)
 path('M0 0Q46 -114 151 -111',null,'#b7d882',4)
 end()
}
function palm(x,y,s){
 at(x,y,s)
 path('M-22 0Q11 -179 -30 -331L8 -324Q48 -147 26 0Z','#739039',ink,6)
 for(let a of [-1,1]){
  at(-12,-291,a,0,1)
  for(let i=0;i<3;i++)leaf(0,0,1,i*.65-.48+sin(t*2+x+i)*.07,['#0d6053','#349259','#85b93e'][i])
  end()
 }
 for(let i=0;i<4;i++)fruit(28,-258+i*33,.21-i*.016,.28)
 end()
}
function truck(x,y,s){
 at(x,y,s)
 for(let i=0;i<6;i++)fruit(-162+i*43,-154,.22,-.17)
 box(-219,-142,275,106,'#c67338',7,ink,7)
 for(let i=0;i<3;i++)line(-209,-119+i*29,42,-119+i*29,'#efad58',12)
 path('M54 -33V-185H153L202 -98V-33Z',gold,ink,7)
 path('M94 -163H145L178 -102H94Z','#448895',ink,6)
 box(-233,-55,454,29,metal,9,ink,6)
 for(let a of [-153,-62,139]){
  at(a,-37,1,t*12);dot(0,0,40,ink);dot(0,0,22,metal);line(0,12,0,-12,ivory,5);end()
 }
 end()
}
function harvest(){
 const zoom=e(65.78,67.85),pan=e(67.92,70.55)
 box(0,0,720,1280,grad(0,920,'#369cbc','#fff8c9','#508637'));dot(543-185*pan,289,108,'#fff3b6')
 for(let i=0;i<4;i++)oval(154+i*193-126*pan,610,325,136+sin(i*7)*83,'#478c70')
 box(0,598,720,800,'#97bd49')
 at(360,696,3.3-zoom*2.3);c.translate(-360,-696)
 for(let j=0;j<3;j++)for(let i=-1;i<10;i++)palm(i*187-pan*215*(j+1),611+j*110,.46+j*.18)
 box(-200,845,1300,187,'#876e4d')
 for(let i=0;i<9;i++)line(i*154-(t*163%154),952,i*154+85-(t*163%154),952,'#ffd68c',7)
 truck(-283+1322*u(67.86,70.57),943,.98)
 end()
 for(let i=0;i<5;i++)leaf(53+i*250-pan*730,1300,1.85,-.44,'#14614c')
 if(t<66.94){
  let a=e(64.38,64.92),b=e(65.76,66.94)
  at(360,622+956*b+493*(1-a),1.22,.12-.19*a)
  path('M-44 700L-50 190Q-101 120 -94 64Q-80 30 -51 87L-33 95L61 53Q123 124 57 202L99 700Z','#f1c38c',ink,7)
  fruit(0,0,1.16)
  for(let i=0;i<3;i++)oval(-11+33*i,101-i*4,18,33,'#f1c38c',ink,5)
  end()
 }
}
// Câmera pinhole. As faces laterais visíveis dependem da posição da câmera.
function factory(age=0,future=false){
 const cam=age?330*cos(age*.58):161-128*e(70.15,71.65)
 const height=age?355+age*67:372,horizon=age?147:303,dist=age?690+age*89:782
 const proj=(x,y,z)=>[360+890*(x-cam)/(z+dist),horizon+890*(height-y)/(z+dist)]
 function polygon(points,f){
  c.beginPath();for(let pt of points)c.lineTo(...proj(...pt));c.closePath();paint(f,ink,2)
 }
 function cube(x,z,w,h,d,y=0,front='#aacccd',side='#427484',roof='#e9f4d9'){
  let a=x-w/2,b=x+w/2,v=y+h,r=z+d
  if(height>v)polygon([[a,v,z],[b,v,z],[b,v,r],[a,v,r]],roof)
  let edge=cam<a?a:b
  if(cam<a||cam>b)polygon([[edge,v,z],[edge,v,r],[edge,y,r],[edge,y,z]],side)
  polygon([[a,y,z],[b,y,z],[b,v,z],[a,v,z]],front)
 }
 box(0,0,720,1280,future?grad(0,900,'#150e34','#975092'):grad(0,900,'#4291b0','#ffe3ad'))
 if(future)dust()
 dot(535,horizon*.68,87,future?'#ffc2ac':'#fff4ba')
 box(0,horizon,720,1280,future?'#5b4772':'#659989')
 for(let i=-12;i<=12;i++)line(...proj(i*200,0,4600),...proj(i*200,0,-590),'#c5e9da48',4)
 for(let z=3000;z>-630;z-=176)line(...proj(-2200,0,z),...proj(2200,0,z),'#deeed258',4)
 for(let layer=3;layer>=0;layer--){
  let z=layer*350
  for(let col=-3;col<=3;col++){
   let x=col*359,n=layer+abs(col)*.7
   const k=age?sat((age-n+.34)*2):n===0?.18+.82*e(70.08,70.75):0
   if(!k)continue
   for(let a of [-1,1]){
    let h=(337+layer*49)*k
    cube(x+a*94,z+138,61,h,58,0,'#527985',ink)
    cube(x+a*94,z+138,64,22,61,h-22,gold)
    let [px,py]=proj(x+a*94,h,z+139)
    for(let i=0;i<5;i++){
     let m=(t*.48+i*.2)%1
     oval(px+m*91,py-97*m,12+m*35,9+m*13,'#fff8e43d')
    }
   }
   cube(x,z,310,233*k,135,0,future?'#9999ba':'#c6d7c2')
   cube(x,z-2,310,44*k,6,136*k,ink)
   for(let i=-3;i<=3;i++)cube(x+i*42,z-6,31,25*k,4,146*k,sin(t*5+i)>0?gold:ice)
   cube(x,z-14,111,99*k,11,0,ink)
   cube(x,z-21,311,13*k,155,224*k,future?'#efadff':hot,ink,'#f3b65c')
  }
 }
 let [x,y]=proj(-607+1230*((t*.37)%1),0,-99)
 truck(x,y,370/(dist-99))
 if(future){
  // Non-terrestrial skyline; the original facility survives below.
  for(let i=0;i<8;i++){
   let x=(i*157+t*41)%970-120,y=81+113*sin(i*4)+107
   at(x,y,.73,-.27)
   oval(0,0,134,31,'#301c4a','#c18fff',5)
   oval(0,0,90,17,'#8b649b',ice,4)
   for(let j=-3;j<=3;j++)line(j*16,0,j*16,-36-56*abs(cos(j+i)),'#251434',12)
   end()
  }
 }else if(age){
  box(222,186,276,78,ink,12);txt('ANO  '+Math.min(5,Math.ceil(age)),360,225,41,gold)
  if(age>3.32){box(80,740,560,164,ink,16);txt('1 bilhão',360,790,66,gold);txt('de bananas equivalentes',360,861,33)}
 }
}
function screen(y,title,value,unit,pulse=0){
 at(360,y)
 box(-320,-158,640,316,metal,24,ink,10);box(-301,-140,602,278,'#102e39',14,ink,5)
 for(let a of [-1,1])for(let b of [-1,1])dot(a*307,b*143,5,ivory)
 txt(title,0,-86,31,ice)
 at(0,0,1+pulse*.07);txt(value,0,1,74,gold,524);end()
 txt(unit,0,90,31);end()
}
function counter(a,b,goal){
 const progress=Math.round(30*(b-a)*u(a,b))/Math.round(30*(b-a))
 return Math.round(goal*gsap.parseEase('sine.inOut')(progress)).toLocaleString('pt-BR')
}
function plant(){
 let a=e(72.65,73.4)
 lab(144*a)
 for(let x of [82,641]){
  box(x-67,0,134,844,metal,45,ink,10);for(let y=0;y<800;y+=113)box(x-78,y,156,28,ink,9)
 }
 at(360,618+149*a,1.44-.44*a)
 box(-500,0,1000,174,ink,22);box(-500,27,1000,121,'#6e9393')
 for(let i=0;i<10;i++){
  at(-496+i*110,85,1,t*5);dot(0,0,50,ink);dot(0,0,35,metal);line(0,-22,0,22,ink,8);end()
 }
 for(let i=-3;i<=3;i++){
  let x=i*174+(t*235)%174
  if(x<36)fruit(x,-52,.4,.08*sin(8*t))
  else{box(x-39,-132,78,126,'#ffc448',13,ink,6);box(x-42,-142,84,25,ink,5);txt('K',x,-68,46,ink)}
 }
 box(-111,-452,222,432,'#457e86',28,ink,10)
 for(let i=0;i<5;i++)line(-78,-241+i*25,77,-241+i*25,ink,10)
 dot(0,-80,27,gold,ink,6);end()
 if(a>0){
  let rate=t>76.05,b=rate?77.36:74.61
  screen(-170+523*a,rate?'PRODUÇÃO NATURAL':'POTÁSSIO EXTRAÍDO',counter(rate?76.05:73,b,rate?19200000:1000000),rate?'pósitrons por dia':'bananas equivalentes',sin(Math.PI*u(b,b+.32)))
 }
}
function weigh(){
 let fail=e(86.8,87.28),yay=e(81.72,82.52)-fail
 lab(50*sin(t))
 if(t<84.35){
  chamber(360,734,.83)
  screen(351,'DOIS MESES DEPOIS',counter(79.82,82.31,1e9),'pósitrons capturados',sin(Math.PI*u(82.31,82.68)))
 }else{
  actor(352,431+43*fail,1.26,fail>.4?'sad':'smile',[446+41*yay,517-311*yay],[69-47*yay,539-317*yay],fail*4,.11*fail+.06*sin(t*4))
  bench(797)
  at(360,803,.86);c.translate(-360,-803)
  screen(803,fail>.4?'MASSA TOTAL':'PARTÍCULAS',fail>.4?'9,1 × 10⁻¹⁹ g':'1.000.000.000',fail>.4?'menos de um attograma':'captura ideal');end()
 }
}
function research(){
 let focus=e(99.23,102.83)
 lab(62-120*focus)
 if(t<99.08){
  let hit=Math.pow(abs(sin((t-95)*6)),4)
  screen(307,'TESTE DE ACELERAÇÃO',t<97.53?'K-40':'Sem mudança','taxa de decaimento')
  staff(592,622,.82,1,hit);staff(107,620,.78,0,1-hit)
  actor(360,646,.92,t<97.62?'neutral':'sad',[367,489+55*hit],[116,505],10*sin(t*6),sin(t*5)*.084)
  bench(877)
  oval(461,904,58,22,ink);oval(461,891+hit*8,46,17,hot)
 }else{
  at(360,543,1+focus*1.2);c.translate(-360-142*focus,-543+150*focus)
  actor(211,506,1.02,'sad',[482,406],[106,568],14,.13,undefined,-8)
  dial(503,393,126,Math.floor(t+.4)*tau/60)
  bench(853);fruit(262,889,.52)
  end()
 }
}
function halfLife(){
 const k=u(104.48,108.57)
 box(0,0,720,1280,grad(0,1200,'#0e2038','#204861','#0a2530'));dust()
 txt('Potássio-40',360,207,57)
 at(360,531,1)
 dot(0,0,255,ink,metal,10)
 for(let i=0;i<60;i++){at(0,0,1,i*tau/60);line(0,-237,0,-228,ivory,3);end()}
 for(let i=0;i<64;i++){
  let a=i*2.4+.09*t,r=25*sqrt(i+.2)
  let alive=sat(64*2**(-k)-((i*19)%64))
  dot(cos(a)*r,sin(a)*r,16,'#537078')
  if(alive)dot(cos(a)*r,sin(a)*r,16*alive,gold)
 }
 c.beginPath();c.arc(0,0,255,-Math.PI/2,Math.PI*(2*k-.5));paint(null,gold,11)
 end()
 txt(Math.round(100*2**(-k))+'% restante',360,866,48,gold)
 if(t>106.18)txt('≈ 1,25 bilhão de anos',360,1137,39)
}
function decision(){
 let k=e(110.53,111.56),push=e(111.9,112.14)-e(112.18,112.55)
 lab(-147);bench(823)
 at(510,887,1);oval(0,0,112,38,ink);box(-86,-68+30*push,172,66-30*push,'#b03534',22,ink,7);oval(0,-66+30*push,85,27,hot,ink,7)
 txt('»',0,-69+30*push,61);end()
 c.save();c.beginPath();c.rect(0,0,720,823);c.clip()
 actor(268,417,1.51,k>.56?'smile':'sad',[420+43*k*(1-push),461-105*k+123*push],[113,573],10*k,.12-.24*k)
 end()
 if(k>.4){at(543,287,.96*k,.2);txt('!',0,0,144,ink);end()}
}
function portal(){
 const build=e(113.16,114.69),run=e(116.64,117.66)
 lab(44,true)
 at(360,585,1+run*1.5)
 glow(0,0,528,'#a355fcaa')
 for(let i=0;i<3;i++){
  let a=(i+1)*.58+t*(.33+i*.15)
  at(0,0,1,a)
  oval(0,0,317-i*38,388,null,ink,46)
  oval(0,0,317-i*38,388,null,i%2?ice:'#c0a1fb',22)
  for(let j=0;j<12;j++){let q=tau*j/12;dot((317-i*38)*cos(q),388*sin(q),14,gold,ink,5)}
  end()
 }
 dot(0,0,245*build,'#1c153e')
 if(build>.3){
  for(let i=0;i<46;i++){
   const r=(i*117+t*94)%240
   dot(r*sin(i*7),r*cos(i*7),r/55,ice)
  }
 }
 end()
 actor(360,493+run*67,.66-.52*run,'shock',[489,313],[33,327],0,-.06)
 box(147,880,426,57,ink,12);txt('MÁQUINA DO TEMPO',360,909,32,gold)
}
function jump(){
 const k=u(117.52,120.15)
 box(0,0,720,1280,'#110f31')
 at(360,558,1,k*1.16)
 for(let i=0;i<246;i++){
  const a=i*2.4,r=41+900*((i*.2557+k*1.7)%1)**3
  line(r*cos(a),r*sin(a),r*1.35*cos(a),r*1.35*sin(a),[ice,'#ff92ce','#6950bc','#6046ac'][i%4],r/116)
 }
 for(let i=0;i<6;i++){
  let r=54+811*((i/6+k*1.37)%1)**3
  dot(0,0,r,null,'#ab9afe75',r/50)
 }
 glow(0,0,233,'#ac43ff');end()
 actor(360,477,.61-.42*k,'shock',[462,278],[62,304],6,.12*sin(t*11))
 box(69,778,582,136,ink,17)
 txt('+'+counter(117.53,119.05,100000000000),360,821,57,gold)
 txt('ANOS',360,882,33)
}
function aftermath(){
 if(t<142.94){
  at(360,627,.83+.13*e(139.37,142.85),-.27+e(139.42,142.83)*.17)
  box(-230,-375,460,750,'#222f39',45,'#708081',7)
  box(-208,-346,416,691,'#102331',38)
  txt('INVESTIMENTO',0,-175,34,'#93b9c2')
  txt('R$ 100',0,-40,95,ivory);txt('bilhões',0,43,76,gold)
  path('M-209 -288L-39 -241L18 -294L111 -205L209 -207M-39 -241L-117 -205L-95 -100M208 82L37 198L-91 169L-186 302M37 198L79 344',null,metal,5)
  end()
 }else if(t<145.9){
  dial(360,512,245,28+e(142.95,144.95)*9)
  path('M245 294L347 443L315 538L485 716M315 538L118 533',null,ink,8)
  txt('100 bilhões de anos',360,854,50,gold)
 }else{
  let k=e(145.9,148.97)
  at(360,575,1-.32*k,.035)
  box(-242,91,484,193,metal,24,ink,9)
  box(-205,125,410,125,ink,13)
  txt('META: 1 g',0,186,55,ivory)
  box(-94,17,188,79,ink,14)
  oval(0,9,300,51,'#688b91',ink,9);oval(0,-7,300,49,'#abc2c1',ink,7)
  oval(0,-9,245,29,'#849a9e')
  end()
  txt('0 g',360,312,119,gold)
 }
}
function ending(){
 if(t<104)research()
 else if(t<109.38)halfLife()
 else if(t<113.17)decision()
 else if(t<117.54)portal()
 else if(t<120.13)jump()
 else if(t<124.25){
  factory(5,true)
  box(0,0,720,1280,'#30114455')
  if(t>120.79)screen(761,'80 MEIAS-VIDAS','≈ 0%','de potássio-40 restante')
 }else if(t<128.23){
  lab(0,true)
  let z=e(124.35,125.52)
  chamber(360,473,.93)
  screen(776,'MASSA CAPTURADA',z<1?'•••':'≈ 11 µg','estimativa ideal',sin(Math.PI*u(125.52,125.97)))
 }else if(t<131.39){
  let k=e(128.84,130.56)
  lab(93,true);actor(360,498,1.41,t<131.03?'smile':'shock',[413+37*k,563-299*k],[104-48*k,559-237*k],t>131?14:0,-.1*k)
  bench(895)
 }else if(t<139.38){
  let fail=e(131.91,133.31),crash=e(135.79,138.43)
  lab(0,true)
  at(360+fail*5*sin(t*43),559+fail*6*cos(t*47),1+fail*.38+crash*.41,.1*fail)
  chamber(0,0,1,t>131.88)
  end()
  if(fail){
   box(0,0,720,1280,`rgba(40,6,37,${.82*fail})`)
   for(let i=0;i<7;i++){
    let a=i*tau/7+t*.53,r=(60+fail*184)*(1-crash)
    if(crash<1){
     charge(360+cos(a)*r,573+sin(a)*r,40)
     charge(360+cos(a+.36)*(480-175*fail)*(1-crash),573+sin(a+.36)*(480-175*fail)*(1-crash),29,false)
    }
   }
  }
  if(t<133.55){box(98,192,524,83,ink,15);txt('CONTENÇÃO',360,232,45,t<131.88?ice:hot)}
  if(t>138.18){
   glow(360,570,45+1730*e(138.18,138.61),'#ffda6aff')
   box(0,0,720,1280,`rgba(255,249,218,${e(138.32,138.61)})`)
   box(0,0,720,1280,`rgba(14,23,35,${e(138.61,139.33)})`)
  }
 }else if(t<150.39){
  box(0,0,720,1280,grad(0,1280,'#0e1723','#314051','#0e1723'));dust();aftermath()
 }else opening(true)
}
function story(){
 if(t<70.13)harvest()
 else if(t<71.62)factory()
 else if(t<79.82)plant()
 else if(t<89.6)weigh()
 else if(t<94.7)factory(.05+4.95*u(89.6,94.35))
 else ending()
}
function frame(time){
 t=time
 c.save();c.lineCap=c.lineJoin='round'
 if(t<8.88)opening()
 else if(t<21.95)mission()
 else if(t<26.12){
  lens()
  if(t>25.24){
   const r=172+800*gsap.parseEase('power2.inOut')(u(25.24,26.12))
   c.save();dot(369,741,r,null,ice,10);c.clip();atom();end()
  }
 }else if(t<47.7)atom()
 else if(t<55.5)crew()
 else if(t<64.38)buildLab()
 else story()
 c.restore();subtitle()
}
// GSAP calls this method on seek, even with callbacks suppressed. An ES
// accessor would force HF's audio automation pass to paint every 60 Hz sample.
const driver={time(value){if(value!==undefined)frame(value);return t}}
const tl=gsap.timeline({paused:true})
tl.to(driver,{time:+document.querySelector('main').dataset.duration,duration:+document.querySelector('main').dataset.duration,ease:'none'})
window.__timelines={banana:tl}
frame(0)
document.fonts.load('700 48px Space').then(()=>frame(t))
})()
