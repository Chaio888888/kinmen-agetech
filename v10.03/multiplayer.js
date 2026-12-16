/* V10.03: opt-in, data-only classroom rooms. Firebase is loaded only on join/create. */
(()=>{
const $=id=>document.getElementById(id);
const cfg={apiKey:"AIzaSyAPiqVYRGjGUAu45GzjAbt5nPyUjXEaBGQ",authDomain:"planning-with-ai-5b861.firebaseapp.com",databaseURL:"https://planning-with-ai-5b861-default-rtdb.firebaseio.com",projectId:"planning-with-ai-5b861",storageBucket:"planning-with-ai-5b861.firebasestorage.app",messagingSenderId:"229697017794",appId:"1:229697017794:web:0e73adb3d533e11bda285b"};
let api,db,uid,room="",seat="",meta=null,off,clockOff,offset=0,started=false,finished=false,ready=false,busy=false,rows={},last=0;
const seats=n=>Array.from({length:n},(_,i)=>String(i+1).padStart(2,"0"));
const msg=s=>$("roomStatus").textContent=s;
const serverNow=()=>Date.now()+offset;
const url=(r,s)=>{const u=new URL(location.href);u.search="";u.hash="";u.searchParams.set("room",r);if(s)u.searchParams.set("seat",s);return u.href};
const err=e=>msg("連線未完成："+(e.code||e.message||e)+"。請確認匿名驗證及房間規則已啟用。");
async function connect(){
 if(api)return;
 const base="https://www.gstatic.com/firebasejs/11.10.0/";
 const [a,b,d]=await Promise.all([import(base+"firebase-app.js"),import(base+"firebase-auth.js"),import(base+"firebase-database.js")]);
 const app=a.initializeApp(cfg),auth=b.getAuth(app);await auth.authStateReady();const user=auth.currentUser||(await b.signInAnonymously(auth)).user;
 uid=user.uid;db=d.getDatabase(app);api=d;clockOff=d.onValue(d.ref(db,".info/serverTimeOffset"),s=>offset=Number(s.val())||0);
}
function setupLinks(){
 const box=$("roomLinks");box.replaceChildren();if(meta.owner!==uid)return;
 for(const n of seats(meta.capacity)){
  const cell=document.createElement("div"),a=document.createElement("a"),qr=document.createElement("div");a.href=url(room,n);a.textContent="座位 "+n+" 專屬網址";a.target="_blank";a.rel="noopener";cell.append(a,qr);box.append(cell);
  if(window.QRCode)new QRCode(qr,{text:a.href,width:104,height:104});
 }
}
function draw(){
 const body=$("roomBoard");body.replaceChildren();if(!meta)return;
 const sorted=seats(meta.capacity).sort((a,b)=>(rows[b]?.count||0)-(rows[a]?.count||0)||a.localeCompare(b));
 for(const n of sorted){
  const v=rows[n],tr=document.createElement("tr");
  for(const x of [n+(v?.name?" "+v.name:""),v?(v.ready?(v.done?"完成":"已就緒"):"等待"):"空位",v?v.count:"—",v?v.pace.toFixed(1):"—",v?v.distance.toFixed(1):"—"]){const td=document.createElement("td");td.textContent=x;tr.append(td)}body.append(tr)
 }
 const me=rows[seat];$("roomLive").textContent=seat?"房間 "+seat+" · "+(me?.name||seat)+" · "+(meta.startAt?finished?"完成":"競賽中":"等待"):"";
 $("roomHostStart").disabled=meta.owner!==uid||!!meta.startAt||!Object.values(rows).some(v=>v.ready);
 $("roomReady").disabled=!seat||!!meta.startAt||ready;
 $("roomHeading").textContent=meta.capacity+" 人競賽 · "+meta.duration+" 秒 · 耳到耳／寬鬆";
}
function subscribe(r){
 off?.();room=r;let links=false;
 off=api.onValue(api.ref(db,"rooms/"+r),snap=>{
  const data=snap.val();if(!data?.meta){msg("房間不存在或已失效。");return}
  meta=data.meta;rows=data.slots||{};draw();if(!links){links=true;setupLinks()}msg(meta.startAt?"統一開賽時間已設定":"房間已連線。請分享座位 QR Code，選手開鏡頭後按就緒。");
 },err);
}
async function operation(fn){if(busy)return;busy=true;try{if(!$("roomConsent").checked)throw Error("請先同意共享競賽數據");await connect();await fn()}catch(e){err(e)}finally{busy=false}}
$("roomCreate").onclick=()=>operation(async()=>{
 if(run||demo||room)throw Error("請結束運動／離開舊房間後再建立");
 const id=crypto.randomUUID().replaceAll("-",""),cap=Number($("roomCapacity").value),duration=Number($("roomDuration").value);
 await api.set(api.ref(db,"rooms/"+id+"/meta"),{owner:uid,capacity:cap,duration,startAt:0,expires:Math.floor(serverNow()+7200000)});
 subscribe(id);$("roomCode").value=id;msg("房間建立成功");
});
$("roomJoin").onclick=()=>operation(async()=>{
 if(run||demo||seat)throw Error("請結束目前運動並離開舊座位");
 const id=$("roomCode").value.trim().toLowerCase(),n=$("roomSeat").value;
 if(!/^[a-f0-9]{32}$/.test(id))throw Error("房間連結不正確");
 let m=(await api.get(api.ref(db,"rooms/"+id+"/meta"))).val();if(!m||m.startAt||!seats(m.capacity).includes(n))throw Error("房間已開賽、失效或座位不符");
 const name=$("roomName").value.trim().slice(0,20)||n;
 const res=await api.runTransaction(api.ref(db,"rooms/"+id+"/slots/"+n),old=>old||{uid,name,count:0,pace:0,distance:0,ready:false,done:false});
 if(!res.committed||res.snapshot.val().uid!==uid)throw Error("座位已被使用");
 seat=n;ready=false;started=false;finished=false;if(room!==id)subscribe(id);else draw();
});
$("roomReady").onclick=()=>operation(async()=>{
 if(!seat||!meta||meta.startAt||run||demo)throw Error("不可就緒");
 if(!cameraReady){await camera();if(!cameraReady)throw Error("請先允許鏡頭並讓模型就緒")}
 normalMode();changeMode("ear");setDifficulty("loose");clear();
 await api.update(api.ref(db,"rooms/"+room+"/slots/"+seat),{ready:true});ready=true;draw();
});
$("roomHostStart").onclick=()=>operation(async()=>{
 if(meta?.owner!==uid||meta.startAt)throw Error("只有房主可開賽");
 await api.update(api.ref(db,"rooms/"+room+"/meta"),{startAt:Math.floor(serverNow()+6000)});
});
$("roomLeave").onclick=()=>{off?.();off=null;room="";seat="";meta=null;rows={};ready=started=finished=false;$("roomLinks").replaceChildren();$("roomBoard").replaceChildren();$("roomLive").textContent="";$("roomHostStart").disabled=true;$("roomReady").disabled=true;msg("已停止共享；原座位保留至房間到期。")};
function push(done=false){
 if(!api||!seat||!started||finished)return;
 const n=count,sec=elapsed;
 api.update(api.ref(db,"rooms/"+room+"/slots/"+seat),{count:n,pace:sec?Math.round(n*600/sec)/10:0,distance:Math.round(dist*10)/10,done}).catch(err)
}
window.roomFinish=()=>{if(started){push(true);finished=true}};
for(const id of ["start","demo","reset","ear","shoulder","outer","liveEar","liveShoulder","liveOuter","normalMode","applyDesign","tol","route"]){
 $(id)?.addEventListener("click",e=>{if(ready&&!finished){e.preventDefault();e.stopImmediatePropagation();msg("競賽已就緒，等待房主或按結束離開。")}},true);
}
setInterval(()=>{
 if(!meta||!meta.startAt)return;
 const left=meta.startAt-serverNow(),remaining=Math.max(0,Math.ceil((meta.startAt+meta.duration*1000-serverNow())/1000));
 $("roomClock").textContent=left>0?"倒數 "+Math.ceil(left/1000)+" 秒":remaining?"剩餘 "+remaining+" 秒":"競賽結束";
 if(left<=0&&remaining>0&&seat&&ready&&!started&&!finished&&cameraReady&&!run&&!demo){started=true;clear();changeMode("ear");setDifficulty("loose");begin(false)}
 if(started&&!finished){if(!run||!remaining){push(true);finished=true;if(run)finishSession(false)}else if(Date.now()-last>=1000){last=Date.now();push()}}
},250);
const q=new URLSearchParams(location.search);if(q.has("room")){$("roomCode").value=q.get("room");if(q.has("seat"))$("roomSeat").value=q.get("seat");$("roomDetails").open=true;msg("收到邀請。勾選同意、輸入代號並加入房間。")}
})();
