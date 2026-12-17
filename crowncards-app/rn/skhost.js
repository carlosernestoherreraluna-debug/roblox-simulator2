// Lado "V8" del puente Skia: ejecuta llamadas de Hermes contra RN-Skia web (CanvasKit).
(function(G){
G.createSkBridge=function(CK,SW,opts){
 opts=opts||{};
 var Skia=SW.JsiSkApi(CK);
 var _fu=Skia.Data.fromURI;Skia.Data.fromURI=function(u){if(opts.log)opts.log('URILOG '+u);return _fu.apply(Skia.Data,arguments)};
 var nextId=2,T={},binT={},nextBin=1,views={},nextTok=1,resolved=[];
 var T0=Skia;T[0]=Skia;
 // Recorder extendido con la interfaz del recorder nativo
 var recId=1;
 Skia.Recorder=function(){var r=new SW.Recorder();var id=recId++;r.getId=function(){return id};r.play=function(){};r.applyUpdates=function(){};r.reset=function(){r.commands.length=0};r.dispose=function(){};return r};
 var SkiaViewApi={
  setJsiProperty:function(nid,name,v){var vw=views[nid]||(views[nid]={});vw[name]=v;vw.dirty=true;schedule(nid)},
  requestRedraw:function(nid){var vw=views[nid]||(views[nid]={});vw.dirty=true;schedule(nid)},
  applyUpdates:function(){},registerView:function(){},unregisterView:function(){},
  makeImageSnapshot:function(){return null},callJsiMethod:function(){return null}
 };
 T[1]=SkiaViewApi;
 function schedule(nid){var vw=views[nid];if(vw.sched)return;vw.sched=true;(opts.raf||setTimeout)(function(){vw.sched=false;draw(nid)},0)}
 function draw(nid){var vw=views[nid];if(!vw||!vw.surface||!vw.dirty)return;vw.dirty=false;
  try{var sc=vw.surface,ck=sc.getCanvas();ck.clear(CK.TRANSPARENT);ck.save();ck.scale(vw.dpr,vw.dpr);
   var canvas=new SW.JsiSkCanvas(CK,ck);
   if(vw.recorder){var pool=vw.pool||(vw.pool=[]);var ctx=SW.createDrawingContext(Skia,pool,canvas);SW.replay(ctx,vw.recorder.commands);if(ctx.dispose)ctx.dispose()}
   else if(vw.picture){canvas.drawPicture(vw.picture)}
   ck.restore();sc.flush();
   if(vw.canvas&&vw.canvas.getContext&&typeof ImageData!=='undefined'){var W=vw.canvas.width,Hh=vw.canvas.height,px=sc.makeImageSnapshot().readPixels(0,0,{width:W,height:Hh,colorType:CK.ColorType.RGBA_8888,alphaType:CK.AlphaType.Unpremul,colorSpace:CK.ColorSpace.SRGB});if(px){var cx=vw.ctx||(vw.ctx=vw.canvas.getContext('2d'));cx.putImageData(new ImageData(new Uint8ClampedArray(px.buffer,px.byteOffset,px.length),W,Hh),0,0)}}
   vw.drawn=(vw.drawn||0)+1;if(opts.onFrame)opts.onFrame(nid)}catch(e){if(opts.onError)opts.onError('draw '+nid+': '+(e&&e.stack||e))}}
 function setView(nid,canvas,w,h,dpr){var vw=views[nid]||(views[nid]={});vw.dpr=dpr;vw.canvas=canvas;canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
  if(vw.surface)vw.surface.delete();vw.surface=opts.makeSurface?opts.makeSurface(canvas,canvas.width,canvas.height):CK.MakeSWCanvasSurface(canvas);vw.dirty=true;schedule(nid)}
 function kind(o){var m=[],p=[],seen={};var cur=o;var guard=0;
  while(cur&&cur!==Object.prototype&&guard++<8){Object.getOwnPropertyNames(cur).forEach(function(k){if(seen[k]||k==='constructor'||k==='then'||k==='CanvasKit'||k==='ref'||k==='isDeleted'||k==='_ref')return;seen[k]=1;var d=Object.getOwnPropertyDescriptor(cur,k);if(typeof d.value==='function')m.push(k);else p.push(k)});cur=Object.getPrototypeOf(cur)}
  return {m:m,p:p}}
 function isPlain(o){var pr=Object.getPrototypeOf(o);return pr===Object.prototype||pr===null}
 function enc(v){
  if(v===undefined)return {$u:1};if(v===null)return null;var t=typeof v;
  if(t==='number'){return isFinite(v)?v:{$n:String(v)}}
  if(t==='string'||t==='boolean')return v;
  if(t==='bigint')return Number(v);
  if(t==='function'){var id=nextId++;T[id]=v;return {$h:id,$k:{m:['call'],p:[]},$fn:1}}
  if(typeof v.then==='function'){var tok=nextTok++;v.then(function(r){resolved.push({tok:tok,v:enc(r)})},function(e){resolved.push({tok:tok,err:String(e)})});return {$p:tok}}
  if(ArrayBuffer.isView(v)){return {$a:Array.prototype.slice.call(v),$t:v.constructor.name}}
  if(Array.isArray(v))return v.map(enc);
  if(isPlain(v)){var o={};for(var k in v)o[k]=enc(v[k]);return o}
  var id=nextId++;T[id]=v;return {$h:id,$k:kind(v)}}
 function dec(v){
  if(v===null||typeof v!=='object')return v;
  if(Array.isArray(v))return v.map(dec);
  if(v.$u)return undefined;if(v.$n)return Number(v.$n);if(v.$f)return function(){};
  if(v.$h!==undefined)return T[v.$h];
  if(v.$b!==undefined){var b=binT[v.$b];var C=G[v.$t]||Uint8Array;return new C(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))}
  var o={};for(var k in v)o[k]=dec(v[k]);return o}
 function skCall(s){var q=JSON.parse(s),r;
  try{
   if(q.op==='root'){var obj=T[q.id];r=enc2(q.id,obj)}
   else if(q.op==='call'){var tg=T[q.id];var a=q.args.map(dec);r=enc(q.name==='call'&&q.fn?tg.apply(null,a):tg[q.name].apply(tg,a))}
   else if(q.op==='get'){r=enc(T[q.id][q.name])}
   else if(q.op==='set'){T[q.id][q.name]=dec(q.v);r={$u:1}}
   else if(q.op==='free'){q.ids.forEach(function(i){delete T[i]});r=null}
   else if(q.op==='take'){var x=resolved;resolved=[];r=x}
   return JSON.stringify({r:r})}
  catch(e){return JSON.stringify({e:String(e&&e.message||e)+' @'+q.name})}}
 function enc2(id,obj){return {$h:id,$k:kind(obj)}}
 function skBin(u8){var id=nextBin++;binT[id]=u8;return id}
 return {skCall:skCall,skBin:skBin,setView:setView,views:views,Skia:Skia,hasResolved:function(){return resolved.length}}
};
})(typeof self!=='undefined'?self:globalThis);
