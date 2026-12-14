// Gera os arquivos do cursor. Uso: node render.mjs <pasta com vidro.html, sdf.bin e contorno.json servida em URL> <url> <saída>
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [url,out]=process.argv.slice(2);const port=9300+Math.floor(Math.random()*500);const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cur-'));
const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const c=spawn(exe,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
const sl=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<60&&!t;i++){try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}await sl(250)}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const p=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){p.get(m.id)?.(m.result??m.error);p.delete(m.id)}else if(m.method==='Runtime.exceptionThrown')console.log(m.params.exceptionDetails.exception?.description)};
const send=(method,params={})=>new Promise(r=>{p.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url});await sl(3000);
for(const [name,o] of Object.entries({atlas:{frame:384,grid:7,tilt:16},lente:{frame:256,grid:1,tilt:0,mode:1,span:.5}})){
 const r=await send('Runtime.evaluate',{expression:`render(${JSON.stringify(o)})`,returnByValue:true});if(!r.result?.value){console.log(name,JSON.stringify(r).slice(0,600));continue}
 fs.writeFileSync(path.join(out,name+'.rgba'),Buffer.from(r.result.value,'base64'));console.log(name,o.frame*o.grid)}
await send('Browser.close');c.kill();process.exit(0);
