"use strict";
// The local exercise clock, not animation frames or cloud callbacks, controls feedback.
(()=>{
 const tracker=new KinmenCoach.Tracker();
 let voice=true,announced=false;
 const cue=$('coachCue'),actual=$('coachActual'),overlay=$('coachOverlay');
 const sample=()=>({running:!!run&&!demo,seconds:elapsed,count,exercise:mode,coachHand:selectedHand===0?'left':'right'});
 function start(intro=true){
  if(!coachEnabled||!run||demo)return;
  tracker.update(sample(),performance.now());
  if(intro&&!announced){announced=true;say('教練標準每分鐘六十次，開始！',true);}
 }
 function tick(){
  if(!coachEnabled||!run||demo)return;
  const msg=tracker.update(sample(),performance.now());
  if(!msg)return;
  const pace=tracker.lastPace;
  actual.textContent='本段 '+pace+' 次/分';
  const label=msg.startsWith('跟著')?'跟上節奏，加油！':msg.includes('太棒')?'太棒了！':msg.includes('非常好')?'非常好！':'很好！';
  cue.textContent=label;
  say('本段每分鐘 '+pace+' 次。'+label,true);
 }
 function stop(){
  tracker.update({...sample(),running:false},performance.now());
  if(coachEnabled&&'speechSynthesis'in window)speechSynthesis.cancel();
 }
 function reset(){tracker.reset();announced=false;cue.textContent='';actual.textContent='';}
 function setEnabled(value){
  coachEnabled=value;coachVoice=value&&voice;
  tracker.reset();cue.textContent='';actual.textContent='';
  for(const id of ['coachToggle','coachLive']){$(id).setAttribute('aria-pressed',String(value));$(id).textContent='教練：'+(value?'開':'關');}
  overlay.hidden=!(value&&(cameraReady||run)&&!demo);
  if(value&&run&&!demo){if('speechSynthesis'in window)speechSynthesis.cancel();start(false);}
  if(!value&&'speechSynthesis'in window)speechSynthesis.cancel();
 }
 $('coachToggle').onclick=$('coachLive').onclick=()=>setEnabled(!coachEnabled);
 $('coachMute').onclick=()=>{voice=!voice;coachVoice=coachEnabled&&voice;$('coachMute').setAttribute('aria-pressed',String(voice));$('coachMute').textContent='語音：'+(voice?'開':'關');if(!voice&&'speechSynthesis'in window)speechSynthesis.cancel()};
 setEnabled(true);
 window.kinmenCoachStart=start;window.kinmenCoachTick=tick;window.kinmenCoachStop=stop;window.kinmenCoachReset=reset;
 function animate(now){
  overlay.hidden=!(coachEnabled&&(cameraReady||run)&&!demo);
  if(coachEnabled&&!demo){
   const p=KinmenCoach.poseAt(tracker.running?tracker.elapsed(now):now/1000,mode,selectedHand===0?'left':'right');
   $('coachArm').setAttribute('d',p.arm);$('coachRest').setAttribute('d',p.rest);$('coachHand').setAttribute('cx',p.x);$('coachHand').setAttribute('cy',p.y);
  }
  requestAnimationFrame(animate);
 }
 requestAnimationFrame(animate);
})();
