var AR=__callable.AppRegistry();
try{AR.runApplication('main',{rootTag:1,initialProps:{},fabric:true});}catch(e){print('RUNERR',e&&e.message,e&&e.stack)}
for(var i=0;i<400;i++){if(!__tick())break}
print('commits:',globalThis.__commits);
var t=__dumpTree();print('TREE_LEN',t?t.length:0);
if(t)print('TREE',t.slice(0,3000));
