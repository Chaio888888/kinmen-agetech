"use strict";
// The local exercise clock, not animation frames or cloud callbacks, controls feedback.
(()=>{
 const tracker=new KinmenCoach.Tracker();
 let voice=true,announced=false;
 const cue=$('coachCue'),actual=$('coachActual'),overlay=$('coachOverlay');
 function syncOverlay(){const fast=!!run&&tracker.lastGrade?.key==='fast';overlay.setAttribute('data-fast',String(fast));overlay.setAttribute('data-warning-only',String(fast&&!coachEnabled));overlay.hidden=!((coachEnabled&&(cameraReady||run)||fast)&&!demo);}
 const sample=()=>({running:!!run&&!demo,seconds:elapsed,count,exercise:mode,coachHand:selectedHand===0?'left':'right'});
 function start(intro=true){
  if(!run||demo)return;
  tracker.update(sample(),performance.now());
  if(intro&&coachEnabled&&!announced){announced=true;say('教練標準每分鐘六十次，開始！',true);}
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
 function reset(){tracker.reset();announced=false;cue.textContent='';actual.textContent='';syncOverlay();}
 function setEnabled(value){
  coachEnabled=value;coachVoice=value&&voice;
  
  for(const id of ['coachToggle','coachLive']){$(id).setAttribute('aria-pressed',String(value));$(id).textContent='教練：'+(value?'開':'關');}
  syncOverlay();
  if(value&&run&&!demo){if('speechSynthesis'in window)speechSynthesis.cancel();start(false);}
  if(!value&&'speechSynthesis'in window)speechSynthesis.cancel();
 }
 $('coachToggle').onclick=$('coachLive').onclick=()=>setEnabled(!coachEnabled);
 $('coachMute').onclick=()=>{voice=!voice;coachVoice=coachEnabled&&voice;$('coachMute').setAttribute('aria-pressed',String(voice));$('coachMute').textContent='語音：'+(voice?'開':'關');if(!voice&&'speechSynthesis'in window)speechSynthesis.cancel()};
 setEnabled(true);
 window.kinmenCoachStart=start;window.kinmenCoachTick=tick;window.kinmenCoachStop=stop;window.kinmenCoachReset=reset;window.kinmenCoachScore=()=>tracker.snapshot();
 function animate(now){
  syncOverlay();
  if(coachEnabled&&!demo){
   const p=KinmenCoach.poseAt(tracker.running?tracker.elapsed(now):now/1000,mode,selectedHand===0?'left':'right');
   $('coachArm').setAttribute('d',p.arm);$('coachRest').setAttribute('d',p.rest);$('coachHand').setAttribute('cx',p.x);$('coachHand').setAttribute('cy',p.y);
  }
  requestAnimationFrame(animate);
 }
 requestAnimationFrame(animate);
})();
