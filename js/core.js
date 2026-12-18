"use strict";
/* Cobra BD core: data + pure logic. No DOM, no network. */
const FACTS=[
 {en:"Bangladesh has three cobras: the spectacled cobra, the monocled cobra, and the king cobra.",bn:"বাংলাদেশে তিন প্রজাতির গোখরা আছে: খৈয়া গোখরা, গোখরা ও রাজ গোখরা (শঙ্খচূড়)।",src:"Banglapedia, 'Cobra'; National Snakebite Strategy (DGHS)"},
 {en:"About 89 snake species are confirmed in Bangladesh; 27 are venomous and 62 non-venomous — most snakes you meet cannot seriously harm you.",bn:"বাংলাদেশে প্রায় ৮৯ প্রজাতির সাপ নিশ্চিত; ২৭টি বিষধর, ৬২টি নির্বিষ — দেখা সাপের বেশিরভাগই গুরুতর ক্ষতি করতে পারে না।",src:"2025 systematic review via The Daily Star"},
 {en:"Estimates suggest around 700,000 snakebite incidents and more than 6,000 envenoming deaths a year in Bangladesh — treat these as estimates, not exact counts.",bn:"ধারণা করা হয় বাংলাদেশে বছরে প্রায় ৭,০০,০০০ সাপের কামড় ও ৬,০০০-এর বেশি মৃত্যু ঘটে — এগুলো অনুমান, সঠিক হিসাব নয়।",src:"Rahman et al., PLOS NTD 2010; 2023/2025 reviews"},
 {en:"Bites peak in the monsoon months, when floodwater pushes snakes toward homes and fields.",bn:"বর্ষার মাসগুলোতে কামড় সবচেয়ে বেশি হয়, যখন বন্যার পানি সাপকে বাড়ি ও মাঠের দিকে ঠেলে দেয়।",src:"PLOS NTD 2010 national survey (October peak in sample)"},
 {en:"All three cobras are listed in Schedule 1 of the Wildlife (Conservation and Security) Act 2012 — killing or trading them is an offence.",bn:"তিনটি গোখরাই বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন ২০১২-এর তফসিল-১ ভুক্ত — মারা বা বেচাকেনা অপরাধ।",src:"Wildlife (Conservation and Security) Act 2012, Schedule 1"},
 {en:"Antivenom is the only specific treatment, and it works only in a hospital. No herb, stone or healer can neutralise cobra venom.",bn:"অ্যান্টিভেনমই একমাত্র নির্দিষ্ট চিকিৎসা, আর তা শুধু হাসপাতালেই কাজ করে। কোনো ভেষজ, পাথর বা ওঝা গোখরার বিষ নষ্ট করতে পারে না।",src:"WHO snakebite guidance; DGHS Learner's Guide"}];
