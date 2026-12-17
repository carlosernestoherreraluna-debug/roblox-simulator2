#!/bin/bash
# usage: where.sh virtual_offset
H=/tmp/claude-0/s/834708970792/scratchpad/hermes_build/build/bin; B=/tmp/claude-0/s/834708970792/scratchpad/c3/base/assets/index.android.bundle
J=$($H/hbcdump -c "at-virtual $1;quit" $B 2>&1)
FID=$(echo "$J" | grep -o '"FunctionID": [0-9]*' | grep -o '[0-9]*$'); VO=$(echo "$J" | grep -o '"VirtualOffset": [0-9]*' | grep -o '[0-9]*$'); REL=$(( $1 - VO ))
echo "func $FID rel $REL"
$H/hbcdump -c "disassemble $FID;quit" $B 2>&1 | awk -v r=$REL '{print}' > /tmp/f_$FID.txt
$H/hbcdump -c "function $FID;quit" $B 2>&1 | head -3 | tr '\n' ' '; echo
