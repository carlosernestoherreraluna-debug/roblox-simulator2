// ---- Puente Skia real (Hermes -> V8/CanvasKit) ----
var __skp={};
function __skinvoke(q){var r=JSON.parse(__skcall(JSON.stringify(q)));if(r.e)throw new Error('Skia: '+r.e);return r.r}
function __skenc(v){
 if(v===undefined)return {$u:1};if(v===null)return null;var t=typeof v;
 if(t==='number')return isFinite(v)?v:{$n:String(v)};
 if(t==='string'||t==='boolean')return v;
 if(t==='function'){return {$f:1}}
 if(v.__skh!==undefined)return {$h:v.__skh};
 if(v instanceof ArrayBuffer)return {$b:__skbin(v,0,v.byteLength),$t:'Uint8Array'};
 if(ArrayBuffer.isView(v))return {$b:__skbin(v.buffer,v.byteOffset,v.byteLength),$t:v.constructor.name};
 if(Array.isArray(v))return v.map(__skenc);
 var o={};for(var k in v){o[k]=__skenc(v[k])}return o}
var __skH={};
function __skdec(v){
 if(v===null||typeof v!=='object')return v;
 if(Array.isArray(v))return v.map(__skdec);
 if(v.$u)return undefined;if(v.$n)return Number(v.$n);
 if(v.$p!==undefined){return new Promise(function(res,rej){__skp[v.$p]={res:res,rej:rej}})}
 if(v.$a!==undefined){var C=globalThis[v.$t];return C?new C(v.$a):v.$a}
 if(v.$h!==undefined){return __skhandle(v.$h,v.$k,v.$fn)}
 var o={};for(var k in v)o[k]=__skdec(v[k]);return o}
function __skhandle(id,k,isfn){
 if(isfn){var f=function(){return __skdec(__skinvoke({op:'call',id:id,name:'call',fn:1,args:[].slice.call(arguments).map(__skenc)}))};f.__skh=id;return f}
 if(__skH[id])return __skH[id];
 var o={__skh:id};__skH[id]=o;
 k.m.forEach(function(n){o[n]=function(){return __skdec(__skinvoke({op:'call',id:id,name:n,args:[].slice.call(arguments).map(__skenc)}))}});
 k.p.forEach(function(n){try{Object.defineProperty(o,n,{get:function(){return __skdec(__skinvoke({op:'get',id:id,name:n}))},set:function(v){__skinvoke({op:'set',id:id,name:n,v:__skenc(v)})},enumerable:true,configurable:true})}catch(e){}});
 var dispose=o.dispose;if(typeof dispose==='function'){o.dispose=function(){var r=dispose.apply(o,arguments);return r}}
 return o}
function __skroot(id){return __skdec(__skinvoke({op:'root',id:id}))}
function __skpoll(){var x=__skinvoke({op:'take'});x.forEach(function(it){var p=__skp[it.tok];if(!p)return;delete __skp[it.tok];if(it.err)p.rej(new Error(it.err));else p.res(__skdec(it.v))})}
globalThis.__skpoll=__skpoll;

