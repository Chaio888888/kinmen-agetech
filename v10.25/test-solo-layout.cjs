const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 for(const [width,height] of [[320,500],[390,650],[430,740]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/v10.25/play.html');
  await page.evaluate(()=>{cameraReady=true;run=true;count=99;elapsed=73;dist=22.8;swingKcal=1.234;full(true);$('coachActual').textContent='本段 88 次/分 · 1 分';$('coachCue').textContent='非常好，保持節奏！';$('cue').textContent='左邊未到達，再拉大一點';$('feedback').textContent='👍 GOOD';});
  await page.waitForTimeout(100);
  const result=await page.evaluate(()=>{
    const ids=['soloTop','liveDifficulty','coachOverlay','soloPrompt','cameraPanel','soloRoute','navMini','routePanel','soloFinish','swingLive','loadLive','exit'];
    const rect=id=>{const r=document.getElementById(id).getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
    const boxes=Object.fromEntries(ids.map(id=>[id,rect(id)]));
    const rows=['soloTop','liveDifficulty','coachOverlay','soloPrompt','cameraPanel','soloRoute','soloFinish'];
    const disjoint=rows.every((id,i)=>!i||boxes[rows[i-1]].bottom<=boxes[id].top+1);
    const within=ids.every(id=>boxes[id].left>=-1&&boxes[id].right<=innerWidth+1);
    return {boxes,disjoint,within,scroll:document.querySelector('main').scrollHeight>document.querySelector('main').clientHeight,energy:document.getElementById('swingLive').textContent,coachFont:getComputedStyle(document.getElementById('coachCue')).fontSize};
  });
  assert.equal(result.disjoint,true,JSON.stringify(result));assert.equal(result.within,true,JSON.stringify(result));assert.equal(result.scroll,true);assert.match(result.energy,/1\.234 kcal/);assert.ok(parseFloat(result.coachFont)>=18);
  assert.ok(result.boxes.routePanel.right<=result.boxes.navMini.left);assert.ok(result.boxes.exit.right<=result.boxes.swingLive.left);
  await page.locator('#exit').scrollIntoViewIfNeeded();assert.ok(await page.locator('#exit').isVisible());assert.ok(await page.locator('#swingLive').isVisible());
  if(width===390){await page.screenshot({path:'/tmp/kinmen-bottom.png'});await page.evaluate(()=>document.querySelector('main').scrollTop=0);await page.screenshot({path:'/tmp/kinmen-top.png'});}
  await page.evaluate(()=>{run=false;full(false)});
  assert.equal(await page.locator('#soloLayout').isVisible(),false);assert.equal(await page.locator('#profileSettings').isVisible(),true);assert.ok(await page.locator('#cameraStage #coachOverlay').count());assert.ok(await page.locator('#routePanel #swingLive').count());assert.deepEqual(errors,[]);
  console.log('PASS',width,height,'no overlap, scroll, calorie + exit, setup restored');
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
