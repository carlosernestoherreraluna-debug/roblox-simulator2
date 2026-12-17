var AR=__callable.AppRegistry();

var T0=Date.now();
try{AR.runApplication('main',{rootTag:1,initialProps:{},fabric:true});}catch(e){print('RUNERR',e&&e.message)}
var __fired={};
function unlock(){try{__r(2878).usePermissionOnboardingStore.setState({isArmed:true,isLocationPromptAnswered:true,isAttSettled:true,isPushPromptAnswered:true,isIntroFinished:true})}catch(e){print('UNLOCKERR '+e.message)}}

function walk(n,f){f(n);(n.kids||[]).forEach(function(k){walk(k,f)})}
function fire(){var s=globalThis.__lastRoot;if(!s)return 0;var c=0;
 s.kids.forEach(function(r){walk(r,function(n){
  if(n.view==='RNCSafeAreaProvider'&&n.h&&!__fired[n.tag]){__fired[n.tag]=1;c++;print('FIRE insets');
   try{__evh(n.h,'topInsetsChange',{insets:{top:62,left:0,bottom:34,right:0},frame:{x:0,y:0,width:402,height:874}})}catch(e){print('EVERR',e&&e.message)}}
 })});return c}
var ticks=0;for(var w=0;w<20;w++){__tick()}unlock();
for(var round=0;round<400&&Date.now()-T0<150000;round++){for(var i=0;i<50;i++){ticks++;if(!__tick())break} fire();
 if(round%20==0)print('round '+round+' ticks '+ticks+' commits '+(globalThis.__commits||0)+' timers '+__timers.length+' mq '+__mq.length+' t='+(Date.now()-T0))}
print('commits:',globalThis.__commits);
var t=__dumpTree();print('TREE_LEN',t?t.length:0);
if(t)print('TREE',t.slice(0,6000));
