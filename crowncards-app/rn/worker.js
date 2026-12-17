importScripts('rnhost.js');
var M;
onmessage=function(e){var d=e.data;
 if(d.type==='start'){
  RNHost({print:function(l){if(l.indexOf('TREE ')===0)postMessage({type:'tree',json:l.slice(5)});else if(/^(JSERROR|EXC|RUNERR)/.test(l))postMessage({type:'log',l:l.slice(0,300)})},printErr:function(){}}).then(function(m){
   M=m;
   postMessage({type:'status',s:'Cargando archivos…'});
   Promise.all(['pre.js','boot.js'].map(function(f){return fetch(f).then(function(r){return r.arrayBuffer()})})).then(function(b){
    M.FS.writeFile('/pre.js',new Uint8Array(b[0]));M.FS.writeFile('/boot.js',new Uint8Array(b[1]));
    M.FS.writeFile('/b.js',new Uint8Array(d.bundle));M.FS.writeFile('/step.js','__step();');
    postMessage({type:'status',s:'Iniciando la app…'});
    var rc=M.ccall('rn_init','number',['string','string'],['/pre.js','/b.js']);
    rc+=M.ccall('rn_run','number',['string'],['/boot.js']);
    postMessage({type:'status',s:rc?'Error al iniciar':'Corriendo'});
    (function loop(){M.ccall('rn_run','number',['string'],['/step.js']);setTimeout(loop,0)})();
   });
  });
 }
};
