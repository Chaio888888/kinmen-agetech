const vm=require('vm'),fs=require('fs');let now=10000,interval=null;const els={},speech=[],storage=new Map();
const ctx=new Proxy({},{get:(t,p)=>t[p]??(()=>{})});
function el(id){return els[id]??={value:id==='route'?'0':id==='framing'?'wide85':id==='tol'?'.055':'',textContent:'',hidden:false,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},removeAttribute(){},replaceChildren(){},append(){},add(){},getContext(){return ctx},toBlob(cb){cb({})},getBoundingClientRect(){return {width:390,height:700}},width:390,height:700}}
const speechSynthesis={cancel(){},speak(u){speech.push(u.text)}};
let context={document:{getElementById:el,createElement:()=>({}),body:{classList:{toggle(){},contains(){return true}}}},window:{addEventListener(){},speechSynthesis},speechSynthesis,SpeechSynthesisUtterance:function(t){this.text=t},devicePixelRatio:1,performance:{now:()=>now},Option:function(){},setInterval:f=>{interval=f;return 1},clearInterval:()=>{interval=null},requestAnimationFrame(){},console,navigator:{},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},Image:function(){Object.defineProperty(this,'src',{set:()=>this.onload()})},location:{href:'https://example.com'},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}};
vm.createContext(context);const exec=s=>vm.runInContext(s,context);exec([...fs.readFileSync(require('node:path').join(__dirname,'play.html'),'utf8').matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).sort((a,b)=>b.length-a.length)[0]);


const assert=require('node:assert/strict');
el('width').value='40';el('face').value='16';el('earMargin').value='0';el('outerWidth').value='55';
function frame(x,y=.5,hasHand=false){
 const pose=Array(33).fill(null); const pt=(x,y)=>({x,y,visibility:.99});
 pose[7]=pt(.65,.35);pose[8]=pt(.35,.35);
 pose[11]=pt(.70,.5);pose[12]=pt(.30,.5);
 pose[16]=pt(x,y);pose[14]=pt(x,y+.04);pose[18]=pt(x,y);pose[20]=pt(x,y);pose[22]=pt(x,y);
 pose[23]=pt(.66,.85);pose[24]=pt(.34,.85);
 context.frameData={poseLandmarks:pose,rightHandLandmarks:hasHand?Array.from({length:21},(_,i)=>pt(x+i*.0005,y)):undefined};
 now+=150;exec('onResults(frameData)');
}
for(const level of ['loose','moderate','strict']){
 exec('clear();mode="shoulder";setDifficulty("'+level+'");chooseHand(1);run=true;sound=false;');
 frame(.82,.20);assert.equal(exec('count'),0,'first side anchor');
 frame(.18,.75);assert.equal(exec('count'),1,level+' wrist-only left to right despite large vertical difference');
 frame(.18,.75);assert.equal(exec('count'),1,'same side no duplicate');
 frame(.82,.20);assert.equal(exec('count'),2,'right to left');
}
exec('clear();mode="shoulder";setDifficulty("loose");chooseHand(null);run=true;sound=false;');
frame(.80,.7);frame(.65,.6);frame(.18,.4);frame(.80,.7);frame(.18,.4);
assert.ok(exec('count')>=1,'auto hand works without finger landmarks');
console.log('PASS actual onResults: wrist-only and diagonal motion in all three levels, no duplicate, auto hand motion');
