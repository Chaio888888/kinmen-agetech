"use strict";
// Local-only coaching: no data sent to Firebase, cadence = one crossing/second.
(function(root){
const names={ear:"耳到耳",shoulder:"肩到肩",outer:"雙臂外側"};
const defaults=Object.freeze({interval:15,good:60,great:90});
function normalize(c={}){
 const valid=(v,min,max)=>Number.isInteger(Number(v))&&Number(v)>=min&&Number(v)<=max&&Number(v)%5===0;
 const good=valid(c.good,10,105)?Number(c.good):60;
 const great=valid(c.great,good+5,110)?Number(c.great):Math.max(90,good+5);
 return {interval:valid(c.interval,5,60)?Number(c.interval):15,good,great};
}
function grade(pace,settings=defaults){
 const {good,great}=normalize(settings);
 if(pace<good)return {key:'encourage',label:'加油',points:0,message:'加油，試著跟上節奏喔！'};
 if(pace<great)return {key:'good',label:'非常好',points:1,message:'非常好，保持節奏！'};
 if(pace<=110)return {key:'great',label:'太棒了',points:2,message:'你太棒了！保持舒服的節奏。'};
 return {key:'fast',label:'太快',points:0,message:'太快了，請放慢速度！'};
}
function guidance(pace){return grade(pace).message;}
function poseAt(seconds,mode,hand){
 let t=Math.max(0,seconds),x0=mode==='outer'?12:mode==='shoulder'?38:42,x1=120-x0;
 const y=mode==='outer'?43:mode==='shoulder'?43:20;
 const a=(1-Math.cos(Math.PI*t))/2, mirrored=hand==='left';
 const start=mirrored?82:38, stop=120-start, x=mirrored?x1-(x1-x0)*a:x0+(x1-x0)*a;
 const ex=(start+x)/2,ey=Math.min(68,Math.max(y+12,53)+7*Math.sin(Math.PI*a));
 return {x,y,x0,x1,arm:'M'+start+' 43L'+ex+' '+ey+'L'+x+' '+y,rest:'M'+stop+' 43L'+(stop>60?91:29)+' 61L'+(stop>60?83:37)+' 79',count:Math.floor(t)};
}
class Tracker{
 constructor(settings){this.settings=normalize(settings);this.reset();}
 configure(settings,m){const next=normalize(settings);if(!this.started){this.settings=next;if(m)this.difficulty=m.difficulty||this.difficulty;}else if(m&&(JSON.stringify(next)!==JSON.stringify(this.settings)||(m.difficulty&&m.difficulty!==this.difficulty))){
  this.closeSection(m);this.settings=next;this.difficulty=m.difficulty||this.difficulty;this.anchorSec=this.sectionSec=Math.max(0,m.seconds);this.anchorCount=this.sectionCount=Math.max(0,m.count);this.lastPace=null;this.lastGrade=null;
 }return {...this.settings};}
 closeSection(m){const end=Math.max(this.sectionSec,Number(m.seconds)||0),count=Math.max(this.sectionCount,Number(m.count)||0);if(end>this.sectionSec||count>this.sectionCount)this.sections.push(this.section(end,count));}
 section(end,count){const rows=this.intervals.filter(x=>x.section===this.sections.length);return {difficulty:this.difficulty,start:this.sectionSec,end,reps:Math.max(0,count-this.sectionCount),settings:{...this.settings},total:rows.reduce((a,r)=>a+r.points,0),max:rows.length*2};}
 reset(){this.running=false;this.exercise='ear';this.hand='right';this.time=0;this.last=0;this.started=false;this.count=0;this.previousSec=0;this.anchorSec=0;this.anchorCount=0;this.lastPace=null;this.lastGrade=null;this.intervals=[];this.sections=[];this.sectionSec=0;this.sectionCount=0;this.difficulty="loose";}
 update(m,now){
  const was=this.running, prior=this.elapsed(now),sec=Math.max(0,Number(m.seconds)||0),count=Math.max(0,Number(m.count)||0);
  this.exercise=names[m.exercise]?m.exercise:this.exercise;this.hand=m.coachHand==='left'?'left':'right';
  this.running=m.running===true;
  if(!this.running){if(was){this.time=prior;this.last=now;}return null;}
  if(!this.started||count<this.count||sec<this.previousSec){this.sections=[];this.sectionSec=sec;this.sectionCount=count;this.difficulty=m.difficulty||this.difficulty;this.intervals=[];this.anchorSec=sec;this.anchorCount=count;this.lastPace=null;this.lastGrade=null;this.started=true;}
  if(!was||sec<this.previousSec){this.time=sec;this.last=now;}
  this.count=count;this.previousSec=sec;
  const duration=sec-this.anchorSec;
  if(duration<this.settings.interval)return null;
  const reps=Math.max(0,count-this.anchorCount),pace=Math.round(reps*60/duration),g=grade(pace,this.settings);
  this.lastPace=pace;this.lastGrade=g;
  this.intervals.push({start:this.anchorSec,end:sec,reps,pace,key:g.key,label:g.label,points:g.points,difficulty:this.difficulty,section:this.sections.length,settings:{...this.settings}});
  this.anchorSec=sec;this.anchorCount=count;
  return g.message;
 }
 elapsed(now){return Math.max(0,this.time+(this.running?Math.max(0,now-this.last)/1000:0));}
 snapshot(m){
  const counts={encourage:0,good:0,great:0,fast:0};let total=0;
  for(const r of this.intervals){counts[r.key]++;total+=r.points;}
  const end=m?.seconds??this.previousSec,count=m?.count??this.count;const sections=[...this.sections];if(this.started&&(end>this.sectionSec||count>this.sectionCount))sections.push(this.section(end,count));return {ruleVersion:'10.19',sections,settings:{...this.settings},...counts,total,max:this.intervals.length*2,segments:this.intervals.length,intervals:this.intervals.map(r=>({...r}))};
 }
}
const api={defaults,normalize,names,guidance,grade,poseAt,Tracker};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.KinmenCoach=api;
})(typeof window!=='undefined'?window:globalThis);

