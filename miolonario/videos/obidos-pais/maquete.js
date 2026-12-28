// Parallel projection: local x along the quay, y towards the channel, z up.
function yard(stage){
 let port=stage==='porto',fort=stage==='forte',city=stage==='sede',past=stage==='passado',trees=stage==='mata',gov=stage==='estado'
 let construction=port&&t<91.06,build=construction?e(82.18,1.35):port?1:0
 let turn=.33+.13*sin(t*.69),elev=port?.51+.26*(1-m(80,3))+.075*cos(t):.54+.07*sin(t)
 let z=fort?1.65:trees?1.6:city?1.2:construction?1.02+.28*m(81,2.5)-.38*m(87.6,3):1+.13*cos(t*.86)
 let U=cos(turn),V=sin(turn),H=Math.sqrt(1-elev*elev)
 let P=(x,y,h=0)=>[360+z*(x*U-y*V),674+z*((x*V+y*U)*elev-h*H)]
 let face=(ps,c)=>line(ps.map(a=>P(...a)),c,0,true)
 let edge=(a,b,c,w=2)=>line([P(...a),P(...b)],c,w*z)
 function block(x,y,h,w,d,l,c,side='#0005'){
  if(l<=0)return
  let i=x-w/2,j=x+w/2,a=y-d/2,b=y+d/2,u=h+l
  let front=[[i,b,h],[j,b,h],[j,b,u],[i,b,u]],right=[[j,a,h],[j,b,h],[j,b,u],[j,a,u]]
  face(right,c);face(right,side);face(front,c);face(front,'#10202826')
  face([[i,a,u],[j,a,u],[j,b,u],[i,b,u]],c);edge([i,b,u],[j,b,u],'#fff6cc77',1)
 }
 function shadow(x,y,w,d){dot(...P(x+10,y+5,1),w*z,'#081c2863',d*z*elev)}
 function tree(x,y,i){
  let h=29+38*rnd(i),r=h*.45,sw=2*sin(t*2+i)
  shadow(x,y,r*1.4,r);edge([x,y,0],[x+sw,y,h],'#674331',5)
  let [a,b]=P(x+sw,y,h)
  for(let j=0;j<9;j++){
   let u=a+cos(j*5)*r*z*.67,v=b+sin(j*5)*r*z*.46-j*z*1.7
   dot(u,v,r*z*.64,['#0d4735','#175b3b','#22764c','#488648','#83ad4f'][Math.floor(j/2)])
   dot(u-r*z*.19,v-r*z*.4,r*z*.27,'#eaff9a43',r*z*.13)
  }
 }
 function house(x,y,w,d,h,c,roof){
  shadow(x,y,w*.75,d*.86);block(x,y,0,w,d,h,c)
  for(let i=0;i<Math.floor(w/18);i++){
   let a=x-w/2+i*18+10
   block(a,y+d/2,5,9,2,h*.59,'#16383d');edge([a,y+d/2+2,6],[a,y+d/2+2,h*.7],W,1)
   block(a,y+d/2,h*.65,12,4,3,W)
  }
  let l=x-w/2-4,r=x+w/2+4,b=y+d/2+3
  face([[r,y-d/2,h],[r,y,h+17],[r,b,h]],c)
  face([[l,y,h+17],[r,y,h+17],[r,b,h],[l,b,h]],roof)
  for(let i=l;i<r;i+=6)edge([i,y,h+17],[i,b,h],'#401e1b44',1)
  edge([l,y,h+17],[r,y,h+17],W,2)
 }
 function cargo(x,y,h,c,w=60){
  block(x,y,h,w,26,25,c)
  for(let i=-w/2+4;i<w/2;i+=5)edge([x+i,y+13,h+3],[x+i,y+13,h+22],'#19233266',1.7)
  block(x+w*.26,y+13,h+16,11,1,5,W)
 }
 let colors=['#ef7240','#42b6b2','#f9b837','#d45237','#538bb2']
 function crane(x,y,at,active){
  let r=construction?e(at,.72):1;if(!r)return
  let h=28+166*r,rail=200*(construction?e(at+.31,1):1)
  block(x,y,18,57,54,16,'#495661')
  for(let i of [-1,1])for(let j of [-1,1])edge([x+22*i,y+19*j,30],[x+9*i,y+9*j,h],A,6)
  for(let i=34;i<h-18;i+=19){let w=23-(i-30)*.08;edge([x-w,y+w,i],[x+w-2,y+w-2,i+19],'#e59528',3);edge([x+w,y+w,i],[x-w+2,y+w-2,i+19],A,3)}
  block(x,y,h,32,rail+60,10,A);block(x,y-rail/2-30,h-16,39,42,28,'#364c56')
  block(x+12,y+14,h-23,23,24,21,A);block(x+13,y+24,h-18,21,5,11,B)
  edge([x,y,h+7],[x,y,h+52],A,6)
  for(let k of [-1,1])edge([x,y,h+52],[x,y+k*rail*.49,h+10],B,2)
  dot(...P(x,y,h+54),4,t%1<.5?R:W)
  if(!active||r<.97)return
  let cycle=construction?t:84+((t-117.6)%6+6)%6,sm=(a,d)=>.5-.5*cos(pi*sat((cycle-a)/d))
  let v=y-47+153*sm(85.9,1.62),lift=28+87*sm(84.59,1.27)-60*sm(87.53,1)
  block(x,v,h-8,36,18,10,B)
  let hook=lift+26+64*sm(88.57,1.1)
  for(let i of [-1,1])edge([x+i*13,v,h],[x+i*13,v,hook],B,2.3)
  cargo(x,v,lift,R);block(x,v,hook,48,11,5,A)
 }
 function ship(x,y){
  shadow(x,y,186,74)
  for(let i=0;i<20;i++){
   let u=(i/20+t*.45)%1
   edge([x-120-u*180,y+43+u*29,1],[x-160-u*180,y+45+u*33,1],'#d0fff485',2)
  }
  for(let j=0;j<2;j++){
   let u=8+j*21
   block(x-12,y,u-8,289,85,j?29:21,j?'#1d3544':'#bf452e')
   face([[x+131,y-43,u+20],[x+184,y,u+22],[x+131,y+43,u+20]],'#344f53')
   face([[x+131,y+43,u-7],[x+182,y,u-2],[x+184,y,u+22],[x+131,y+43,u+20]],j?'#162939':'#bf452e')
  }
  block(x-113,y,50,57,61,41,W);block(x-113,y,91,70,71,13,W);block(x-113,y+36,92,66,2,9,B)
  for(let i=0;i<7;i++)block(x-141+i*9,y+37,92,1,1,10,W)
  block(x-132,y,104,14,17,22,R);block(x-132,y,126,14,17,6,B)
  edge([x-96,y,104],[x-96,y,148],W,2)
  flag('br',P(x-96,y,143)[0]+13,P(x-96,y,143)[1],27*z)
  for(let j=-1;j<=1;j++)for(let i=0;i<3;i++)if(!(i==1&&j==0)){
   cargo(x-43+i*64,y+j*27,50,colors[i+j+1]);if(i===0) cargo(x-43,y+j*27,75,colors[3+j])
  }
  for(let i=0;i<9;i++)dot(...P(x-131-i*9,y,134+i*6+sin(t*4+i)*3),z*(3+i),'#edf6ea30')
 }
 box(0,0,720,1280,grad(0,0,240,1200,'#145468','#168898','#083948'))
 for(let i=0;i<460;i++){let x=(rnd(i)*1500+t*25)%1500-750,y=rnd(i+11)*1250;edge([x,y,0],[x+6+rnd(i+6)*42,y,0],i%4?'#a5ffe62f':'#e1ffd372',1+rnd(i)*2)}
 block(0,-650,-29,2300,1300,29,fort?'#b49462':'#547c45')
 if(!past&&!trees)block(0,-39,0,1620,56,2,'#bda785')
 for(let j=0;j<7;j++)for(let i=-9;i<=8;i++){
  let a=i*75+rnd(i+j)*26,b=-650+j*76
  if(past||trees||j<3||rnd(i+j)>.52)tree(a,b,i+35*j)
  else house(a,b,59,44,34+rnd(i)*32,[W,'#f5b951','#9dcbc4'][Math.abs(i)%3],i%2?'#a14932':'#ce6741')
 }
 if(fort){
  house(0,-121,215,61,61,'#e8ac48','#a24c2a')
  house(0,-121,70,61,102,'#eba948','#ad452a')
  for(let i of [-1,1])block(i*109,-73,0,19,109,42,'#f4bd54')
  block(0,-16,0,232,18,30,'#ede0b8');block(0,-16,30,234,20,5,'#b14a30')
  for(let i=-4;i<=4;i++)block(i*25,-16,35,14,18,8,'#fff1c8')
 }else if(gov){
  for(let i=-1;i<=1;i++){let h=92*e(71.35+(i+1)*1.06,.58);if(h>1){
   house(i*174,-81,130,85,h,W,'#49737a');for(let j=-2;j<=2;j++)block(i*174+j*24,-31,0,9,12,h,W)
   flag(i?'images':'br',P(i*174,-80,h+70)[0]+24,P(i*174,-80,h+70)[1],54,64)
  }}
 }else if(!trees&&!past){
  for(let i=-4;i<=4;i++)house(i*108,-111,100,72,43+17*rnd(i),[W,'#e9a74b','#f39872','#8fd5cb'][i+4&3],'#b34d2d')
  if(port){
   let v=construction?e(84.45,1.06):1
   if(v>.05){
    for(let j=0;j<3;j++){
     house(-132+j*77,-116,76,81,v*90,'#a2c4be','#47798b')
     block(-132+j*77,-72,0,44,3,36*v,'#30434c')
     for(let k=1;k<5;k++)block(-132+j*77,-70,k*7*v,42,2,1,'#728e93')
    }
   }
   let vx=(t*98)%880-440
   shadow(vx,-34,55,18);block(vx,-34,4,72,24,7,B);block(vx+25,-34,11,22,24,23,A)
   block(vx+25,-21,22,15,2,9,B);cargo(vx-13,-34,11,'#eb7548',46)
   for(let j of [-1,1]){dot(...P(vx+j*24,-20,8),8*z,B);dot(...P(vx+j*24,-20,8),4*z,W)}
  }
  block(-245,55,0,150,125,14,'#976947')
  for(let i=0;i<15;i++)edge([-320+i*10,0,15],[-320+i*10,117,15],'#e0b87b',1)
  if(port){
   for(let i=0;i<15;i++){
    let v=construction?e(81.64+i*.058,.35):1
    for(let j of [34,102])block(-144+i*34,j,0,14,14,23*v,'#485960')
   }
   if(build){
    block(82,58,13,490*build,121,15,'#a5a397')
    for(let i=0;i<29*build;i++)block(82-245*build+i*17,116,26,15,6,4,i%2?B:A)
    for(let i=0;i<6;i++)if(!construction||t>82.84+i*.14)cargo(-115+i*66,18,28+(construction?110*(1-e(82.84+i*.14,.34)):0),colors[i%5])
    crane(218,89,82.76,false)
   }
   let sx=construction?mix(-653,2,m(83.4,3.65)):2
   ship(sx,199+sin(t)*1.7);crane(23,93,83.14,true)
  }
 }
 if(past||trees||city||fort){
  for(let j=0;j<3;j++){
   let x=(t*(j+1)*24+j*216)%960-480,y=92+j*82
   shadow(x,y,62,16);face([[x-68,y,3],[x-28,y-11,3],[x+33,y-10,3],[x+68,y,4],[x+20,y+11,3],[x-38,y+10,3]],'#763b1e')
   edge([x-48,y,6],[x+46,y,6],'#dba866',4)
   if(city){block(x,y,6,70,24,21,W);block(x,y,26,76,30,5,'#299ac2')}
  }
 }
 if(trees||past)for(let i=0;i<16;i++){tree(i*65-480,383+45*rnd(i),i);tree(i*65-480,-37-rnd(i)*48,i+5)}
 shade()
}