const SPECIES=[
 {id:"spectacled",en:"Spectacled Cobra",bn:"খৈয়া গোখরা",sci:"Naja naja",hood:"spectacle",
  lenEn:"Typically about 1.5 m; references give up to ~2.2 m",lenBn:"সাধারণত প্রায় ১.৫ মিটার; সূত্রে সর্বোচ্চ ~২.২ মিটার",
  markEn:"Black U-shaped 'spectacle' mark with a light border on the back of the hood",markBn:"ফণার পেছনে হালকা কিনারাসহ কালো U-আকৃতির 'চশমা' চিহ্ন",
  rangeEn:"Widespread; commoner in the north, north-west and west of the Padma; rare in Chattogram and Sylhet",rangeBn:"সারাদেশে; উত্তর, উত্তর-পশ্চিম ও পদ্মার পশ্চিমে বেশি; চট্টগ্রাম ও সিলেটে বিরল",
  noteEn:"Banglapedia calls it endangered in Bangladesh. Neurotoxic venom; hospital antivenom covers it.",noteBn:"বাংলাপিডিয়া একে বাংলাদেশে বিপন্ন বলেছে। স্নায়ুবিষ; হাসপাতালের অ্যান্টিভেনম এতে কাজ করে।"},
 {id:"monocled",en:"Monocled Cobra",bn:"গোখরা",sci:"Naja kaouthia",hood:"monocle",
  lenEn:"About 1.5 m; maximum reported ~2.3 m",lenBn:"প্রায় ১.৫ মিটার; সর্বোচ্চ প্রতিবেদিত ~২.৩ মিটার",
  markEn:"Single large black blotch or O-shaped ring, edged yellow/orange, on the back of the hood",markBn:"ফণার পেছনে হলুদ/কমলা কিনারাসহ একটি বড় কালো দাগ বা O-আকৃতির বলয়",
  rangeEn:"Widespread across Bangladesh, abundant in the Sundarbans; rare around Rajshahi",rangeBn:"সারাদেশে বিস্তৃত, সুন্দরবনে প্রচুর; রাজশাহীর আশেপাশে বিরল",
  noteEn:"Banglapedia calls it particularly vulnerable. The commonest cobra behind serious bites here.",noteBn:"বাংলাপিডিয়া একে বিশেষভাবে ঝুঁকিপূর্ণ বলেছে। এখানে গুরুতর কামড়ের সবচেয়ে সাধারণ গোখরা।"},
 {id:"king",en:"King Cobra",bn:"রাজ গোখরা / শঙ্খচূড়",sci:"Ophiophagus hannah",hood:"none",
  lenEn:"The world's longest venomous snake; can reach about 5.5 m",lenBn:"বিশ্বের দীর্ঘতম বিষধর সাপ; প্রায় ৫.৫ মিটার পর্যন্ত হতে পারে",
  markEn:"No spectacle or monocle mark; pale cross-bands on a dark olive body, big head shields",markBn:"চশমা বা বলয় চিহ্ন নেই; গাঢ় জলপাই শরীরে হালকা আড়াআড়ি দাগ, বড় মাথার ঢাল",
  rangeEn:"Forests of Chattogram, Sylhet and Cox's Bazar / Chattogram Hill Tracts",rangeBn:"চট্টগ্রাম, সিলেট ও কক্সবাজার / পার্বত্য চট্টগ্রামের বন",
  noteEn:"Eats other snakes (Ophiophagus = snake-eater). Shy; bites are rare but grave. Endangered in Bangladesh per Banglapedia.",noteBn:"অন্য সাপ খায় (Ophiophagus = সাপখেকো)। লাজুক; কামড় বিরল কিন্তু গুরুতর। বাংলাপিডিয়া অনুযায়ী বাংলাদেশে বিপন্ন।"}];
const FIRSTAID=[
 {doEn:"Move away from the snake; keep the person calm and still",doBn:"সাপ থেকে দূরে সরুন; আক্রান্তকে শান্ত ও স্থির রাখুন",dontEn:"Do not try to catch or kill the snake",dontBn:"সাপ ধরতে বা মারতে যাবেন না"},
 {doEn:"Immobilise the bitten limb with a splint or sling, like a broken bone",doBn:"কামড়ানো অঙ্গ ভাঙা হাড়ের মতো স্প্লিন্ট/ঝুলনি দিয়ে স্থির রাখুন",dontEn:"Never tie a tourniquet or tight ligature",dontBn:"কখনো টুর্নিকেট বা শক্ত বাঁধন দেবেন না"},
 {doEn:"Remove rings, bangles, tabij/taga and tight clothing near the bite",doBn:"কামড়ের কাছের আংটি, চুড়ি, তাবিজ/তাগা ও আঁটসাঁট কাপড় খুলুন",dontEn:"Do not cut, prick or suck the wound",dontBn:"ক্ষত কাটবেন, ফুটো করবেন বা চুষবেন না"},
 {doEn:"Wash gently with soap and water; cover with a clean cloth",doBn:"সাবান-পানিতে আলতো ধুয়ে পরিষ্কার কাপড়ে ঢাকুন",dontEn:"No herbs, stones, mud, chemicals or alcohol on the wound",dontBn:"ক্ষতে ভেষজ, পাথর, কাদা, রাসায়নিক বা অ্যালকোহল নয়"},
 {doEn:"Get to a hospital fast — motorbike or ambulance; call 999",doBn:"দ্রুত হাসপাতালে যান — মোটরবাইক বা অ্যাম্বুলেন্স; ৯৯৯-এ কল করুন",dontEn:"Do not go to a traditional healer (ojha) first — delay kills",dontBn:"আগে ওঝার কাছে যাবেন না — দেরিই মৃত্যুর কারণ"},
 {doEn:"Note the time of the bite and what the snake looked like (a photo from far away helps)",doBn:"কামড়ের সময় ও সাপের চেহারা মনে রাখুন (দূর থেকে ছবি সাহায্য করে)",dontEn:"Do not wait to see if symptoms appear",dontBn:"লক্ষণ দেখা দেয় কিনা অপেক্ষা করবেন না"}];
