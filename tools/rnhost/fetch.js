(function(){
 var seen={};
 function ann(v,path,out){if(typeof v==='string'){if(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/.test(v))out[path.join('.')]=['Date'];return}if(v&&typeof v==='object'){Object.keys(v).forEach(function(k){ann(v[k],path.concat(String(k).replace(/\\/g,'\\\\').replace(/\./g,'\\.')),out)})}}
 function wrap(v){var o={};ann(v,[],o);var r={json:v};if(Object.keys(o).length)r.meta={values:o};return r}
 function resp(body,status){status=status||200;var t=typeof body==='string'?body:JSON.stringify(body);return {ok:status<400,status:status,statusText:'OK',headers:{get:function(k){return /content-type/i.test(k)?'application/json':null},forEach:function(){}},url:'',json:function(){return Promise.resolve(JSON.parse(t))},text:function(){return Promise.resolve(t)},clone:function(){return resp(body,status)},arrayBuffer:function(){return Promise.resolve(new ArrayBuffer(0))},blob:function(){return Promise.resolve({})}}}
 globalThis.fetch=function(url,opts){url=String(url&&url.url||url);
  var m=url.match(/\/trpc\/([^?]+)/);
  if(m){var procs=decodeURIComponent(m[1]).split(',');
   var out=procs.map(function(p){if(!seen[p]){seen[p]=1;print('API '+p+(p in __API?'':'  (MISSING)'))}
     var v=__API[p];var w=wrap(v===undefined?null:v);return {result:{data:w}}});
   return Promise.resolve(resp(out))}
  if(!seen[url]){seen[url]=1;print('FETCH '+url.slice(0,140))}
  return Promise.resolve(resp({}));
 };
globalThis.__myFetch=globalThis.fetch;
})();
globalThis.__patchRQ=function(){try{var rq=__r(4530).referralQueries;['myReferral','myReferralReward','rewardConfig','myReferralDepositProgress'].forEach(function(n){var o=rq[n];rq[n]=function(){var r=o.apply(this,arguments);return Object.assign({},r)}})}catch(e){print('RQERR '+e.message)}};__patchRQ();
globalThis.__stubRoute=function(k){try{var m=__r(886)(k);var d=Object.getOwnPropertyDescriptor(m,'default');print('STUB '+k+' desc '+JSON.stringify({c:d&&d.configurable,w:d&&d.writable}));Object.defineProperty(m,'default',{value:function(){return null},configurable:true,writable:true})}catch(e){print('STUBERR '+k+' '+e.message)}};
__stubRoute('./(main)/(tabs)/refer.tsx');
