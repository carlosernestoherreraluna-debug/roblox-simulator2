#!/bin/bash
cd /tmp/claude-0/s/834708970792/scratchpad; ulimit -s unlimited
timeout 180 hermes_build/build/bin/rnhost ${PRE:-host/pre.js} c3/base/assets/index.android.bundle ${1:-host/post.js} 2>&1 | grep -v "^TURBO\|^EXPOMOD\|^FABRIC" | cut -c1-300
