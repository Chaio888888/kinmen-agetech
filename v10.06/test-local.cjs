const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const source=fs.readFileSync(__dirname+"/lobby.js","utf8");
const sessions=new Map();
class Channel{constructor(name){this.name=name;const s=sessions.get(name)||new Set();s.add(this);sessions.set(name,s);}postMessage(data){for(const peer of sessions.get(this.name))if(peer!==this&&peer.onmessage)peer.onmessage({data});}close(){sessions.get(this.name).delete(this);}}
class Element{constructor(){this.children=[];this.attrs={};this.style={};this.textContent="";}append(...xs){this.children.push(...xs)}replaceChildren(){this.children=[]}setAttribute(k,v){this.attrs[k]=v;}removeAttribute(k){delete this.attrs[k];}hasAttribute(k){return k in this.attrs;}getTotalLength(){return 100}getPointAtLength(x){return{x,y:40};}}
function client(){
 const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,new Element());return nodes.get(k)};
 const scope={document:{getElementById:get,createElement:()=>new Element(),createElementNS:()=>new Element()},window:{addEventListener(){}},location:{href:"",origin:"http://localhost"},BroadcastChannel:Channel,setInterval(){},URLSearchParams};
 vm.createContext(scope);vm.runInContext(source,scope);return get;
}
const a=client(), b=client(), c=client();
assert.equal(a("tabs").children.length,5);
a("start").onclick();assert.equal(a("cards").children.length,1);
b("start").onclick();assert.equal(a("cards").children.length,2);assert.equal(b("cards").children.length,2);
c("tabs").children[1].onclick();c("start").onclick();assert.equal(c("cards").children.length,1);assert.equal(a("cards").children.length,2);
b("leave").onclick();assert.equal(a("cards").children.length,1);
const others=Array.from({length:7},client);
for(const x of others)x("start").onclick();
assert.equal(a("cards").children.length,8);
const ninth=client();ninth("start").onclick();
for (const x of [a,ninth]){assert.equal(x("cards").children.length,1);assert.equal(x("boats").children.filter(x=>x.hasAttribute("data-avatar")).length,8);assert.equal(x("boats").children.filter(x=>x.hasAttribute("data-self")).length,1);}
assert.equal(a("headCount").textContent,"9 位同航選手 · 只顯示自己的完整數據");
ninth("leave").onclick();assert.equal(a("cards").children.length,8);
for(const x of others)x("leave").onclick();
for(let i=0;i<8;i++)a("add").onclick();assert.match(a("headCount").textContent,/1 位同航選手 · 8 位模擬/);assert.equal(c("cards").children.length,1);
a("resetDemo").onclick();a("swing").onclick();assert.equal(a("cards").children[0].children[3].children[0].textContent,"1 次");
console.log("PASS: 5 routes, isolated sessions, compact mode 8→9→8, simulation isolation");