var global=globalThis;globalThis.global=globalThis;globalThis.window=globalThis;globalThis.self=globalThis;
globalThis.__DEV__=false;
var __timers=[],__tid=1;
globalThis.setTimeout=function(f,ms){var id=__tid++;__timers.push({id:id,f:f,t:ms||0});return id};
globalThis.clearTimeout=function(id){__timers=__timers.filter(function(t){return t.id!==id})};
globalThis.setInterval=globalThis.setTimeout;globalThis.clearInterval=globalThis.clearTimeout;
globalThis.setImmediate=function(f){return setTimeout(f,0)};globalThis.clearImmediate=clearTimeout;
globalThis.requestAnimationFrame=function(f){return setTimeout(function(){f(Date.now())},16)};globalThis.cancelAnimationFrame=clearTimeout;
globalThis.queueMicrotask=function(f){Promise.resolve().then(f)};
globalThis.__mq=[];globalThis.__tick=function(){__drain();var guard=0,ran=0;while(__mq.length&&guard++<10000){ran=1;var f=__mq.shift();if(guard>9990){print('MQ-LOOP '+f.name+' '+String(f).slice(0,80));}try{f()}catch(e){print('MQERR',e&&e.message,String(e&&e.stack).split('\n').slice(0,6).join(' | '))}}if(!__timers.length)return !!ran;if(!__timers.length)return false;__timers.sort(function(a,b){return a.t-b.t});var t=__timers.shift();try{t.f()}catch(e){print('TIMER ERR',e&&e.message)}return true};
globalThis.performance={now:function(){return Date.now()}};
globalThis.console={log:function(){print.apply(null,['LOG'].concat([].map.call(arguments,String)))},warn:function(){print.apply(null,['WARN'].concat([].map.call(arguments,String)))},error:function(){print.apply(null,['ERROR'].concat([].map.call(arguments,String)))},info:function(){},debug:function(){},trace:function(){}};
globalThis.nativeLoggingHook=function(m,l){print('NATIVELOG',m)};
globalThis.process={env:{NODE_ENV:'production'}};
globalThis.__fbBatchedBridge={callFunctionReturnFlushedQueue(){return null},invokeCallbackAndReturnFlushedQueue(){return null},flushedQueue(){return null},callFunctionReturnResultAndFlushedQueue(){return null}};
globalThis.RN$Bridgeless=true;
var __mods={};
var __consts={
 PlatformConstants:{isTesting:false,reactNativeVersion:{major:0,minor:81,patch:0},osVersion:'26.0',interfaceIdiom:'phone',systemName:'iOS',forceTouchAvailable:false,Version:34,Release:'14',Model:'iPhone',Brand:'Apple'},
 DeviceInfo:{Dimensions:{window:{width:402,height:874,scale:3,fontScale:1},screen:{width:402,height:874,scale:3,fontScale:1}}},
 SourceCode:{scriptURL:'app.bundle'},
 I18nManager:{isRTL:false,doLeftAndRightSwapInRTL:true,localeIdentifier:'en_US'},
 Appearance:{},
 StatusBarManager:{HEIGHT:54,DEFAULT_BACKGROUND_COLOR:0},
 ImageLoader:{},
};
function mkMod(name){var c=__consts[name]||{};var target={getConstants:function(){return c}};
 return new Proxy(target,{get:function(t,p){if(p in t)return t[p];if(typeof p==='symbol')return undefined;if(p in c)return c[p];if(/^(add\w*(Listener|Subscription|Observer)|subscribe\w*)$/.test(p))return function(){return {remove:function(){},unsubscribe:function(){}}};return function(){var a=arguments;var cb=a[a.length-1];var kk=name+'.'+String(p);if(!globalThis.__cs)globalThis.__cs={};if(!__cs[kk]){__cs[kk]=1;print('CALL '+kk)}if(typeof cb==='function'){try{cb()}catch(e){}}return undefined}}})}
