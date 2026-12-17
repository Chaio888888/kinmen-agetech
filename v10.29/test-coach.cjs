const assert=require('node:assert/strict'),{poseAt,guidance,Tracker}=require('./coach.js');
for(const mode of ['ear','shoulder','outer'])for(const hand of ['left','right']){
 const a=poseAt(0,mode,hand),b=poseAt(1,mode,hand),c=poseAt(2,mode,hand);
 assert.equal(a.x,c.x);assert.equal(a.x+b.x,120);assert.equal(b.count,1);assert.equal(c.count,2);
}
assert.equal(poseAt(0,'ear','right').y,20);
assert.ok(poseAt(0,'outer','right').x<poseAt(0,'shoulder','right').x);
assert.match(guidance(59),/加油/);for(const n of [60,66,80,89])assert.match(guidance(n),/非常好/);for(const n of [90,96,100,110])assert.match(guidance(n),/太棒/);for(const n of [111,112,120])assert.match(guidance(n),/太快了，請放慢速度/);
let t=new Tracker(),m=(sec,count,running=true,exercise='ear')=>({seconds:sec,count,running,exercise,coachHand:'right'});
let result=[];for(let i=0;i<=30;i++){let msg=t.update(m(i,i),i*1000);if(msg)result.push({i,msg});}assert.equal(result.length,2);assert.match(result[0].msg,/非常好/);assert.deepEqual(result.map(x=>x.i),[15,30]);
t.update(m(30,30,false),30500);assert.equal(t.elapsed(32000),30.5);assert.equal(t.running,false);
t.update(m(30,30,true,'outer'),33000);assert.equal(t.exercise,'outer');assert.equal(t.elapsed(34000),31);
assert.equal(t.snapshot().total,2);assert.equal(t.snapshot().max,4);
t.reset();assert.equal(t.elapsed(34000),0);
const s=new Tracker();
for(let i=0;i<=45;i++){const c=i<=15?Math.floor(i*10/15):i<=30?10+i-15:25+Math.floor((i-30)*24/15);s.update(m(i,c),i*1000);}
let report=s.snapshot();assert.deepEqual([report.encourage,report.good,report.great,report.total,report.max],[1,1,1,3,6]);assert.deepEqual(report.intervals.map(r=>[r.start,r.end,r.pace,r.points]),[[0,15,40,0],[15,30,60,1],[30,45,96,2]]);
s.update(m(46,50),46000);s.update(m(46,50,false),47000);s.update(m(46,50,true),100000);
for(let i=47;i<=60;i++)s.update(m(i,50+i-46),100000+(i-46)*1000);
assert.equal(s.snapshot().segments,4);assert.equal(s.snapshot().intervals[3].end,60);
s.update(m(61,65),115000);assert.equal(s.snapshot().segments,4);
s.reset();assert.equal(s.snapshot().total,0);
console.log('PASS: 3 modes, both hands, 60/90 thresholds, 15s scoring 0/1/2, totals, partial segment, pause/resume/reset');

const upper=new Tracker();for(let i=0;i<=30;i++){const c=i<=15?Math.floor(i*27/15):27+Math.floor((i-15)*28/15);upper.update(m(i,c),i*1000);}const cap=upper.snapshot();assert.deepEqual(cap.intervals.map(r=>[r.pace,r.points]),[[108,2],[112,0]]);assert.equal(cap.fast,1);assert.equal(cap.great,1);assert.equal(cap.total,2);assert.equal(cap.max,4);console.log('PASS: 110 inclusive, 111+ zero, over-speed interval separately counted');

const {grade,normalize}=require('./coach.js');
for(const n of [5,10,15,20,25,30,35,40,45,50,55,60]){
 const c=new Tracker({interval:n,good:45,great:75});
 for(let i=0;i<=n;i++)c.update(m(i,i),i*1000);
 assert.equal(c.snapshot().segments,1);assert.equal(c.snapshot().total,1);assert.equal(c.snapshot().settings.interval,n);
 c.configure({interval:5,good:20,great:30});assert.equal(c.snapshot().settings.interval,n);
}
assert.equal(grade(44,{good:45,great:75}).points,0);assert.equal(grade(45,{good:45,great:75}).points,1);assert.equal(grade(75,{good:45,great:75}).points,2);assert.equal(grade(111,{good:45,great:75}).points,0);
assert.deepEqual(normalize({interval:7,good:105,great:40}),{interval:15,good:105,great:110});
console.log('PASS: all 12 intervals, custom thresholds and locked session');

const mixed=new Tracker({interval:5,good:40,great:70});
for(let i=0;i<=7;i++)mixed.update({...m(i,i),difficulty:'loose'},i*1000);
mixed.configure({interval:10,good:45,great:75},{seconds:7,count:7,difficulty:'strict'});
for(let i=8;i<=17;i++)mixed.update({...m(i,i),difficulty:'strict'},i*1000);
const mix=mixed.snapshot({seconds:17,count:17});
assert.deepEqual(mix.sections.map(x=>[x.difficulty,x.start,x.end,x.reps,x.total,x.max]),[['loose',0,7,7,1,2],['strict',7,17,10,1,2]]);
assert.equal(mix.total,2);assert.equal(mix.intervals[1].settings.interval,10);
console.log('PASS: live settings/difficulty split; elapsed, reps and existing points retained');

