let C=document.querySelector('#mundo').getContext('2d'),t=0,ready=false
const D=document.querySelector('#fala').getContext('2d'),I={},load=[]
const {sin,cos,PI,abs,min,max,exp}=Math, W='#fff9e9',K='#040b18',R='#ff4936',B='#53caff',G='#ffcf40',V='#46e8a4',steel='#a4bfd2'
for(let file of ['pacific west east south ua cu nome tw kr ir oil br','us ru ua cu cn tw kr kp jp il ir br']){
 for(let name of file.split(' ')){
  let map=file.startsWith('pacific'),img=new Image
  I[(map?'m':'')+name]=img
  img.decoding='sync'
  load.push(new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail}))
  img.src='assets/'+name+(map?'.jpg':'.png')
 }
}
const clamp=x=>min(1,max(0,x)),q=(a,d=1)=>clamp((t-a)/d),e=(a,d=.55)=>1-(1-q(a,d))**4,m=(a,d)=>.5-.5*cos(PI*q(a,d)),mix=(a,b,u)=>a+(b-a)*u
const rnd=i=>{let x=sin(i*197.87+2.81)*472.5;return x-Math.floor(x)}
function group(x,y,s,f,r=0){C.save();C.translate(x,y);C.rotate(r);C.scale(s,s);f();C.restore()}
function fade(v,f){C.save();C.globalAlpha*=clamp(v);f();C.restore()}
function rect(x,y,w,h,c,r=0){C.fillStyle=c;if(!r)C.fillRect(x,y,w,h);else{C.beginPath();C.roundRect(x,y,w,h,r);C.fill()}}
function path(a,c,w=0){C.beginPath();for(let i=0;i<a.length;i+=2)C.lineTo(a[i],a[i+1]);if(w){C.strokeStyle=c;C.lineWidth=w;C.stroke()}else{C.closePath();C.fillStyle=c;C.fill()}}
function dot(x,y,r,c,h=r,w=0){C.beginPath();C.ellipse(x,y,r,h,0,0,7);if(w){C.strokeStyle=c;C.lineWidth=w;C.stroke()}else{C.fillStyle=c;C.fill()}}
function grad(x,y,X,Y,...cs){let g=C.createLinearGradient(x,y,X,Y);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
function glow(x,y,r,c){let g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,g)}
function txt(s,x,y,n,c=W,w=562,bold=false){
 C.textAlign='center';C.textBaseline='middle';C.fillStyle=c;C.font=bold?`${n}px Anton`:`700 ${n}px Plex`;C.fillText(s,x,y,w)
}
function label(s,x,y,n=24,c=G,bg=K,maxW=548){
 C.font=`700 ${n}px Plex`;let w=min(maxW,C.measureText(s).width+32)
 rect(x-w/2,y-n*.83,w,n*1.66,bg,4);txt(s,x,y,n,c,w-18)
}
function shadow(f){C.save();C.shadowColor='#000b';C.shadowOffsetY=8;C.shadowBlur=13;f();C.restore()}
function title(k,s,a,c=W,n=87){
 let u=e(a,.46)
 group(360,239-45*(1-u),.89+.11*u,()=>{
  shadow(()=>txt(s,0,9,n,c,570,true))
  txt(k,0,-86,23,G,550)
 })
}
function tag(s,c=G,y=910){shadow(()=>label(s,360,y,25,K,c))}
function space(c='#163951'){
 rect(-100,-100,940,1520,K);glow(320,570,730,c)
 for(let i=0;i<135;i++)rect((rnd(i)*880+t*3)%880-80,rnd(i+143)*1280,1+i%2,1+i%2,'#eaf7ff69')
}
function grid(c='#78aee526'){
 for(let i=-12;i<15;i++){
  path([360+i*80,0,360+i*80,1280],c,1)
  path([0,640+i*80+t*8%80,720,640+i*80+t*8%80],c,1)
 }
}
function shade(){
 rect(-80,-80,880,510,grad(0,0,0,430,K,'#050e20ee','#07132600'))
 rect(-80,795,880,570,grad(0,795,0,1140,'#060e1e00','#040b18ea',K))
}
function atlas(name,w=890,x=360,y=628,rot=0){
 let globe=['west','east','south','pacific'].includes(name)
 if(globe)glow(x,y,w*.69,'#379fffba')
 group(x,y,1,()=>{
  if(globe){C.beginPath();C.arc(0,0,w*.484,0,7);C.clip()}
  C.drawImage(I['m'+name],-w/2,-w/2,w,w)
 },rot)
 if(globe)dot(x,y,w*.484,'#a5eeffab',w*.484,2)
 shade()
}
function flag(name,x,y,w=108,angle=0){
 let img=I[name],h=w*img.height/img.width
 group(x,y,1,()=>{
  for(let i=0;i<w;i+=3){
   let z=i/w,v=z*8-t*5,dy=h*.088*sin(v)
   C.drawImage(img,z*img.width,0,3/w*img.width,img.height,i-w/2,-h/2+dy,3.5,h)
   rect(i-w/2,-h/2+dy,3.4,h,`rgba(0,7,24,${.16+.16*cos(v)})`)
  }
 },angle)
}
function pin(x,y,c,name,w=104){
 for(let i=0;i<3;i++){let u=(t*1.05+i/3)%1;fade(1-u,()=>dot(x,y,12+65*u,c,12+65*u,3))}
 dot(x,y,13,K);dot(x,y,8,c);rect(x-2,y-118,5,117,K);rect(x-2,y-118,2,117,W)
 flag(name,x+w/2,y-91,w)
}
function flash(x,y,a,size=1){
 let u=q(a,.8);if(!u||u>=1)return
 group(x,y,size,()=>{
  fade(1-u,()=>{
   glow(0,0,225,R);dot(0,0,175*e(a,.8),'#ffecb2',175*e(a,.8),5*(1-u))
   for(let i=1;i<38;i++){
    let r=(40+rnd(i)*215)*e(a,.9),X=cos(i*9)*r,Y=sin(i*9)*r+100*u*u
    path([X*.77,Y*.77,X,Y],i%3?G:W,2+i%4)
   }
   for(let i=0;i<13;i++)dot(cos(i*3)*u*100,sin(i*3)*u*77-u*70,13+u*48,i%2?'#352e32bc':'#f15326ae')
   glow(0,-12,111,'#fffdb7')
  })
 })
}
function captions(){
 D.clearRect(0,0,720,1280)
 let row=cues.find(([a,b])=>t>=a&&t<b);if(!row)return
 let [a,b,s,times]=row,words=s.split(' '),n=41
 D.font=`700 ${n}px Plex`;let w=D.measureText(s).width+words.length*10
 let scale=min(1,526/w),active=times.slice(0,words.length).findLastIndex(v=>v<=t)
 D.save();D.translate(354,1018+9*(1-e(a,.15)));D.scale(scale,scale)
 D.fillStyle='#030917ed';D.beginPath();D.roundRect(-w/2-14,-37,w+28,74,9);D.fill()
 let x=-w/2
 words.forEach((word,i)=>{
  let size=D.measureText(word).width,h=i===active
  D.save();D.translate(x+size/2,0);let k=h?1.05+.055*(1-e(times[i],.14)):1
  D.scale(k,k);D.textBaseline='middle';D.textAlign='center';D.fillStyle=h?G:W;D.fillText(word,0,-1);D.restore()
  x+=size+10+D.measureText(' ').width
 });D.restore()
}
