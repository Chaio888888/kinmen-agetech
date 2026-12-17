"use strict";
// Coach display/voice is wholly local, in both the solo document and embedded game.
(()=>{
 const tracker=new KinmenCoach.Tracker(),embedded=new URLSearchParams(location.search).get('embedded')==='1'&&parent!==window;
 let lastSample=-Infinity,lastRunning=false,voice=true;
 const cue=$('coachCue'),overlay=$('coachOverlay');
 function setEnabled(value){
  coachEnabled=value;coachVoice=value&&voice;
  tracker.reset();lastSample=-Infinity;lastRunning=false;cue.textContent='';
  for(const id of ['coachToggle','coachLive']){$(id).setAttribute('aria-pressed',String(value));$(id).textContent='教練：'+(value?'開':'關');}
  overlay.hidden=!(value&&(cameraReady||run)&&!demo);
  if(!value&&'speechSynthesis'in window)speechSynthesis.cancel();
 }
 $('coachToggle').onclick=$('coachLive').onclick=()=>setEnabled(!coachEnabled);
 $('coachMute').onclick=()=>{voice=!voice;coachVoice=coachEnabled&&voice;$('coachMute').setAttribute('aria-pressed',String(voice));$('coachMute').textContent='語音：'+(voice?'開':'關');if(!voice&&'speechSynthesis'in window)speechSynthesis.cancel()};
 setEnabled(embedded);
 function animate(now){
  overlay.hidden=!(coachEnabled&&(cameraReady||run)&&!demo);
  if(coachEnabled&&!demo){
   if(now-lastSample>=1000||run!==lastRunning){
    const msg=tracker.update({running:!!run,seconds:elapsed,count,exercise:mode,coachHand:selectedHand===0?'left':'right'},now);
    lastSample=now;lastRunning=run;
    if(msg){cue.textContent=msg.startsWith('跟著')?'加油！':msg.includes('太棒')?'太棒了！':msg.includes('非常好')?'非常好！':'很好！';say(msg,true);}
    if(!run)cue.textContent='';
   }
   const p=KinmenCoach.poseAt(tracker.running?tracker.elapsed(now):now/1000,mode,selectedHand===0?'left':'right');
   $('coachArm').setAttribute('d',p.arm);$('coachRest').setAttribute('d',p.rest);$('coachHand').setAttribute('cx',p.x);$('coachHand').setAttribute('cy',p.y);
   $('coachMode').textContent='60 次/分';
  }
  requestAnimationFrame(animate);
 }
 requestAnimationFrame(animate);
})();