globalThis.__turboModuleProxy=function(n){print('TURBO',n);return __mods[n]||(__mods[n]=mkMod(n))};
globalThis.nativeModuleProxy=new Proxy({},{get:function(t,n){if(typeof n==='symbol')return undefined;return globalThis.__turboModuleProxy(n)}});
__mods.ExceptionsManager=Object.assign(mkMod('ExceptionsManager'),{});
__mods.ExceptionsManager=new Proxy({},{get:function(t,p){if(p==='reportException'||p==='reportFatalException'||p==='reportSoftException'){return function(d){print('EXC:',d&&d.message,'|ORIG:',d&&d.originalMessage,'|NAME:',d&&d.name,'|CS:',String(d.componentStack).slice(0,200),'|X:',JSON.stringify(d.extraData).slice(0,300));try{(d.stack||[]).slice(0,8).forEach(function(s){print('   ',s.methodName,JSON.stringify(s).slice(0,160))})}catch(e){}}}return function(){}}});
var __callable={};globalThis.__callable=__callable;
globalThis.RN$registerCallableModule=function(n,f){__callable[n]=f};
// ---- Fabric UIManager falso: guarda el árbol que la app dibuja ----
var __nodes={},__roots={},__evh=null,__seen={};
function __mk(tag,view,root,props,h){return {tag:tag,view:view,root:root,props:props||{},kids:[],h:h}}
function __cl(n,props,kids){var c={tag:n.tag,view:n.view,root:n.root,props:Object.assign({},n.props,props||{}),kids:kids?[]:n.kids.slice(),h:n.h};return c}
var __fm={
 createNode:function(tag,view,root,props,h){return __mk(tag,view,root,props,h)},
 cloneNode:function(n){return __cl(n)},
 cloneNodeWithNewChildren:function(n){return __cl(n,null,true)},
 cloneNodeWithNewProps:function(n,p){return __cl(n,p)},
 cloneNodeWithNewChildrenAndProps:function(n,p){return __cl(n,p,true)},
 createChildSet:function(r){return {set:true,kids:[]}},
 appendChild:function(p,c){p.kids.push(c)},
 appendChildToSet:function(s,c){s.kids.push(c)},
 completeRoot:function(r,s){__roots[r]=s;globalThis.__lastRoot=s;globalThis.__commits=(globalThis.__commits||0)+1},
 registerEventHandler:function(f){__evh=f},
 unstable_DefaultEventPriority:16,unstable_DiscreteEventPriority:1,unstable_ContinuousEventPriority:4,
 unstable_getCurrentEventPriority:function(){return 16},
 getRelativeLayoutMetrics:function(){return {x:0,y:0,width:0,height:0}},
};
globalThis.nativeFabricUIManager=new Proxy(__fm,{get:function(t,p){if(p in t)return t[p];if(typeof p==='symbol')return undefined;if(!__seen[p]){__seen[p]=1;print('FABRIC?',p)}return function(){return undefined}}});
globalThis.__dumpTree=function(){var s=globalThis.__lastRoot;if(!s)return null;function d(n){return {view:n.view,props:n.props,kids:n.kids.map(d)}}return JSON.stringify(s.kids.map(d))};
// ---- Expo modules ----
var __em={};
__consts.ExpoUpdates={manifestString:'{}',manifest:{},isEnabled:false};
__consts.ExponentConstants={appOwnership:null,executionEnvironment:'bare',statusBarHeight:54,sessionId:'x',installationId:'x',deviceName:'iPhone',systemFonts:[],expoVersion:'1',platform:{ios:{}},manifest:'{}',experienceUrl:'',debugMode:false,isDevice:true};
function EE(){this._l={}}EE.prototype.addListener=function(n,f){(this._l[n]=this._l[n]||[]).push(f);var s=this;return{remove:function(){s._l[n]=(s._l[n]||[]).filter(function(x){return x!==f})}}};EE.prototype.removeListener=function(){};EE.prototype.removeAllListeners=function(){};EE.prototype.emit=function(n){var a=[].slice.call(arguments,1);(this._l[n]||[]).forEach(function(f){f.apply(null,a)})};EE.prototype.listenerCount=function(){return 0};EE.prototype.startObserving=function(){};EE.prototype.stopObserving=function(){};
globalThis.expo={EventEmitter:EE,NativeModule:EE,SharedObject:EE,SharedRef:EE,uuidv4:function(){return '00000000-0000-4000-8000-000000000000'},uuidv5:function(){return '00000000-0000-5000-8000-000000000000'},getViewConfig:function(){return null},reloadAppAsync:function(){},modules:new Proxy({},{get:function(t,n){if(typeof n==='symbol')return undefined;print('EXPOMOD',n);if(n==='ExpoGo')return undefined;return __em[n]||(__em[n]=mkMod(n))}}),
  registerWebModule:function(){},};
