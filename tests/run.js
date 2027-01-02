// Runs every check against a local copy of the site: node tests/run.js   (needs Playwright with Chromium: npm i playwright, outside this folder)
// PLAYWRIGHT=/path/to/playwright if it is installed elsewhere. Nothing here is loaded by the site.
const {spawn}=require('child_process'),p=require('path');const D=__dirname;
const J=[['features','kiosk'],['features','film'],['features','kids'],['safety','gl'],['safety','sw'],['flows','race'],['flows','look'],['flows','desk'],['idle','film'],['idle','qr'],['idle','medal'],['idle','geo'],['idle','en'],['idle','batt']];
const srv=spawn(process.execPath,[p.join(D,'server.js')],{stdio:'inherit'});let bad=0;
const one=([f,a])=>new Promise(r=>{let o='';const c=spawn(process.execPath,[p.join(D,f+'.js'),a]);const t=setTimeout(()=>c.kill(),90000);c.stdout.on('data',x=>o+=x);c.stderr.on('data',x=>o+=x);c.on('close',k=>{clearTimeout(t);if(k||/^FAIL/m.test(o))bad++;console.log(`== ${f} ${a}: ${k||/^FAIL/m.test(o)?'FAILED':'ok'}\n${o.trim()}`);r()})});
(async()=>{await new Promise(r=>setTimeout(r,600));await one(J[4]);const q=J.filter((_,i)=>i!==4);await Promise.all([0,1,2,3].map(async()=>{while(q.length)await one(q.shift())}));srv.kill();console.log(bad?bad+' group(s) failed':'all groups passed');process.exit(bad?1:0)})();
