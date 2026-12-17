var AR=__callable.AppRegistry();

var T0=Date.now();
try{AR.runApplication('main',{rootTag:1,initialProps:{},fabric:true});}catch(e){print('RUNERR',e&&e.message)}
var __fired={};
function unlock(){try{__r(2878).usePermissionOnboardingStore.setState({isArmed:true,isLocationPromptAnswered:true,isAttSettled:true,isPushPromptAnswered:true,isIntroFinished:true})}catch(e){print('UNLOCKERR '+e.message)}}

function walk(n,f){f(n);(n.kids||[]).forEach(function(k){walk(k,f)})}
function fire(){var s=globalThis.__lastRoot;if(!s)return 0;var c=0;
 s.kids.forEach(function(r){walk(r,function(n){
  if(n.view==='ViewManagerAdapter_ExpoImage'&&n.h&&!__fired[n.tag]){__fired[n.tag]=1;c++;try{__evh(n.h,'topLoadStart',{});__evh(n.h,'topLoad',{source:{url:(n.props.source&&n.props.source[0]&&n.props.source[0].uri)||'',width:512,height:512,mediaType:'image/png',isAnimated:false},cacheType:'memory'});__evh(n.h,'topDisplay',{})}catch(e){print('EVERR img',e&&e.message)}}
  if(n.view==='RNCSafeAreaProvider'&&n.h&&!__fired[n.tag]){__fired[n.tag]=1;c++;print('FIRE insets');
   try{__evh(n.h,'topInsetsChange',{insets:{top:62,left:0,bottom:34,right:0},frame:{x:0,y:0,width:402,height:874}})}catch(e){print('EVERR',e&&e.message)}}
 })});return c}

var __lastLay={};
globalThis.__layoutEvents=function(arr){var m={};var s=globalThis.__lastRoot;if(!s)return;(function w(n){m[n.tag]=n;(n.kids||[]).forEach(w)})({kids:s.kids,tag:-1});
 arr.forEach(function(it){var n=m[it.tag];if(!n||!n.h)return;var key=it.x+','+it.y+','+it.w+','+it.h;if(__lastLay[it.tag]===key)return;__lastLay[it.tag]=key;
  try{__evh(n.h,'topLayout',{layout:{x:it.x,y:it.y,width:it.w,height:it.h}})}catch(e){print('LAYERR '+(e&&e.message))}})};
globalThis.__touch=function(tag,kind,x,y,lx,ly){var m={};var s=globalThis.__lastRoot;if(!s)return;(function w(n){m[n.tag]=n;(n.kids||[]).forEach(w)})({kids:s.kids,tag:-1});var n=m[tag];if(!n||!n.h){print('TOUCHMISS '+tag);return}
 var t={identifier:0,pageX:x,pageY:y,screenX:x,screenY:y,locationX:lx,locationY:ly,target:tag,timestamp:Date.now(),force:0};
 var ev={changedTouches:[t],touches:kind==='end'||kind==='cancel'?[]:[t],target:tag,timestamp:Date.now(),identifier:0,pageX:x,pageY:y,locationX:lx,locationY:ly};
 var name=kind==='start'?'topTouchStart':kind==='move'?'topTouchMove':kind==='cancel'?'topTouchCancel':'topTouchEnd';
 try{__evh(n.h,name,ev)}catch(e){print('TOUCHERR '+(e&&e.message))}};
var ticks=0,__round=0,__lastC=-1,__sent=0;
for(var w=0;w<20;w++){__tick()}unlock();
function __step(){ for(var i=0;i<50;i++){ticks++;if(!__tick())break} try{__uiFrame()}catch(e){print('UIFRAMEERR '+e.message)} fire(); __round++; if(__round%50==0)print('round '+__round+' commits '+(globalThis.__commits||0)+' timers '+__timers.length+' mq '+__mq.length+' ovn '+(globalThis.__ovn||0)+' anim '+(globalThis.__animStarted||0)+'/'+(globalThis.__animDone||0));
  var c=globalThis.__commits||0;
  if(c!==__lastC&&(__round%10==0)){__lastC=c;var t=__dumpTree();if(t)print('TREE '+t)}
}
