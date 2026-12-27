// Captura alternativa para esta composição HyperFrames de dois canvases.
// Uso: HYPERFRAMES_BROWSER_PATH=... node captura.mjs <pasta temporária> [quadro inicial]
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const dir=fileURLToPath(new URL('.',import.meta.url))
const dst=path.resolve(process.argv[2])
const first=Number(process.argv[3]??0)
fs.mkdirSync(dst,{recursive:true})
const srv=http.createServer((req,res)=>{
 const name=req.url.slice(1)
 if(!/^(assets\/)?[\w-]+\.(?:png|wav|js|woff2|html)$/.test(name)||!fs.existsSync(dir+name))return res.writeHead(404).end()
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.woff2':'font/woff2','.wav':'audio/wav'}
 res.setHeader('Content-Type',types[path.extname(name)])
 fs.createReadStream(dir+name).pipe(res)
}).listen(0,'127.0.0.1')
const b=await puppeteer.launch({executablePath:process.env.HYPERFRAMES_BROWSER_PATH,args:['--disable-dev-shm-usage','--disable-gpu','--disable-accelerated-2d-canvas']})
try{
 const page=await b.newPage()
 await page.setViewport({width:720,height:1280})
 await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`)
 const count=await page.evaluate(async()=>{
  await document.fonts.load('850 43px Man')
  await document.fonts.ready
  await Promise.all([...document.images].map(i=>i.decode()))
  window.outCanvas=document.createElement('canvas')
  outCanvas.width=720;outCanvas.height=1280
  return Math.round(window.__timelines.filme.duration()*30)
 })
 for(let i=first;i<count;i++){
  const jpg=await page.evaluate(i=>{
   window.__timelines.filme.seek(i/30)
   const ctx=outCanvas.getContext('2d')
   ctx.drawImage(document.querySelector('#palco'),0,0)
   ctx.drawImage(document.querySelector('#sub'),0,0)
   return outCanvas.toDataURL('image/jpeg',1).split(',')[1]
  },i)
  fs.writeFileSync(path.join(dst,`frame_${String(i).padStart(6,'0')}.jpg`),Buffer.from(jpg,'base64'),{flag:'wx'})
 }
}finally{await b.close();srv.close()}
