const assert=require('node:assert/strict'),M=require('./motion-rules.js');
const h=[{x:.5,y:.8},{x:.46,y:.69},{x:.41,y:.60},{x:.39,y:.49},{x:.37,y:.38},
 ...[.48,.55,.62,.69].flatMap(x=>[{x,y:.61},{x,y:.52},{x:x+.035,y:.56},{x:x+.035,y:.65}])];
assert.equal(h.length,21);assert.equal(M.thumbsUp(h),true);
assert.deepEqual(M.points('strict',h,null,15,h),[h[4]]);
assert.deepEqual(M.points('moderate',h,null,15,h),[h[4],h[20]]);
assert.equal(M.points('loose',h,null,15,h).length,21);
const open=h.map(p=>({...p})); for(const i of [5,9,13,17])for(let j=1;j<=3;j++)open[i+j]={x:open[i].x,y:open[i].y-j*.06};
assert.equal(M.thumbsUp(open),false);assert.equal(M.points('strict',open,null,15,open).length,0);assert.equal(M.points('moderate',open,null,15,open).length,2);
const folded=h.map(p=>({...p}));folded[4]={x:.49,y:.65};assert.equal(M.thumbsUp(folded),false);
assert.deepEqual(M.points('strict',null,[],15,h),[]);
const pose=[];pose[21]={x:.4,y:.4,visibility:.8};pose[17]={x:.3,y:.3,visibility:.7};assert.deepEqual(M.points('moderate',null,pose,15,h),[pose[21],pose[17]]);
console.log('PASS: loose all points, standard thumb OR little finger, strict thumb only with curled four fingers and extended upward thumb; invalid/missing landmarks rejected');
