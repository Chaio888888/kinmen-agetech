"use strict";
// The local exercise clock, not animation frames or cloud callbacks, controls feedback.
(()=>{
 const tracker=new KinmenCoach.Tracker();
 let voice=true,announced=false,enabledPref=true;try{voice=localStorage.getItem('kinmen-coach-voice-v1019')!=='off';enabledPref=localStorage.getItem('kinmen-coach-enabled-v1019')!=='off'}catch(e){}
 const prefsKey='kinmen-coach-settings-v1018';
 let saved={};try{saved=JSON.parse(localStorage.getItem(prefsKey)||'{}')||{};}catch(e){}
 const ids=['coachInterval','coachGood','coachGreat'];
 function refreshSettings(change){
  const a=$('coachInterval'),b=$('coachGood'),c=$('coachGreat');
  if(change==='coachGood'&&Number(c.value)<=Number(b.value))c.value=String(Number(b.value)+5);
  if(change==='coachGreat'&&Number(c.value)<=Number(b.value))b.value=String(Number(c.value)-5);
  const cfg=tracker.configure({interval:a.value,good:b.value,great:c.value},sample());
  a.value=String(cfg.interval);b.value=String(cfg.good);c.value=String(cfg.great);
  $('coachRulePreview').textContent='低於 '+cfg.good+'：0 分；'+cfg.good+'–'+(cfg.great-1)+'：1 分；'+cfg.great+'–110：2 分；超過 110：0 分。每 '+cfg.interval+' 秒評分。';
  $('coachMode').textContent='標準 '+cfg.good+' 次/分';
  try{localStorage.setItem(prefsKey,JSON.stringify(cfg));}catch(e){}
 }
 const initial=KinmenCoach.normalize(saved);
 ids.forEach((id,i)=>{$(id).value=String(Object.values(initial)[i]);$(id).onchange=()=>refreshSettings(id);});
 refreshSettings();
 function lockSettings(){ids.forEach(id=>$(id).disabled=false);}
 function guideSteps(){
  const step=run||demo?'none':loading?'loading':cameraReady?'start':'camera';
  $('camera').setAttribute('data-next',step==='camera'?'yellow':'');
  $('settingsJump').setAttribute('data-optional',String(step==='camera'));
  $('start').setAttribute('data-next',step==='start'?'red':'');
  $('stepGuide').setAttribute('data-next',step);$('stepGuide').textContent=step==='camera'?'第一步：請開啟鏡頭':step==='loading'?'鏡頭與動作辨識載入中，請稍候…':step==='start'?'第二步：鏡頭已就緒，請按開始遊戲':'運動進行中';
 }
 window.kinmenGuideSteps=guideSteps;guideSteps();
 const cue=$('coachCue'),actual=$('coachActual'),overlay=$('coachOverlay');
 function syncOverlay(){const fast=!!run&&tracker.lastGrade?.key==='fast';overlay.setAttribute('data-fast',String(fast));overlay.setAttribute('data-warning-only',String(fast&&!coachEnabled));overlay.hidden=!((coachEnabled&&(cameraReady||run)||fast)&&!demo);}
 function sample(){return {running:!!run&&!demo,seconds:elapsed,count,exercise:mode,difficulty:typeof difficulty==='function'?difficulty():'loose',coachHand:selectedHand===0?'left':'right'};}
 function start(intro=true){
  if(!run||demo)return;
  tracker.update(sample(),performance.now());lockSettings();guideSteps();
  if(intro&&coachEnabled&&!announced){announced=true;say('教練標準每分鐘 '+tracker.settings.good+' 次，每 '+tracker.settings.interval+' 秒評分。開始！',true);}
 }
 function tick(){
  if(!run||demo)return;
  const msg=tracker.update(sample(),performance.now());
  if(!msg)return;
  const pace=tracker.lastPace,g=tracker.lastGrade;
  actual.textContent='本段 '+pace+' 次/分 · '+g.points+' 分';
  cue.textContent=g.message;syncOverlay();
  if(coachEnabled)say('本段每分鐘 '+pace+' 次。'+g.message,true);
 }
 function stop(){
  tracker.update({...sample(),running:false},performance.now());syncOverlay();
  if(coachEnabled&&'speechSynthesis'in window)speechSynthesis.cancel();
 }
 function reset(){tracker.reset();lockSettings(false);refreshSettings();announced=false;cue.textContent='';actual.textContent='';syncOverlay();}
 function setEnabled(value){
  coachEnabled=value;coachVoice=value&&voice;try{localStorage.setItem('kinmen-coach-enabled-v1019',value?'on':'off')}catch(e){}
  
  for(const id of ['coachToggle','coachLive']){$(id).setAttribute('aria-pressed',String(value));$(id).textContent='教練：'+(value?'開':'關');}
  syncOverlay();
  if(value&&run&&!demo){if('speechSynthesis'in window)speechSynthesis.cancel();start(false);}
  if(!value&&'speechSynthesis'in window)speechSynthesis.cancel();
 }
 $('coachToggle').onclick=$('coachLive').onclick=()=>setEnabled(!coachEnabled);
 $('coachMute').onclick=()=>{voice=!voice;try{localStorage.setItem('kinmen-coach-voice-v1019',voice?'on':'off')}catch(e){}coachVoice=coachEnabled&&voice;$('coachMute').setAttribute('aria-pressed',String(voice));$('coachMute').textContent='語音：'+(voice?'開':'關');if(!voice&&'speechSynthesis'in window)speechSynthesis.cancel()};
 $('coachMute').setAttribute('aria-pressed',String(voice));$('coachMute').textContent='語音：'+(voice?'開':'關');setEnabled(enabledPref);
 window.kinmenCoachNewSection=()=>{if(!tracker.started)return;const m=sample();tracker.closeSection(m);tracker.anchorSec=tracker.sectionSec=m.seconds;tracker.anchorCount=tracker.sectionCount=m.count;tracker.lastPace=null;tracker.lastGrade=null;actual.textContent='新區段開始';cue.textContent='';};window.kinmenCoachStart=start;window.kinmenCoachTick=tick;window.kinmenCoachStop=stop;window.kinmenCoachReset=reset;window.kinmenCoachScore=()=>tracker.snapshot(sample());window.kinmenCoachDifficulty=()=>{tracker.configure(tracker.settings,sample());actual.textContent="新區段開始";cue.textContent="";syncOverlay();};
 function animate(now){
  syncOverlay();
  if(coachEnabled&&!demo){
   const p=KinmenCoach.poseAt(tracker.running?tracker.elapsed(now)*tracker.settings.good/60:now/1000*tracker.settings.good/60,mode,selectedHand===0?'left':'right');
   $('coachArm').setAttribute('d',p.arm);$('coachRest').setAttribute('d',p.rest);$('coachHand').setAttribute('cx',p.x);$('coachHand').setAttribute('cy',p.y);
  }
  requestAnimationFrame(animate);
 }
 requestAnimationFrame(animate);
})();

