const assert=require('node:assert/strict'),{poseAt,guidance,Tracker}=require('./coach.js');
for(const mode of ['ear','shoulder','outer'])for(const hand of ['left','right']){
 const a=poseAt(0,mode,hand),b=poseAt(1,mode,hand),c=poseAt(2,mode,hand);
 assert.equal(a.x,c.x);assert.equal(a.x+b.x,120);assert.equal(b.count,1);assert.equal(c.count,2);
}
assert.equal(poseAt(0,'ear','right').y,20);
assert.ok(poseAt(0,'outer','right').x<poseAt(0,'shoulder','right').x);
assert.match(guidance(59),/跟著/);assert.match(guidance(60),/非常好/);assert.match(guidance(66),/非常好/);assert.match(guidance(67),/很好/);assert.match(guidance(69),/太棒/);assert.match(guidance(72),/太棒/);
let t=new Tracker(),m=(sec,count,running=true,exercise='ear')=>({seconds:sec,count,running,exercise,coachHand:'right'});
let result=[];for(let i=0;i<=16;i++){let msg=t.update(m(i,i),i*1000);if(msg)result.push(msg);}assert.equal(result.length,2);assert.match(result[0],/非常好/);
t.update(m(16,16,false),16500);assert.equal(t.elapsed(22000),16.5);assert.equal(t.running,false);
t.update(m(16,16,true,'outer'),23000);assert.equal(t.exercise,'outer');assert.equal(t.elapsed(24000),17);
t.reset();assert.equal(t.elapsed(24000),0);
console.log('PASS: 3 modes, both hands, 1 crossing/sec, 59/60/66/67/69/72 thresholds, 8s interval, pause/resume/reset');
