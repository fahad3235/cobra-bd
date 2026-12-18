import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9900+width%90;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Cobra BD")`));
  check(`${width} 7 tabs`,await ev(`document.querySelectorAll("#tabs button").length===7`));
  check(`${width} 6 fact cards`,await ev(`document.querySelectorAll("#main .card").length===6`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} 3 species`,await ev(`document.querySelectorAll("#list .card").length===3`));
  await ev(`document.getElementById("q").value="naja";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search naja=2`,await ev(`document.querySelectorAll("#list .card").length===2`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("hood").value="monocle";document.getElementById("len").value="1.4";document.getElementById("go").click()`);
  check(`${width} identify monocled first`,await ev(`document.getElementById("out").textContent.indexOf("Monocled")<document.getElementById("out").textContent.indexOf("Spectacled")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click()`);
  check(`${width} first aid 999`,await ev(`document.body.textContent.includes("999")&&document.body.textContent.includes("tourniquet")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click();document.getElementById("add").click()`);
  check(`${width} empty sighting rejected`,await ev(`document.getElementById("msg").textContent.length>0`));
  await ev(`document.getElementById("dt").value="2026-12-01";document.getElementById("pl").value="Sylhet";document.getElementById("add").click()`);
  check(`${width} sighting added+persisted`,await ev(`document.body.textContent.includes("Sylhet")&&JSON.parse(localStorage.getItem("cobra-sightings")).length===1`));
  await ev(`document.querySelectorAll("#tabs button")[6].click()`);
  check(`${width} quiz 32 options`,await ev(`document.querySelectorAll("input[type=radio]").length===32`));
  await ev(`document.getElementById("lang").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("গোখরা")`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
