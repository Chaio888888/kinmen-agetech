const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
 for(const width of [320,390,430]){
  const context=await browser.newContext({viewport:{width,height:740},isMobile:true,hasTouch:true});
  await context.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const url='http://127.0.0.1:8765/v10.25/';
  const verify=async(frame,label)=>{
   for(const id of ['profileSettings','designDetails','calibrationSettings']){await frame.locator('#'+id+' > summary').click();assert.equal(await frame.locator('#'+id).getAttribute('open'),'');}
   const report=await frame.locator('body').evaluate(b=>{
    const w=document.documentElement.clientWidth;
    const els=[...document.querySelectorAll('.settings input,.settings select,.profileGrid label,.designField select,.material input,.material select,#loadSlider,.parameterLink')].filter(e=>e.getClientRects().length);
    return {w,scroll:document.documentElement.scrollWidth,over:els.filter(e=>{const r=e.getBoundingClientRect();return r.left<-.5||r.right>w+.5}).map(e=>e.id||e.textContent.slice(0,20)),n:els.length,profile:document.querySelector('#profileSummary').textContent}
   });
   assert.equal(report.over.length,0,JSON.stringify(report));assert.ok(report.scroll<=report.w+1,JSON.stringify(report));assert.ok(report.n>=25);
   for(const id of ['pAge','pHeight','pWeight','pSex','pIntensity','actualLoad','assessmentGoal','d_step','d_goal','d_ship','d_weather','d_reward','d_direction','d_limit','d_difficulty','d_load','coachInterval','coachGood','coachGreat','preset0','preset1','preset2','preset3','face','earMargin','width','outerWidth','tol','framing'])assert.equal(await frame.locator('#'+id).isVisible(),true,id);
   assert.equal(await frame.locator('a[href="student-prompt.html"]').isVisible(),true);
   console.log('PASS',width,label,report);
  };
  await page.goto(url+'play.html?route=1');await page.locator('#profileSettings summary').waitFor();
  // Close default-open design before common check; then set personal values.
  await page.locator('#designDetails summary').click();
  await verify(page,'single');
  await page.locator('#pAge').fill('63');await page.locator('#pHeight').fill('172');await page.locator('#pWeight').fill('77');
  await page.locator('#pSex').selectOption('女');
  assert.equal(await page.locator('#camera').getAttribute('data-next'),'yellow');
  await page.locator('#coachInterval').selectOption('10');await page.locator('#coachGood').selectOption('45');await page.locator('#coachGreat').selectOption('75');
  await page.evaluate(()=>{cameraReady=true;document.getElementById('start').disabled=false;window.kinmenGuideSteps()});assert.equal(await page.locator('#start').getAttribute('data-next'),'red');assert.equal(await page.locator('#camera').getAttribute('data-next'),'');
  await page.goto(url+'index.html');
  await page.locator('#demoMode').click();await page.locator('#tabs button').nth(1).click();await page.locator('#start').click();
  const frame=page.frameLocator('#localGame');await frame.locator('#profileSettings summary').waitFor();
  await verify(frame,'multi');
  assert.equal(await frame.locator('#camera').getAttribute('data-next'),'yellow');
  assert.equal(await frame.locator('#coachInterval').inputValue(),'10');assert.equal(await frame.locator('#coachGood').inputValue(),'45');assert.equal(await frame.locator('#coachGreat').inputValue(),'75');
  await frame.locator('#camera').evaluate(()=>{cameraReady=true;document.getElementById('start').disabled=false;window.kinmenGuideSteps()});assert.equal(await frame.locator('#start').getAttribute('data-next'),'red');assert.equal(await frame.locator('#camera').getAttribute('data-next'),'');
  await frame.locator('#camera').evaluate(()=>{cameraReady=false;document.getElementById('start').disabled=true;window.kinmenGuideSteps()});
  assert.equal(await frame.locator('#pAge').inputValue(),'63');assert.equal(await frame.locator('#pHeight').inputValue(),'172');assert.equal(await frame.locator('#pWeight').inputValue(),'77');
  assert.equal(await frame.locator('#pSex').inputValue(),'女');assert.equal(await frame.locator('#d_route').inputValue(),'1');assert.equal(await frame.locator('#d_route').isDisabled(),true);
  await frame.locator('#randomDesign').click();assert.equal(await frame.locator('#d_route').inputValue(),'1');
  await frame.locator('#applyDesign').click();
  // wait for resize message to make the full settings visible within the parent page.
  await page.waitForFunction(()=>{const f=document.querySelector('#localGame');return f.clientHeight>=f.contentDocument.querySelector('main').scrollHeight-2});
  assert.equal(await page.locator('body').evaluate(b=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true);
  await frame.locator('#demo').click();
  await page.waitForFunction(()=>document.body.classList.contains('game-running'));
  assert.equal(await frame.locator('#profileSettings').isVisible(),false);
  assert.equal(await frame.locator('#soloLayout').isVisible(),true);
  assert.equal(await frame.locator('#soloLayout #cameraStage .stats').count(),0);
  assert.equal(await frame.locator('#soloRoute #navMini').isVisible(),true);
  assert.equal(await frame.locator('#soloFinish #swingLive').isVisible(),true);
  await page.waitForFunction(()=>{const f=document.querySelector('#localGame');return f.clientHeight>=f.contentDocument.querySelector('main').scrollHeight-2});
  assert.ok(await page.locator('body').evaluate(()=>document.documentElement.scrollHeight>innerHeight));
  await frame.locator('#exit').click();
  await page.waitForFunction(()=>!document.body.classList.contains('game-running'));
  assert.equal(await frame.locator('#resultPanel').isVisible(),true);
  await frame.locator('#resultClose').click();
  await frame.locator('#profileSettings').waitFor();assert.equal(await frame.locator('#pWeight').inputValue(),'77');
  assert.deepEqual(errors,[]);
  await context.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
