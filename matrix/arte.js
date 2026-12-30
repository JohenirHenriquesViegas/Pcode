const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),{sin,cos,PI,abs,min,max,floor,exp}=Math,TAU=2*PI
const ink='#17112e',paper='#fff6dc',gold='#ffcd37',red='#ff4254',aqua='#48ffe6',sky='#5abefe',violet='#895aff'
const cast=`JOÃO 022 RJ ff5935
MATEUS 064 GO 26e3a7
DASH 031 MG 8976ff
SANTI 018 SP 10c9ec
JOHN 051 RS ffcb21 GÊMEO
KAYLANE 038 MG f278dd
SOL 021 RJ ffa02d SOFIA
ELIAS 071 BA 26cce9 COLABORAÇÃO NA PRODUÇÃO
SANTINE 068 AC b4ed35 ASANT
NATHALLY 085 CE ff5291 NATH
REBECCA 011 SP ee55cf
PEDRIN 061 BA 72ed42 DDD INFORMADO • ORIGEM BA
THAY 055 RS 64f4e5 TAI
SANTANA +351 PT 12c780 PORTUGAL • DDI
KANJI 011 SP db5bff
CAROL 017 SP ff424e
TAVIN 011 SP ffb72c
JULIA 073 BA 1fd7c8
UIU 041 PR f24480 WILL / PROSTILAVV • PROVISÓRIO
VINI 065 MT d6f02c
MINEIRO 044 PR f29639 Мендес
LÉO 011 SP 9975ff CANÃO
ISA 011 SP ff6086
NANA 021 RJ 7dbaff
ROGER 033 MG 1fe2ab
REGGIE 017 SP f5832b
HENRIK 017 SP 94e7ef
NICO — ? 53f7fa ORIGEM DESCONHECIDA
GIGICA — ? ffa46b NÃO INFORMADO
CACAU — RJ cd8754 KAKÁ • RELATO`.split('\n').map(a=>a.split(' '))
const flags={}
for(let [,,uf] of cast)if(uf!='?'&&!flags[uf]){let img=new Image;img.src=`assets/${uf}.svg`;flags[uf]=img;img.onload=()=>{let dst=document.createElement('canvas');dst.width=dst.naturalWidth=320;dst.height=dst.naturalHeight=210;dst.getContext('2d').drawImage(img,0,0,320,210);dst.decode=()=>Promise.resolve();flags[uf]=dst}}
let T,A,I,S,u,p,d,l,tail,mouth
const clamp=x=>min(1,max(0,x)),ease=x=>1-(1-clamp(x))**3,back=x=>1+2.6*(clamp(x)-1)**3+1.6*(clamp(x)-1)**2,rand=i=>abs(sin(i*128.43+7.082)*751.35)%1
function at(x,y,z=1,r=0){c.save();c.translate(x,y);c.scale(z,z);c.rotate(r)}
function pop(){c.restore()}
function paint(f,b,w=4){if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
function rect(x,y,w,h,f,r=0,b,n){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,b,n)}
function oval(x,y,w,h,f,b,n){c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);paint(f,b,n)}
function path(a,f,b,n){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(f)c.closePath();paint(f,b,n)}
function line(a,b=ink,n=4){path(a,null,b,n)}
function text(s,x,y,h,f=paper,w=1180,b=null,font='Punch'){let m=c.getTransform(),flip=m.a*m.d<m.b*m.c;if(flip){c.save();c.scale(-1,1);x=-x}c.font=`${font=='Punch'?'':'bold '}${h}px ${font}`;c.textAlign='center';c.textBaseline='middle';if(b){c.strokeStyle=b;c.lineWidth=h*.115;c.strokeText(s,x,y,w)}c.fillStyle=f;c.fillText(s,x,y,w);if(flip)c.restore()}
function grad(y,h,...colors){let g=c.createLinearGradient(0,y,0,h);colors.forEach((f,j)=>g.addColorStop(j/(colors.length-1),f));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,g)}
function bg(...a){rect(-500,-400,2300,1600,grad(0,720,...a))}
function rays(x,y,f,n=26){at(x,y,1,T*.24);for(let j=0;j<n;j++){c.rotate(TAU/n);path([20,0,1700,-60,1700,92],f)}pop()}
function spark(x,y,z,f=paper){at(x,y,z);path([0,-22,4,-4,17,0,4,4,0,22,-4,4,-17,0,-4,-4],f);pop()}
function burst(x,y,t,f=gold,n=40){for(let j=0;j<n;j++){let a=rand(j)*TAU,r=t*(120+rand(j+9)*620);at(x+cos(a)*r,y+sin(a)*r+310*t*t,1,a+7*t);rect(-5,-10,10,20,[f,red,aqua,paper][j%4]);pop()}}
function sign(s,x,y,w,h=62,f=gold,r=-.04){at(x,y,1,r);rect(-w/2+7,7-h/2,w,h,ink,6);rect(-w/2,-h/2,w,h,f,6,ink,4);text(s,0,1,h*.73,ink,w-24);pop()}
function heart(x,y,z,f=red){at(x,y,z,.16*sin(T*5));c.beginPath();c.moveTo(0,31);c.bezierCurveTo(-86,-19,-23,-55,0,-25);c.bezierCurveTo(23,-55,86,-19,0,31);paint(f,ink);oval(-19,-20,7,4,paper);pop()}
function tag(j,x,y,z=1){let [s,num,uf,col,...sub]=cast[j];at(x,y,z,-.04);c.transform(1,0,-.12,1,0,0);rect(-231,-51,463,110,ink,10,paper,4);rect(-230,-51,334,78,'#'+col,7);text(s,-60,-13,63,ink,310);text(num,167,-7,52,paper,108);text(uf+'  '+sub.join(' '),-55,43,21,paper,326,null,'sans-serif');let im=flags[uf];if(im?.naturalWidth){for(let a=0;a<64;a+=2)c.drawImage(im,im.naturalWidth*a/64,0,im.naturalWidth/32,im.naturalHeight,132+a,15+3*sin(T*9-a*.09),2.3,38)}pop()}
function cards(){for(let [t,j] of film.cards){let v=T-t;if(v<0||v>1.55)continue;let side=[4,6,3,12,22,5,11,18,24,10,21,28].includes(j)?-1:1;tag(j,640+side*(300+620*(1-ease(v*5)+clamp((v-1.34)*5)**2)),j===7?620:582,.98+.08*sin(v*13)*exp(-v*3))}}
const who={J:0,E:7,T:16,I:22,M:20,K:5,U:18,D:2,S:8,N:9}
function actor(j,x,y,z=1,face=1,act='',tilt=0){
 let col='#'+cast[j][3],skin=['#ffb177','#ad593e','#ed9060','#ffce99','#cf734f'][j%5],hair=['#271b36','#4a2234','#2b2245','#713844','#272039','#ec7939','#462442'][j%7]
 let q=T*5+j*2,h=sin(q),walk=act.includes('w'),angry=act.includes('!'),shock=act.includes('?'),talk=who[A.w]===j?mouth:0,laugh=act.includes('h'),girl=[5,6,8,9,10,12,15,17,22,23,28].includes(j)
 let step=walk?sin(q*2.45):0,hop=walk?abs(step)*12:laugh?abs(sin(3*q))*14:0
 at(x,y,z);oval(0,0,87,15,'#120b3577');c.scale(face,1);c.rotate(tilt)
 for(let k of [-1,1]){let dx=k*(26+step*32),dy=-max(0,k*step)*21;line([k*21,-95-hop,dx,dy-16],ink,32);rect(dx-18,dy-23,52,24,paper,10,ink,5);rect(dx-12,dy-20,23,9,col,3)}
 c.translate(0,-hop+3*h)
 if(girl)rect(-90,-263,178,188,hair,63,ink,8)
 if(j===7)path([-46,-170,-103-9*h,-38,-22,-62],col,ink,6)
 rect(-54,-170,108,103,col,29,ink,8);path([-48,-113,1,-86,46,-105,42,-74,-39,-74],'#24113f45')
 line([-38,-148,0,-116,37,-148],paper,9);text(j===16?'DOG':cast[j][0][0],0,-103,35,ink)
 for(let k of [-1,1]){let up=(act.includes('a')&&k===1)||shock||laugh,dx=k*(up?114:68)+(walk?step*k*32:0),dy=up?-194+sin(q*2)*18:-81+6*h
  let arm=[k*44,-140,k*74,-117,dx,dy];line(arm,ink,33);line(arm,col,20);oval(dx,dy,18,20,skin,ink,5);oval(dx-7,dy-7,6,5,'#ffe0be')}
 at(0,-226+3*sin(q+.5)-talk*7,1,.045*h+(shock?-.16:angry?.12:0));c.scale(1+.018*h,1-.018*h)
 if(girl&&j%2)for(let k of [-1,1])oval(k*76,-50+5*h,35,40,hair,ink,7)
 rect(-85,-79,170,153,hair,60,ink,8);rect(-70,-51,154,126,skin,51,ink,7);oval(-70,16,20,23,skin,ink,6);line([-76,16,-68,11,-63,20],ink,4)
 if(j===7||j===21||j===24)path([-52,35,-19,50,32,49,72,31,62,65,19,86,-34,67],hair,ink,5)
 if(j%4===0&&!girl){rect(-85,-94,164,63,col,32,ink,7);rect(-29,-55,140,21,col,9,ink,6);text(j===0?'22':'★',28,-72,32,paper,80,ink,'sans-serif')}
 else if(j%3===0){for(let k=0;k<6;k++)oval(k*28-64,-60-12*sin(k*.6),29,31,hair,ink,4)}
 else {path([-78,-1,-85,-74,-59,-67,-65,-108,-25,-87,7,-112,20,-88,78,-88,91,-41,49,-43,16,-19,19,-41,-42,-13,-41,-32],hair,ink,6);line([-65,-58,-28,-67,-37,-54,1,-72],'#ffffff33',8)}
 if(j===16)for(let k of [-1,1])oval(k*93,-27+h*6,22,50,'#9b4828',ink,7)
 if(j===0||j===2||j===18){rect(-98,-24,33,66,col,15,ink,6);rect(-93,-7,17,31,ink,8)}
 let blink=(T+j*.78)%3.57<.125
 for(let k of [-1,1]){let ex=17+k*32,ey=4
  if(laugh||blink)line([ex-15,ey+3,ex,ey-6,ex+15,ey+3],ink,7)
  else{oval(ex,ey,shock?27:23,shock?32:25,'white',ink,4);oval(ex+6+sin(q*.54)*4,ey,shock?5:10,shock?8:16,ink);oval(ex+9,ey-6,3,4,'white')}
  line([ex-17,-27+(angry?-k*10:0)-(shock?11:0),ex+13,-30+(angry?k*10:0)-(shock?11:0)],ink,7)
  if(girl)line([ex+12*k,-13,ex+25*k,-22],ink,4)
 }
 if([2,11,24,14].includes(j))for(let k of [-1,1])rect(-12+k*32,-23,60,51,'#35277477',12,ink,6)
 if(laugh||shock||talk>.06){let m=laugh?19:shock?14:5+talk*14;oval(18,44,laugh?29:shock?12:20,m,ink);oval(18,44+m*.45,shock?7:12,m*.33,'#ff5361');if(!shock)rect(4,44-m+2,29,m*.43,'white',3)}
 else line([0,40,20,angry?37:45,39,angry?44:36],ink,5)
 pop();pop()
}
function city(v=0,sunset=false){
 bg(...(sunset?['#622096','#ff6065','#ffce69']:['#3734a4','#449bed','#99ffed']))
 let xx=833-v*.08;glow(xx,210,341,'#ffdb88af');oval(xx,210,126,126,'#fff4cb')
 for(let j=0;j<16;j++){let x=(rand(j)*2200+T*12)%2200-440;rect(x,rand(j+2)*340,60+rand(j+1)*360,8,'#fff9e37a',9)}
 for(let k=0;k<2;k++)for(let j=-5;j<=14;j++){
  let x=j*161-(v*(.15+.35*k))%161,y=90+rand(j+21*k)*290-k*56,w=110+rand(j+9)*62
  let f=k?'#3c3282':'#6a74cb',g=k?'#ff89a1':'#8ce9f5'
  line([x+26,y,x+26,y-62],f,5);oval(x+26,y-62,5,5,g)
  rect(x,y,w,520,f,12);rect(x+6,y+6,w*.64,490,k?'#5747a8':'#7e96d8',7)
  for(let b=0;b<9;b++)rect(x+10,y+14+27*b,w*.53,8,(j+b)%4?f:g,4)
  rect(x+w-13,y+12,6,380,g)
 }
 for(let y of [280,427]){rect(-300,y,1980,27,'#211d55');rect(-300,y,1980,5,aqua);let x=(T*(y===280?230:-176)-v+99999)%2240-480;rect(x,y-38,287,38,paper,18,ink,4);for(let j=0;j<9;j++)rect(x+16+j*28,y-30,22,15,'#583a8c',4)}
 for(let j=-1;j<5;j++){let x=j*496-(v*.72)%496;rect(x,327,455,202,'#2e225f',20,ink,7);rect(x+17,348,419,143,grad(348,490,'#262c7f','#c450aa'),12);for(let a=0;a<7;a++)rect(x+25+a*59,358,7,130,ink);sign(['LIZY MOVE','ARENA DOS GALOS','AKAME','PRAÇA  M','!namorar'][((j+5+floor(v*.72/496))%5+5)%5],x+218,335,300,49,j%2?aqua:gold,.015)}
 rect(-400,497,2100,520,grad(496,755,'#af97ed','#493589','#24205c'));for(let j=-12;j<13;j++)line([640+j*90-v%90,498,640+j*390-(v%90)*4.33,845],'#423782',3)
 for(let j=0;j<6;j++)rect(-300,498+j*j*12,2100,4,'#312463')
 for(let j=0;j<8;j++){let dir=j%2?1:-1;actor([3,6,11,13,14,17,23,28][j],(j*293+dir*T*(58+9*j)-v+99999)%2050-400,510+j*5,.32+j*.022,dir,'w')}
}
function room(kind='board'){
 let lab=kind==='lab',royal=kind==='hall',museum=kind==='museum'
 bg(...(lab?['#091437','#065983','#27caca']:royal?['#1b113a','#981f51','#ffc454']:['#191634','#503158','#df7649']))
 for(let j=-1;j<=6;j++){
  let x=j*257-64
  rect(x,35,190,493,grad(25,515,royal?'#ffce55':lab?'#0c2b51':'#ef754e',royal?'#fe3b42':'#381d48'),royal?94:14,ink,11)
  for(let k=0;k<5;k++)line([x+4,130+k*76,x+184,130+k*76],ink,9)
  if(royal){line([x+95,36,x+95,498],ink,10);path([x+95,112,x+179,240,x+95,392,x+12,240],gold,ink,9);oval(x+95,241,38,38,red,ink,8)}
  if(museum)for(let b=0;b<5;b++)for(let a=0;a<10;a++)rect(x+6+18*a,67+76*b,14,59,[red,gold,violet,sky][(b+a)%4],2)
  rect(x-47,-40,35,580,royal||museum?gold:ink,6,ink,6)
 }
 rect(-300,500,1920,500,grad(500,720,lab?'#168fb0':'#81404c',ink))
 for(let j=-7;j<8;j++)line([640+j*101,500,640+j*304,789],'#20133a70',5)
 if(kind==='board'){
  rect(122,56,1036,443,'#ae5133',15,ink,20);rect(138,70,1004,411,'#cf7e4d',6,'#ffb35e',5)
  for(let j=0;j<min(18,(S-10)*3);j++){let x=200+rand(j)*870,y=140+rand(j+39)*265;line([x,y,230+rand(j-1)*840,140+rand(j+38)*265],'#a0213d',5);at(x,y,1,rand(j)-.5);rect(-46,-58,92,115,paper,2,ink);rect(-37,-47,74,75,'#513353');text('?',0,-6,61,gold);oval(0,-50,8,8,red,ink,2);pop()}
 }
 if(lab)for(let j=0;j<15;j++)line([0,j*42,1280,j*42],aqua+'40',2)
 if(royal||museum)path([491,502,789,502,1050,790,210,790],red,gold,12)
 if(!lab){glow(640,90,460,'#ffcf6e55');path([550,-20,790,-20,1150,650,100,650],'#fff4ae15')}
}
