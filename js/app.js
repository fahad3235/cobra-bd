"use strict";
let lang=localStorage.getItem("cobra-lang")||"en",tab="guide";
const T={guide:["Guide","গাইড"],species:["Species","প্রজাতি"],identify:["Identify","শনাক্ত"],firstaid:["First Aid","প্রাথমিক চিকিৎসা"],myths:["Myths","ভুল ধারণা"],sightings:["Sightings","দেখার লগ"],quiz:["Quiz","কুইজ"]};
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const L=(en,bn)=>lang==="bn"?bn:en,N=v=>bnNum(v,lang);
function renderTabs(){$("tabs").innerHTML=Object.keys(T).map(k=>`<button data-t="${k}" class="${k===tab?"on":""}">${L(T[k][0],T[k][1])}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();});
 $("lang").textContent=lang==="bn"?"English":"বাংলা";
 $("tag").textContent=L("Bangladesh's three cobras — identify them, respect them, and know what to do after a bite","বাংলাদেশের তিন গোখরা — চিনুন, সম্মান করুন, কামড়ের পর করণীয় জানুন");}
function speciesCard(s){return`<div class="card"><h3>${esc(L(s.en,s.bn))} <span class="src"><i>${esc(s.sci)}</i></span></h3>
 <p>🐍 ${esc(L(s.lenEn,s.lenBn))}</p><p>🎯 ${esc(L(s.markEn,s.markBn))}</p><p>📍 ${esc(L(s.rangeEn,s.rangeBn))}</p><p>${esc(L(s.noteEn,s.noteBn))}</p></div>`;}
function render(){renderTabs();const m=$("main");
 if(tab==="guide"){m.innerHTML=`<div class="grid">${FACTS.map(f=>`<div class="card"><p>${esc(L(f.en,f.bn))}</p><p class="src">${esc(f.src)}</p></div>`).join("")}</div>`;}
 if(tab==="species"){m.innerHTML=`<input id="q" placeholder="${L("Search English / বাংলা / scientific name","ইংরেজি / বাংলা / বৈজ্ঞানিক নাম খুঁজুন")}"><div id="list"></div>`;
  const draw=()=>{const r=searchSpecies($("q").value);$("list").innerHTML=r.length?r.map(speciesCard).join(""):`<div class="card">${L("No species matches.","কোনো প্রজাতি মিলল না।")}</div>`;};
  $("q").oninput=draw;draw();}
 if(tab==="identify"){m.innerHTML=`<div class="card"><h3>${L("What did the hood look like?","ফণা দেখতে কেমন ছিল?")}</h3>
  <select id="hood"><option value="">${L("Not seen / unsure","দেখিনি / নিশ্চিত নই")}</option>
  <option value="spectacle">${L("U-shaped spectacle mark","U-আকৃতির চশমা চিহ্ন")}</option>
  <option value="monocle">${L("Single O-shaped ring","একটি O-আকৃতির বলয়")}</option>
  <option value="none">${L("No hood mark, very large snake","ফণার চিহ্ন নেই, খুব বড় সাপ")}</option></select>
  <label>${L("Estimated length (metres, optional)","আনুমানিক দৈর্ঘ্য (মিটার, ঐচ্ছিক)")}</label><input id="len" type="number" min="0" step="0.1">
  <button id="go">${L("Identify","শনাক্ত করুন")}</button><div id="out"></div>
  <p class="src">${L("Never approach a snake to check its hood. This is a learning aid, not a medical identification.","ফণা দেখতে কখনো সাপের কাছে যাবেন না। এটি শেখার সহায়ক, চিকিৎসাগত শনাক্তকরণ নয়।")}</p></div>`;
  $("go").onclick=()=>{const r=identify($("hood").value,parseFloat($("len").value)||0);
   $("out").innerHTML=r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);return`<p>${esc(L(s.en,s.bn))} — ${L("match score","মিলের স্কোর")} ${N(x.score)}</p>`;}).join("");};}
 if(tab==="firstaid"){m.innerHTML=`<div class="card alert"><h3>🚑 ${L("Bitten? Hospital first. Call 999.","কামড়েছে? আগে হাসপাতাল। ৯৯৯-এ কল করুন।")}</h3></div>`+
  FIRSTAID.map(f=>`<div class="card"><p>✅ ${esc(L(f.doEn,f.doBn))}</p><p>⛔ ${esc(L(f.dontEn,f.dontBn))}</p></div>`).join("")+
  `<p class="src">WHO snakebite guidance; DGHS Learner's Guide for Management of Snakebite (Bangladesh).</p>`;}
 if(tab==="myths"){m.innerHTML=MYTHS.map(x=>`<div class="card"><p>${esc(L(x.en,x.bn))}</p></div>`).join("");}
 if(tab==="sightings"){let list=[];try{list=JSON.parse(localStorage.getItem("cobra-sightings")||"[]");}catch(e){list=[];}
  const st=sightingStats(list);
  m.innerHTML=`<div class="card"><h3>${L("Log a sighting (stored only on this device)","দেখার ঘটনা লিখুন (শুধু এই ডিভাইসে থাকে)")}</h3>
  <select id="sp">${SPECIES.map(s=>`<option value="${s.id}">${esc(L(s.en,s.bn))}</option>`).join("")}</select>
  <input id="dt" type="date"><input id="pl" placeholder="${L("Place (district / area)","স্থান (জেলা / এলাকা)")}">
  <button id="add">${L("Add","যোগ করুন")}</button> <button id="exp">${L("Export JSON","JSON রপ্তানি")}</button> <button id="wipe">${L("Erase all","সব মুছুন")}</button>
  <p id="msg" class="err"></p><p>${L("Total","মোট")}: ${N(st.total)}</p></div>`+
  (list.length?list.map((s,i)=>`<div class="card"><p>${esc(L(SPECIES.find(x=>x.id===s.species).en,SPECIES.find(x=>x.id===s.species).bn))} — ${N(s.date)} — ${esc(s.place)} <button data-del="${i}">✕</button></p></div>`).join("")
   :`<div class="card">${L("No sightings yet.","এখনো কোনো ঘটনা নেই।")}</div>`);
  const save=()=>localStorage.setItem("cobra-sightings",JSON.stringify(list));
  $("add").onclick=()=>{const s={species:$("sp").value,date:$("dt").value,place:$("pl").value.trim()};
   const err=validSighting(s,new Date().toISOString().slice(0,10));
   if(err){$("msg").textContent=L("Invalid: ","অবৈধ: ")+err;return;}list.push(s);save();render();};
  $("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="cobra-sightings.json";a.click();};
  $("wipe").onclick=()=>{if(prompt(L("Type DELETE to erase all sightings","সব মুছতে DELETE লিখুন"))==="DELETE"){list=[];save();render();}};
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(+b.dataset.del,1);save();render();});}
 if(tab==="quiz"){const best=+(localStorage.getItem("cobra-quiz-best")||0);
  m.innerHTML=`<div class="card"><p>${L("Best score","সেরা স্কোর")}: ${N(best)}/${N(QUIZ.length)}</p></div>`+
  QUIZ.map((q,i)=>`<div class="card"><p><b>${N(i+1)}.</b> ${esc(L(q.qEn,q.qBn))}</p>${L(q.optsEn,q.optsBn).map((o,j)=>`<label style="display:block"><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${esc(o)}</label>`).join("")}</div>`).join("")+
  `<button id="submit">${L("Submit","জমা দিন")}</button><p id="score"></p>`;
  $("submit").onclick=()=>{const ans=QUIZ.map((q,i)=>{const r=document.querySelector(`input[name=q${i}]:checked`);return r?+r.value:-1;});
   const sc=scoreQuiz(ans);if(sc>best)localStorage.setItem("cobra-quiz-best",sc);
   $("score").textContent=`${L("You scored","আপনার স্কোর")} ${N(sc)}/${N(QUIZ.length)}`;};}}
$("lang").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("cobra-lang",lang);render();};
render();
