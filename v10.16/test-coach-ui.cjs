const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'play.html'),'utf8'),ui=fs.readFileSync(path.join(__dirname,'coach-ui.js'),'utf8');
for(const mode of ['single','multiplayer']){
 const spoken=[],nodes=new Map();
 const scope={console,location:{search:mode==='single'?'':'?embedded=1'},performance:{now:()=>scope.elapsed*1000},requestAnimationFrame(){},$:(id)=>{if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,setAttribute(){}});return nodes.get(id)},KinmenCoach:require('./coach.js'),run:false,demo:false,cameraReady:true,elapsed:0,count:0,mode:'ear',selectedHand:1,sound:true,speechSynthesis:{cancel(){},speak(u){spoken.push(u.text)}},SpeechSynthesisUtterance:function(t){this.text=t}};
 scope.window=scope;vm.createContext(scope);
 vm.runInContext(html.slice(html.indexOf('let coachVoice='),html.indexOf('function initAudio')),scope);
 vm.runInContext(ui,scope);
 assert.equal(scope.$('coachToggle').textContent,'教練：開');
 scope.run=true;scope.kinmenCoachStart();assert.equal(spoken.length,1);
 for(let i=1;i<=45;i++){
  scope.elapsed=i;scope.count=i<=15?Math.floor(i*10/15):i<=30?10+i-15:25+Math.floor((i-30)*24/15);
  scope.kinmenCoachTick();vm.runInContext("say('Good')",scope);
  assert.equal(spoken.length,1+Math.floor(i/15));
 }
 assert.match(spoken[1],/40 次.*加油/);assert.match(spoken[2],/60 次.*非常好/);assert.match(spoken[3],/96 次.*太棒/);
 assert.equal(scope.$('coachActual').textContent,'本段 96 次/分 · 2 分');
 scope.$('coachMute').onclick();
 for(let i=46;i<=60;i++){scope.elapsed=i;scope.count++;scope.kinmenCoachTick();}
 assert.equal(spoken.length,4);assert.equal(scope.kinmenCoachScore().total,4);assert.equal(scope.$('coachActual').textContent,'本段 60 次/分 · 1 分');
 scope.$('coachMute').onclick();
 scope.$('coachToggle').onclick();
 for(let i=61;i<=75;i++){scope.elapsed=i;scope.count++;scope.kinmenCoachTick();}
 assert.equal(scope.kinmenCoachScore().total,5);
 scope.run=false;scope.kinmenCoachStop();scope.elapsed=61;scope.kinmenCoachTick();assert.equal(spoken.length,4);
 console.log('PASS '+mode+': start speech; 15/30/45s exact cadence; mute leaves text; pause stops; competing Good speech suppressed');
}
assert.match(html,/window\.kinmenCoachStart\?\.\(\)/);assert.match(html,/window\.kinmenCoachTick\?\.\(\)/);
