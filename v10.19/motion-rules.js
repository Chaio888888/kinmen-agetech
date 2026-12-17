(function(root){
"use strict";
const labels={loose:"寬鬆",moderate:"標準",strict:"嚴謹"};
const text={loose:"輕鬆揮手，碰線即可。",moderate:"拇指或小指任一跨線，水平 ±40°。",strict:"握拳豎起拇指 👍，拇指跨線，水平 ±20°。"};
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=-.02&&p.x<=1.02&&p.y>=-.05&&p.y<=1.05;
function thumbsUp(h,aspect=1){
 if(!Array.isArray(h)||h.length<21||!h.slice(0,21).every(valid))return false;
 const xyz=p=>[p.x*aspect,p.y,Number.isFinite(p.z)?p.z*aspect:0];
 const vec=(a,b)=>xyz(h[a]).map((v,i)=>v-xyz(h[b])[i]);
 const len=v=>Math.hypot(...v),d=(a,b)=>len(vec(a,b));
 const angle=(a,b,c)=>{let u=vec(a,b),v=vec(c,b),n=len(u)*len(v);return n?Math.acos(Math.max(-1,Math.min(1,u.reduce((s,x,i)=>s+x*v[i],0)/n)))*180/Math.PI:0;};
 const palm=d(0,9);if(palm<.015)return false;
 const curled=[5,9,13,17].every(i=>angle(i,i+1,i+2)<145&&d(i+3,0)<d(i+1,0)*1.18);
 const extended=angle(2,3,4)>=145&&angle(1,2,3)>=135&&d(4,2)>=d(3,2)*1.45&&d(4,5)>.38*palm&&h[4].y<h[3].y-.035*palm;
 return curled&&extended;
}
function points(level,hand,pose,wi,loose,aspect=1){
 if(level==="loose")return loose.filter(valid);
 if(level==="strict")return thumbsUp(hand,aspect)?[hand[4]]:[];
 return [valid(hand?.[4])?hand[4]:pose?.[wi===15?21:22]?.visibility>=.35?pose[wi===15?21:22]:null,valid(hand?.[20])?hand[20]:pose?.[wi===15?17:18]?.visibility>=.35?pose[wi===15?17:18]:null].filter(valid);
}
const api={labels,text,thumbsUp,points};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.KinmenMotion=api;
})(typeof window!=="undefined"?window:globalThis);
