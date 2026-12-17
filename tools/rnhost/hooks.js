function fnd(f,name){while(f){if((f.type&&(f.type.name||f.type.displayName))===name)return f;var r=f.child&&fnd(f.child,name);if(r)return r;f=f.sibling}return null}
var ar=fnd(__frs[0].current.child,'AppRoot');var s=ar&&ar.memoizedState,i=0;
while(s&&i<40){var v=s.memoizedState;var t=typeof v;var d=t==='object'?(v===null?'null':(Array.isArray(v)?'arr'+v.length:'obj:'+Object.keys(v).slice(0,5).join(',')+(v.tag?'':''))):String(v);print('HOOK'+i+' '+t+' '+d.slice(0,100));s=s.next;i++}
