const atlas=document.querySelector('#atlas'),cap=document.querySelector('#sub').getContext('2d'),posts=Array.from(document.querySelectorAll('#sources img'))
let X,Y,Z,H,crane,az,phone,cast,anchors
function noise(t,n){let i=floor(t),u=t-i;return mix(rand(i+n),rand(i+n+1),u*u*u*(u*(6*u-15)+10))-.5}
function light(x,y,rx,ry,c){
 at(x,y);scale(1,ry/rx);let g=C.createRadialGradient(0,0,0,0,0,rx)
 g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');oval(0,0,rx,rx,g);back()
}
function camera(){
 let drop=s(.28,1.59),a=s(2.9,5.67),b=s(11.65,15.25),detail=T>=6.46&&T<7.94
 crane=s(55.1,60.35);phone=T>=48.95&&T<55.65
 X=15+100*drop+132*a-244*b;Y=1090-146*drop+41*a;Z=1.04+.118*drop-.488*a-.116*b
 az=-.19+.21*a-.26*b+.51*s(14,22)-.22*s(22,25.2)
 if(detail){X=318;Y=1465+89*s(6.46,7.94);Z=3.09+.24*s(6.46,7.94)}
 else if(T>7.94&&T<11.65){Z+=.05*s(8,11.65);X+=30*sin((T-8)*.84)}
 if(T>=16.4&&T<18.3){X=-192;Z=.87+.08*s(16.4,18.3);Y=1170}
 if(T>=20.1){let l=s(20.1,23.5);X=mix(X,-454,l);Z=mix(Z,.59,l)}
 if(T>=24.8){
  let cut=s(24.8,26.7),pan=s(28.7,31.5),rev=s(33.4,36.65),w=s(38.9,41.3)
  X=-454-253*cut+387*pan-325*rev+1160*w
  Z=.59+.265*cut-.316*pan+.195*rev-.118*w
  Y=985+207*cut-219*pan+130*rev-119*w
  az+=.19*pan-.31*rev+.14*w
  if(T>=41.55){X=515+591*s(41.55,42.94);Z=.655;Y=1000}
  if(T>=44.1){X=-1084-292*s(44.75,46.8);Z=.68;Y=1010}
  if(T>=47.67){X=-25;Z=.878;Y=1160}
  if(phone){X=70-115*s(49,55);Z=.45;Y=805;az=-.1}
  if(T>=55.65){X=0;Z=.521-.39*crane;Y=990-31*crane;az=-.095+.11*crane}
  if(T>=60.6){Z=.131+.118*s(60.6,65.95);Y=959;az=.015}
 }
 let bump=pulse(.98,1.61,.09)*27+pulse(6.71,7.05,.06)*9
 X+=noise(T*2,90)*(5+bump)+6*sin(T*.96);Y+=noise(T*5,50)*(4+bump)+4*cos(T*2)
 H=Y-Z*(300+312*s(18.4,22.6)+crane*3180)
}
function proj(x,z){
 let dx=x-X,depth=z*cos(az)-dx*sin(az),k=Z/(1+depth/10400)
 return [360+(dx*cos(az)+z*sin(az))*k,Y-depth*k*(.12+crane*.57),k]
}
function world(){
 let h=H-45,pan=X*.1-az*430
 box(0,0,720,1280,0,grad(0,0,0,h,['#091327','#203d5b','#5289a5','#a2c6d1']))
 save();C.globalAlpha=warm
 box(0,0,720,1280,0,grad(0,0,0,h,['#162344','#443857','#ce7465','#ffcf84']))
 light(493-pan*.32,h-145,410,378,'#ffce7abb')
 oval(493-pan*.32,h-145,76,76,'#ffe8ad');back()
 for(let i=0;i<105;i++)oval((rand(i)*1000-pan*.13+1000)%1000,rand(i+17)*h,1+rand(i),1+rand(i),'#f9fbff59')
 for(let i=0;i<11;i++){
  let x=(rand(i+4)*1400+T*2-pan*.2)%1400-290,y=h*(.23+rand(90+i)*.51)
  path(`M${x} ${y}q72 -8 114 -7q39 -15 94 -3l134 10Z`,'#ffead516')
 }
 for(let r=0;r<3;r++){
  for(let i=-8;i<28;i++){
   let n=i+53*r,w=56+12*r,x=i*w-pan*(.37+r*.35),y=h-74-rand(n)*218+r*37
   if(x>730||x<-100)continue
   let col=['#35435d8f','#23354dc7','#172a40'][r]
   box(x,y,w+2,h-y+60,0,col)
   if(rand(n+36)>.5){box(x+7,y-15,w*.49,16,0,col);line([[x+11,y],[x+11,y-54]],col,3);oval(x+11,y-54,2,2,'#ffc48b')}
   for(let j=0;j<6;j++)for(let k=0;k<10;k++)if(rand(n*716+j*78+k)>.67)
    box(x+6+j*w/6,y+10+k*16,5,7,0,rand(j*k+n)>.5?'#ffca8073':'#b6e6ff47')
  }
 }
 let floorY=min(Y-25,h+20)
 box(0,floorY,720,1300-floorY,0,grad(0,floorY,0,1280,['#354b63','#1b3046','#09121f']))
 light(350,Y,630,270,'#6fcbec56')
 save();C.globalAlpha=warm;light(430,Y-30,630,370,'#ffb2628a');back()
 for(let i=-11;i<=11;i++){
  let x=(i*262-X)*Z+360
  line([[340+(x-340)*.38+az*270,floorY],[x+(x-360)*.95-az*400,1300]],'#081d303f',2)
 }
 for(let i=0;i<12;i++){
  let y=floorY+(i+1)**2*6*Z
  line([[0,y+az*80],[720,y-az*80]],'#09152450',2)
 }
 for(let i=-3;i<9;i++)box(i*160-pan,floorY-83,7,83,0,'#18283c')
 box(0,floorY-85,720,9,0,'#142537');box(0,floorY-85,720,2,0,'#ffe2b178')
 box(0,floorY-19,720,24,0,'#1c2a40');box(0,floorY-19,720,4,0,'#a6c3cb')
}
function blocking(){
 cast=[];anchors={}
 let fall=s(.04,1.07)-.12*pulse(1.03,1.42,.16),look=s(3.1,4.67),
 pull=s(7.42,10.55)-.27*s(10.63,11.48),rise=s(15.87,19.55),up=s(20.27,22.34),
 down=fall-.33*pull-.59*rise-.17*up,reach=s(5.51,6.74),release=s(20,21.1),
 lean=.14+.84*fall-.43*look-.24*pull-.24*rise-.13*up,
 tilt=.22+.77*fall-.99*look-.17*pull+.22*s(13,14)-.09*rise+.11*sin(T*3)*pulse(24,41)+.25*pulse(47.9,54.4)
 let hx=0,sx=465+660*(1-s(2.75,5.35)),lx=-376-660*(1-s(11.9,14.55))
 let grip=[307-48*pull-42*rise,-249-91*pull-76*rise]
 let support=[-98*cos(lean)+164*sin(lean),-260+down*147-98*sin(lean)-164*cos(lean)]
 let turn=.8-1.68*s(12.25,13.84)+1.77*s(39,41)-1.7*s(43.85,44.7)+.95*s(47.98,48.74)
 let lift=pulse(48.02,55.56,.86)
 cast.push([0,hx,0,{down,lean,tilt,turn,blink:pulse(.86,2.39,.23),joy:-.58+.51*look+.27*pull+.62*up+.14*sin(T*2),say:0,
  hands:{1:(p,r)=>blend(blend(blend(r,[286,-27],s(.47,1.29)),grip,reach),blend(r,[140,-424],lift),release),
  '-1':(p,r)=>blend(r,[55,-387],pulse(31.4,39.8,.86)+pulse(46.3,48.1,.45))}}])
 let plant=s(2.75,5.35),extend=s(4.18,5.48)
 cast.push([1,sx,0,{lean:-.24*extend+.33*pull-.09*release,tilt:-.15+.066*sin(5*T),turn:-.82,walk:pulse(2.75,5.35),phase:plant*5*PI,joy:.61+.32*pull,say:level(2),
  hands:{'-1':(p,r)=>{let q=blend(r,[max(-315,grip[0]-sx+16),grip[1]-9],extend-release);q[2]=T>4.34&&T<6.65;return q},
   1:(p,r)=>blend(r,[46,-425],pulse(8.15,9.63)+pulse(11.2,12.93))}}])
 cast.push([2,lx,0,{walk:pulse(11.9,14.55),phase:s(11.9,14.55)*5*PI,lean:.245*pulse(14.32,20.5,1.3),turn:.94,tilt:.14+.069*sin(T*4),joy:.61+.3*up,say:level(3),
  hands:{1:(p,r)=>blend(r,[support[0]-lx-13,support[1]+10],pulse(14.6,21,1.29)),
  '-1':(p,r)=>blend(r,[-226,-467+29*sin(T*6),true],pulse(17.83,19.32)+pulse(20.73,22.41))}}])
 let enter=s(21.35,24)
 cast.push([3,-765-637*(1-enter),90,{walk:pulse(21.35,24),phase:enter*5*PI,lean:.095+.056*sin(T*2.8),turn:.85,tilt:.02+.105*sin(T*2.3)+.2*pulse(36.3,40),joy:.8-.75*pulse(36.23,41,1),say:level(4),
  hands:{1:(p,r)=>blend(r,[231,-409+68*sin(T*4)],pulse(24,26.52)+pulse(27.58,31.25)+pulse(33,36.1)+pulse(37,38.39)),
  '-1':(p,r)=>blend(r,[-24,-416+15*cos(T*3)],pulse(23.51,25.33)+pulse(31,35.42)+pulse(38.3,40.7))}}])
 for(let [i,x,start] of [[4,825,38.98],[5,1188,41.28],[6,-1125,42.92],[7,-1474,44.83]]){
  let d=Math.sign(x),p=s(start,start+1.88),j=i===4?pulse(40.73,41.55,.39)*91:i===6?abs(sin(T*10))*26*pulse(44,45.78):0
  cast.push([i,x+d*630*(1-p),110,{jump:j,walk:pulse(start,start+1.88),phase:p*4*PI,turn:-d*.66,joy:1,
   lean:-d*.16*sin(T*4),tilt:i===6?sin(T*11)*.19:.08*sin(T*6),wave:i===4?pulse(40.3,42.12):0,
   say:i===5?level(5):i===7?level(6):i===6?pulse(44,45.91)*abs(sin(T*10)):0,
   hands:i===4?{}:{[-d]:(p,r)=>blend(r,[-d*221,-507+34*sin(T*9)],pulse(start+1.42,start+3.54))}}])
 }
 // Entrées par les côtés. Les 76 autres figurants restent dans la profondeur.
 for(let i=0;i<76;i++){
  let row=floor(i/10),d=i%10<5?-1:1,x=((i%10)-4.5)*423+rand(i+23)*138-69+(row%2)*138
  if(row===7)x=(i%10-2.5)*421
  let j=s(23+rand(i)*17,45+rand(i+12)*6)
  cast.push([8+i,x+d*(1-j)*3400,890+row*922+rand(i)*277,{turn:-d*.64,joy:.91,walk:sin(j*PI),phase:j*24*PI,
    wave:rand(i+11)>.67?pulse(54+rand(i)*4,62,.72):0,tilt:.15*sin(T*2+i),lean:.07*sin(T*1.84+i)}])
 }
}
function ensemble(){
 let all=cast.map(([id,x,z,p])=>[id,...proj(x,z),p,z]).filter(([id,x,y,k])=>x>-390*k&&x<720+390*k&&y>-20).sort((a,b)=>b[5]-a[5])
 for(let [id,x,y,k] of all){
  at(x,y);scale(k);oval(0,0,168,23,'#060f1a77');light(-59,10,310,42,'#060f1a9f')
  if(id===1&&T<5.4)light(-278,10,537,39,'#060f1aaf')
  back()
 }
 for(let [id,x,y,k,p] of all){
  if(phone&&id===0)continue
  at(x,y);scale(k)
  if(id>=8)scale(.88+.19*rand(id))
  let [u,v]=actor(id,p)
  anchors[id]=[x+u*k,y+v*k]
  if(id===1&&T>=6.74&&T<20.3){
   let f=pulse(6.74,20.3,.23),pull=s(7.42,10.55)-.27*s(10.63,11.48),rise=s(15.87,19.55)
   at(307-48*pull-42*rise-465,-249-91*pull-76*rise,-.43)
   scale(.01+.99*f);box(-14,-26,28,13,7,skins[0],3)
   for(let j=0;j<3;j++)box(-20+j*10,1-j*2,12,20,6,skins[1],2.5)
   back()
  }
  if(id===0&&T>48.02&&T<48.95){
   at(140,mix(-224,-424,s(48.02,48.88)),-.16);box(-43,-99,85,149,13,'#253749',7);oval(-21,-78,10,10,'#0b121c',4,'#8aa8b1');back()
  }
  back()
 }
}
const layer=document.createElement('canvas');layer.width=720;layer.height=1280
function focus(r){
 if(r<.25)return
 layer.getContext('2d').drawImage(C.canvas,0,0)
 save();C.filter=`blur(${r}px)`;C.drawImage(layer,0,0);back()
}
function device(){
 let pull=s(52.72,54.38),drop=s(54.88,55.66)
 focus(8*(1-pull))
 at(-596,380+drop*90,-.06);scale(2.18)
 path('M110 361Q285 270 387 424L451 710H122Z',coats[0],8)
 box(215,216,88,146,38,skins[0],7)
 oval(256,207,106,114,'#273631',8)
 path(model.head[2],'#273631',8);oval(348,238,24,30,skins[0],7)
 path(model.head[3],null,6,'#53665b')
 line([[347,212],[370,204]],ink,9);back()
 at(401+14*sin(T*1.5),675+drop*752+10*sin(T*2),-.115+.08*pull+.21*drop)
 scale(1+.093*s(49,52)-.14*pull)
 if(pull>.01)C.filter=`blur(${4*pull}px)`
 line([[190,590],[87,236]],ink,151);line([[190,590],[87,236]],coats[0],127)
 box(-108,16,232,230,69,skins[0],7)
 box(-112,-210,224,419,39,'#0a1522',6,'#82929c')
 box(-101,-199,202,397,31,grad(0,-180,0,190,['#24435b','#0f1d2c']))
 box(-29,-188,58,13,7,'#0b121b')
 text('84',0,0,47,'#ffecba')
 for(let i=0;i<3;i++)box(-131,16+44*i,49,44,21,skins[0],5)
 at(94,74,.38);box(-30,-68,59,145,26,skins[0],6);back();back()
}
const spots=[[1,5.5,13.19],[2,13.6,22.71],[3,23.23,40.32],[4,40.38,42.52],[5,42.58,44.09],[6,44.12,46.12],[7,46.13,47.96]]
function label(id,low,alpha=1){
 if(!anchors[id])return
 let [x,y]=anchors[id],v='@'+nicks[id-1],w=min(294,v.length*13+28)
 if(x<5||x>715)return
 at(max(w/2+28,min(672-w/2,x)),max(low,y-39))
 C.globalAlpha=alpha;box(-w/2,-21,w,42,21,'#111e30ec',1.6,'#ffffff77');text(v,0,-1,21,'#fff3d6',w-18);back()
}
function comments(){
 for(let [id,a,b] of spots){
  if(T<a||T>=b)continue
  let img=posts[id-1];if(!img.naturalWidth)continue
  let dir=[0,1,-1,-1,1,1,-1,-1][id],v=1-(1-cl((T-a)/.405))**3,out=s(b-.27,b)
  let w=min(602,img.naturalWidth*1.21),h=w*img.naturalHeight/img.naturalWidth
  let y=175+5*sin(T*1.48)+110*(1-v)-58*out
  at(341+dir*(1-v)*132-dir*out*112+4*cos(T*1.1),y+h*.5)
  scale(.94+.06*v-.04*out);C.globalAlpha=1-out
  let m=new Path2D();m.roundRect(-w/2,-h/2,w,h,19);C.clip(m)
  C.beginPath();C.rect(dir<0?-w/2:w/2-w*v,-h/2,w*v,h);C.clip()
  C.drawImage(img,-w/2,-h/2,w,h)
  line([[-w/2+12,h/2-2],[-w/2+11+(w-22)*(T-a)/(b-a),h/2-2]],'#f2c47c',5)
  back()
  if(!(T>=6.46&&T<7.94))label(id,y+h+34,v*(1-out))
 }
 if(T>55.65&&T<58){for(let id of [1,2])label(id,325,1-s(56.58,57.75))}
}
const counts=[4,4,18,25,58,2,3,13,3,4,5,1]
const phrases=[]
cues.forEach(({t,w},j)=>{
 let a=w.slice(0,counts[j]).map(row=>row.slice())
 if(j===0)a=[['Eu',0,.1],['tava',.1,.36],['quase',.36,.67],['desistindo.',.67,1.68]]
 if(j===9)a[1][0]='tava'
 if(j===7)a.splice(2,3,['84',.98,2])
 if(j===10)a[0][1]=.78
 for(let i=0;i<a.length;){
  let n=a.length-i===4||a[i+1]?.[0].match(/[.!?,]$/)||j===7?2:3
  if(a.length-i===3)n=3
  let g=a.slice(i,i+n);i+=n
  phrases.push([t+g[0][1],t+min(g.at(-1)[2]+.18,a[i]?.[1]??100),g,t])
 }
})
function captions(){
 let chunk=phrases.find(([a,b])=>T>=a&&T<b)
 cap.clearRect(0,0,720,1280)
 if(!chunk)return
 let [a,b,g,t]=chunk
 cap.font='850 43px Man, sans-serif';cap.textAlign='center';cap.textBaseline='middle'
 let widths=g.map(([w])=>cap.measureText(w).width),total=widths.reduce((a,b)=>a+b)+19*(g.length-1)
 cap.save();cap.translate(360,T>69?1104:1066)
 let k=min(1,489/total)*(.94+.06*(1-(1-cl((T-a)/.135))**3))
 cap.scale(k,k);let x=-total/2
 cap.fillStyle='#0c1322ed';cap.beginPath();cap.roundRect(x-26,-37,total+52,74,19);cap.fill()
 g.forEach(([word,u,v],i)=>{
  let active=T>=t+u&&T<t+v
  cap.save();cap.translate(x+widths[i]/2,-1);if(active)cap.scale(1.1,1.1)
  cap.fillStyle=active?'#ffcf73':'#fff8ed';cap.fillText(word,0,0);cap.restore()
  x+=widths[i]+19
 })
 cap.restore()
}
function finale(){
 let q=s(60.61,61.85),m=s(65.95,66.3)
 if(T>60.61){
  save();C.globalAlpha=q;box(0,0,720,1280,0,'#141922')
  light(360,604,520,540,'#37536c60');back()
  at(360,603);scale(.21+.79*q+.07*pulse(61.72,62.34,.3)+.28*s(63.45,66.22))
  C.globalAlpha=q*(1-m)
  box(-215,-168,430,336,54,'#1c374a',3,'#547689')
  text('84',0,-8,247,'#ffe3a7');back()
 }
 if(T<65.91||!atlas.naturalWidth)return
 let z=s(66.78,71.09),sc=1.47*Math.pow(.312/1.47,z)*(1-.034*s(71.09,73.5))
 let ox=mix(928,1115,z),oy=mix(1462,1625,z)
 at(360-ox*sc,603-oy*sc+9*sin(T*1.2));scale(sc)
 C.imageSmoothingQuality='high'
 for(let i=0;i<83;i++){
  let r=hypot(i%6-2,floor(i/6)-6),k=i===38?m:1-(1-cl((T-66.25-.338*r)/.74))**4
  if(!k)continue
  let x=i%6*374,y=floor(i/6)*226
  at(x+180,y+106+36*(1-k)+3*sin(i+T*1.9));scale(.76+.24*k);C.globalAlpha=k
  C.drawImage(atlas,x,y,360,212,-180,-106,360,212);back()
 }
 back()
}
let previous=-1
function draw(t,force=false){
 if(!force&&previous===t)return
 previous=t
 T=t;C.lineCap='round';C.lineJoin='round';warm=.12*s(3,8)+.52*s(13,24)+.36*s(34,56)
 if(T<61.86){
  camera();world();blocking();ensemble()
  if(T>3.35&&T<4.61){
   let a=s(3.35,4.06)
   focus(a*5)
   at(860-290*a,700+22*sin(T*2.8),.29);scale(1.85)
   line([[240,-120],[0,0]],ink,67);line([[240,-120],[0,0]],coats[1],55);hand(0,0,-1.84,skins[1],true);back()
  }
  if(T>=4.61&&T<5.45)focus(4*(1-s(4.61,5.45)))
  for(let i=0;i<62;i++){
   let x=(rand(8*i)*900+T*(3+rand(i)*7)-X*.07+900)%900-90,y=(rand(i+37)*1500+1500-T*(5+rand(i)*10))%1500
   let r=rand(i+21)*3;oval(x,y,r,r,`rgba(255,224,160,${(.25+.45*warm)*(.55+.44*sin(T+i))})`)
  }
  if(phone)device()
  box(0,0,720,1280,0,grad(0,0,0,1280,['#06102666','#07102000','#07102000','#07102000','#040d1b9e']))
  comments()
 }
 finale();captions()
}