globalThis.ExpoModulesCore_JSIInstaller=true;
var __absent={ExponentKernel:1,ExpoGo:1,EXDevLauncher:1,EXDevMenu:1,ExpoDevLauncher:1};
var __tp=globalThis.__turboModuleProxy;globalThis.__turboModuleProxy=function(n){if(__absent[n])return null;return __tp(n)};
globalThis.nativeModuleProxy=new Proxy({},{get:function(t,n){if(typeof n==='symbol')return undefined;if(__absent[n])return undefined;return globalThis.__turboModuleProxy(n)}});
__em.ExpoLocalization={getLocales:function(){return [{languageTag:'en-US',languageCode:'en',regionCode:'US',currencyCode:'USD',currencySymbol:'$',decimalSeparator:'.',digitGroupingSeparator:',',textDirection:'ltr',measurementSystem:'imperial',temperatureUnit:'fahrenheit',languageScriptCode:null,languageRegionCode:'US'}]},getCalendars:function(){return [{calendar:'gregory',uses24hourClock:false,firstWeekday:1,timeZone:'America/Mexico_City'}]},
 locale:'en-US',locales:['en-US'],timezone:'America/Mexico_City',isRTL:false,isoCurrencyCodes:['USD'],region:'US',addListener:function(){return{remove(){}}},removeListeners:function(){}};
