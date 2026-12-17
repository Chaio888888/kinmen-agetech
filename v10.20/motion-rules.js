(function(root){
"use strict";
const labels={loose:"寬鬆",moderate:"標準",strict:"嚴謹"};
const text={loose:"輕鬆揮手，碰線即可。",moderate:"拇指根或小指根任一跨線，水平 ±40°。",strict:"握拳豎起拇指 👍，拇指根跨線，水平 ±20°。"};
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=-.02&&p.x<=1.02&&p.y>=-.05&&p.y<=1.05;
function thumbsUp(h,aspect=1){
 if(!Array.isArray(h)||h.length<21||!h.slice(0,21).every(valid))return false;
 const xyz=p=>[p.x*aspect,p.y,Number.isFinite(p.z)?p.z*aspect:0];
 const vec=(a,b)=>xyz(h[a]).map((v,i)=>v-xyz(h[b])[i]);
 const len=v=>Math.hypot(...v),d=(a,b)=>len(vec(a,b));
 const angle=(a,b,c)=>{let u=vec(a,b),v=vec(c,b),n=len(u)*len(v);return n?Math.acos(Math.max(-1,Math.min(1,u.reduce((s,x,i)=>s+x*v[i],0)/n)))*180/Math.PI:0;};
 const palm=d(0,9);if(palm<.015)return false;
 const curled=[5,9,13,17].every(i=>angle(i,i+1,i+2)<155&&d(i+3,0)<d(i+1,0)*1.28);
 const extended=angle(2,3,4)>=130&&angle(1,2,3)>=105&&d(4,2)>=d(3,2)*1.35&&d(4,5)>.30*palm;
 return curled&&extended;
}
function referencePoints(level,hand){
 return (level==="strict"?[[2,"thumb"]]:[[2,"thumb"],[17,"pinky"]]).filter(([i])=>valid(hand?.[i])).map(([i,key])=>({...hand[i],key}));
}
function points(level,hand,pose,wi,loose,aspect=1){
 if(level==="loose")return loose.filter(valid);
 if(level==="strict"&&!thumbsUp(hand,aspect))return [];
 return referencePoints(level,hand);
}
function guideBand(guide,w,h,level){
 const {left,right,y}=guide,angle=level==="strict"?20:40,half=(right-left)*w/2*Math.tan(angle*Math.PI/180)/h;
 return {left,right,y,top:Math.max(0,y-half),bottom:Math.min(1,y+half),angle,w,h};
}
class CrossingTracker{
 constructor(){this.reset()}
 reset(){this.anchor=null;this.hand=null;this.lastSeen=null}
 missing(now){if(this.lastSeen!==null&&now-this.lastSeen>450)this.reset();return {event:"missing"}}
 update({points,guide,now,hand,delay=65}){
  if(this.hand!==null&&this.hand!==hand)this.reset();
  this.hand=hand;
  const inside=p=>p.y>=guide.top&&p.y<=guide.bottom;
  const contact=p=>p.x<=guide.left?"L":p.x>=guide.right?"R":null;
  if(this.anchor&&!points.some(p=>p.key===this.anchor.key)){return this.missing(now)}
  if(!points.length)return this.missing(now);
  if(this.lastSeen!==null&&now-this.lastSeen>450){this.reset();this.hand=hand}
  this.lastSeen=now;
  if(!this.anchor){
   const p=points.find(p=>inside(p)&&contact(p));
   if(!p)return {event:"wait"};
   const side=contact(p);this.anchor={...p,side,now};
   return {event:"anchor",side,key:p.key,point:p};
  }
  const p=points.find(p=>p.key===this.anchor.key);
  if(!p)return {event:"missing"};
  const side=contact(p),a=this.anchor;
  if(!inside(p))return {event:"outside",key:p.key,point:p};
  if(!side)return {event:"wait",key:p.key,point:p};
  if(side===a.side){this.anchor={...p,side,now:a.now};return {event:"wait",key:p.key,point:p}}
  const dx=Math.abs((p.x-a.x)*guide.w),dy=Math.abs((p.y-a.y)*guide.h);
  if(dx<(guide.right-guide.left)*guide.w*.8||Math.atan2(dy,dx)*180/Math.PI>guide.angle+1e-7)return {event:"angle",key:p.key,point:p};
  if(now-a.now<delay)return {event:"wait",key:p.key,point:p};
  this.anchor={...p,side,now};return {event:"cross",side,key:p.key,point:p};
 }
}
const api={labels,text,thumbsUp,points,referencePoints,guideBand,CrossingTracker};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.KinmenMotion=api;
})(typeof window!=="undefined"?window:globalThis);
