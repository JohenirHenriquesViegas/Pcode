// Rasteriza as fichas do CSS Grid em um atlas local. Sem downloads no player.
import browser from 'puppeteer-core'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const b=await browser.launch({executablePath:process.env.HYPERFRAMES_BROWSER_PATH,args:['--disable-dev-shm-usage','--no-sandbox','--disable-gpu']})
try{
 const p=await b.newPage()
 await p.setViewport({width:2244,height:3164,deviceScaleFactor:1})
 const style=fs.readFileSync('filme.in','utf8').split('<style>')[1].split('</style>')[0]
 await p.goto(new URL('filme.in',import.meta.url).href).catch(()=>{})
 await p.setContent(`<meta charset="utf-8"><base href="${new URL('.',import.meta.url)}"><style>${style}body{background:transparent}#wall{transform:none}</style><div id="wall">${fs.readFileSync('grid.inc')}</div>`)
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})
 const report=await p.evaluate(()=>[...document.querySelectorAll("article")].filter(x=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1).map(x=>x.querySelector('b').textContent))
 console.log('Fichas com excesso:',report)
 await p.screenshot({path:'assets/grade.png',omitBackground:true})
}finally{await b.close()}
