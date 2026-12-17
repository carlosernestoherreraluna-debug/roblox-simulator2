(function(){
 var seen={};
 function resp(body,status){status=status||200;var t=typeof body==='string'?body:JSON.stringify(body);return {ok:status<400,status:status,statusText:'OK',headers:{get:function(k){return /content-type/i.test(k)?'application/json':null},forEach:function(){}},url:'',json:function(){return Promise.resolve(JSON.parse(t))},text:function(){return Promise.resolve(t)},clone:function(){return resp(body,status)},arrayBuffer:function(){return Promise.resolve(new ArrayBuffer(0))},blob:function(){return Promise.resolve({})}}}
 globalThis.fetch=function(url,opts){url=String(url&&url.url||url);
  var m=url.match(/\/trpc\/([^?]+)/);
  if(m){var procs=decodeURIComponent(m[1]).split(',');
   var out=procs.map(function(p){if(!seen[p]){seen[p]=1;print('API '+p+(p in __API?'':'  (MISSING)'))}
     var v=__API[p];return {result:{data:{json:v===undefined?null:v}}}});
   return Promise.resolve(resp(out))}
  if(!seen[url]){seen[url]=1;print('FETCH '+url.slice(0,140))}
  return Promise.resolve(resp({}));
 };
globalThis.__myFetch=globalThis.fetch;
})();