const MYTHS=[
 {en:"'A tight tourniquet stops the venom.' False — it cuts blood flow, worsens tissue damage and can cost the limb. WHO: never apply one.",bn:"'শক্ত বাঁধন বিষ আটকায়।' মিথ্যা — এটি রক্ত চলাচল বন্ধ করে, টিস্যুর ক্ষতি বাড়ায়, অঙ্গ হারাতে হতে পারে। WHO: কখনো নয়।"},
 {en:"'Sucking or cutting removes venom.' False — ineffective and adds infection and bleeding risk.",bn:"'চুষলে বা কাটলে বিষ বের হয়।' মিথ্যা — কাজ করে না, সংক্রমণ ও রক্তপাতের ঝুঁকি বাড়ায়।"},
 {en:"'The ojha's stone or mantra cures cobra bite.' False — only hospital antivenom neutralises venom; healer-first delay is a leading cause of death.",bn:"'ওঝার পাথর বা মন্ত্রে গোখরার কামড় সারে।' মিথ্যা — শুধু হাসপাতালের অ্যান্টিভেনম বিষ নষ্ট করে; ওঝা-প্রথম দেরিই মৃত্যুর বড় কারণ।"},
 {en:"'Every cobra bite injects a full dose.' Not always — dry bites happen, but you cannot tell at the scene. Always go to hospital.",bn:"'প্রতিটি গোখরার কামড়ে পুরো বিষ ঢোকে।' সবসময় নয় — শুকনো কামড়ও হয়, কিন্তু ঘটনাস্থলে বোঝা যায় না। সবসময় হাসপাতালে যান।"},
 {en:"'Cobras chase people.' No — a raised hood is a warning to back off. Give it space and it will leave.",bn:"'গোখরা মানুষকে তাড়া করে।' না — ফণা তোলা মানে সরে যাওয়ার সতর্কবার্তা। জায়গা দিন, সে চলে যাবে।"},
 {en:"'Killing cobras protects the village.' Cobras eat rats that destroy grain and spread disease, and killing them is an offence under the 2012 Act.",bn:"'গোখরা মারলে গ্রাম নিরাপদ।' গোখরা শস্যনাশক ও রোগবাহী ইঁদুর খায়, আর মারা ২০১২ সালের আইনে অপরাধ।"}];
