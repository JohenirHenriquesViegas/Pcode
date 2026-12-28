import {readFileSync as read,writeFileSync as write,copyFileSync as copy} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const take=name=>{
 const a=JSON.parse(read(name+'.json'))
 a.audio=name+'.wav'
 write(name+'.json',JSON.stringify(a,null,2)+'\n')
 return a.words
}
const w=take('voz'), tail=take('desfecho')
const phrases=read('roteiro.md','utf8').split('## Narração')[1].trim().split(/\n\n+/)
// Boundaries of words split or merged by Whisper, checked against the recording.
const joins={7:2,37:2,72:2,81:2,88:2,93:2,103:2,106:2,112:2,133:2,173:2,212:2,227:2,232:2,267:2,281:2,285:2,289:2,322:2,335:3,343:2,351:3}
joins[306]=2
w[196].end=73.54
take('narracao')
let k=0,j=0
const groups=[]
tail[4].start=3.59;tail[8].start=6.37;tail[13].start=11.04
for(const [n,p] of phrases.entries()){
 let list=p.split(/\s+/).map(word=>{
  if(k>=369){
   const a=tail[j++]
   if(word==='nem'){j--; return {word,start:146.15,end:146.52}}
   return {word,start:word==='um'?146.52:139.6+a.start,end:139.6+a.end}
  }
  if(k===197&&word==='o')return {word,start:73.54,end:73.62}
  let start=w[k].start
  if(k===103)start=37.25
  if(k===232)start=87.12
  k+=joins[k]||1
  return {word,start,end:w[k-1].end}
 })
 console.log(n,list[0].start,p.slice(0,20))
 while(list.length){
  let len=list.length===4?2:3
  if(list.length>=5&&list.slice(0,3).map(x=>x.word).join(' ').length>21)len=2
  for(let i=1;i<Math.min(list.length,len);i++)if(list[i].start-list[i-1].end>.49)len=i
  const g=list.splice(0,len)
  groups.push(g)
 }
}
if(k!==369||j!==20)throw Error('alignment')
write('cues.json',JSON.stringify(groups,null,1))
copy('../../../node_modules/gsap/dist/gsap.min.js','gsap.min.js')
copy('../../branding/encerramento/assets/fonts/space-grotesk.woff2','space.woff2')
copy('../../branding/encerramento/assets/fonts/SpaceGrotesk-OFL.txt','OFL.txt')
write('data.js',`const svg=${JSON.stringify(read('../../personagens/miolonario/miolonario-rig.svg','utf8'))},captions=${JSON.stringify(groups)};`)
const test=process.argv.includes('--test'), d=test?5:153.2
write('index.html',`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Miolonário • Missão Impossível — Antimatéria</title>
<style>@font-face{font-family:Space;src:url(space.woff2);font-weight:300 700}body{margin:0;background:#173d48;font:700 30px Space}main{width:720px;height:1280px;position:relative;overflow:hidden}canvas{position:absolute;inset:0}</style>
<link rel="preload" href="space.woff2" as="font" type="font/woff2" crossorigin>
<script src="gsap.min.js"></script></head><body>
<main id="banana" data-composition-id="banana" data-start="0" data-duration="${d}" data-width="720" data-height="1280" data-fps="30">
<canvas id="scene" width="720" height="1280" class="clip" data-layout-allow-overflow data-start="0" data-duration="${d}" data-track-index="0" data-track-kind="graphics"></canvas>
<canvas id="words" width="720" height="1280" class="clip" data-start="0" data-duration="${d}" data-track-index="1" data-track-kind="captions"></canvas>
<audio id="voz" src="narracao.wav" data-start="0" data-duration="${d}" data-track-index="2" data-volume=".85"></audio>
${test?'':`<audio id="foley" src="som.wav" data-start="0" data-duration="${d}" data-track-index="3" data-volume="1"></audio>`}
</main><script src="data.js"></script><script src="art.js"></script><script src="film.js"></script></body></html>`)
