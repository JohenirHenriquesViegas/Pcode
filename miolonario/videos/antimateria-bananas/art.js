// WorldStage: paths do SVG canônico compilados em coordenadas locais.
const c=document.querySelector('#scene').getContext('2d'),sub=document.querySelector('#words').getContext('2d')
const ink='#142c33',ivory='#fff8dd',gold='#ffda46',ice='#72edff',hot='#ff644a',metal='#548b94',tau=2*Math.PI,{sin,cos,abs,sqrt}=Math
let t=0
const sat=x=>Math.min(1,Math.max(0,x)),u=(a,b)=>sat((t-a)/(b-a)),e=(a,b)=>.5-.5*cos(Math.PI*u(a,b)),lerp=(a,b,k)=>a+(b-a)*k
function at(x,y,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
function end(){c.restore()}
function paint(f,l,w=4,p){if(f){c.fillStyle=f;p?c.fill(p):c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w;p?c.stroke(p):c.stroke()}}
function box(x,y,w,h,f,r=0,l,b){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,l,b)}
function oval(x,y,a,b,f,l,w){c.beginPath();c.ellipse(x,y,a,b,0,0,tau);paint(f,l,w)}
function dot(x,y,r,f,l,w){oval(x,y,r,r,f,l,w)}
function path(d,f,l,w){paint(f,l,w,new Path2D(d))}
function line(x,y,a,b,f,w=4){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);paint(null,f,w)}
function txt(str,x,y,size,f=ivory,m=560){c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.font=`700 ${size}px Space, sans-serif`;c.fillText(str,x,y,m)}
function grad(y,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');dot(x,y,r,g)}
function charge(x,y,r,pos=true){
 const f=pos?hot:ice
 glow(x,y,r*2.7,f+'80');dot(x,y,r,f,ivory,r*.06)
 line(x-r*.45,y,x+r*.45,y,ink,r*.14);if(pos)line(x,y-r*.45,x,y+r*.45,ink,r*.14)
}
function fruit(x,y,s=1,r=0){
 at(x,y,s,r)
 path('M-206 8 Q-193 -17 -163 -5 C-59 34 93 13 147 -114 Q158 -138 151 -169 L177 -178 Q180 -137 198 -114 C236 -36 151 84 32 105 Q-112 130 -206 26Z','#ea9425',ink,7)
 path('M-199 7 Q-191 -13 -163 -3 C-54 38 100 10 151 -113 L161 -135 L185 -122 Q174 3 58 54 Q-84 106 -199 7','#ffdb30')
 path('M-183 9 Q42 83 146 -80 Q78 67 -131 38Z','#fff692')
 path('M-189 25 Q37 150 176 -55',null,'#b7721c',4)
 path('M146 -171 L178 -182 L181 -161 L150 -154Z M-210 8 L-191 1 L-187 22 L-201 32Z','#6e4124',ink,5)
 for(let i=0;i<15;i++)dot(102*cos(i*7),59+sin(i*8)*15-29*cos(i*7),i%3+1.5,'#a96521')
 end()
}
const source=new DOMParser().parseFromString(svg,'image/svg+xml')
function compile(el,color,stroke,width){
 const f=el.getAttribute('fill')||color,l=el.getAttribute('stroke')||stroke,w=+(el.getAttribute('stroke-width')||width)
 let shape,children=[...el.children].map(a=>compile(a,f,l,w)),id=el.id
 const n=k=>+el.getAttribute(k)
 if(el.localName==='path')shape=new Path2D(el.getAttribute('d'))
 if(el.localName==='ellipse'){shape=new Path2D();shape.ellipse(n('cx'),n('cy'),n('rx'),n('ry'),0,0,tau)}
 if(el.localName==='rect'){shape=new Path2D();shape.roundRect(n('x'),n('y'),n('width'),n('height'),n('rx'))}
 return p=>{
  if(id==='upperArmR'||id==='upperArmL')return
  if(id==='head')at(256,341,1,p.tilt),c.translate(-256,-341)
  if(id==='brows')at(0,p.brow)
  if(id==='pupils'){
   for(let x of [210,302]){
    if(p.blink<.15)line(x-18,226,x+18,226,ink,5)
    else{oval(x+p.look,225+p.dy,10,14*p.blink,ink);dot(x+p.look+3,222+p.dy,3,ivory)}
   }
   return
  }
  if(id==='mouth'&&p.mood!=='smile'){
   if(p.mood==='shock')oval(256,297,14,18,'#703c35',ink,5)
   else path(p.mood==='sad'?'M229 303Q251 274 283 299':'M230 295Q248 299 275 289',null,ink,6)
   return
  }
  if(id==='teeth'&&p.mood!=='smile')return
  if(shape)paint(f!=='none'&&f,l!=='none'&&l,w,shape)
  children.forEach(fn=>fn(p))
  if(id==='head'||id==='brows')end()
 }
}
const rig=compile(source.documentElement,'black','none',1)
// Wrist targets in SVG coordinates. Continuous two-link sleeve, elbow outside.
function sleeve(x,y,side,skin='#f1c38c',cloth='#e4b85f',prop){
 const a=256+side*100,b=401,d=Math.hypot(x-a,y-b)||1,h=sqrt(Math.max(0,104**2-d*d/4))
 const reach=sat((y-b)/164)
 const ex=(x+a)/2+side*abs(y-b)*h/d,ey=(y+b)/2+(1-reach)*abs(x-a)*h/d
 for(const [f,w] of [[ink,59],[cloth,44]]){
  line(a,b,ex,ey,f,w);line(ex,ey,x,y,f,w)
 }
 oval(x,y,27,30,skin,ink,7)
 if(prop)prop(x,y)
 oval(x-side*18,y-9,12,16,skin,ink,5)
}
function actor(x,y,s,mood='smile',R=[397,592],L=[110,592],look=0,tilt=0,prop,dy=4){
 at(x,y,s);c.translate(-256,-225+2*sin(t*3))
 const blink=sat((abs((t+.21)%3.63-1.55)-.029)*15)
 rig({mood,tilt:tilt+.018*sin(3*t),brow:(mood==='shock'?-12:mood==='sad'?6:0)+sin(4*t)*2,look,blink,dy})
 sleeve(...L,-1);sleeve(...R,1,undefined,undefined,prop);end()
}
function lab(p=0,future=false){
 box(-1200,-1000,3200,3200,grad(-30,1300,...(future?['#160e30','#774781','#221944']:['#245566','#a3ceca','#507b83'])))
 at(360+p,0)
 for(let i=-3;i<=3;i++){
  let x=i*344
  box(x-164,108,328,685,'#376372',25,ink,6)
  box(x-150,124,300,648,future?'#20193e':grad(132,610,'#5aaac3','#f9e9bd'),16)
  for(let j=0;j<6;j++){
   let h=90+100*(1+sin(i*5+j*7))
   box(x-149+j*49,768-h,49,h,future?'#553669':'#73a8ae')
   for(let k=0;k<3;k++)box(x-141+j*49,782-h+k*21,16,7,'#ffffff73')
  }
  line(x-150,498,x+150,498,'#376372',13)
  path(`M${x-150} 140h100l-100 194Z`,'#ffffff38')
  box(x-130,45,260,19,ivory,9)
 }
 for(let j=-8;j<=8;j++){
  box(j*155-75,815,150,160,'#59838a',9,ink)
  line(j*155-34,841,j*155+34,841,ink,8)
 }
 end()
 box(-1500,780,3600,38,ink)
 box(-1500,975,3600,1200,'#355564')
 for(let j=-9;j<10;j++)line(360+j*80+p,975,360+j*500+p*3,1450,'#779699',3)
 for(let j=0;j<6;j++)line(-1000,980+j*j*21,2000,980+j*j*21,'#779699',3)
}
function bench(y=807){
 box(-1200,y,3200,500,grad(y,375,'#c8e5d7','#578b91'))
 box(-1200,y+215,3200,900,ink);box(-1200,y+222,3200,18,metal)
 for(let x=-430;x<1300;x+=240){box(x,y+250,230,332,'#295362',8);box(x+69,y+269,92,15,metal,6)}
}
function opening(last=false){
 let a=last?0:e(.35,2.22),b=last?0:e(3.42,4.07)-e(7.97,8.68)
 let z=lerp(1.32,1,a)
 at(360,640,z);c.translate(-360,-640-185*(1-a))
 let glance=last?e(151.62,152.4):0
 lab(-64*a);actor(360,405,1.54,last?'neutral':t<1.92?'neutral':t<3.6?'shock':'smile',[424,560],[88,560],last?11*glance:9*sin(t*2),last?-.06+.12*glance:.08*cos(t*3),undefined,last?10-12*glance:6)
 bench(759);oval(360,905,227,31,'#1434405e')
 fruit(360,791,1.02)
 if(!last){
  let k=e(1.75,2.75)
  if(t<3.6)charge(376+158*k,805-228*k,13+29*k)
  if(b){
   at(360,1240-527*b,1,-.035)
   box(-310,-88,620,175,'#18364055',12)
   box(-310,-100,620,175,ivory,12,ink,6)
   box(-80,-115,160,37,'#ffcf4aee')
   txt('SUGESTÃO DE',0,-46,24,'#35656a')
   txt('@arthurcasimirorodrigues',0,9,41,ink,555)
   end()
  }
 }
 end()
}
function subtitle(){
 sub.clearRect(0,0,720,1280)
 const g=captions.find(a=>a[0].start<=t&&a.at(-1).end>t)
 if(!g)return
 sub.save();sub.font='700 48px Space, sans-serif';sub.textBaseline='middle';sub.textAlign='center'
 let widths=g.map(a=>sub.measureText(a.word).width+17),w=widths.reduce((a,b)=>a+b)
 sub.translate(352,998);sub.scale(Math.min(1,538/w),Math.min(1,630/w))
 sub.fillStyle='#102130f5';sub.beginPath();sub.roundRect(-w/2-15,-41,w+30,82,17);sub.fill()
 let x=-w/2
 g.forEach(({word,start,end},i)=>{
  let active=t>=start&&t<end
  sub.save();sub.translate(x+widths[i]/2,1);sub.fillStyle=active?gold:ivory
  if(active)sub.scale(1.05,1.1)
  sub.fillText(word,0,0);sub.restore();x+=widths[i]
 });sub.restore()
}
