"use strict";
(()=>{
 const cfg={apiKey:"AIzaSyAPiqVYRGjGUAu45GzjAbt5nPyUjXEaBGQ",authDomain:"planning-with-ai-5b861.firebaseapp.com",databaseURL:"https://planning-with-ai-5b861-default-rtdb.firebaseio.com",projectId:"planning-with-ai-5b861",storageBucket:"planning-with-ai-5b861.firebasestorage.app",messagingSenderId:"229697017794",appId:"1:229697017794:web:0e73adb3d533e11bda285b"};
 const $=id=>document.getElementById(id);
 let group=new URLSearchParams(location.hash.slice(1)).get("group");
 function ensureGroup(){
  if(!/^[a-f0-9]{32}$/.test(group||"")){
   group=crypto.randomUUID().replaceAll("-","");
   history.replaceState(null,"","#group="+group);
  }return group;
 }
 async function share(){
  ensureGroup();const link=location.href;
  if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(link);return;}
  if(navigator.share){await navigator.share({title:"金門同航線",url:link});return;}
  throw Error("clipboard unavailable");
 }
 const explain=e=>{const c=String(e?.code||e?.message||e);return /permission.denied|permission_denied/i.test(c)?"資料庫規則尚未允許本版同航線":/operation-not-allowed|admin-restricted-operation/i.test(c)?"Firebase 尚未啟用匿名登入":/timeout|逾時/i.test(c)?"連線逾時，請檢查網路":c;};
 const timeout=(p,ms=12000)=>{let t;return Promise.race([p,new Promise((_,r)=>t=setTimeout(()=>r(Error("連線逾時")),ms))]).finally(()=>clearTimeout(t));};
 let sdk;
 async function load(){
  if(!sdk)sdk=(async()=>{const base="https://www.gstatic.com/firebasejs/11.10.0/";
   const [a,b,d]=await Promise.all([import(base+"firebase-app.js"),import(base+"firebase-auth.js"),import(base+"firebase-database.js")]);
   const app=a.getApps().length?a.getApp():a.initializeApp(cfg),auth=b.getAuth(app);
   await auth.authStateReady();const user=auth.currentUser||(await b.signInAnonymously(auth)).user;
   return {d,db:d.getDatabase(app),uid:user.uid};
  })().catch(e=>{sdk=null;throw e;});return sdk;
 }
 async function join(route,onRows,status){
  if(!Number.isInteger(route)||route<0||route>4)throw Error("無效航線");
  const g=ensureGroup(),{d,db,uid}=await timeout(load()),room=d.ref(db,"routeGroups/"+g+"/"+route);
  const self=d.child(room,uid),connected=d.ref(db,".info/connected");
  const joined=Date.now();let live=true,online=false,last={count:0,pace:0,progress:0,legs:0},timer,unsub,unlisten;
  const payload=()=>({...last,joined,seen:d.serverTimestamp()});
  const send=data=>{last={...data};}; 
  let startedResolve,startedReject,started=new Promise((r,j)=>{startedResolve=r;startedReject=j;});
  const close=async()=>{if(!live)return;live=false;clearInterval(timer);unsub?.();unlisten?.();try{await timeout(d.remove(self),3000);await d.onDisconnect(self).cancel();}catch(e){}};
  try{
   unsub=d.onValue(room,snap=>{if(live)onRows(snap.val()||{},uid);},e=>{if(live){status("讀取失敗："+explain(e));startedReject(e);}});
   unlisten=d.onValue(connected,async snap=>{if(!live)return;online=snap.val()===true;
    if(!online){status("等待 Firebase 連線…");return;}
    try{
     await d.onDisconnect(self).remove();if(!live)return;
     await d.set(self,payload());if(!live){await d.remove(self);return;}
     status("Firebase 已連線 · 同群組同航線");startedResolve();
    }catch(e){status("連線失敗："+explain(e));startedReject(e);}
   });
   await timeout(started);timer=setInterval(()=>{if(live&&online)d.set(self,payload()).catch(e=>status("同步失敗："+explain(e)));},3000);
   return {send,close};
  }catch(e){await close();throw e;}
 }
 async function joinViews(route,onRows,status){
  const g=ensureGroup(),{d,db,uid}=await timeout(load()),room=d.ref(db,"routeViews/"+g+"/"+route),self=d.child(room,uid);
  let live=true,online=false,last={distance:0,seconds:0,pose:"",image:"",mode:"off"},timer,unsub,unlisten;
  const payload=()=>({...last,seen:d.serverTimestamp()});
  const send=data=>{last={...data};}; 
  const flush=async()=>{if(live&&online)await d.set(self,payload());};
  const close=async()=>{live=false;clearInterval(timer);unsub?.();unlisten?.();try{await timeout(d.remove(self),3000);await d.onDisconnect(self).cancel();}catch(e){}};
  let resolve,reject;const started=new Promise((r,j)=>{resolve=r;reject=j;});
  try{
   unsub=d.onValue(room,s=>{if(live)onRows(s.val()||{},uid);},e=>{status("動作同步未開通："+explain(e));reject(e);});
   unlisten=d.onValue(d.ref(db,".info/connected"),async s=>{if(!live)return;online=s.val()===true;if(!online){status("動作連線中斷");return;}
    try{await d.onDisconnect(self).remove();if(!live)return;await flush();if(!live){await d.remove(self);return;}status("動作同步已連線");resolve();}catch(e){status("動作同步失敗："+explain(e));reject(e);}
   });
   await timeout(started);
   timer=setInterval(()=>flush().catch(e=>status("動作同步失敗："+explain(e))),1000);
   return {send,flush,close};
  }catch(e){await close();throw e;}
 }
 window.KinmenCloud={join,joinViews,share,explain};
})();

