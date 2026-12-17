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
 frame(.82,.50);assert.equal(exec('count'),0,'first side anchor');
 frame(.18,.50);assert.equal(exec('count'),1,level+' wrist-only horizontal left to right');
 frame(.18,.50);assert.equal(exec('count'),1,'same side no duplicate');
 frame(.82,.50);assert.equal(exec('count'),2,'right to left');
}
exec('clear();mode="shoulder";setDifficulty("loose");chooseHand(null);run=true;sound=false;');
frame(.80,.7);frame(.65,.6);frame(.18,.4);frame(.80,.7);frame(.18,.4);
assert.ok(exec('count')>=1,'auto hand works without finger landmarks');
console.log('PASS actual onResults: wrist-only horizontal motion in all three levels, no duplicate, auto hand motion');
assert.equal(exec('motionRules.loose.angle'),0);assert.equal(exec('motionRules.moderate.angle'),54);assert.equal(exec('motionRules.strict.angle'),36);
for(const [deg,expect] of [[20,[true,true,true]],[45,[true,true,false]],[70,[true,false,false]]]){const a=deg*Math.PI/180;context.from={x:0,y:0};context.to={x:Math.cos(a),y:Math.sin(a)};assert.deepEqual(['loose','moderate','strict'].map(k=>exec(`motionAngleAllowed("${k}",from,to)`)),expect)}
console.log('PASS 100%, 60%, 40% presets accept/reject distinct angle ranges');
for(const [level,expected] of [['loose',1],['moderate',1],['strict',0]]){
 exec('clear();mode="shoulder";setDifficulty("'+level+'");chooseHand(1);run=true;sound=false;');
 const fit=exec('cameraFit()'),start=.14,dy=.44*fit.w/fit.h;
 frame(.72,start);frame(.28,start+dy);assert.equal(exec('count'),expected,level+' actual 45° diagonal cross');
}
console.log('PASS actual onResults: 45° counted in loose/standard, rejected in strict');
function rule(level,near,angle){el('near_'+level).value=String(near);el('angle_'+level).value=String(angle);exec('applyMotionRuleChange("'+level+'")')}
exec('clear();mode="shoulder";setDifficulty("moderate");chooseHand(1);run=true;sound=false;');
rule('moderate',0,10);exec('chooseHand(1)');frame(.82,.20);frame(.18,.75);assert.equal(exec('count'),0,'10 degree limit rejects diagonal');
rule('moderate',0,100);exec('chooseHand(1)');frame(.82,.20);frame(.18,.75);assert.equal(exec('count'),1,'100 degrees is unrestricted');
rule('moderate',20,0);exec('chooseHand(1)');assert.equal(exec('count'),1,'editing rule keeps totals');frame(.65,.5);frame(.35,.5);assert.equal(exec('count'),2,'20% near line works');
assert.equal(exec('motionRules.loose.angle'),0,'other difficulty independent');
assert.equal(exec('JSON.parse(localStorage.getItem(RULE_STORE)).moderate.near'),'20','saved local settings');
el('resetMotionRules').onclick();assert.equal(exec('motionRules.moderate.near'),'auto');assert.equal(exec('motionRules.moderate.angle'),54);assert.equal(exec('motionRules.strict.angle'),36);assert.equal(exec('count'),2,'reset settings keeps count');
console.log('PASS editable per-mode angle and distance: diagonal rejected by 10°, accepted by 100°, 20% proximity, persistence and reset preserve totals');

for(const [ratio,expected] of [[.70,[1,0,0]],[.90,[1,1,0]],[1.04,[1,1,1]]]){for(const [i,level] of ['loose','moderate','strict'].entries()){exec('clear();mode="ear";setDifficulty("'+level+'");chooseHand(1);run=true;sound=false;');frame(.5+.15*ratio,.35);frame(.5-.15*ratio,.35);assert.equal(exec('count'),expected[i],level+' ear '+ratio);if(expected[i])assert.ok(Math.abs(exec('dist')-16/100*[.6,.8,1][i])<1e-8);}}
console.log('PASS ear-to-ear wrist center: 70% loose only, 90% loose/standard, 104% all; target estimated distance varies');

