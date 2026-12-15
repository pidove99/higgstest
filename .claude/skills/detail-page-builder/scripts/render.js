const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const s of [1,2]){const p=await b.newPage({viewport:{width:1000,height:1000},deviceScaleFactor:s});
await p.goto('file://'+process.argv[2]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:process.argv[3]+(s==2?'@2x':'')+'.png',fullPage:true});}
await b.close();})();
