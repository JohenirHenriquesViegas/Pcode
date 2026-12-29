// Miniaturas em unidades locais. Nariz para a direita; pivôs no centro.
function jet(x,y,s,c,r){
 group(x,y,s,()=>{
  let metal=grad(0,-83,0,83,'#e2f3ff','#7895ad','#d5e0db','#48576a','#9bbace')
  for(let j of [-1,1]){C.save();C.scale(1,j)
   let l=100+12*sin(t*51)
   path([-87,3,-87,18,-87-l,11],grad(-90,0,-90-l,0,W,c+'00'))
   path([-77,16,-104,55,-74,53,-22,24,22,18,31,9],metal)
   path([64,7,-49,94,-74,93,-47,21,-13,13],metal)
   path([-49,94,-74,93,-70,81,-34,81],c)
   path([19,37,-50,38,-43,23], '#263d5182')
   for(let k=0;k<3;k++)path([-62+k*7,73-k*16,-23+k*19,73-k*16],'#1a3347',2)
   rect(-96,2,110,17,'#233449');rect(-91,2,100,14,metal)
   path([-80,9,-108,44,-88,44,-39,10], '#47637d')
   path([-99,32,-108,44,-88,44,-71,32],c)
   path([-85,0,-68,11,32,21,84,9,136,0],metal)
   path([9,20,44,13,22,8,-26,14],'#142d43')
   C.restore()
  }
  path([-69,-2,76,-4,135,0,50,7,-56,4],'#eaf4f5')
  dot(48,0,34,'#081827',9);dot(52,-2,24,'#497894',6);dot(62,-4,12,'#e8fdff',2)
  path([100,-6,137,0,100,6],'#243648')
 },r)
}
function ship(x,y,s,carrier=false,national=true){
 group(x,y,s,()=>{
  for(let i=0;i<24;i++)rect((rnd(i)*820-t*116%820+820)%820-410,34+i*4,10+rnd(32+i)*132,2,'#b9f7ff7c')
  path([-247,-20,258,-20,203,53,-217,53],grad(0,-20,0,53,'#708697','#122338','#203447'))
  path([-224,36,217,36,202,54,-216,54],carrier?B:R)
  path([-245,-20,-207,-54,238,-54,258,-20],'#becbd3')
  for(let i=0;i<16;i++)dot(-199+i*26,0,4,K)
  rect(-186,-128,65,90,'#abbecd');rect(-197,-121,89,28,W)
  for(let i=0;i<7;i++)rect(-192+i*12,-116,8,13,K)
  rect(-174,-172,5,46,steel);rect(-190,-150,50,4,W)
  if(carrier){
   rect(-235,-39,469,6,G)
   for(let i=0;i<4;i++)jet(-56+i*75,-67,.25,B,-.19)
  }else{
   for(let i=0;i<5;i++)for(let j=0;j<2+i%2;j++){
    let X=-115+i*68,Y=-79-j*38
    rect(X,Y,66,37,[R,'#2f95af',G,'#d7e3d0'][i+j&3])
    for(let k=1;k<9;k++)rect(X+k*7,Y+4,3,30,'#05182d44')
    rect(X,Y,66,3,'#fff9')
   }
   if(national)flag('br',-131,-161,73)
  }
  for(let i=0;i<26;i++)dot((i*29-t*140%490+490)%490-250,51+sin(5*t+i)*5,8+rnd(i)*22,'#e7fbffa2',4)
 },sin(t*3)*.022)
}
// Orthographic solid model: rotate in azimuth and project the top and visible sides.
function tank(x,y,s,angle,c){
 group(x,y,s,()=>{
  dot(6,17,154,'#0007',60)
  function prism(X,Z,H,w,d,h,color){
   let p=(x,z,y)=>[x*cos(angle)-z*sin(angle),.46*(x*sin(angle)+z*cos(angle))-y]
   let b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p(X+i*w/2,Z+j*d/2,H))
   let top=b.map(([x,y])=>[x,y-h])
   b.forEach((v,i)=>{let j=(i+1)%4;if(v[0]>b[j][0]){
    let face=[...v,...b[j],...top[j],...top[i]];path(face,color);path(face,i%2?'#08162e90':'#14293c50')
   }})
   path(top.flat(),color);path([...top.flat(),...top[0]],'#e0f2ff77',1.2)
  }
  for(let j of [-1,1]){
   prism(0,j*51,0,221,32,40,'#25394a')
   for(let i=0;i<14;i++)prism(i*16-104,j*52,4,9,34,37,'#485567')
  }
  prism(0,0,35,209,113,27,'#637888')
  for(let i=0;i<6;i++)prism(-87+i*34,53,36,31,15,32,'#849797')
  for(let i=0;i<6;i++)prism(-97+i*6,0,62,3,68,3,K)
  prism(-2,0,62,112,83,32,'#8c9d9e');prism(-18,0,94,58,58,10,'#b4bcaf')
  prism(-21,0,104,31,28,7,'#46535a');prism(14,0,94,14,82,2,c)
  prism(108,0,73,151,12,14,'#a4b6b5');prism(180,0,70,22,18,20,'#3a4c59')
 },0)
}
function barrel(x,y,s){
 group(x,y,s,()=>{
  let metal=grad(-90,0,90,0,K,'#405572','#253550','#122036',K)
  rect(-87,-101,174,200,metal);dot(0,99,87,metal,19)
  for(let i of [-101,-46,44,100]){dot(0,i,90,metal,19);dot(0,i,89,'#a7c9db',18,3)}
  dot(0,-101,84,'#5a6c7f',15);dot(-45,-99,12,K,5)
  path([0,-27,-25,12,-21,29,-9,39,9,39,21,29,25,12],G);dot(-11,21,5,W,8)
 },-.12+.06*sin(3*t))
}
function person(x,y,s,c,phase=0,suit=false){
 group(x,y,s,()=>{
  let arm=sin(7*t+phase),skin='#cb885c'
  C.lineCap='round'
  dot(0,7,46,'#06111b66',11)
  for(let j of [-1,1]){
   let X=16*j+j*arm*7
   path([12*j,-58,X,-11],'#425571',22);rect(X-10,-14,28,17,K,6)
  }
  group(0,-75+2*arm,1,()=>{
   rect(-32,-55,64,82,suit?'#162945':'#455a65',14)
   path([-21,-52,20,-52,0,-8],suit?W:'#2b3d47')
   path([-6,-52,6,-52,4,-43,9,-21,0,-11,-8,-21,-4,-43],c)
   if(!suit){rect(-29,-33,58,38,'#263947',5);for(let j=-1;j<=1;j++)rect(j*18-7,-23,15,25,'#778985',3)}
   for(let j of [-1,1]){
    let elbow=[39*j,-16+j*arm*6],hand=suit&&j>0?[70,-37-14*sin(t*5)]:[34*j+arm*14,13-8*j*arm]
    path([27*j,-41,...elbow,...hand],suit?'#233a5a':'#506877',19)
    dot(...hand,10,suit?skin:K)
   }
   group(0,-76,1,()=>{
    rect(-10,16,20,19,skin,4);dot(0,-1,28,skin,33);dot(25,3,6,skin,9)
    path([-27,-4,-31,-23,-16,-35,15,-36,28,-22,24,-10,9,-17,-18,-12,-23,1],K)
    for(let j of [-1,1]){dot(3+j*11,-2,3,K,abs(sin(t*2+phase))<.08?.4:4);path([3+j*6,-9,3+j*16,-12],K,3)}
    path([1,2,6,7,1,8],'#95502e',2);path([-5,16,3,14,12,16],K,2)
    if(!suit){dot(0,-19,35,'#465568',27);rect(-37,-18,74,10,c,5);rect(-26,-9,52,17,K,6);rect(-18,-7,25,5,'#90bee1',2)}
   },arm*.05)
  })
 })
}
function tractor(x,y,s){
 group(x,y,s,()=>{
  rect(-103,-122,271,85,'#219564',12);rect(-104,-127,265,17,'#7ddd77')
  rect(127,-113,35,61,K);rect(128,-108,31,14,G)
  rect(-130,-242,152,125,K,9);rect(-119,-229,76,97,'#70b8da')
  rect(-34,-229,45,96,'#a9d9ec');rect(-144,-248,178,17,V,5);rect(98,-194,11,73,K)
  rect(-122,-107,244,9,G)
  for(let [X,r] of [[-85,96],[117,58]])group(X,-r,1,()=>{
   dot(0,0,r,K);for(let i=0;i<18;i++)group(0,0,1,()=>rect(-10,-r-3,21,17,'#283648'),i*PI/9)
   dot(0,0,r*.57,G);dot(0,0,r*.33,'#b38217');dot(0,0,10,K)
  },t*98/r)
 })
}
