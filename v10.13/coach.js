"use strict";
// Local-only coaching: no data sent to Firebase, cadence = one crossing/second.
(function(root){
const names={ear:"耳到耳",shoulder:"肩到肩",outer:"雙臂外側"};
function guidance(pace){
 if(pace<60)return "跟著教練的節奏喔，加油加油！以舒服的速度就好。";
 if(pace<=66)return "Good！非常好、非常好！保持你的節奏。";
 if(pace<69)return "很好！你的節奏很棒，繼續保持。";
 return "你太棒了、你太棒了！維持舒服的節奏，不必再加速。";
}
function poseAt(seconds,mode,hand){
 let t=Math.max(0,seconds),x0=mode==='outer'?12:mode==='shoulder'?38:42,x1=120-x0;
 const y=mode==='outer'?43:mode==='shoulder'?43:20;
 const a=(1-Math.cos(Math.PI*t))/2, mirrored=hand==='left';
 const start=mirrored?82:38, stop=120-start, x=mirrored?x1-(x1-x0)*a:x0+(x1-x0)*a;
 const ex=(start+x)/2,ey=Math.min(68,Math.max(y+12,53)+7*Math.sin(Math.PI*a));
 return {x,y,x0,x1,arm:'M'+start+' 43L'+ex+' '+ey+'L'+x+' '+y,rest:'M'+stop+' 43L'+(stop>60?91:29)+' 61L'+(stop>60?83:37)+' 79',count:Math.floor(t)};
}
class Tracker{
 constructor(){this.reset();}
 reset(){this.running=false;this.exercise='ear';this.hand='right';this.time=0;this.last=0;this.samples=[];this.lastPraise=-Infinity;this.count=0;this.previousSec=0;this.started=false;this.lastPace=null;}
 update(m,now){
  const was=this.running, prior=this.elapsed(now);
  this.exercise=names[m.exercise]?m.exercise:this.exercise;this.hand=m.coachHand==='left'?'left':'right';
  this.running=m.running===true;
  const sec=Math.max(0,Number(m.seconds)||0),count=Math.max(0,Number(m.count)||0);
  if(!this.running){if(was){this.time=prior;this.last=now;}this.samples=[];return null;}
  this.started=true;if(!was||count<this.count||sec<this.previousSec){this.time=sec;this.last=now;this.samples=[];this.lastPraise=sec;}
  // Use local active clock for smooth animation; count/elapsed samples for coaching only.
  this.count=count;this.previousSec=sec;
  if(this.samples.length===0||this.samples.at(-1).sec!==sec)this.samples.push({sec,count});
  while(this.samples.length>1&&this.samples[1].sec<=sec-15)this.samples.shift();
  const first=this.samples[0],last=this.samples.at(-1);
  if(last.sec-first.sec<5||sec-this.lastPraise<15)return null;
  const pace=Math.round(Math.max(0,(last.count-first.count)*60/(last.sec-first.sec)));
  this.lastPace=pace;this.lastPraise=sec;return guidance(pace);
 }
 elapsed(now){return Math.max(0,this.time+(this.running?Math.max(0,now-this.last)/1000:0));}
}
const api={names,guidance,poseAt,Tracker};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.KinmenCoach=api;
})(typeof window!=='undefined'?window:globalThis);
