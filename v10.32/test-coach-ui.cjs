const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'play.html'),'utf8'),ui=fs.readFileSync(path.join(__dirname,'coach-ui.js'),'utf8');
for(const mode of ['single','multiplayer']){
 const spoken=[],nodes=new Map();
 const scope={console,location:{search:mode==='single'?'':'?embedded=1'},performance:{now:()=>scope.elapsed*1000},requestAnimationFrame(){},$:(id)=>{if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,attrs:{},setAttribute(k,v){this.attrs[k]=v}});return nodes.get(id)},KinmenCoach:require('./coach.js'),run:false,demo:false,loading:false,cameraReady:true,elapsed:0,count:0,mode:'ear',selectedHand:1,sound:true,speechSynthesis:{cancel(){},speak(u){spoken.push(u.text)}},SpeechSynthesisUtterance:function(t){this.text=t}};
 scope.window=scope;vm.createContext(scope);
 vm.runInContext(html.slice(html.indexOf('let coachVoice='),html.indexOf('function initAudio')),scope);
 vm.runInContext(ui,scope);
 assert.equal(scope.$('coachToggle').textContent,'教練：開');
 scope.cameraReady=false;scope.kinmenGuideSteps();assert.equal(scope.$('camera').attrs['data-next'],'yellow');assert.equal(scope.$('start').attrs['data-next'],'');
 scope.loading=true;scope.kinmenGuideSteps();assert.equal(scope.$('camera').attrs['data-next'],'');scope.loading=false;scope.cameraReady=true;scope.kinmenGuideSteps();assert.equal(scope.$('start').attrs['data-next'],'red');

 scope.run=true;scope.kinmenCoachStart();assert.equal(spoken.length,1);
 for(let i=1;i<=45;i++){
  scope.elapsed=i;scope.count=i<=15?Math.floor(i*10/15):i<=30?10+i-15:25+Math.floor((i-30)*24/15);
  scope.kinmenCoachTick();vm.runInContext("say('Good')",scope);
  assert.equal(spoken.length,1+Math.floor(i/15));
 }
 assert.match(spoken[1],/40 次.*加油/);assert.match(spoken[2],/60 次.*非常好/);assert.match(spoken[3],/96 次.*太棒/);
 assert.equal(scope.$('coachActual').textContent,'本段 96 次/分 · 2 分');
 for(let i=46;i<=60;i++){scope.elapsed=i;scope.count=49+Math.floor((i-45)*28/15);scope.kinmenCoachTick();}
 assert.match(spoken[4],/112 次.*太快了，請放慢速度/);assert.equal(scope.kinmenCoachScore().fast,1);assert.equal(scope.kinmenCoachScore().total,3);
 scope.$('coachMute').onclick();
 for(let i=61;i<=75;i++){scope.elapsed=i;scope.count++;scope.kinmenCoachTick();}
 assert.equal(spoken.length,5);assert.equal(scope.kinmenCoachScore().total,4);assert.equal(scope.$('coachActual').textContent,'本段 60 次/分 · 1 分');
 scope.$('coachMute').onclick();
 scope.$('coachToggle').onclick();
 for(let i=76;i<=90;i++){scope.elapsed=i;scope.count=92+Math.floor((i-75)*28/15);scope.kinmenCoachTick();}
 assert.equal(scope.kinmenCoachScore().total,4);
 assert.equal(scope.kinmenCoachScore().fast,2);
 assert.equal(scope.$('coachOverlay').hidden,false);
 scope.run=false;scope.kinmenCoachStop();scope.elapsed=61;scope.kinmenCoachTick();assert.equal(spoken.length,5);
 scope.kinmenCoachReset();scope.elapsed=0;scope.count=0;scope.$('coachInterval').value='5';scope.$('coachGood').value='40';scope.$('coachGreat').value='70';scope.$('coachInterval').onchange();
 scope.$('coachToggle').onclick();scope.run=true;scope.kinmenCoachStart();assert.match(spoken.at(-1),/40 次，每 5 秒/);assert.equal(scope.$('start').attrs['data-next'],'');assert.equal(scope.$('coachInterval').disabled,false);
 for(let i=1;i<=5;i++){scope.elapsed=i;scope.count=i;scope.kinmenCoachTick();}
 assert.equal(scope.kinmenCoachScore().segments,1);assert.equal(scope.kinmenCoachScore().settings.interval,5);assert.equal(scope.kinmenCoachScore().total,1);assert.match(spoken.at(-1),/非常好/);
 scope.elapsed=7;scope.count=7;scope.$('coachInterval').value='10';scope.$('coachInterval').onchange();assert.equal(scope.kinmenCoachScore().total,1);assert.equal(scope.kinmenCoachScore().sections[0].end,7);
 for(let i=8;i<=17;i++){scope.elapsed=i;scope.count=i;scope.kinmenCoachTick();}
 assert.equal(scope.kinmenCoachScore().total,2);assert.equal(scope.kinmenCoachScore().sections.length,2);
 console.log('PASS '+mode+': start speech; 15/30/45s exact cadence; mute leaves text; pause stops; competing Good speech suppressed');
}
assert.match(html,/window\.kinmenCoachStart\?\.\(\)/);assert.match(html,/window\.kinmenCoachTick\?\.\(\)/);

