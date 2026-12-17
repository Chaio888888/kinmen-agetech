const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const source=fs.readFileSync(__dirname+"/lobby.js","utf8");const rooms=new Map();let n=0;
class E{constructor(){this.children=[];this.attrs={};this.textContent="";this.checked=false;this.contentWindow={postMessage(){}};}get childNodes(){return this.children;}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}}
function client(group){
 const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,new E());return nodes.get(k)},uid="u"+(++n),handlers={};
 function connect(kind,route,cb,status){let path=kind+":"+group+":"+route,room=rooms.get(path)||new Map();rooms.set(path,room);const broadcast=()=>{const data=Object.fromEntries([...room].map(([k,v])=>[k,v.row]));for(const [k,v] of room)v.cb(data,k);};room.set(uid,{cb,row:{count:0,pace:0,progress:0,legs:0,joined:Date.now(),seen:Date.now()}});broadcast();status("已連線");return{send:d=>{if(room.has(uid)){Object.assign(room.get(uid).row,d,{seen:Date.now()});broadcast()}},flush:async()=>{},close:async()=>{room.delete(uid);broadcast()}}}
 const cloud={join:async(...a)=>connect('stats',...a),joinViews:async(...a)=>connect('views',...a),explain:String,share:async()=>{}};
 const scope={KinmenCoach:require("./coach.js"),requestAnimationFrame(){},performance:{now:()=>Date.now()},document:{body:{classList:{add(){},remove(){}}},getElementById:get,createElement:()=>new E(),createElementNS:()=>new E(),createTextNode:x=>x},window:{addEventListener(k,v){handlers[k]=v}},KinmenCloud:cloud,crypto,location:{href:"",origin:"https://test"},setInterval(){},URLSearchParams};vm.createContext(scope);vm.runInContext(source,scope);get("poseMode").checked=true;return {get,handlers};
}
(async()=>{const A=client('a'),B=client('a'),C=client('b'),a=A.get,b=B.get,c=C.get;await a('start').onclick();assert.match(a('status').textContent,/同意/);for(const x of [a,b,c]){x('consent').checked=true;await x('start').onclick()}
assert.equal(a('cards').children[0].children[0].textContent,'隊員 01');assert.match(c('cards').children[0].textContent,/等待/);
const pose='50,20,1;35,35,1;65,35,1;24,50,1;76,50,1;12,25,1;87,25,1;40,75,1;60,75,1';
const push=(d)=>B.handlers.message({origin:'https://test',source:b('localGame').contentWindow,data:{kind:'kinmen-progress',route:0,count:7,pace:30,distance:3.5,seconds:14,pose,mode:'pose',...d}});
push({});assert.ok(a('cards').children[0].children[1].children[0] instanceof E);assert.equal(a('cards').children[0].children[2].children[2].children[1].textContent,'3.5 m');
b('imageMode').checked=true;b('imageMode').onchange();assert.equal(b('poseMode').checked,true);b('imageMode').checked=true;b('imageConsent').checked=true;push({image:'AAAA',mode:'image'});assert.match(a('cards').children[0].children[1].children[0].src,/data:image/);
b('imageConsent').checked=false;b('imageMode').checked=false;b('imageConsent').onchange();assert.equal(a('cards').children[0].children[1].children[0].src,undefined);b('leave').onclick();assert.match(a('cards').children[0].textContent,/等待/);
console.log('PASS: mock group isolation, 4 metrics, real pose display, image consent, opt-out, leave')})().catch(e=>{console.error(e);process.exit(1)});
