import {createRequire} from 'node:module';import fs from 'node:fs';
const pp=createRequire(import.meta.url)(process.env.PUPPETEER_CORE);
const chrome=await pp.launch({executablePath:process.env.HF_CHROME,headless:'shell',args:['--disable-dev-shm-usage','--no-sandbox','--disable-gpu','--allow-file-access-from-files']});
try{
 const page=await chrome.newPage();page.on('pageerror',console.error);
 await page.goto(new URL('index.html',import.meta.url).href);
 await page.evaluate(()=>window.__hf.buildReady.arte);
 const report=await page.evaluate(()=>{
  const rawSlip=slip;slip=(...args)=>{if(args[5]){track(args[5]);cards.add(args[5])}return rawSlip(...args)};const seen=new Map(),cards=new Set(),violations=new Set(),raw=actor,rawCard=card;
  function track(id){if(!cast[id].scenes.includes(s))violations.add(id+' '+s);if(!seen.has(id))seen.set(id,new Set());seen.get(id).add(s)}
  actor=(id,...args)=>{track(id);raw(id,...args)};card=(id,...args)=>{track(id);cards.add(id);rawCard(id,...args)};
  for(let a of film.cuts)for(let dt of [.1,a.d*.55,a.d-.03])draw(a.t+dt);
  for(let tm of [249,289,366,368,482])draw(tm);let marks=[0,32,50,72,104,142,155,183,234,280,303,326,368,412,425,474,482,496,555,586];
  const frame=x=>{draw(x);return C.canvas.toDataURL('image/jpeg',.82)};
  const samples=marks.map(frame);for(let j=marks.length-1;j>=0;j--)if(samples[j]!==frame(marks[j]))throw Error('seek: '+marks[j]);
  box(0,0,1280,720,'#eda');Object.keys(cast).forEach((id,j)=>{let x=64+j%10*128,y=226+Math.floor(j/10)*236;if(id==='cacau')rawSlip('CACAU',x,y-110,.44,0,id);else raw(id,x,y-21,.58,1,j%2?'point':'wave');txt(cast[id].displayName,x,y,17,K,118,'Punch')});
  return {missing:Object.keys(cast).filter(id=>!seen.has(id)),absentCards:Object.keys(cast).filter(id=>!cards.has(id)),violations:[...violations],sheet:C.canvas.toDataURL().split(',')[1]}
 });
 fs.writeFileSync('/tmp/opencode/elenco.png',Buffer.from(report.sheet,'base64'));delete report.sheet;console.log(report);
}finally{await chrome.close()}