const QUIZ=[
 {qEn:"How many cobra species live in Bangladesh?",qBn:"বাংলাদেশে কয় প্রজাতির গোখরা আছে?",optsEn:["One","Two","Three","Five"],optsBn:["এক","দুই","তিন","পাঁচ"],a:2},
 {qEn:"Which hood mark means a monocled cobra?",qBn:"কোন ফণার চিহ্ন মানে গোখরা (মনোকলড)?",optsEn:["U-shaped spectacle","Single O-shaped ring","No mark at all","Red stripes"],optsBn:["U-আকৃতির চশমা","একটি O-আকৃতির বলয়","কোনো চিহ্ন নেই","লাল ডোরা"],a:1},
 {qEn:"First thing after a cobra bite?",qBn:"গোখরার কামড়ের পর প্রথম কাজ?",optsEn:["Tie a tourniquet","Keep still and rush to hospital","Suck the wound","Visit an ojha"],optsBn:["টুর্নিকেট বাঁধা","স্থির থেকে দ্রুত হাসপাতালে যাওয়া","ক্ষত চোষা","ওঝার কাছে যাওয়া"],a:1},
 {qEn:"The only specific treatment for cobra venom is…",qBn:"গোখরার বিষের একমাত্র নির্দিষ্ট চিকিৎসা…",optsEn:["Herbal paste","Snake stone","Hospital antivenom","Hot water"],optsBn:["ভেষজ লেপ","সাপের পাথর","হাসপাতালের অ্যান্টিভেনম","গরম পানি"],a:2},
 {qEn:"The king cobra mainly eats…",qBn:"রাজ গোখরা মূলত খায়…",optsEn:["Frogs only","Other snakes","Birds","Fish"],optsBn:["শুধু ব্যাঙ","অন্য সাপ","পাখি","মাছ"],a:1},
 {qEn:"Of ~89 Bangladeshi snake species, how many are venomous?",qBn:"বাংলাদেশের ~৮৯ প্রজাতির সাপের মধ্যে বিষধর কয়টি?",optsEn:["About 27","About 60","All of them","Only 3"],optsBn:["প্রায় ২৭","প্রায় ৬০","সবগুলো","মাত্র ৩"],a:0},
 {qEn:"Killing a cobra in Bangladesh is…",qBn:"বাংলাদেশে গোখরা মারা…",optsEn:["Encouraged","An offence under the 2012 Wildlife Act","Legal in monsoon","Legal on farmland"],optsBn:["উৎসাহিত","২০১২ সালের বন্যপ্রাণী আইনে অপরাধ","বর্ষায় বৈধ","কৃষিজমিতে বৈধ"],a:1},
 {qEn:"A raised hood means the cobra…",qBn:"ফণা তোলা মানে গোখরা…",optsEn:["Is about to chase you","Is warning you to back off","Is hungry","Cannot see you"],optsBn:["তাড়া করতে যাচ্ছে","সরে যেতে সতর্ক করছে","ক্ষুধার্ত","আপনাকে দেখতে পাচ্ছে না"],a:1}];
function searchSpecies(q){q=String(q||"").trim().toLowerCase();if(!q)return SPECIES.slice();
 return SPECIES.filter(s=>(s.en+" "+s.bn+" "+s.sci).toLowerCase().includes(q));}
function identify(hood,lengthM){const out=[];
 for(const s of SPECIES){let score=0;if(hood&&s.hood===hood)score+=2;
  if(lengthM>0){if(s.id==="king"&&lengthM>=2.5)score+=2;if(s.id!=="king"&&lengthM<2.5)score+=1;}
  out.push({id:s.id,score});}
 return out.sort((a,b)=>b.score-a.score);}
function validSighting(s,today){if(!s||!SPECIES.some(x=>x.id===s.species))return"species";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s.date||""))return"date";
 const d=new Date(s.date+"T00:00:00Z");if(isNaN(d)||d.toISOString().slice(0,10)!==s.date)return"date";
 if(s.date>today)return"future";
 if(!String(s.place||"").trim())return"place";return null;}
function sightingStats(list){const by={};for(const s of list)by[s.species]=(by[s.species]||0)+1;
 return{total:list.length,by};}
function scoreQuiz(answers){let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function bnNum(v,lang){const s=String(v);return lang==="bn"?s.replace(/[0-9]/g,d=>BN_DIGITS[+d]):s;}
if(typeof module!=="undefined")module.exports={FACTS,SPECIES,FIRSTAID,MYTHS,QUIZ,searchSpecies,identify,validSighting,sightingStats,scoreQuiz,bnNum};
