const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/multiplayer.js','utf8').replace('const q=new URLSearchParams(location.search);','window.test={assignQuick,init:(backend,user)=>{api=backend;uid=user;}};const q=new URLSearchParams(location.search);');
const el=new Map();
const env={window:{},document:{getElementById:k=>{if(!el.has(k))el.set(k,{addEventListener(){}});return el.get(k)}},setInterval(){},URLSearchParams,location:{search:'?room='+'a'.repeat(32)}};
vm.runInNewContext(src,env);
const snap=x=>({val:()=>x,exists:()=>x!=null});
const live={meta:{capacity:2,startAt:0,expires:Date.now()+10000},slots:{'01':{uid:'other'}}};
const backend={ref:(_,v)=>v,get:async ref=>snap(ref.includes('/slots/')?live.slots[ref.slice(-2)]:live),runTransaction:async(ref,fn)=>{const n=ref.slice(-2),v=fn(live.slots[n]||null);if(v!==undefined)live.slots[n]=v;return {committed:v!==undefined,snapshot:snap(live.slots[n])}}};
(async()=>{assert.equal(el.get('quickLobby').hidden,false);env.window.test.init(backend,'guest');assert.equal(await env.window.test.assignQuick('room'), '02');assert.equal(await env.window.test.assignQuick('room'),'02');env.window.test.init(backend,'extra');await assert.rejects(env.window.test.assignQuick('room'),/已滿/);await assert.rejects(env.window.test.assignQuick('room','01'),/已使用/);live.meta.startAt=Date.now();await assert.rejects(env.window.test.assignQuick('room'),/已開始/);live.meta.startAt=0;live.meta.expires=Date.now()-1;await assert.rejects(env.window.test.assignQuick('room'),/失效/);console.log('PASS: invitation, allocation, rejoin, full, occupied, started, expired');})().catch(e=>{console.error(e);process.exit(1)});
