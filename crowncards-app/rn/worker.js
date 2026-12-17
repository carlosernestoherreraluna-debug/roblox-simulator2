importScripts('fflate.js','rnhost.js','canvaskit.js','skiaweb.js','skhost.js');
var CKX,M,BR,CKP=CanvasKitInit({locateFile:function(f){return f}});
var PENDING=[],ASSETS={},AM=null,LAYQ=null,DBGQ=null,TQ=[];
onmessage=function(e){var d=e.data;
 if(d.type==='layout'){LAYQ=d.items;return}
 if(d.type==='touch'){TQ.push(d);return}
 if(d.type==='tap'){TQ.push(d);return}
 if(d.type==='dbg'){DBGQ=d.src;return}
 if(d.type==='view'){if(BR)BR.setView(d.nid,d.canvas,d.w,d.h,d.dpr);else PENDING.push(d);return}
 if(d.type==='start'){
  CKP.then(function(CK){CKX=CK;BR=createSkBridge(CK,SkiaWeb,{assets:ASSETS,log:function(l){postMessage({type:'log',l:l})},onError:function(e){postMessage({type:'log',l:'SKERR '+e})},onFrame:function(){}});
   PENDING.forEach(function(v){BR.setView(v.nid,v.canvas,v.w,v.h,v.dpr)});PENDING=[];
  return RNHost({skCall:function(s){return BR.skCall(s)},skBin:function(u){return BR.skBin(u)},print:function(l){if(l.indexOf('TREE ')===0)postMessage({type:'tree',json:l.slice(5)});else if(/^\s+at .*address at|^(API|TAP|TOUCH|DBG|JSERROR|EXC|RUNERR|LAYERR|UIERR|MAPERR|FRAMECBERR|UPFERR)/.test(l))postMessage({type:'log',l:l.slice(0,1800)})},printErr:function(){}})}).then(function(m){
   M=m;
   postMessage({type:'status',s:'Cargando archivos…'});
   Promise.all(['pre.js','boot.js'].map(function(f){return fetch(f).then(function(r){return r.arrayBuffer()})})).then(function(b){
    M.FS.writeFile('/pre.js',new Uint8Array(b[0]));M.FS.writeFile('/boot.js',new Uint8Array(b[1]));
    var bundle=d.bundle;
    if(d.zip){postMessage({type:'status',s:'Descomprimiendo…'});var fl=fflate.unzipSync(new Uint8Array(d.zip));Object.keys(fl).forEach(function(k){var bn=k.split('/').pop();if(bn==='index.android.bundle')bundle=fl[k];else{ASSETS[bn]=fl[k];if(/\.(png|webp|jpe?g)$/i.test(bn)){(AM=AM||{})[bn]=URL.createObjectURL(new Blob([fl[k]],{type:/png$/i.test(bn)?'image/png':/webp$/i.test(bn)?'image/webp':'image/jpeg'}))}if(/\.ttf$/i.test(bn))postMessage({type:'font',name:bn.replace(/\.ttf$/i,''),buf:fl[k].buffer.slice(0)})}})}
    if(AM)postMessage({type:'assets',map:AM});M.FS.writeFile('/b.js',bundle);M.FS.writeFile('/step.js','__step();');
    postMessage({type:'status',s:'Iniciando la app…'});
    var rc=M.ccall('rn_init','number',['string','string'],['/pre.js','/b.js']);
    rc+=M.ccall('rn_run','number',['string'],['/boot.js']);
    postMessage({type:'status',s:rc?'Error al iniciar':'Corriendo'});
    (function loop(){var pre=(BR.hasResolved()?'__skpoll();':'')+(LAYQ?'__layoutEvents('+JSON.stringify(LAYQ)+');':'');LAYQ=null;if(TQ.length){pre+=TQ.map(function(t){if(t.type==='tap')return '__tap('+t.tag+');';if(t.kind!=='start')return '';return '__touch('+t.tag+',"'+t.kind+'",'+t.x+','+t.y+','+t.lx+','+t.ly+');'}).join('');TQ=[]}if(DBGQ){M.FS.writeFile('/dbg.js',DBGQ);DBGQ=null;M.ccall('rn_run','number',['string'],['/dbg.js'])}M.FS.writeFile('/step.js',pre+'__step();');M.ccall('rn_run','number',['string'],['/step.js']);setTimeout(loop,0)})();
   });
  });
 }
};
