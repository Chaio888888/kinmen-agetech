const vm=require('vm'),fs=require('fs');let now=10000,interval=null;const els={},speech=[],storage=new Map();
const ctx=new Proxy({},{get:(t,p)=>t[p]??(()=>{})});
function el(id){return els[id]??={value:id==='route'?'0':id==='framing'?'wide85':id==='tol'?'.055':'',textContent:'',hidden:false,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},removeAttribute(){},replaceChildren(){},append(){},add(){},getContext(){return ctx},toBlob(cb){cb({})},getBoundingClientRect(){return {width:390,height:700}},width:390,height:700}}
const speechSynthesis={cancel(){},speak(u){speech.push(u.text)}};
let context={document:{getElementById:el,createElement:()=>({}),body:{classList:{toggle(){},contains(){return true}}}},window:{addEventListener(){},speechSynthesis},speechSynthesis,SpeechSynthesisUtterance:function(t){this.text=t},devicePixelRatio:1,performance:{now:()=>now},Option:function(){},setInterval:f=>{interval=f;return 1},clearInterval:()=>{interval=null},requestAnimationFrame(){},console,navigator:{},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},Image:function(){Object.defineProperty(this,'src',{set:()=>this.onload()})},location:{href:'https://example.com'},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}};
vm.createContext(context);const exec=s=>vm.runInContext(s,context);exec([...fs.readFileSync(require('node:path').join(__dirname,'play.html'),'utf8').matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).sort((a,b)=>b.length-a.length)[0]);

const fakeScore={encourage:1,good:1,great:1,total:3,max:6,segments:3,intervals:[{start:0,end:15,reps:10,pace:40,label:'加油',points:0},{start:15,end:30,reps:15,pace:60,label:'非常好',points:1},{start:30,end:45,reps:24,pace:96,label:'太棒了',points:2}]};
context.window.kinmenCoachScore=()=>fakeScore;
exec('clear();ending=false;elapsed=45;count=49;finishSession(false)');
if(exec('resultData.coachScore.total')!==3||!el('coachScoreText').innerHTML.includes('3 / 6')||!el('coachIntervalRows').innerHTML.includes('00:30–00:45'))throw Error('result score');
if(!exec('readHistory().at(-1).coachScore.total===3'))throw Error('history score');
if(!exec('resultRows(resultData).some(r=>r[0]==="節奏總分"&&r[1]==="3 / 6 分")'))throw Error('card score');
if(!exec('summaryText().includes("96 次/分，太棒了，2 分")'))throw Error('text score');
el('resultClose').onclick();exec('clear();ending=false;elapsed=15;count=24;finishSession(true)');if(exec('resultData.coachScore')!==null)throw Error('demo counted');
console.log('PASS: real-session score summary, 15-second rows, history, image report, copied text, demo exclusion');
