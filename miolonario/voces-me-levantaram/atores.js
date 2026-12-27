// Espaço de desenho do SVG: 512 × 860. Origem do ator entre as solas.
const C=document.getElementById('palco').getContext('2d'),ink='#182724',
 {sin,cos,PI,hypot,abs,min,max,floor}=Math,cl=x=>min(1,max(0,x)),mix=(a,b,k)=>a+(b-a)*k,
 S=x=>.5-.5*cos(PI*cl(x)),rand=i=>Math.abs(sin(i*39.113+7.3)*14431)%1,
 blend=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),save=()=>C.save(),back=()=>C.restore(),
 at=(x,y,r=0)=>{save();C.translate(x,y);C.rotate(r)},scale=(x,y=x)=>C.scale(x,y)
let T=0,warm=0,A=0
const s=(a,b)=>S((T-a)/(b-a)),pulse=(a,b,d=.36)=>s(a,a+d)-s(b-d,b)
function paint(p,f,l=0,c=ink){if(f){C.fillStyle=f;C.fill(p)}if(l){C.lineWidth=l;C.strokeStyle=c;C.stroke(p)}}
function path(d,f,l=0,c){paint(new Path2D(d),f,l,c)}
function box(x,y,w,h,r,f,l,c){let p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,f,l,c)}
function oval(x,y,w,h,f,l,c){let p=new Path2D();p.ellipse(x,y,w,h,0,0,PI*2);paint(p,f,l,c)}
function line(points,c,l){let p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));paint(p,null,l,c)}
function text(v,x,y,size,c='#fff',maxw=690){
 C.font=`850 ${size}px Man, sans-serif`;C.fillStyle=c;C.textAlign='center';C.textBaseline='middle';C.fillText(v,x,y,maxw)
}
function grad(x,y,x1,y1,colors){let g=C.createLinearGradient(x,y,x1,y1);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
const skins=['#f1c38c','#b87752','#efb37e','#dfa06c','#875139','#f3c198','#bf7652','#985937'],
 hair=['#273631','#241d26','#482d29','#592e23','#161927','#4b2c23','#2c2431','#20202a'],
 coats=['#e4b85f','#23ad9b','#c65843','#668ad3','#d99539','#8659a2','#4b98be','#c14e63','#33826c','#af6177','#c69b64','#54719b'],
 pants=['#344b48','#283957','#26323b','#503b49','#30374d','#2c4654']
function face(id,turn,tilt,joy,talk,blink){
 let i=id%8,sk=skins[i],h=hair[i],style=id%7
 at(0,0,tilt);scale(1-abs(turn)*.095,1);C.translate(-256,-339)
 if(id>7&&id%4===1)box(108,67,288,294,108,h,8)
 path(model.head[0],sk,8)
 path(model.head[1],grad(160,160,300,326,[sk,sk,'#663539']),8)
 path(model.head[1],sk,7)
 path('M154 239 Q163 326 263 340 Q335 329 356 269 Q345 321 292 342 Q234 364 185 321 Q154 290 154 239','#86291232')
 path('M155 207Q157 99 268 111L358 179Q329 147 297 169Q232 176 198 147Z','#74351445')
 if(!id){path(model.head[2],h,8);path(model.head[3],null,6,'#53665b')}
 else{
  if(style===1||style===5){
   path('M146 208Q101 72 239 68Q390 40 366 214L343 169L327 137Q251 171 167 152L159 209Z',h,8)
   for(let j=0;j<8;j++)oval(154+j*29,120-36*sin(j*.46),34+5*cos(j),37,h)
  }else if(style===2||style===6){
   path('M145 208Q121 151 143 116Q132 46 221 64L200 38Q286 31 314 76L326 53Q402 103 362 211L344 173L337 127Q265 174 172 142L157 211Z',h,8)
   path('M177 108Q207 81 254 96M298 97L326 108',null,7,'#ffffff25')
  }else{
   path(model.head[2],h,8)
   if(style===3){
    path('M125 157Q117 50 242 41Q366 23 383 157Z','#bf5837',8)
    box(119,114,269,53,21,'#e67c46',8)
    for(let j=0;j<13;j++)line([[140+19*j,125],[138+19*j,157]],'#8e342d55',4)
    box(282,122,48,34,6,'#fff4d1',4)
   }else if(style===4){
    path('M123 149Q120 32 263 44Q373 44 385 152Z','#305d80',8)
    path('M140 142Q248 121 377 141Q461 164 391 174L161 159Z','#73b2ce',7)
   }
  }
  if(id===2||id%9===8)path('M156 254Q177 300 212 280Q257 266 302 280Q335 299 356 254Q342 346 257 354Q170 344 156 254',h,5)
 }
 path('M148 204Q125 151 141 125M162 84Q192 62 220 72',null,6,`rgba(255,221,157,${.1+.6*warm})`)
 C.translate(turn*19,0)
 for(let j of [-1,1]){
  let x=256+j*46,y=224
  oval(x,261,24,9,'#c6504138')
  if(!id||id%6===0)box(x-37,y-28,74,58,22,'#fff9ec',7)
  if(blink<.94){
   if(id)oval(x,y,24,24*(1-blink),'#fff9ee')
   oval(x+turn*10,y+2-3*joy,10,(14-joy)*(1-blink),ink)
   oval(x+turn*10+3,y-4,3.5,3.5*(1-blink),'white')
  }else path(`M${x-17} 227q17 -9 34 0`,null,6)
  at(x,179-6*talk,j*(.22-.19*joy));path('M-24 2Q0 -10 24 1',null,8,h);back()
 }
 if(!id||id%6===0)path('M247 218Q256 211 265 218M172 214L152 209M340 214L357 209',null,6)
 path('M257 230L248 259Q255 266 267 261',null,5,'#954927')
 let w=22+11*joy+3*talk,dy=15*joy-5
 at(256,292)
 if(talk>.07||joy>.86){
  let ht=5+24*talk+6*joy
  path(`M${-w} ${-dy} Q0 4 ${w} ${-dy} Q${w*.76} ${ht} 0 ${ht} Q${-w*.82} ${ht} ${-w} ${-dy}Z`,'#612d35',5)
  path(`M${4-w} ${3-dy}Q0 6 ${w-4} ${3-dy}L${w-10} ${9-dy}Q0 14 ${10-w} ${9-dy}Z`,'#fff9e9')
 }else path(`M${-w} ${-dy}Q0 ${dy+2} ${w} ${-dy}`,null,6,id===2?'#ffddb4':ink)
 back();back()
}
function hand(x,y,rot,color,open=false){
 at(x,y,rot)
 if(open){
  path('M-21 18Q-36 0 -42 -16Q-43 -27 -34 -23L-22 -11L-22 -40Q-20 -52 -12 -45L-10 -22L-8 -53Q-3 -62 4 -54L4 -23L10 -48Q17 -55 21 -43L17 -17L26 -32Q35 -34 34 -23Q31 6 19 21Z',color,6)
 }else{
  box(-25,-25,52,54,19,color,6)
  path('M-16 -6Q-3 -17 13 -9Q22 -4 12 4L0 6',color,5)
  path('M-11 16L-11 24M3 17L3 25',null,3,'#70362980')
 }
 back()
}
function arm(p,q,dir,col,sk,open=false){
 let dx=q[0]-p[0],dy=q[1]-p[1],l=max(1,hypot(dx,dy)),b=Math.sqrt(max(150,106**2-l*l*.25))
 let e=[p[0]+dx*.5+dir*dy/l*b,p[1]+dy*.5-dir*dx/l*b]
 for(let d of [1,0]){
  line([p,e],d?ink:col,60+d*13);line([e,q],d?ink:col,48+d*13)
 }
 let a=Math.atan2(q[1]-e[1],q[0]-e[0])
 at(q[0],q[1],a);box(-53,-27,24,54,7,col,5);line([[-40,-19],[-40,19]],'#ffffff45',4);back()
 hand(q[0],q[1],open?dir*.23:a-PI/2,sk,open)
}
function leg(x,y,k,f,d,col){
 let a=[x,y]
 for(let j of [1,0]){
  line([a,k],j?ink:col,58+13*j);line([k,f],j?ink:col,49+13*j)
 }
 at(...f);scale(d,1)
 path('M-28 -9L19 -14Q29 6 58 9Q73 27 50 28H-28Z','#202d39',7)
 line([[-23,20],[55,20]],'#e8dbbf',8);line([[16,1],[28,-4]],'#fff8dd',5);back()
}
function level(n){
 let a=cues[n],i=floor((T-a.t)*100)
 if(i<0||i>=a.amp.length)return 0
 return cl(((a.amp[i]||0)+(a.amp[i-2]||0)+(a.amp[i+2]||0))*2.25)
}
function actor(id,pose){
 let {lean=0,tilt=0,turn=0,joy=.8,walk=0,phase=0,down=0,jump=0,hands={},say=0,wave=0}=pose
 let i=id%8,col=coats[id%coats.length],sk=skins[i],tr=pants[id%6]
 let hip=-260+down*147+4*sin(T*3+id)+abs(sin(phase))*walk*12-jump
 for(let d of [-1,1]){
  let step=phase/PI,cycle=(step+(d>0?1:0))%2
  let stride=[0,-132,132,127,-157,-157,157,157][id]||-Math.sign(pose.turn||1)*142
  let offset=cycle<1?.5-cycle:-.5+2*S(cycle-1)-(cycle-1)
  let foot=walk*stride*offset,lift=walk*54*max(0,-sin(cycle*PI))
  let f=blend([d*58+foot,-29-lift-jump],d<0?[-152,-30]:[163,-30],down)
  let knee=blend([d*46+foot*.5+lift*Math.sign(stride),-146+lift*.6-jump],d<0?[-28,-35]:[142,-137],down)
  leg(d*36,hip,knee,f,d,tr)
 }
 box(-77,hip-30,154,64,20,tr,7)
 at(0,hip,lean);C.translate(-256,-565)
 if(!id)model.coat.forEach((v,j)=>path(v,[col,'#f8edda',col,'#c58d53'][j],8))
 else{
  path(model.coat[0],col,8);path(model.coat[3],sk,7)
  path('M176 506Q249 541 339 497L330 548Q253 563 181 548Z','#09152429')
  if(id%3===1){
   path('M155 377Q138 321 205 338L256 388L311 336Q391 317 359 379L261 420Z',col,7)
   path('M230 410L226 464M279 410L283 448',null,6,'#fff0cc')
   path('M210 479H304L323 516H192Z','#18272425',4)
  }else if(id%3===2){
   path('M210 354L256 395L301 354L321 548H192Z','#f1e6d6',6)
   path('M169 380L207 354L224 417L173 398M342 380L303 354L288 417L341 398',col,6)
  }else{
   path('M209 364Q257 420 304 364M179 480H334M183 501H331',null,12,'#fff0ce')
   oval(301,430,19,19,'#ffd87c',4)
  }
 }
 path('M173 397L185 539L222 546','#27304029')
 back()
 function joint(x,y){return [x*cos(lean)-y*sin(lean),hip+x*sin(lean)+y*cos(lean)]}
 for(let d of [-1,1]){
  let p=joint(d*98,-164),rest=[p[0]+d*(40+walk*79*cos(phase)+8*sin(T*2+id)),p[1]+184-abs(walk*cos(phase))*26]
  let q=hands[d]?hands[d](p,rest):blend(rest,[p[0]+d*(108+33*sin(T*8+id)),p[1]-159],wave)
  arm(p,q,d,col,sk,q[2]||wave>.62)
 }
 let head=joint(0,-225),bl=cl(1-abs(((T+id*.53)%(3.31+i*.09))-1.2)*11)
 at(...head);face(id,turn,tilt+sin(T*2.7+id)*.022,joy,say,max(bl,pose.blink||0));back()
 return [head[0]+128*sin(tilt),head[1]-292]
}
