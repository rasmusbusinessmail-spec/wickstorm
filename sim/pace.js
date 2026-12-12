// node pace.js [index.html] [maxRuns] [seconds] [opts-json]  -> prints one line per Rekindle, then milestones
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const F=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html')),RUNS=+process.argv[3]||400,SEC=+process.argv[4]||280,OPTS=process.argv[5]||'{}';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:390,height:844}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(o=>{sessionStorage.setItem('ws-go','1');localStorage.clear();window.requestAnimationFrame=()=>0;window.PACE_OPTS=JSON.parse(o)},OPTS);
 await p.route(/supabase|jsdelivr/,r=>r.abort());await p.goto('file://'+F);await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.getElementById('modal').hidden=true;window.toast=()=>{}});
 await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'pace-page.js'),'utf8')});
 const t0=Date.now();
 for(let r=0;r<RUNS&&(Date.now()-t0)/1000<SEC;r++){const row=await p.evaluate(()=>PACE_STEP());if(row.done){console.log('reached stop stage');break}console.log(JSON.stringify(row));if(errs.length)break}
 console.log('MILESTONES (active hours)',JSON.stringify(await p.evaluate(()=>PACE_ST.mile)));console.log('errors',errs.slice(0,3));await b.close()})();
