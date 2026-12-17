var global=globalThis;globalThis.global=globalThis;globalThis.window=globalThis;globalThis.self=globalThis;
globalThis.__DEV__=false;
var __timers=[],__tid=1;
globalThis.setTimeout=function(f,ms){var id=__tid++;__timers.push({id:id,f:f,t:ms||0});return id};
globalThis.clearTimeout=function(id){__timers=__timers.filter(function(t){return t.id!==id})};
globalThis.setInterval=globalThis.setTimeout;globalThis.clearInterval=globalThis.clearTimeout;
globalThis.setImmediate=function(f){return setTimeout(f,0)};globalThis.clearImmediate=clearTimeout;
globalThis.requestAnimationFrame=function(f){return setTimeout(function(){f(Date.now())},16)};globalThis.cancelAnimationFrame=clearTimeout;
globalThis.queueMicrotask=function(f){Promise.resolve().then(f)};
globalThis.__tick=function(){if(!__timers.length)return false;__timers.sort(function(a,b){return a.t-b.t});var t=__timers.shift();try{t.f()}catch(e){print('TIMER ERR',e&&e.message)}return true};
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
 return new Proxy(target,{get:function(t,p){if(p in t)return t[p];if(typeof p==='symbol')return undefined;if(p in c)return c[p];return function(){var a=arguments;var cb=a[a.length-1];if(typeof cb==='function'){try{cb()}catch(e){}}return undefined}}})}
globalThis.__turboModuleProxy=function(n){print('TURBO',n);return __mods[n]||(__mods[n]=mkMod(n))};
globalThis.nativeModuleProxy=new Proxy({},{get:function(t,n){if(typeof n==='symbol')return undefined;return globalThis.__turboModuleProxy(n)}});
__mods.ExceptionsManager=Object.assign(mkMod('ExceptionsManager'),{});
__mods.ExceptionsManager=new Proxy({},{get:function(t,p){if(p==='reportException'||p==='reportFatalException'||p==='reportSoftException'){return function(d){print('EXC:',d&&d.message);try{(d.stack||[]).slice(0,8).forEach(function(s){print('   ',s.methodName,JSON.stringify(s).slice(0,160))})}catch(e){}}}return function(){}}});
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
globalThis.expo={EventEmitter:EE,NativeModule:EE,SharedObject:EE,SharedRef:EE,uuidv4:function(){return '00000000-0000-4000-8000-000000000000'},uuidv5:function(){return '00000000-0000-5000-8000-000000000000'},getViewConfig:function(){return null},reloadAppAsync:function(){},modules:new Proxy({},{get:function(t,n){if(typeof n==='symbol')return undefined;print('EXPOMOD',n);return __em[n]||(__em[n]=mkMod(n))}}),
  registerWebModule:function(){},};
globalThis.ExpoModulesCore_JSIInstaller=true;
var __absent={EXDevLauncher:1,EXDevMenu:1,ExpoDevLauncher:1};
var __tp=globalThis.__turboModuleProxy;globalThis.__turboModuleProxy=function(n){if(__absent[n])return null;return __tp(n)};
globalThis.nativeModuleProxy=new Proxy({},{get:function(t,n){if(typeof n==='symbol')return undefined;if(__absent[n])return undefined;return globalThis.__turboModuleProxy(n)}});
__em.ExpoLocalization={getLocales:function(){return [{languageTag:'en-US',languageCode:'en',regionCode:'US',currencyCode:'USD',currencySymbol:'$',decimalSeparator:'.',digitGroupingSeparator:',',textDirection:'ltr',measurementSystem:'imperial',temperatureUnit:'fahrenheit',languageScriptCode:null,languageRegionCode:'US'}]},getCalendars:function(){return [{calendar:'gregory',uses24hourClock:false,firstWeekday:1,timeZone:'America/Mexico_City'}]},
 locale:'en-US',locales:['en-US'],timezone:'America/Mexico_City',isRTL:false,isoCurrencyCodes:['USD'],region:'US',addListener:function(){return{remove(){}}},removeListeners:function(){}};
// ---- Worklets / Reanimated (mock síncrono) ----
var __wm={makeShareableClone:function(v){return v},scheduleOnUI:function(f){try{f()}catch(e){print('UIERR',e&&e.message)}},executeOnUIRuntimeSync:function(f){return f()},scheduleOnRN:function(f){f()},createWorkletRuntime:function(){return {}},scheduleOnRuntime:function(r,f){f()},getUIRuntimeHolder:function(){return {}},getUISchedulerHolder:function(){return {}},makeShareableCloneOnUIRecursive:function(v){return v},makeSynchronizable:function(v){var x=v;return {getDirty:function(){return x},setBlocking:function(y){x=y},getBlocking:function(){return x}}},loadUnpackersWithCode:function(){}};
globalThis.__workletsModuleProxy=new Proxy(__wm,{get:function(t,p){if(p in t)return t[p];if(typeof p==='symbol')return undefined;return function(){return undefined}}});
globalThis._WORKLET=false;globalThis.__RUNTIME_KIND=1;
globalThis._makeShareableClone=function(v){return v};
