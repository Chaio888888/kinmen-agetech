const {chromium}=require("playwright"), assert=require("node:assert/strict"), {spawn}=require("node:child_process");
(async()=>{
 const port=18106,server=spawn('python',['-m','http.server',String(port),'--bind','127.0.0.1','--directory',__dirname],{stdio:'ignore'});
 let browser;
 try {
 const u='http://127.0.0.1:'+port+'/';
 for(let i=0;i<35;i++){try{if((await fetch(u)).ok)break;}catch{} await new Promise(r=>setTimeout(r,80));}
 browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:390,height:845}});
 const a=await ctx.newPage(),b=await ctx.newPage(),c=await ctx.newPage();
 const errors=[];a.on('pageerror',e=>errors.push(e.message));
 await Promise.all([a,b,c].map(p=>p.goto(u)));
 assert.equal(await a.locator('#tabs button').count(),5);
 await a.click('#start');assert.equal(await a.locator('.card').count(),1);
 await b.click('#start');await a.waitForFunction(()=>document.querySelectorAll('.card').length===2);
 await c.locator('#tabs button').nth(1).click();await c.click('#start');assert.equal(await c.locator('.card').count(),1);
 await b.click('#leave');await a.waitForFunction(()=>document.querySelectorAll('.card').length===1);
 for(let i=0;i<7;i++)await a.click('#add');
 assert.equal(await a.locator('.card').count(),8);
 await a.click('#add');
 assert.equal(await a.locator('.card').count(),1);
 assert.equal(await a.locator('[data-avatar]').count(),8);
 assert.equal(await a.locator('[data-self]').count(),1);
 assert.match(await a.locator('#headCount').textContent(),/只顯示自己的完整數據/);
 assert.equal(await a.evaluate(()=>document.documentElement.scrollWidth),390);
 await a.screenshot({path:'Kinmen_V10.06_9人畫面.png',fullPage:true});
 await a.click('#resetDemo');assert.equal(await a.locator('[data-avatar]').count(),0);
 await c.click('#solo');await Promise.all([c.waitForURL('**/play.html?route=1'),c.click('#start')]);await c.waitForFunction(()=>document.querySelector('#origin').textContent==='小金門');assert.deepEqual(errors,[]);
 console.log('PASS: 5 routes, 1/2 tab sync, route isolation, exit, 8 cards, 9-person compact layout, local solo route, mobile width');
 } finally {await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
