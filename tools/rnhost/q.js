var AR=__callable.AppRegistry();
AR.runApplication('main',{rootTag:1,initialProps:{},fabric:true});
for(var r=0;r<60;r++){for(var i=0;i<50;i++){if(!__tick())break}}
var seen=0;function find(f,d){while(f&&seen<20000){seen++;var p=f.memoizedProps;if(p&&p.client&&typeof p.client.getQueryCache==='function')return p.client;var x=f.child&&find(f.child,d+1);if(x)return x;f=f.sibling}return null}
var qc=null;for(var k=0;k<__frs.length&&!qc;k++){seen=0;qc=find(__frs[k].current.child,0)}print('roots '+__frs.length);print('qc '+(qc?'found':'NULL')+' seen '+seen);
try{if(qc){var qs=qc.getQueryCache().getAll();print('nq '+qs.length);qs.forEach(function(q){print('Q '+JSON.stringify(q.queryKey).slice(0,100)+' status='+q.state.status+' fs='+q.state.fetchStatus+' err='+(q.state.error&&q.state.error.message))});
 print('mut '+qc.getMutationCache().getAll().length);qc.getMutationCache().getAll().forEach(function(m){print('M '+JSON.stringify(m.options.mutationKey)+' '+m.state.status)});
}}catch(e){print('ERR '+e.message+' '+e.stack)}
