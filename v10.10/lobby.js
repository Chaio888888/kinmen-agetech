"use strict";
const routes=[["大金門","小金門"],["小金門","廈門"],["大金門","大膽島"],["小金門","二膽島"],["大金門","北碇島"]];
const $=id=>document.getElementById(id), id=crypto.randomUUID(), key=()=>crypto.randomUUID();
let selected=0,active=null,multi=true,realMode=true,mine=null,peer=new Map(),views={},samples=[],channel=null,cloudSession=null,viewSession=null,generation=0,lastFrame=0;
const coach=new KinmenCoach.Tracker();let coachVoice=true,coachLastFrame=0;
function coachSend(){ $('localGame').contentWindow?.postMessage({kind:'kinmen-coach-voice',enabled:coachVoice},location.origin); }
function coachPaint(now){
 if(mine){const p=KinmenCoach.poseAt(!coach.started?now/1000:coach.elapsed(now),coach.exercise,coach.hand);
  $('coachArm').setAttribute('d',p.arm);$('coachRest').setAttribute('d',p.rest);$('coachHand').setAttribute('cx',p.x);$('coachHand').setAttribute('cy',p.y);
  for(const [id,x] of [['coachGuideA',p.x0],['coachGuideB',p.x1]]){ $(id).setAttribute('x1',x);$(id).setAttribute('x2',x); }
  const label=KinmenCoach.names[coach.exercise]+' · 60 次/分',countLabel=String(coach.started?p.count:0);if($('coachCount').textContent!==countLabel)$('coachCount').textContent=countLabel;if($('coachMode').textContent!==label)$('coachMode').textContent=label;
 }
 requestAnimationFrame(coachPaint);
}
requestAnimationFrame(coachPaint);
function coachUpdate(m){const now=performance.now(),was=coach.running;
 const msg=coach.update(m,now);coachLastFrame=now;
 if(!was&&coach.running)$('coachCue').textContent='跟著教練一起動起來！';
 if(was&&!coach.running)$('coachCue').textContent='做得很好！休息一下。';
 if(msg){$('coachCue').textContent=msg;if(coachVoice)$('localGame').contentWindow?.postMessage({kind:'kinmen-coach-praise',text:msg},location.origin);}
}
$('coachSound').onclick=()=>{coachVoice=!coachVoice;$('coachSound').textContent=coachVoice?'🔊':'🔇';$('coachSound').setAttribute('aria-pressed',String(coachVoice));coachSend();};
const emptyView=()=>({distance:0,seconds:0,pose:"",image:"",mode:"off"});
const bound=(v,m)=>Number.isFinite(v)?Math.max(0,Math.min(m,Math.round(v))):0;
function clean(d){return {count:bound(d.count,99999),pace:bound(d.pace,999),progress:bound(d.progress,100),legs:bound(d.legs,999)}}
function view(d){return {distance:Math.min(999999,Math.max(0,Number(d.distance)||0)),seconds:bound(d.seconds,86400),pose:typeof d.pose==='string'&&/^[0-9,;]{0,90}$/.test(d.pose)?d.pose:'',image:typeof d.image==='string'&&/^[A-Za-z0-9+/=]{1,20000}$/.test(d.image)?d.image:'',mode:['image','pose'].includes(d.mode)?d.mode:'off'}}
function selectedMode(){return realMode&&!viewSession?'off':$('imageMode').checked&&$('imageConsent').checked?'image':'pose'}
function syncMode(){const mode=selectedMode();$('localGame').contentWindow?.postMessage({kind:'kinmen-view-mode',mode},location.origin);if(mine){mine.mode=mode;mine.image='';if(mode==='off')mine.pose='';viewSession?.send(view(mine));viewSession?.flush().catch(()=>{});announce();}}
function announce(kind='state'){if(!mine)return;if(Date.now()-lastFrame>3000){mine.pose='';mine.image='';}const stats=mine.practice?mine.beforePractice:clean(mine);if(cloudSession&&kind!=='leave')cloudSession.send(stats);if(viewSession&&kind!=='leave')viewSession.send(mine.practice?emptyView():view(mine));if(channel)channel.postMessage({kind,id,route:active,joined:mine.joined,data:{...stats,...(mine.practice?emptyView():view(mine))}});}
function leave(){coach.reset();$('coachCue').textContent='準備好了！一起動起來。';generation++;announce('leave');cloudSession?.close().catch(()=>{});viewSession?.close().catch(()=>{});cloudSession=viewSession=null;channel?.close();channel=null;peer.clear();views={};samples=[];active=null;mine=null;document.body.classList.remove('in-session');$('activity').hidden=true;$('localGame').removeAttribute('src');$('imageMode').checked=false;$('poseMode').checked=true;$('imageConsent').checked=false;$('status').textContent='選一條航線再開始。';}
function receive(e){const m=e.data;if(!mine||!m||m.route!==active||m.id===id||typeof m.id!=='string')return;if(m.kind==='leave'){peer.delete(m.id);draw();return;}if(m.kind==='hello'){announce();return;}if(m.kind!=='state'||!m.data)return;peer.set(m.id,{...clean(m.data),...view(m.data),id:m.id,joined:m.joined,seen:Date.now()});draw();}
function stats(node,p,known=true){node.replaceChildren();for(const [label,value] of [['次數',p.count+' 次'],['速度',p.pace+' 次/分'],['距離',known?(Number(p.distance)||0).toFixed(1)+' m':'—'],['時間',known?String(Math.floor((p.seconds||0)/60)).padStart(2,'0')+':'+String((p.seconds||0)%60).padStart(2,'0'):'—']]){const c=document.createElement('span'),l=document.createElement('small'),b=document.createElement('b');l.textContent=label;b.textContent=value;c.append(l,b);node.append(c)}}
const ns='http://www.w3.org/2000/svg';
function skeleton(str){const p=str.split(';').map(x=>x.split(',').map(Number));if(p.length!==9||!p.every(a=>a.length===3&&a.every(Number.isFinite)))return null;const s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 100 100');const el=(name,attrs)=>{const e=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);s.append(e);};for(const [i,j] of [[0,1],[0,2],[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8]])if(p[i][2]&&p[j][2])el('line',{x1:p[i][0],y1:p[i][1],x2:p[j][0],y2:p[j][1],stroke:'#82ead7','stroke-width':2.7,'stroke-linecap':'round'});p.forEach((a,i)=>{if(a[2])el('circle',{cx:a[0],cy:a[1],r:i===0?5:2.5,fill:i>=5&&i<=6?'#ffcd70':'#a8efdf'})});return s.childNodes.length?s:null;}
function draw(){if(!mine)return;const now=Date.now(),live=[...peer.values()].filter(p=>now-p.seen<(realMode?25000:6500)).sort((a,b)=>a.joined-b.joined||a.id.localeCompare(b.id));$('title').textContent=routes[active].join(' → ');$('headCount').textContent=(live.length+1)+' 位同航 · 1 位教練'+(samples.length?' · '+samples.length+' 位模擬':'');stats($('selfStats'),mine);const cards=$('cards');cards.setAttribute('data-crowd',live.length+samples.length>=4?'many':'few');cards.replaceChildren();if(!live.length&&!samples.length){const p=document.createElement('p');p.className='empty';p.textContent='等待同航隊員加入';cards.append(p);}
 for(const [i,p] of [...live,...samples].entries()){const extra=p.sample?p:realMode?views[p.id]:p,fresh=extra&&(!realMode||p.sample||now-extra.seen<5000);const d=fresh?view(extra):emptyView();const card=document.createElement('article');card.className='card';const h=document.createElement('h3');h.textContent=p.sample?'模擬 '+(i+1):'隊員 '+String(i+1).padStart(2,'0');const thumb=document.createElement('div');thumb.className='thumb';if(d.mode==='image'&&d.image){const img=document.createElement('img');img.alt='隊員自願共享的即時縮圖';img.src='data:image/jpeg;base64,'+d.image;img.onerror=()=>{thumb.replaceChildren(skeleton(d.pose)||document.createTextNode('等待動作'))};thumb.append(img)}else{const s=skeleton(d.pose);thumb.append(s||document.createTextNode('等待動作'))}const st=document.createElement('div');st.className='stats';stats(st,{...p,...d},!!fresh);card.append(h,thumb,st);cards.append(card);}
 $('add').disabled=samples.length>=16;}
for(const [i,r] of routes.entries()){const b=document.createElement('button');b.textContent=r.join(' → ');b.setAttribute('aria-pressed',String(i===selected));b.onclick=()=>{selected=i;[...$('tabs').children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));};$('tabs').append(b);}
function mode(g){multi=g;$('solo').setAttribute('aria-pressed',String(!g));$('team').setAttribute('aria-pressed',String(g));$('cloudControls').hidden=!g}
$('solo').onclick=()=>mode(false);$('team').onclick=()=>mode(true);
$('start').onclick=async()=>{if(!multi){location.href='play.html?route='+selected;return;}if(realMode&&!$('consent').checked){$('status').textContent='請先同意匿名運動資料共享。';return;}leave();active=selected;mine={id,joined:Date.now(),...clean({}),...emptyView()};const token=generation,route=active;$('activity').hidden=false;document.body.classList.add('in-session');$('localGame').src='play.html?embedded=1&route='+active;draw();
 if(realMode){try{const s=await KinmenCloud.join(route,(rows,self)=>{if(token!==generation)return;peer.clear();for(const [k,v] of Object.entries(rows))if(k!==self&&Date.now()-v.seen<25000)peer.set(k,{...clean(v),id:k,joined:v.joined,seen:v.seen});draw();},t=>{if(token===generation)$('viewState').textContent=t});if(token!==generation){await s.close();return;}cloudSession=s;announce();
 try{const v=await KinmenCloud.joinViews(route,(rows,self)=>{if(token!==generation)return;views=rows;draw()},t=>{if(token===generation)$('viewState').textContent=t});if(token!==generation){await v.close();return;}viewSession=v;syncMode();}catch(e){$('viewState').textContent='數據已連線；動作通道未開通：'+KinmenCloud.explain(e);}}
 catch(e){if(token!==generation)return;leave();$('connection').textContent='連線失敗：'+KinmenCloud.explain(e);return;}}
 else{if(typeof BroadcastChannel!=='undefined'){channel=new BroadcastChannel('kinmen-v1010-local-'+active);channel.onmessage=receive;announce('hello');} $('viewState').textContent='本機測試，不傳雲端';syncMode();}
};
$('localGame').onload=()=>{syncMode();coachSend();};$('leave').onclick=leave;
$('poseMode').onchange=syncMode;$('imageMode').onchange=()=>{if(!$('imageConsent').checked){$('poseMode').checked=true;$('viewState').textContent='請先勾選影像分享同意，再選影像模式。';}syncMode()};$('imageConsent').onchange=()=>{if(!$('imageConsent').checked)$('poseMode').checked=true;syncMode()};
$('add').onclick=()=>{samples.push({id:key(),sample:true,count:10,pace:42,seconds:14,distance:2.3,mode:'pose',pose:'50,20,1;35,35,1;65,35,1;24,50,1;76,50,1;12,25,1;87,25,1;40,75,1;60,75,1'});draw()};
$('resetDemo').onclick=()=>{samples=[];if(mine?.practice){Object.assign(mine,mine.beforePractice,{practice:false});}draw()};
$('swing').onclick=()=>{if(!mine)return;if(!mine.practice){mine.beforePractice=clean(mine);mine.practice=true;}mine.count++;mine.pace=60;draw()};
window.addEventListener('message',e=>{const m=e.data;if(e.origin!==location.origin||e.source!==$('localGame').contentWindow||!mine||m?.kind!=='kinmen-progress'||m.route!==active)return;lastFrame=Date.now();coachUpdate(m);const d=view(m),mode=selectedMode();Object.assign(mine,clean(m),d,{mode,practice:false});if(mode!=='image')mine.image='';if(mode==='off')mine.pose='';announce();draw()});
window.addEventListener('pagehide',leave);
setInterval(()=>{if(!mine)return;if(coach.running&&performance.now()-coachLastFrame>3500){coach.update({running:false},performance.now());$('coachCue').textContent='等待運動畫面恢復';}announce();for(const p of samples){p.count++;p.seconds++;p.distance+=.2;p.pose=p.seconds%2?'50,20,1;35,35,1;65,35,1;24,50,1;76,50,1;12,25,1;87,25,1;40,75,1;60,75,1':'50,20,1;35,35,1;65,35,1;24,50,1;76,50,1;48,25,1;60,25,1;40,75,1;60,75,1'}draw()},1000);
$('demoMode').onclick=()=>{leave();realMode=!realMode;$('demoMode').textContent=realMode?'改用本機模擬':'切換 Firebase 實際連線';$('connection').textContent=realMode?'尚未連線':'本機模擬，不傳雲端';$('consent').disabled=!realMode};
$('share').onclick=async()=>{try{await KinmenCloud.share();$('connection').textContent='群組連結已複製；另一手機開啟同網址，選同航線。'}catch(e){$('connection').textContent='請複製網址列群組連結'}};
