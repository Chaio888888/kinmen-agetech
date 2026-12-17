const assert=require('node:assert/strict'),{poseAt,guidance,Tracker}=require('./coach.js');
for(const mode of ['ear','shoulder','outer'])for(const hand of ['left','right']){
 const a=poseAt(0,mode,hand),b=poseAt(1,mode,hand),c=poseAt(2,mode,hand);
 assert.equal(a.x,c.x);assert.equal(a.x+b.x,120);assert.equal(b.count,1);assert.equal(c.count,2);
}
assert.equal(poseAt(0,'ear','right').y,20);
assert.ok(poseAt(0,'outer','right').x<poseAt(0,'shoulder','right').x);
assert.match(guidance(59),/跟著/);assert.match(guidance(60),/非常好/);assert.match(guidance(66),/非常好/);assert.match(guidance(67),/很好/);assert.match(guidance(69),/太棒/);assert.match(guidance(72),/太棒/);
let t=new Tracker(),m=(sec,count,running=true,exercise='ear')=>({seconds:sec,count,running,exercise,coachHand:'right'});
let result=[];for(let i=0;i<=30;i++){let msg=t.update(m(i,i),i*1000);if(msg)result.push({i,msg});}assert.equal(result.length,2);assert.match(result[0].msg,/非常好/);assert.deepEqual(result.map(x=>x.i),[15,30]);
t.update(m(30,30,false),30500);assert.equal(t.elapsed(32000),30.5);assert.equal(t.running,false);
t.update(m(30,30,true,'outer'),33000);assert.equal(t.exercise,'outer');assert.equal(t.elapsed(34000),31);
t.reset();assert.equal(t.elapsed(34000),0);
console.log('PASS: 3 modes, both hands, 1 crossing/sec, 59/60/66/67/69/72 thresholds, 15s interval, pause/resume/reset');
