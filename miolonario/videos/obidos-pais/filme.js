function opening(){
 let u=m(1.19,2.71),s=15*Math.pow(7.4,u)
 let pt=map(mix(-53,-55.62,u),mix(-14,.09,u),s)
 shade();pin(...pt(-55.52,-1.92))
 title('E SE VIRASSE UM PAÍS?','ÓBIDOS',-.35,A,123,249)
 if(t<2.4){flag('br',362,876,116);tag('SUGESTÃO DE YURA',360,987,W)}
 else{label('PARÁ  /  BRASIL',360,960,33);flag('images',pt(-55.52,-1.92)[0]+72,pt(-55.52,-1.92)[1]-124,141,162)}
}
function population(){
 bg()
 if(t<15.44){
  relief('images',360,626,1.1+.08*sin(t*2),'#80cc89')
  title('HABITANTES  /  ESTIMATIVA 2026',Math.round(55774*e(12.65,1.57)).toLocaleString('pt-BR'),12.6,A,120,228)
  for(let i=0;i<124;i++){let a=2*pi*i/124;dot(360+268*cos(a),624+313*sin(a),i<124*e(12.8,2)?3:1,i%3?W:A)}
  tag('ÓBIDOS  •  IBGE',360,992)
 }else{
  title('DENSIDADE MÉDIA','≈ 2 HAB./km²',15.43,A)
  group(360,708,1.3-.3*e(15.44,.83),()=>{
   for(let j=-2;j<3;j++)for(let i=-2;i<3;i++)group((i-j)*243,(i+j)*142,1,()=>{
    line([[-233,0],[0,-136],[233,0],[0,136]],i||j?'#214e42':'#669d50',0,true)
   })
   for(let i of [-1,1])group(i*72,0,e(i<0?16.03:16.46,.52),()=>{
    dot(12,8,61,'#0004',17);box(-27,-128,54,85,i<0?A:CY,12);dot(0,-160,25,W)
    for(let j of [-1,1]){box(j*15-8,-52,16,59,W,6);box(j*37-6,-126,12,72,W,7)}
   })
   label('1 km',130,93)
  });shade();title('DENSIDADE MÉDIA','≈ 2 HAB./km²',15.43,A);tag('MÉDIA NO TERRITÓRIO',360,973)
 }
}
function history(){
 if(t<21.32){yard('sede');flag('images',347,468,183,275);title('CAPITAL HIPOTÉTICA','ÓBIDOS',19.02);tag('À MARGEM DO AMAZONAS',360,967)}
 else if(t<25.95){yard('passado');title('ANTES DA COLONIZAÇÃO','POVOS INDÍGENAS',21.32,A,76);tag('PRESENÇA ANCESTRAL',360,966,W)}
 else if(t<31.65){
  if(t<28.48)strait(true,1.21);else yard('forte')
  title('ESTREITO DE ÓBIDOS','1697',25.95,A,124)
  tag('FORTIFICAÇÃO PORTUGUESA',360,885)
  if(t>28.44)label('Ilustração histórica',360,940,21)
  if(t>29.2)label('1758  Vila de Óbidos    /    1854  Cidade',360,999,25,W)
 }else{
  let old=t<35.24
  let pt=strait(old,1.18+.48*m(31.72,1.75)-.56*m(35.25,2.82))
  if(!old){
   let a=q(35.15,3.98),x=.14+a*.55,y=.46+a*.45
   group(...pt(x,y),.88,()=>{
    for(let i of [-1,1])line([[-156,i*30],[-55,i*13],[15,0]],'#e0fffa9d',3)
    line([[-65,-13],[41,-13],[68,0],[41,13],[-65,13]],B,0,true)
    box(-61,-12,20,24,W);for(let i=0;i<6;i++)box(-38+i*14,-9,12,18,[R,A,CY][i%3])
   },.65)
   pin(...pt(.442,.56))
  }
  title('RIO AMAZONAS',old?'O ESTREITO':'ROTA FLUVIAL',old?31.65:35.24)
  tag(old?'ÓBIDOS  /  PARÁ':'POTENCIAL LOGÍSTICO',360,960)
  label('ESA WorldCover 2021  •  10 m',360,1015,18)
 }
 if(t>=21.32&&t<35.24){
  let i=Math.floor(t*18)%10
  group(-i*17,-(i*13%50),1,()=>C.drawImage(img.relief,0,0,1440,1440),0,.14)
  box(0,0,720,1280,'#d28a2b1c')
 }
}
function product(k,x,y,z=1){
 group(x,y,z,()=>{
  dot(5,49,68,'#041b2377',13)
  if(k===0){
   line([[19,0],[71,-30],[65,32]],'#e58742',0,true);dot(-8,0,58,'#90cfca',31);dot(-6,11,49,W,19)
   for(let j=-1;j<2;j++)for(let i=0;i<4;i++)dot(i*10+j*3-11,j*10,4,'#398083',3)
   dot(-42,-6,6,B)
  }else if(k===1){
   dot(0,0,52,'#83492d');dot(0,-9,52,'#b4763d',42);dot(0,-9,43,'#502d23',33)
   for(let j=0;j<7;j++)group(cos(j*2)*23,sin(j*2)*17-12,1,()=>{dot(0,0,19,'#cd8c44',10);dot(0,-1,15,W,7)},j)
  }else if(k===2){
   for(let i=-1;i<2;i++)group(i*30,0,1,()=>{box(-15,-43,30,90,'#985928',14);dot(0,-34,15,W,10);box(-9,-17,4,47,'#c68349')},i*.24+.35)
  }else if(k===3){
   group(0,0,1,()=>{dot(0,0,37,'#e97935',57);for(let i=-2;i<=2;i++)dot(i*10,0,7,A,51-6*Math.abs(i));dot(23,-53,29,'#61ab59',10)},.47)
  }else{
   for(let i of [-1,1]){dot(i*40,-32,25,W,12);dot(i*50,-43,8,'#fad48b',19)}
   dot(0,-5,41,W,46);dot(-16,-13,19,'#784126',21);dot(0,24,37,'#eea38c',22)
   for(let i of [-1,1]){dot(i*18,-12,5,B);dot(i*12,24,4,B)}
  }
 },.065*sin(t*3+k))
}
function money(){
 bg(t<46.32?'#1a5f48':t<57.36?'#602e2c':'#15474c')
 if(t<46.32){
  title('PIB MUNICIPAL  /  2023','R$ '+Math.round(922*e(39.65,2.48))+' MILHÕES',38.94,A,91)
  group(360,620,1,()=>{
   relief('images',0,0,.91,'#629e62')
   for(let i=0;i<5;i++){
    let a=i*pi*.4+t*.24,x=220*cos(a),y=225*sin(a)
    C.setLineDash([6,9]);C.lineDashOffset=-t*34;line([[x,y],[0,0]],'#ffedad81',2);C.setLineDash([])
    product(i,x,y,e(39+i*.25,.64)*1.09)
   }
  })
  tag(t<43.48?'MERCADO MUNICIPAL  /  ÓBIDOS':'PIB POR HABITANTE ≈ R$ 17,7 MIL',360,946)
  label(t<43.48?'Pesca, castanha, mandioca, cacau e pecuária':'2023   /   PIB por habitante ≠ salário',360,1001,22)
 }else if(t<57.36){
  let cut=t>=52.87
  title(cut?'HIPÓTESE  /  SEM REPASSES':'RECEITAS CORRENTES  •  PREFEITURA 2025',cut?'E SEM REPASSES?':'≈ 92%',cut?52.87:46.32,cut?W:R,cut?77:132,239)
  for(let i=0;i<100;i++){
   let a=i%10,b=Math.floor(i/10),u=cut&&i<92?q(53.27+.035*b+.012*a,.52):0
   group(137+a*49.5+u*58*sin(i),420+b*47+u*u*790,e(46.35+.009*i,.49),()=>{
    box(-21,-14,41,39,i<92?'#94392a':'#347f66',5);box(-21,-20,41,35,i<92?R:G,4)
    box(-17,-17,32,3,'#fff5')
   },u*(i%4-2),1-u)
  }
  if(!cut){
   tag('91,5% EM TRANSFERÊNCIAS',360,935,W);label('≈ R$ 234 mi de R$ 256 mi',360,993,30)
   if(t>49.32){let x=117+482*m(49.32,2.25);box(x-2,396,4,427,W);box(x-41,396,40,427,grad(x-41,0,x,0,'#fff0','#fffa'))}
  }
  else{if(t>54.24){txt('NOVOS',360,540,95);txt('TRIBUTOS',360,654,108,A)}tag('CENÁRIO HIPOTÉTICO',360,963)}
 }else if(t<65.1){
  let v=m(58,1.89)
  title('HIPÓTESE  /  RECEITA TOTAL','ARRECADAÇÃO',57.36)
  for(let i=0;i<=80;i++){
   let a=pi*(.75+i*1.5/80),r=i%8?239:218
   line([[360+r*cos(a),624+r*sin(a)],[360+254*cos(a),624+254*sin(a)]],i<=16*v?A:'#70a29a',i%8?3:7)
  }
  let a=pi*(.75+.3*v);dot(360+213*cos(a),624+213*sin(a),13,A)
  txt(Math.round(20*v)+'%',360,584,132,A);label('DO PIB DE 2023',360,697,27)
  tag('R$ 922 milhões × 0,20',360,859,W,27)
  if(t>=61.48)group(360,963,e(61.48,.56),()=>txt('R$ 184,4 MI / ANO',0,0,68,G))
 }else{
  title('COMPARAÇÃO ILUSTRATIVA','R$ 71,6 MI',65.1,A,100)
  label('de diferença entre as receitas',360,330,29)
  for(let i=0;i<2;i++){
   let h=(i?418:418*184.4/256)*e(65.1+i*.51,1.2),x=217+i*281
   box(x-90,882-h,180,h,i?A:G,6);box(x+72,882-h,18,h,'#142d323c')
   txt(i?'R$ 256 mi':'R$ 184,4 mi',x,840-h,41)
   label(i?'Prefeitura':'Simulação',x,920,28);label(i?'2025':'PIB-base 2023',x,960,22,CY)
  }
  line([[87,883],[633,883]],W,3)
  if(t>67.39){C.setLineDash([4,7]);line([[303,581],[382,581],[382,464],[408,464]],W,3);C.setLineDash([]);label('Não é previsão de déficit.',360,1019,22)}
 }
}
function coin(){
 bg('#185b47');title('MOEDA  /  HIPÓTESE','REAL BRASILEIRO',75.4)
 let a=cos((1-e(75.4,3.8))*pi*5+.3)
 group(360,633+17*sin(t*3),1+2.7*m(79.29,.47),()=>{
  let w=223*Math.max(.035,Math.abs(a))
  for(let i=24;i>=0;i--)dot(i,0,w,i%3?'#a96521':'#704422',223)
  dot(0,0,w,grad(-165,-172,150,178,'#fff5ac','#dfa831','#fff4a0'),223)
  dot(0,0,w*.8,'#927438',179);dot(0,0,w*.77,grad(0,-168,90,180,W,'#a8c2b9',W),172)
  for(let i=0;i<60;i++)dot(w*.9*cos(i*pi/30),201*sin(i*pi/30),3,'#a3732f')
  if(a>.11)txt('R$',0,0,160,B,w*1.24)
 })
 tag('REDUÇÃO DE CUSTOS INICIAIS',360,980)
}
function culture(){
 if(t<95.92){
  yard(t<95.07?'forte':'mata')
  title('TURISMO  /  POSSIBILIDADE',t<95.07?'FORTE PAUXIS':'FLORESTA',91.06)
  tag(t<93.6?'OUTRAS PARADAS NO CENTRO':t<95.07?'SERRA DA ESCAMA  •  FORTALEZA GURJÃO':'PATRIMÔNIO NATURAL',360,934,W)
  label(t<93.6?'Catedral de Sant’Ana e Palácio José Veríssimo':t<95.07?'Outro ponto de visitação':'Amazônia',360,990,23)
  if(t<95.07)label('ILUSTRAÇÃO EDITORIAL',360,324,18)
 }else{
  bg('#a3334c','#381443')
  for(let i=0;i<136;i++)group(rnd(i)*720,(rnd(i+4)*1280+t*270)%1280,1,()=>box(0,0,7,19,[W,R,G,A,CY][i%5]),i+t*4)
  group(360,689,1+.07*sin(t*5),()=>{
   for(let j=0;j<22;j++){let x=(j%2?1:-1)*(120+j*5)
    C.beginPath();C.moveTo(0,-322);C.bezierCurveTo(x*1.8,-465,x+62*sin(t*6+j),-111,x,215);C.strokeStyle=[R,A,G,CY,'#fc4691'][j%5];C.lineWidth=9;C.stroke()}
   dot(0,242,215,'#aa2446',137)
   for(let i=0;i<22;i++)for(let j=0;j<6;j++)dot(161*cos(i*4)+10*cos(j*pi/3),224+62*sin(i*4)+10*sin(j*pi/3),8,[W,A,CY][i%3])
   dot(0,0,124,'#3561b5',163)
   for(let i of [-1,1]){dot(i*53,-6,43,A,21);dot(i*53,-6,32,B,13);line([[i*97,-33],[i*65,-56],[i*23,-38]],W,10)}
   line([[0,-12],[-19,46],[18,46]],A,0,true);dot(0,88,52,R,20);dot(0,89,37,B,11)
   line([[-143,-87],[0,-368],[143,-87]],R,0,true)
   for(let i=0;i<8;i++)box(-i*16-9,-337+i*33,i*32+18,18,[A,G,CY,'#912791'][i%4])
  },.054*sin(t*6))
  shade();title('MASCARADO FOBÓ','CARNAPAUXIS',95.92,A);tag('ILUSTRAÇÃO  •  ÓBIDOS',360,981)
 }
}
function portScene(){
 if(t<81.45){yard('sede');title('INFRAESTRUTURA EXISTENTE','DOCAS DE ÓBIDOS',79.76);tag('REPRESENTAÇÃO ESQUEMÁTICA',360,972)}
 else{
  yard(t>=125.12&&t<127.86?'mata':'porto')
  let [s,k]=t<84.74?['AMPLIAR O CAIS',81.45]:t<87.7?['INDÚSTRIA LOCAL',84.74]:t<91.06?['COMÉRCIO FLUVIAL',87.7]:t<122.3?['DEPENDÊNCIA',117.66]:t<125.12?['PRODUZIR MAIS',122.3]:t<127.86?['PRESERVAR',125.12]:['ESTABILIDADE?',127.86]
  title('SIMULAÇÃO  /  '+(t<91.06?'EXPANSÃO PORTUÁRIA':'PRIMEIROS ANOS'),s,k,A,81)
  if(t>=84.74&&t<87.7){
   box(59,836,602,173,'#082931ee',8)
   product(2,151,908,.81);txt('→',252+8*sin(t*8),913,49,A,62,'Plex')
   dot(356,912,48,'#a97c42');dot(356,908,44,'#ffdb78')
   for(let i=0;i<74;i++)dot(356+cos(i*3)*rnd(i)*39,908+sin(i*3)*rnd(i)*39,2,W)
   txt('→',449+8*sin(t*8),913,49,A,62,'Plex');group(549,909,e(85.63,.43),()=>{box(-40,-45,79,90,W,11);box(-40,-25,79,33,'#276f43');label('FARINHA',0,-7,15)})
   label('Mandioca',150,978,20);label('Farinha',355,978,20);label('Embalagem',551,978,20)
  }else tag(t<84.74?'OBRA CONCEITUAL':t<91.06?'CARGA PELO AMAZONAS':t<122.3?'ACORDOS DE NAVEGAÇÃO':t<125.12?'PRODUÇÃO E ARRECADAÇÃO':t<127.86?'FLORESTA EM PÉ':'SE AS CONDIÇÕES SE MANTIVEREM',360,968,W)
 }
}
function trade(){
 let u=m(98,2.9),v=m(102.44,2.8)
 let p=map(-55.65+3.5*v,.18+1.62*u-2.3*v,120+48*u-104*v,1)
 if(t>104.57){
  let a=[[-55.516,-1.92],...geo.route,[-52.34,-1.56],[-51.97,-1.43],[-51.68,-1.13],[-51.56,-.72],[-51.2,-.26],[-51.03,.01],[-50.52,.43],[-50.12,.75],[-49.3,1.43],[-48.3,2.2]].map(a=>p(...a))
  let l=q(105.17,4.43)*(a.length-1),n=Math.min(a.length-2,Math.floor(l)),head=a[n].map((x,j)=>mix(x,a[n+1][j],l-n))
  C.setLineDash([9,5]);C.lineDashOffset=-t*17;line(a,W,3);C.setLineDash([]);line([...a.slice(0,n+1),head],A,6);pin(...head)
  tag('ÓBIDOS',...p(-55.45,-2.99),W,19);label('ATLÂNTICO',519,397,20);flag('br',390,854,91)
 }else if(t>=99.45){flag('sr',362,434,135);pin(...p(-55.83,2.4))}
 shade()
 let [s,k]=t<99.45?['A FRONTEIRA',97.9]:t<103?['SURINAME',99.45]:t<105.36?['SEM LITORAL',103]:['VIA BRASIL',105.36]
 title('GEOGRAFIA  /  AMAZÔNIA',s,k)
 tag(t<103?'LIMITE NORTE':t<105.36?'SEM SAÍDA DIRETA PARA O MAR':'AMAZONAS → ATLÂNTICO',360,975)
}
function deal(){
 bg();title('ÓBIDOS  /  BRASIL','NEGOCIAÇÃO',110.34)
 group(360,604,e(110.29,.52),()=>{
  box(-242,-224,500,505,'#0004');box(-251,-240,502,500,W)
  flag('images',-109,-119,159);flag('br',109,-119,159)
  txt('NAVEGAÇÃO',0,24,56,B)
  for(let i=0;i<4;i++)box(-191,84+21*i,(i===3?224:386)*e(110.78+i*.07,.58),4,'#9fa493')
  if(t>111.58)group(78,176,1+.7*(1-e(111.58,.28)),()=>tag('PROPOSTA',0,0,A,32),-.17)
 },-.044+.022*sin(t))
 if(t<112.9)tag('ACORDO HIPOTÉTICO',360,971)
 else for(let i=0;i<3;i++)group(167+i*190,913,e(112.95+i*1.1,.42),()=>{
  box(-41,-57,82,95,[R,W,'#bc8143'][i],8)
  if(i===1){box(-25,-17,50,14,R);box(-7,-35,14,50,R)}
  else if(!i){box(-42,-45,84,5,B);box(-42,16,84,5,B);dot(0,-12,13,B)}
  else{box(-11,-57,22,95,'#f3c792');box(-41,-17,82,16,'#f3c792')}
  label(['Combustível','Remédios','Outros bens'][i],0,81,23,W,173)
 })
}
function end(){
 if(t<134.7){
  let p=map(-54,-13,16+4*cos(t));shade();pin(...p(-55.52,-1.92));title('ESCALA GLOBAL','ÓBIDOS',131.54);tag('AMAZÔNIA BRASILEIRA',360,975)
 }else if(t<142.36){
  bg();let s=1.18+.078*sin(t*1.24)
  relief('images',344,638,s,'#91d47b',24)
  flag('images',446,514,252,327)
  title(t<139?'PEQUENA NAÇÃO AMAZÔNICA':'O QUE MAIS IMPORTA?',t<139?'ÓBIDOS':'O TAMANHO?',t<139?134.7:139,A)
  tag(t<139?'SIMULAÇÃO':'28.010 km²',360,1005,W)
 }else{
  let p=strait(false,1.07+.31*m(142.36,3.82))
  flag('images',p(.43,.582)[0]+76,p(.43,.582)[1]-134,150,181)
  title('ÓBIDOS  /  PARÁ','A LOCALIZAÇÃO',142.36,A,85)
  tag('ESTREITO DO AMAZONAS',360,965,W)
  label('ESA WorldCover 2021  •  IBGE',360,1012,18)
 }
}
function draw(){
 C.lineJoin='round'
 if(t<4.03)opening()
 else if(t<5.95||t>=7.24&&t<12.6)compare()
 else if(t<7.24){bg();relief('images',350,630,1.21,'#8cca79');flag('images',371,609,376,369);title('SIMULAÇÃO','INDEPENDENTE?',5.95,A);tag('ÓBIDOS  /  PA',360,996)}
 else if(t<19.02)population()
 else if(t<38.94)history()
 else if(t<70.32)money()
 else if(t<75.4){yard('estado');title('CENÁRIO NACIONAL','NOVAS DESPESAS',70.32);tag(t<73?'FRONTEIRAS':t<73.82?'DIPLOMACIA':'ADMINISTRAÇÃO',360,928);label('Custos ainda desconhecidos',360,994,24)}
 else if(t<79.76)coin()
 else if(t<91.06||t>=117.66&&t<131.54)portScene()
 else if(t<97.9)culture()
 else if(t<110.34)trade()
 else if(t<117.66)deal()
 else end()
}
const cuts=[4.03,7.24,12.6,19.02,21.32,31.65,38.94,46.32,57.36,65.1,70.32,79.76,91.06,97.9,110.34,117.66,131.54,142.36]
let ready=false
function renderAt(time){
 t=time;if(!ready)return
 let cut=cuts.find(x=>Math.abs(x-time)<.29)
 if(cut){
  let u=gsap.parseEase('power3.inOut')(q(cut-.29,.58))
  t=Math.min(time,cut-.001);group(-36*u,-30*u,1+.05*u,draw)
  t=Math.max(time,cut);C.save();C.beginPath();C.rect(0,0,720*u,1280);C.clip();group(-60*(1-u),0,1,draw);C.restore()
  t=time;box(720*u-6,0,7,1280,A);box(720*u-48,0,44,1280,grad(720*u-48,0,720*u,0,'#ffedab00','#fff6bd66'))
 }else draw()
 box(0,0,720,88,grad(0,0,0,88,'#061c28bb','#061c2800'))
 for(let i=0;i<19;i++)box(72+30.4*i,67,24,3,i<19*t/146.5?A:'#fffffc5c')
 subtitles()
}
const clock={get frame(){return t},set frame(v){renderAt(v)}}
const tl=gsap.timeline({paused:true})
tl.to(clock,{frame:146.5,duration:146.5,ease:'none'},0)
window.__timelines=window.__timelines||{}
window.__timelines.obidos=tl
Promise.all([...load,document.fonts.load('80px Anton'),document.fonts.load('700 32px Plex')]).then(()=>{ready=true;renderAt(t)})