// ---- Worklets / Reanimated (mock síncrono) ----
var __wm={makeShareableClone:function(v){return v},scheduleOnUI:function(f){try{f()}catch(e){print('UIERR',e&&e.message)}},executeOnUIRuntimeSync:function(f){return f()},scheduleOnRN:function(f){f()},createWorkletRuntime:function(){return {}},scheduleOnRuntime:function(r,f){f()},getUIRuntimeHolder:function(){return {}},getUISchedulerHolder:function(){return {}},makeShareableCloneOnUIRecursive:function(v){return v},createSynchronizable:function(v){var x=v;return {__synchronizableRef:true,getDirty:function(){return x},setBlocking:function(y){x=y},getBlocking:function(){return x},lock:function(){},unlock:function(){}}},makeSynchronizable:function(v){var x=v;return {getDirty:function(){return x},setBlocking:function(y){x=y},getBlocking:function(){return x}}},loadUnpackersWithCode:function(){}};
globalThis.__workletsModuleProxy=new Proxy(__wm,{get:function(t,p){if(p in t)return t[p];if(typeof p==='symbol')return undefined;if(/^(create|make)/.test(p))return function(){return {isHost:true}};return function(){return undefined}}});
globalThis._WORKLET=false;globalThis.__RUNTIME_KIND=1;
globalThis._makeShareableClone=function(v){return v};
// tolerate non-object WeakMap keys (worklets createSerializable on odd values)
(function(){var o=WeakMap.prototype.set;WeakMap.prototype.set=function(k,v){if(k===null||(typeof k!=='object'&&typeof k!=='function'))return this;return o.call(this,k,v);};})();
// ---- Reanimated nativo falso ----
(function(){
 var rp=new Proxy({},{get:function(t,p){if(typeof p==='symbol')return undefined;if(p in t)return t[p];return function(){return undefined}}});
 var base=mkMod('ReanimatedModule');
 __mods.ReanimatedModule=new Proxy({},{get:function(t,p){if(p==='installTurboModule')return function(){globalThis.__reanimatedModuleProxy=rp;return true};return base[p]}});
})();
// ---- Nitro falso ----
(function(){
 function ho(name){var store={};var t={createMMKV:function(c){return ho('MMKV')},name:name,toString:function(){return '[HybridObject '+name+']'},dispose:function(){},equals:function(o){return o===this},
  getString:function(k){return store[k]},set:function(k,v){store[k]=v},getBoolean:function(k){return store[k]},getNumber:function(k){return store[k]},contains:function(k){return k in store},delete:function(k){delete store[k]},remove:function(k){var h=k in store;delete store[k];return h},getAllKeys:function(){return Object.keys(store)},clearAll:function(){store={}},size:0,addOnValueChangedListener:function(){return {remove:function(){}}}};
  return new Proxy(t,{get:function(o,p){if(p in o)return o[p];if(typeof p==='symbol')return undefined;return function(){return undefined}}})}
 var prox={createHybridObject:function(n){return ho(n)},hasHybridObject:function(){return true},getAllHybridObjectNames:function(){return []},box:function(x){return x},unbox:function(x){return x===undefined?{isHybridObject:false}:x},buildType:'release',isHybridObject:function(){return false}};
 __mods.NitroModules={install:function(){globalThis.NitroModulesProxy=prox;return undefined},getConstants:function(){return {}}};
})();
__consts.RNCSafeAreaContext={initialWindowMetrics:{insets:{top:62,left:0,bottom:34,right:0},frame:{x:0,y:0,width:402,height:874}}};
delete __mods.RNCSafeAreaContext;
globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__={supportsFiber:true,renderers:new Map(),inject:function(r){return 1},onCommitFiberRoot:function(id,root){globalThis.__fr=root;(globalThis.__frs=globalThis.__frs||[]);if(__frs.indexOf(root)<0)__frs.push(root)},onCommitFiberUnmount:function(){},onPostCommitFiberRoot:function(){},checkDCE:function(){},isDisabled:false,supportsFlight:true};
(function(){var b=mkMod('NativeMicrotasksCxx');__mods.NativeMicrotasksCxx=new Proxy({},{get:function(t,p){if(p==='queueMicrotask')return function(f){globalThis.__mqn=(globalThis.__mqn||0)+1;if(globalThis.__mqn===500||globalThis.__mqn===501){print('MQSTACK '+new Error().stack)}__mq.push(f)};return b[p]}})})();
(function(){var b=mkMod('NativePerformanceCxx');var t0=Date.now();__mods.NativePerformanceCxx=new Proxy({},{get:function(t,p){if(p==='now')return function(){return Date.now()-t0+1};if(p==='getReactNativeStartupTiming')return function(){return {startTime:0,endTime:1,initializeRuntimeStart:0,initializeRuntimeEnd:1,executeJavaScriptBundleEntryPointStart:1,executeJavaScriptBundleEntryPointEnd:2}};return b[p]}})})();
// ---- Skia falso (proxy profundo) ----
(function(){
 function deep(name){var f=function(){return deep(name+'()')};
  return new Proxy(f,{get:function(t,p){if(p===Symbol.toPrimitive)return function(){return 0};if(typeof p==='symbol')return undefined;if(p==='then')return undefined;if(p==='fromURI'||p==='MakeAsync'||p==='fromURIAsync')return function(){return Promise.resolve(deep(name+'.data'))};if(p==='toString')return function(){return '[Skia '+name+']'};if(p==='prototype')return t.prototype;if(p==='length')return 0;return deep(name+'.'+String(p))},apply:function(){return deep(name+'()')},construct:function(){return deep('new '+name)},set:function(){return true}})}
 var base=mkMod('RNSkiaModule');
 __mods.RNSkiaModule=new Proxy({},{get:function(t,p){if(p==='install')return function(){if(typeof __skcall==='function'){globalThis.SkiaApi=__skroot(0);globalThis.SkiaViewApi=__skroot(1)}else{globalThis.SkiaApi=deep('SkiaApi');globalThis.SkiaViewApi=deep('SkiaViewApi')}globalThis.RNSkiaModule=deep('RNSkiaModule');return true};return base[p]}});
 globalThis.__deep=deep;
})();
// ---- Intl mínimo (en-US) ----
(function(){
if(typeof Intl!=='undefined')return;
function grp(s){return s.replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function NF(loc,o){o=o||{};this.o=o;this.loc=(Array.isArray(loc)?loc[0]:loc)||'en-US'}
NF.prototype.format=function(n){var o=this.o;n=Number(n);if(isNaN(n))return 'NaN';if(!isFinite(n))return (n<0?'-':'')+'∞';
 var neg=n<0||(1/n<0&&n===0&&false);var a=Math.abs(n);var st=o.style||'decimal';
 if(st==='percent')a=a*100;
 var minF=o.minimumFractionDigits,maxF=o.maximumFractionDigits;
 var dm=st==='currency'?2:(st==='percent'?0:0),dM=st==='currency'?2:(st==='percent'?0:3);
 if(minF==null&&maxF==null){minF=dm;maxF=dM}else if(minF==null){minF=Math.min(dm,maxF)}else if(maxF==null){maxF=Math.max(dM,minF)}
 var suf='';
 if(o.notation==='compact'){var u=[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']];for(var i=0;i<u.length;i++){if(a>=u[i][0]){a=a/u[i][0];suf=u[i][1];break}}if(o.maximumFractionDigits==null){maxF=a<100&&suf?1:0;minF=0}}
 var f=a.toFixed(Math.min(20,maxF));if(f.indexOf('.')>=0){var parts=f.split('.');var fr=parts[1];while(fr.length>minF&&fr.charAt(fr.length-1)==='0')fr=fr.slice(0,-1);f=parts[0]+(fr?'.'+fr:'')}
 var ip=f.split('.')[0],fp=f.split('.')[1];if(o.useGrouping!==false)ip=grp(ip);
 var body=ip+(fp?'.'+fp:'')+suf;
 if(st==='currency'){var c=o.currency||'USD';var sym={USD:'$',MXN:'MX$',EUR:'€',GBP:'£',JPY:'¥'}[c]||c+' ';body=sym+body}
 if(st==='percent')body=body+'%';
 if(st==='unit')body=body+' '+(o.unit||'');
 return (neg&&Number(f.replace(/,/g,''))!==0?'-':'')+body};
NF.prototype.formatToParts=function(n){return [{type:'literal',value:this.format(n)}]};
NF.prototype.resolvedOptions=function(){return Object.assign({locale:this.loc,numberingSystem:'latn',style:'decimal',minimumIntegerDigits:1,minimumFractionDigits:0,maximumFractionDigits:3,useGrouping:'auto',notation:'standard',signDisplay:'auto',roundingMode:'halfExpand'},this.o)};
NF.supportedLocalesOf=function(l){return [].concat(l||[])};
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function DF(loc,o){this.o=o||{};this.loc=(Array.isArray(loc)?loc[0]:loc)||'en-US'}
DF.prototype.format=function(d){d=d==null?new Date():new Date(d);var o=this.o,out=[];var tz=o.timeZone;
 var mo=d.getMonth(),da=d.getDate(),y=d.getFullYear(),h=d.getHours(),mi=d.getMinutes(),s=d.getSeconds();
 function p2(x){return (x<10?'0':'')+x}
 var ds=o.dateStyle,ts=o.timeStyle;var hasDate=o.year||o.month||o.day||o.weekday||ds,hasTime=o.hour||o.minute||o.second||ts;
 if(!hasDate&&!hasTime){return (mo+1)+'/'+da+'/'+y}
 var date='',time='';
 if(hasDate){var m=o.month,mm=ds==='long'||ds==='full'||m==='long'?MON[mo]:(ds==='medium'||m==='short'?MON[mo].slice(0,3):(m==='2-digit'?p2(mo+1):(mo+1)));
  var isText=(m==='long'||m==='short'||ds==='long'||ds==='full'||ds==='medium');
  var yy=o.year==='2-digit'?p2(y%100):y;
  if(isText){date=mm+(o.day||ds?' '+da:'')+((o.year||ds)?', '+yy:'');if(o.weekday||ds==='full')date=(o.weekday==='short'?DAY[d.getDay()].slice(0,3):DAY[d.getDay()])+', '+date}
  else{var a=[];if(o.month||ds)a.push(mm);if(o.day||ds)a.push(o.day==='2-digit'?p2(da):da);if(o.year||ds)a.push(yy);date=a.join('/');if(o.weekday)date=DAY[d.getDay()].slice(0,3)+', '+date}}
 if(hasTime){var h12=o.hour12!==false&&o.hourCycle!=='h23';var hh=h12?((h%12)||12):h;time=(o.hour==='2-digit'||!h12?p2(hh):hh)+':'+p2(mi);if(o.second||ts==='medium'||ts==='long')time+=':'+p2(s);if(h12)time+=' '+(h<12?'AM':'PM')}
 return date&&time?date+', '+time:(date||time)};
DF.prototype.formatToParts=function(d){return [{type:'literal',value:this.format(d)}]};
DF.prototype.resolvedOptions=function(){return {locale:this.loc,calendar:'gregory',numberingSystem:'latn',timeZone:this.o.timeZone||'America/Mexico_City'}};
DF.supportedLocalesOf=NF.supportedLocalesOf;
function PR(l,o){this.o=o||{}}PR.prototype.select=function(n){if(this.o.type==='ordinal'){var a=n%10,b=n%100;return a==1&&b!=11?'one':a==2&&b!=12?'two':a==3&&b!=13?'few':'other'}return n===1?'one':'other'};PR.prototype.resolvedOptions=function(){return {locale:'en-US'}};PR.supportedLocalesOf=NF.supportedLocalesOf;
function CO(l,o){this.o=o||{}}CO.prototype.compare=function(a,b){a=String(a);b=String(b);if(this.o.numeric){var na=parseFloat(a),nb=parseFloat(b);if(!isNaN(na)&&!isNaN(nb)&&na!==nb)return na<nb?-1:1}if(this.o.sensitivity==='base'||this.o.sensitivity==='accent'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};CO.prototype.resolvedOptions=function(){return {locale:'en-US'}};CO.supportedLocalesOf=NF.supportedLocalesOf;
function LF(l,o){this.o=o||{}}LF.prototype.format=function(a){a=[].slice.call(a);var w=this.o.type==='disjunction'?'or':'and';if(a.length<2)return a.join('');if(a.length===2)return a[0]+' '+w+' '+a[1];return a.slice(0,-1).join(', ')+', '+w+' '+a[a.length-1]};
function RTF(l,o){this.o=o||{}}RTF.prototype.format=function(v,u){u=String(u).replace(/s$/,'');var n=Math.abs(v);var t=n+' '+u+(n===1?'':'s');return v<0?t+' ago':'in '+t};
function DN(l,o){}DN.prototype.of=function(c){return c};
function Seg(){}Seg.prototype.segment=function(s){return Array.from(String(s)).map(function(c,i){return {segment:c,index:i,input:s}})};
globalThis.Intl={NumberFormat:NF,DateTimeFormat:DF,PluralRules:PR,Collator:CO,ListFormat:LF,RelativeTimeFormat:RTF,DisplayNames:DN,Segmenter:Seg,Locale:function(t){this.baseName=t;this.language=String(t).split('-')[0];this.toString=function(){return t}},getCanonicalLocales:function(l){return [].concat(l||[])},supportedValuesOf:function(){return []}};
})();

__consts.ExpoApplication={nativeApplicationVersion:'1.5.8',nativeBuildVersion:'158',applicationName:'CrownCards',applicationId:'com.crowncards.app',androidId:'x',installationTime:0};
__consts.ExpoDevice={isDevice:true,brand:'Apple',manufacturer:'Apple',modelName:'iPhone 17',osName:'iOS',osVersion:'26.0',deviceYearClass:2025,totalMemory:8e9};
__em.ExpoImage=__deep('ExpoImage');
(function(){var b=mkMod('ExpoObserve');__em.ExpoObserve=new Proxy({},{get:function(t,p){if(p==='getIntegrations')return function(){return {}};return b[p]}})})();
// ---- SecureStore con sesión falsa ----
(function(){var kv={auth_access_token:'fake-access-token',auth_is_guest:'false',auth_user_id:'user_cheat_1'};var b=mkMod('ExpoSecureStore');
 __em.ExpoSecureStore=new Proxy({},{get:function(t,p){
  if(p==='getValueWithKeyAsync')return function(k){return Promise.resolve(k in kv?kv[k]:null)};
  if(p==='getValueWithKeySync')return function(k){return k in kv?kv[k]:null};
  if(p==='setValueWithKeyAsync')return function(v,k){kv[k]=v;return Promise.resolve()};
  if(p==='setValueWithKeySync')return function(v,k){kv[k]=v};
  if(p==='deleteValueWithKeyAsync')return function(k){delete kv[k];return Promise.resolve()};
  if(p==='canUseBiometricAuthentication')return function(){return false};
  return b[p]}})})();
(function(){var b=mkMod('RNCNetInfo');var st={type:'wifi',isConnected:true,isInternetReachable:true,isWifiEnabled:true,details:{isConnectionExpensive:false,ssid:null,bssid:null,strength:99,ipAddress:'10.0.0.2',subnet:'255.255.255.0',frequency:5000}};
 __mods.RNCNetInfo=new Proxy({},{get:function(t,p){if(p==='getCurrentState')return function(){return Promise.resolve(st)};if(p==='addListener'||p==='removeListeners'||p==='configure')return function(){};return b[p]}})})();
(function(){var b=mkMod('ExpoNetwork');var st={type:'WIFI',isConnected:true,isInternetReachable:true};
 __em.ExpoNetwork=new Proxy({},{get:function(t,p){if(p==='getNetworkStateAsync')return function(){return Promise.resolve(st)};if(p==='getNetworkState')return function(){return st};if(p==='startObserving'||p==='stopObserving')return function(){};if(p==='addListener')return function(){return {remove:function(){}}};return b[p]}})})();
(function(){var perm={status:'granted',granted:true,canAskAgain:true,expires:'never',android:{accuracy:'fine'}};var pos={coords:{latitude:34.0522,longitude:-118.2437,altitude:50,accuracy:10,altitudeAccuracy:5,heading:0,speed:0},timestamp:Date.now(),mocked:false};
 var b=mkMod('ExpoLocation');__em.ExpoLocation=new Proxy({},{get:function(t,p){print('LOC.'+String(p));
  if(/PermissionsAsync$/.test(p))return function(){return Promise.resolve(perm)};
  if(p==='getCurrentPositionAsync'||p==='getLastKnownPositionAsync')return function(){return Promise.resolve(pos)};
  if(p==='hasServicesEnabledAsync')return function(){return Promise.resolve(true)};
  if(p==='watchPositionImplAsync')return function(){return Promise.resolve()};
  return b[p]}});
 var a=mkMod('ExpoAppIntegrity');__em.ExpoAppIntegrity=new Proxy({},{get:function(t,p){print('INTEG.'+String(p));
  if(p==='requestIntegrityCheckAsync')return function(){return Promise.resolve('fake-integrity-token')};
  if(p==='prepareIntegrityTokenProviderAsync')return function(){return Promise.resolve()};
  if(p==='isSupported')return true;
  return a[p]}});
})();
(function(){var od=Object.defineProperty;Object.defineProperty=function(o,p,d){if(p==='fetch'&&d&&d.get&&o&&o.__esModule!==undefined||(p==='fetch'&&d&&d.get)){var g=d.get;d=Object.assign({},d,{get:function(){var m=globalThis.__myFetch;var v=g.call(this);return m&&typeof v==='function'?m:v}});print('HOOK fetch export')}return od(o,p,d)}})();
__consts.AppState={initialAppState:'active'};
(function(){var b=mkMod('AppState');__mods.AppState=new Proxy({},{get:function(t,p){if(p==='getCurrentAppState')return function(cb){if(typeof cb==='function')cb({app_state:'active'});return Promise.resolve({app_state:'active'})};if(p==='getConstants')return function(){return {initialAppState:'active'}};if(p==='addListener'||p==='removeListeners')return function(){};return b[p]}})})();
globalThis.__nativeComponentRegistry__hasComponent=function(n){return true};
globalThis.RN$LegacyInterop_UIManager_getConstantsForViewManager=function(n){return {Manager:n,NativeProps:{},Commands:{},Constants:{},bubblingEventTypes:{},directEventTypes:{}}};
globalThis.RN$LegacyInterop_UIManager_getDefaultEventTypes=function(){return {bubblingEventTypes:{},directEventTypes:{}}};
globalThis.RN$LegacyInterop_UIManager_getConstants=function(){return {}};
(function(){var od=Object.defineProperty;var stubs=globalThis.__STUBCOMP={ReferScreen:1};Object.defineProperty=function(o,p,d){if(p==='default'&&d&&d.get){var g=d.get;d=Object.assign({},d,{get:function(){var v=g.call(this);if(typeof v==='function'&&stubs[v.name]){return function(){return null}}return v}})}return od(o,p,d)}})();
