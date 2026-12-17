#!/bin/bash
cd /tmp/claude-0/s/834708970792/scratchpad; ulimit -s unlimited
python3 host/make_api.py >/dev/null
(cat host/api.js host/fetch.js host/post.js > host/post_full.js; cat host/post_full.js; cat host/fibdump.js host/hooks.js; sed -n 4,100p host/q.js | sed 's/^var qc=.*/var qc=null;for(var k=0;k<__frs.length\&\&!qc;k++){seen=0;qc=find(__frs[k].current.child,0)}print("qc "+(qc?"found":"NULL")+" seen "+seen);/') > host/post_q.js
timeout 150 hermes_build/build/bin/rnhost ${PRE:-host/pre.js} c3/base/assets/index.android.bundle host/post_q.js > out4.txt 2>&1
grep "^API.*MISSING\|^EXC: [TRE][a-z]*Error\|^commits\|^TREE_LEN\|UNLOCK" out4.txt | cut -c1-220
python3 host/show.py out4.txt > shown.txt; wc -l shown.txt
