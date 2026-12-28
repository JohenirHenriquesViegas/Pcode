const C=document.getElementById('atlas').getContext('2d'),L=document.getElementById('legenda').getContext('2d')
const W='#fff6dc',A='#ffce53',B='#0a262b',G='#87efbc',R='#ff7457',CY='#79e8ef',pi=Math.PI,{sin,cos}=Math
const img={},load=['images','il','br','sr','jm','si','qa','strait','old','relief'].map(k=>{
 let im=img[k]=new Image();im.src='assets/'+k+(['strait','old','relief'].includes(k)?'.jpg':'.png');return im.decode()
})
let t=0
const sat=x=>Math.max(0,Math.min(1,x)),q=(s,d=1)=>sat((t-s)/d),e=(s,d=1)=>1-(1-q(s,d))**4,m=(s,d=1)=>.5-.5*cos(pi*q(s,d)),mix=(x,y,u)=>x+(y-x)*u
function rnd(i){let n=sin(345.22*i+1)*65535;return n-Math.floor(n)}
function group(x,y,k,fn,ang=0,op=1){if(op<=0||!k)return;C.save();C.translate(x,y);C.scale(k,k);C.rotate(ang);C.globalAlpha*=op;fn();C.restore()}
function box(x,y,w,h,c,r=0){C.fillStyle=c;if(!r)C.fillRect(x,y,w,h);else{C.beginPath();C.roundRect(x,y,w,h,r);C.fill()}}
function dot(x,y,r,c,h=r){C.fillStyle=c;C.beginPath();C.ellipse(x,y,r,h,0,0,2*pi);C.fill()}
function line(ps,c,w=2,fill=false){C.beginPath();ps.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.strokeStyle=C.fillStyle=c;C.lineWidth=w;fill?C.fill():C.stroke()}
function grad(x,y,u,v,...colors){let g=C.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
function txt(s,x,y,z,c=W,max=570,f='Anton',align='center'){
 C.save();C.textAlign=align;C.textBaseline='middle';C.font=(f=='Anton'?'':'700 ')+z+'px '+f;C.fillStyle=c;C.fillText(s,x,y,max);C.restore()
}
function label(s,x,y,z=24,c=W,max=570){txt(s,x,y,z,c,max,'Plex')}
function tag(s,x,y,c=A,z=22,max=552){
 C.font='700 '+z+'px Plex';let w=Math.min(max,C.measureText(s).width)+30
 box(x-w/2,y-z*.86,w,z*1.72,c,4);label(s,x,y-1,z,B,w-22)
}
function bg(a='#155249',b='#061d29'){
 box(0,0,720,1280,grad(0,0,540,1110,a,b))
 C.save();C.globalAlpha=.105;C.drawImage(img.relief,0,0,1280,1280);C.restore()
 for(let i=-1;i<21;i++){
  let p=i*70+t*4%70;box(p,0,1,1280,'#dcffd515');box(0,p,720,1,'#dcffd515')
 }
}
function title(k,s,start,c=W,z=89,y=235){
 let a=e(start,.53)
 group(360,y+(1-a)*43,.92+.08*a,()=>{
  label(k,0,-z*.63-30,23,A);txt(s,0,0,z,c)
 })
}
function flag(k,x,y,w,post=0){
 let im=img[k],h=w*im.height/im.width
 group(x-w/2,y-h/2,1,()=>{
 if(post){box(-5,-6,6,post,'#dfd1af');dot(-2,-6,6,A)}
 for(let i=0;i<75;i++){
  let u=i/75,v=u*9-5*t,dy=h*(.048*sin(v)+.033*sin(v*.5))*u,hh=h*(1+.024*cos(v))
  C.drawImage(im,im.width*u,0,im.width/75,im.height,w*u,dy,w/75+1,hh)
  box(w*u,dy,w/75+1,hh,`rgba(0,15,40,${.12+.12*cos(v)})`)
 }
 })
}
function pin(x,y,c=A){
 group(x,y,1,()=>{for(let i=0;i<2;i++){let u=(t*.94+i*.5)%1;C.globalAlpha=1-u;C.beginPath();C.arc(0,0,12+u*48,0,2*pi);C.lineWidth=3;C.strokeStyle=c;C.stroke()}
 C.globalAlpha=1;dot(0,0,13,B);dot(0,0,9,c)})
}
const paths=new Map()
function path(a){
 if(!paths.has(a)){let p=new Path2D;for(let r of a)r.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));paths.set(a,p)}
 return paths.get(a)
}
function shape(a,fill,stroke,width=1){
 let p=path(a);if(fill){C.fillStyle=fill;C.fill(p,'evenodd')}
 if(stroke){C.strokeStyle=stroke;C.lineWidth=width;C.stroke(p)}
}
function relief(k,x,y,s,c,h=12){
 group(x,y,s,()=>{
  C.save();C.translate(h*.5/s,h/s);shape(geo[k],B,'#031a24',5/s);C.restore()
  for(let j=h;j>0;j-=2){C.save();C.translate(0,j/s);shape(geo[k],c,'#255451',2/s);C.restore()}
  shape(geo[k],c,W,2.8/s);C.save();C.clip(path(geo[k]),'evenodd');C.globalAlpha=.32;C.drawImage(img.relief,-320,-320,640,640);C.restore()
 })
}
function compare(){
 bg()
 let il=t<6,other=il?'il':t<10.64?'qa':t<11.53?'jm':'si',s=il?1.02:.97
 title(il?'ÁREA  •  ÓBIDOS × ISRAEL':'ÁREA TOTAL  /  km²',il?'27% MAIOR':'28.010 km²',il?4.03:7.24,A,88,220)
 for(let i=0;i<2;i++){
  let k=i?other:'images',x=i?505:205,dy=i?32*(1-e(({il:4.04,qa:9.35,jm:10.64,si:11.53})[k],.33)):0
  if(i&&t>=7.24&&t<9.35)continue
  group(x,dy,1,()=>{
   relief(k,0,590,s,i?'#75c5ec':'#9bdb80')
   flag(k,0,893,78);txt(({images:'ÓBIDOS',il:'ISRAEL',qa:'CATAR',jm:'JAMAICA',si:'ESLOVÊNIA'})[k],0,955,41)
   label(({images:'28.010',il:'22.072',qa:'11.627',jm:'10.990',si:'20.273'})[k]+' km²',0,1010,25,A)
  })
 }
 if(t>=7.24&&t<9.35){flag('images',478,592,238,310);tag('SIMULAÇÃO',486,771)}
 else {line([[360-50*s,814],[360+50*s,814]],W,3);for(let i=-5;i<=5;i++)box(359+10*s*i,804,2,10,W);label('100 km',360,836,18)}
 label('IBGE  /  ONU   •   mesma escala de área',360,299,19,W)
}
function map(lon,lat,s,mode=0){
 let pt=(x,y)=>[360+(x-lon)*s,625-(y-lat)*s]
 box(0,0,720,1280,grad(0,0,600,960,'#11657b','#072a44'))
 C.save();C.translate(...pt(0,0));C.scale(s,-s)
 if(mode)for(let a of geo.land)shape(a,'#32654e','#91ad77',1.4/s)
 else for(let [k,a] of Object.entries(geo.states))shape(a,k==15?'#79ab64':'#32644e','#a7c794',1.2/s)
 if(mode)shape(geo.sur,'#8ca356',A,1.6/s)
 shape(geo.rivers,null,'#42a8bc',1.7/s);shape(geo.obi,A,W,2/s);C.restore()
 C.save();C.globalAlpha=.17;C.drawImage(img.relief,0,0,1280,1280);C.restore()
 for(let i=0;i<16;i++){box(0,i*84,720,1,'#d6fff516');box(i*84,0,1,1280,'#d6fff516')}
 return pt
}
function shade(){box(0,0,720,410,grad(0,0,0,410,'#031e2afc','#031e2ace','#031e2a00'));box(0,810,720,470,grad(0,810,0,1280,'#031e2a00','#031e2ad9','#031e2a'))}
function strait(old=false,zoom=1){
 const w=1920*zoom,pt=(x,y)=>[360+(x-.39)*w/2,650+(y-.646)*w/2]
 C.drawImage(img[old?'old':'strait'],...pt(-.5,-.5),w,w)
 let a=pt(.428,.582),b=pt(.321,.708)
 for(let i=0;i<44;i++){let u=(rnd(i)+t*.08)%1,x=.23+u*.37,y=.54+u*.285+rnd(i+22)*.092;line([pt(x,y),pt(x+.012,y+.009)],'#fffbd05a',1.8)}
 shade()
 if(t>=31.65&&t<35.24||t>=142.36){
 let r=e(t<40?32.1:142.38,.85)
 line([a,[mix(a[0],b[0],r),mix(a[1],b[1],r)]],B,8);line([a,[mix(a[0],b[0],r),mix(a[1],b[1],r)]],W,4)
 dot(...a,10,A);dot(...b,10,A);tag('< 2 km',350,652,A,30)
 }
 return pt
}
const captions=[]
for(let i=0;i<words.length;){
 let a=[words[i++]]
 while(i<words.length&&a.length<3&&!/[.!?:]$/.test(a.at(-1)[2])&&words[i][0]-a.at(-1)[1]<.48&&a.map(w=>w[2]).join(' ').length+words[i][2].length<25)a.push(words[i++])
 captions.push(a)
}
function subtitles(){
 L.clearRect(0,0,720,1280)
 let a=captions.find(a=>t>=a[0][0]&&t<a.at(-1)[1]);if(!a)return
 L.font='700 39px Plex';L.textBaseline='middle';L.textAlign='center'
 let widths=a.map(w=>L.measureText(w[2]).width+18),len=widths.reduce((x,y)=>x+y),left=-len/2
 L.save();L.translate(360,1096);let k=Math.min(1,550/len);L.scale(k,k)
 L.fillStyle='#061a21ef';L.beginPath();L.roundRect(left-14,-37,len+28,74,10);L.fill()
 a.forEach(([s,end,str],i)=>{let on=t>=s&&t<end
 L.fillStyle=on?A:W;L.save();L.translate(left+widths[i]/2,0);let z=on?1+.09*sin(pi*q(s,end-s)):1;L.scale(z,z);L.fillText(str,0,-2);L.restore();left+=widths[i]})
 L.restore()
}
