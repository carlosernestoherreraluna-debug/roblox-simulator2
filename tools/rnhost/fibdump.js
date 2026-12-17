function nm2(f){var t=f.type;if(!t)return 'null';if(typeof t==='string')return t;return t.displayName||t.name||'?'}
var c2=0;function fw2(f,d){while(f&&c2<2500){c2++;var n=nm2(f);if(n!=='?'&&n!=='null'&&n.indexOf('Provider')<0&&n!=='View'&&n!=='RCTView')print('FIB '+Array(Math.min(d,40)+1).join(' ')+n);if(f.child)fw2(f.child,d+1);f=f.sibling}}
fw2(__frs[0].current.child,0);
