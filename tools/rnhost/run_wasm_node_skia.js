process.on("uncaughtException",e=>{console.log("UNCAUGHT",String(e&&e.message||e).slice(0,500),String(e&&e.stack||"").slice(0,800).split("\n").map(l=>l.slice(0,160)).join("\n"));process.exit(1)});
const fs=require('fs'),vm=require('vm');
const CKInit=require('./skia_pkg/node_modules/canvaskit-wasm');
vm.runInThisContext(fs.readFileSync('skia_pkg/skiaweb.js','utf8'));vm.runInThisContext(fs.readFileSync('skia_pkg/skhost.js','utf8'));
const f=require('./hermes_wasm/bin/rnhost.js');
(async()=>{
 const CK=await CKInit({locateFile:p=>'skia_pkg/node_modules/canvaskit-wasm/bin/'+p});
 const errs=[];const br=createSkBridge(CK,SkiaWeb,{raf:fn=>setTimeout(fn,0),onError:e=>errs.push(e),makeSurface:(c,w,h)=>CK.MakeSurface(w,h)});
 const sizes={1000001:[137,297],1000002:[48,92],1000003:[402,874]};
 for(const k in sizes)br.setView(+k,{},sizes[k][0],sizes[k][1],2);
 let calls=0;
 const m=await f({print:l=>{if(l.startsWith('TREE ')){fs.writeFileSync('tree_live.json',l.slice(5))}else if(/JSERR|EXC|RUNERR|Skia:/.test(l))console.log(l.slice(0,300))},printErr:l=>console.log(l.slice(0,200)),
  skCall:s=>{calls++;return br.skCall(s)},skBin:u8=>br.skBin(u8)});
 m.FS.writeFile('/pre.js',fs.readFileSync('host/pre_sk.js'));
 m.FS.writeFile('/b.js',fs.readFileSync('c3/base/assets/index.android.bundle'));
 m.FS.writeFile('/boot.js',fs.readFileSync('host/boot_full.js'));
 console.log('init',m.ccall('rn_init','number',['string','string'],['/pre.js','/b.js']));
 console.log('boot',m.ccall('rn_run','number',['string'],['/boot.js']));
 for(let i=0;i<300;i++){
   m.FS.writeFile('/step.js',(br.hasResolved()?'__skpoll();':'')+'__step();');
   m.ccall('rn_run','number',['string'],['/step.js']);
   await new Promise(r=>setTimeout(r,0));
 }
 console.log('calls',calls,'errs',errs.length,errs.slice(0,3));
 for(const k in sizes){const v=br.views[k];console.log(k,'drawn',v.drawn,'has rec',!!v.recorder,'pic',!!v.picture);
  if(v.surface){fs.writeFileSync('view_'+k+'.png',Buffer.from(v.surface.makeImageSnapshot().encodeToBytes()))}}
})();
