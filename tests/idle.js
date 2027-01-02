const S=require('os').tmpdir()+'/tracker-shots/';
const {start,enter,sleep}=require('./enter');(async()=>{const {b,p,log}=await start({nogl:true,fast:1,vp:{width:1280,height:720}});
const ev=(s,a)=>p.evaluate(s,a);const s=()=>ev(()=>({idle:document.querySelector('#idle2').className,modal:document.querySelectorAll('.modal.on').length,medal:!document.querySelector('#medal').hidden,film:document.querySelector('#vfilm').className,arc:!!document.querySelector('.apc')?.checkVisibility(),lang:document.documentElement.lang,theme:document.documentElement.dataset.theme,body:document.body.className,scroll:document.querySelector('.panel').scrollTop}));
for(const mode of process.argv.slice(2)){await enter(p,/kids|medal/.test(mode)?'k':'a');
if(mode==='film')await ev(async()=>{document.querySelector('#cineBtn').click();const v=document.querySelector('#vfV');await new Promise(r=>setTimeout(r,800));v.play=()=>Promise.reject(new Error('stuck'));v.pause()});
if(mode==='qr')await ev(()=>document.querySelector('#qrBtn').click());
if(mode==='medal')await ev(()=>__h9.medalOpen());
if(mode==='batt')await ev(()=>document.querySelector('#battBtn').click());
if(mode==='geo'){await ev(()=>document.querySelector('#arcBtn').click());await sleep(500);await ev(()=>document.querySelector('.apc.geo').click())}
if(mode==='en')await ev(()=>{document.querySelector('.panel').scrollTop=500;document.querySelector('#themeBtn').click();document.querySelector('#langBtn').click()});
await ev(()=>{window.__F=3000;window.dispatchEvent(new WheelEvent('wheel'))});
// back to a clean start screen (a paused film is first closed by its watchdog, about 15 s)
await p.waitForFunction(()=>document.querySelector('#idle2').classList.contains('on'),null,{timeout:30000}).catch(()=>{});await sleep(800);const e=await s();
const good=/\bon\b/.test(e.idle)&&!e.modal&&!e.medal&&!/\bon\b/.test(e.film)&&!e.arc&&e.lang==='ar'&&e.scroll===0;console.log(good?'PASS':'FAIL','clean start screen after: '+mode,good?'':JSON.stringify(e));if(!good)process.exitCode=1}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)})
