"use strict";
const routes=[
 ["大金門","小金門","M28 55 Q171 16 332 52"],
 ["小金門","廈門","M28 49 Q105 79 165 48 T332 40"],
 ["大金門","大膽島","M28 53 Q116 8 213 59 T332 48"],
 ["小金門","二膽島","M28 42 Q140 80 212 41 T332 50"],
 ["大金門","北碇島","M28 63 Q175 2 332 35"]
];
const MAX=8, $=id=>document.getElementById(id), key=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2);
let selected=0, active=null, multi=true, channel=null, peer=new Map(), samples=[], mine=null, admitted=true;
let realMode=true, cloudSession=null, generation=0;
const id=key(), color=["#a8efdf","#ffe49c","#ffc6cc","#b3ceff","#e5c6fd","#b3efd0","#ffc99d","#f0fafb"];
function clean(d){
 const bound=(v,max)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.round(v))):0;
 return {count:bound(d.count,99999),pace:bound(d.pace,999),progress:bound(d.progress,100),legs:bound(d.legs,999)};
}
function rank(now=Date.now()){return [...peer.values()].filter(p=>now-p.seen<(realMode?25000:6500)).sort((a,b)=>a.joined-b.joined||a.id.localeCompare(b.id));}
function announce(kind="state"){if(cloudSession&&mine&&kind!=="leave")cloudSession.send(mine.practice?mine.beforePractice:clean(mine));if(channel&&mine)channel.postMessage({kind,id,joined:mine.joined,route:active,data:mine.practice?mine.beforePractice:clean(mine)});}
function leave(){
 generation++;if(cloudSession){cloudSession.close().catch(()=>{});cloudSession=null;} if(mine)announce("leave"); channel?.close();channel=null;peer.clear();samples=[];active=null;mine=null;admitted=true;
 $("activity").hidden=true;$("cameraPanel").open=false;$("localGame").removeAttribute("src");$("status").textContent="選一條航線再開始。";
}
function receive(e){
 const m=e.data;if(!mine||!m||m.route!==active||m.id===id||typeof m.id!=="string"||!/^[\w-]{1,64}$/.test(m.id))return;
 if(m.kind==="leave"){peer.delete(m.id);draw();return;}
 if(m.kind==="hello"){announce();return;}
 if(m.kind!=="state"||!m.data||!Number.isSafeInteger(m.joined))return;
 peer.set(m.id,{...clean(m.data),joined:m.joined,id:m.id,seen:Date.now()});draw();
}
function draw(){
 if(!mine)return;
 const live=rank(), roster=[...live,mine].sort((a,b)=>a.joined-b.joined||a.id.localeCompare(b.id));
 admitted=true;
 $("cameraPanel").hidden=false;
 $("status").textContent=realMode?"已進入群組同航線看板。":"本機模擬：只在相同瀏覽器分頁間同步。";
 const entries=[...roster,...samples], compact=entries.length>MAX;
 $("title").textContent=routes[active].slice(0,2).join(" → ");
 const header=roster.length+" 位同航選手"+(samples.length?" · "+samples.length+" 位模擬":"")+(compact?" · 只顯示自己的完整數據":"");
 if($("headCount").textContent!==header)$("headCount").textContent=header;
 const path=$("track");path.setAttribute("d",routes[active][2]);$("origin").textContent=routes[active][0];$("dest").textContent=routes[active][1];$("boats").replaceChildren();$("cards").replaceChildren();
 const NS="http://www.w3.org/2000/svg", slots=new Map();
 entries.forEach((p,i)=>{
  const t=(p.legs%2?1-p.progress/100:p.progress/100), own=p.id===id;
  const cell=Math.min(23,Math.floor(t*24)), lane=slots.get(cell)||0;slots.set(cell,lane+1);
  const xy=path.getPointAtLength(path.getTotalLength()*t), y=xy.y+(own?17:(lane%5-2)*8), tone=own?"#a8efdf":color[(i+1)%color.length];
  const marker=document.createElementNS(NS,"g"); marker.setAttribute("transform","translate("+xy.x+" "+y+")");if(own)marker.setAttribute("data-self","1");
  const title=document.createElementNS(NS,"title");title.textContent=own?"我":p.sample?"模擬隊員":"同航隊員";marker.append(title);
  if(compact&&!own){
   const head=document.createElementNS(NS,"circle");head.setAttribute("cy","-2");head.setAttribute("r","2.4");head.setAttribute("fill",tone);
   const shoulders=document.createElementNS(NS,"path");shoulders.setAttribute("d","M-4 4Q-4 0 0 0Q4 0 4 4Z");shoulders.setAttribute("fill",tone);marker.setAttribute("data-avatar","1");marker.append(head,shoulders);
  }else{
   const boat=document.createElementNS(NS,"circle");boat.setAttribute("r",own?"6":"4");boat.setAttribute("fill",tone);marker.append(boat);
  }
  $("boats").append(marker);
  if(compact&&!own)return;
  const card=document.createElement("article");card.className="card";card.style.borderColor=tone;const h=document.createElement("h3");h.textContent=p.id===id?"我":p.sample?"模擬隊員 "+(i+1):"同航隊員 "+(i+1);card.append(h);
  const label=document.createElement("p");label.textContent="本段 "+p.progress+"% · 已完成 "+p.legs+" 航段";card.append(label);
  const prog=document.createElement("progress");prog.max=100;prog.value=p.progress;prog.setAttribute("aria-label","本段進度");card.append(prog);
  const stats=document.createElement("div");stats.className="stats";
  for(const s of [p.count+" 次","揮手頻率 "+p.pace+" 次/分","手勢移動速度 —","心率 —","阻力 —"]){const cell=document.createElement("span");cell.textContent=s;stats.append(cell);}card.append(stats);$("cards").append(card);
 });
 $("add").disabled=samples.length>=16;$("swing").disabled=!admitted;
}
for(const [i,r] of routes.entries()){const b=document.createElement("button");b.textContent=r.slice(0,2).join(" → ");b.setAttribute("aria-pressed",String(i===selected));b.onclick=()=>{selected=i;for(const [j,x] of [...$("tabs").children].entries())x.setAttribute("aria-pressed",String(j===i));$("status").textContent="已選："+b.textContent+"。按開始進入。";};$("tabs").append(b);}
function mode(group){if(multi!==group&&mine)leave();multi=group;$("solo").setAttribute("aria-pressed",String(!group));$("team").setAttribute("aria-pressed",String(group));}
$("solo").onclick=()=>mode(false);$("team").onclick=()=>mode(true);
$("start").onclick=async()=>{
 if(!multi){location.href="play.html?route="+selected;return;}
 if(active===selected)return;if(realMode&&!$("consent").checked){$("status").textContent="請先同意匿名運動資料共享。";return;}leave();active=selected;mine={id,joined:Date.now(),count:0,pace:0,progress:0,legs:0};$("activity").hidden=false;
 if(realMode){
 const token=generation, route=active;
 $("connection").textContent="正在連線…";
 try{
  const session=await window.KinmenCloud.join(route,(rows,self)=>{
   if(token!==generation||!mine)return;peer.clear();
   for(const [k,v] of Object.entries(rows||{}))if(k!==self&&Date.now()-v.seen<25000)peer.set(k,{...clean(v),id:k,joined:v.joined,seen:v.seen});draw();
  },text=>{if(token===generation)$("connection").textContent=text;});
  if(token!==generation){await session.close();return;}cloudSession=session;announce();
 }catch(e){if(token!==generation)return;leave();$("connection").textContent="連線失敗："+window.KinmenCloud.explain(e)+"。可改用本機模擬。";return;}
 }else if(typeof BroadcastChannel!=="undefined"){channel=new BroadcastChannel("kinmen-v1007-local-route-"+active);channel.onmessage=receive;announce("hello");announce();}
 draw();$("activity").scrollIntoView?.({block:"start"});
};
$("leave").onclick=leave;
$("add").onclick=()=>{samples.push({id:key(),sample:true,count:10+samples.length*5,pace:42+samples.length*3,progress:Math.min(100,12+samples.length*8),legs:0});draw();};
$("resetDemo").onclick=()=>{samples=[];if(mine?.practice){Object.assign(mine,mine.beforePractice,{practice:false});}draw();};
$("swing").onclick=()=>{if(!admitted||!mine)return;if(!mine.practice){mine.beforePractice=clean(mine);Object.assign(mine,{count:0,pace:0,progress:0,legs:0});}mine.practice=true;mine.count++;mine.pace=60;mine.progress=Math.min(100,Math.round(mine.count/60*100));draw();};
$("cameraPanel").ontoggle=()=>{if($("cameraPanel").open&&mine&&admitted&&!$("localGame").hasAttribute("src"))$("localGame").src="play.html?embedded=1&route="+active;};
window.addEventListener("message",e=>{const m=e.data;if(e.origin!==location.origin||e.source!==$("localGame").contentWindow||!mine||!admitted||m?.kind!=="kinmen-progress"||m.route!==active)return;Object.assign(mine,clean(m),{practice:false});announce();draw();});
window.addEventListener("pagehide",()=>{if(mine)announce("leave");});
setInterval(()=>{if(!mine)return;announce();for(const [k,p] of peer)if(Date.now()-p.seen>=(realMode?25000:6500))peer.delete(k);draw();},1500);

$("demoMode").onclick=()=>{leave();realMode=!realMode;$("demoMode").textContent=realMode?"改用本機模擬":"切換 Firebase 實際連線";$("connection").textContent=realMode?"尚未連線":"本機模擬模式，不傳送雲端";$("consent").disabled=!realMode;};
$("share").onclick=async()=>{try{await window.KinmenCloud.share();$("connection").textContent="群組連結已複製；另一手機開啟同一網址，選同一航線。";}catch(e){$("connection").textContent="請長按網址列複製群組連結";}};
