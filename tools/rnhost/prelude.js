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
__mods.ExceptionsManager=new Proxy({},{get:function(t,p){if(p==='reportException'||p==='reportFatalException'||p==='reportSoftException'){return function(d){print('EXC:',d&&d.message);try{(d.stack||[]).slice(0,8).forEach(function(s){print('   ',s.methodName,s.file&&s.file.slice(-40),s.lineNumber,s.column)})}catch(e){}}}return function(){}}});