// V10.32 display-only diagnostic integration using real callback and mocked canvas.
el("video").videoWidth=390;el("video").videoHeight=700;el("framing").value="wide70";
exec('clear();mode="shoulder";setDifficulty("moderate");chooseHand(1);run=true;sound=false;');
frame(.82,.50);now+=2500;frame(.50,.50);
assert.equal(exec('count'),0);assert.match(el('cue').textContent,/向右移動/);
frame(.18,.50);assert.equal(exec('count'),1);
now+=2500;frame(.50,.50);assert.match(el('cue').textContent,/向左移動/);
assert.equal(exec('count'),1);
exec('clear();mode="shoulder";setDifficulty("strict");chooseHand(1);run=true;sound=false;');
frame(.82,.20);frame(.18,.84);
assert.equal(exec('count'),0);assert.match(el('cue').textContent,/角度.*容許.*提高/);
exec('onResults({})');assert.match(el('cue').textContent,/入鏡/);assert.equal(exec('count'),0);
console.log('PASS V10.32: live left/right failure guidance, angular correction, missing pose; count unchanged');
exec('clear();run=false;demo=false;');
el('pAge').value='68';el('actualLoad').value='.25';el('preset0').value='1';el('preset3').value='1';el('propMass').value='0.25';el('d_load').value='1';el('d_goal').value='60';el('d_limit').value='120';el('d_route').value='2';el('d_difficulty').value='strict';
assert.ok(exec('differs()'));assert.equal(exec('saveConfiguration(true)'),true);
assert.equal(exec('savedConfig.profile.actualLoad'),'.25');assert.equal(exec('savedConfig.design.load'),'1');assert.equal(exec('designActive.goal'),'60');assert.equal(exec('currentRoute'),2);
assert.equal(exec('savedConfig.presets[3]'),1);assert.equal(exec('savedConfig.propMass'),'0.25');
assert.ok(storage.has('kinmen-equipment-settings-v1031'));
exec('workoutProfile=personal();run=false;settingsPaused=true;count=23;elapsed=30;dist=10;');
el('actualLoad').value='.5';el('d_load').value='2';assert.equal(exec('saveConfiguration()'),true);
assert.equal(exec('workoutProfile.load'),.5);assert.equal(exec('designActive.load'),'2');assert.equal(exec('energyPeriods[0].profile.load'),.25);assert.equal(exec('energyPeriods[0].end'),30);assert.equal(exec('count'),23);assert.equal(exec('elapsed'),30);
assert.equal(exec('savedConfig.profile.actualLoad'),'.5');assert.equal(exec('savedConfig.design.load'),'2');
exec('run=false;clear();applySavedForStart()');assert.equal(exec('personal().load'),.5);assert.equal(exec('designActive.load'),'2');
el('pAge').value='85';exec('confirmDraft()');assert.equal(String(el('pAge').value),'68');
console.log('PASS V10.32: explicit save, design route/load application, presets, previous segment intact, current settings applied and discard');
el('pAge').value='99';el('preset3').value='0';exec('loadConfiguration()');assert.equal(String(el('pAge').value),'68');assert.equal(String(el('preset3').value),'1');assert.equal(exec('savedConfig.design.load'),'2');assert.equal(exec('savedConfig.profile.actualLoad'),'.5');
console.log('PASS V10.32: stored profile, prop and design reloaded from localStorage');

exec('clear();workoutProfile=personal();workoutProfile.met=2.8;workoutProfile.load=.25;elapsed=30;dist=10;count=20;checkpointEnergy();workoutProfile.met=3.8;workoutProfile.load=.5;elapsed=60;dist=20;count=40;');
assert.ok(Math.abs(exec('energy().metMin')-3.3)<1e-8);assert.ok(Math.abs(exec('energy().loadIndex')-7.5)<1e-8);
console.log('PASS V10.32: per-segment MET-min and load-distance accumulation');
