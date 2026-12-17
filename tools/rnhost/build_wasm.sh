#!/bin/bash
# Compila rnhost (Hermes + JSI host) a WebAssembly con emscripten.
# Requiere: emsdk 3.1.74 activado, hermes (commit 68040db82) en ./hermes y el build nativo en ./hermes_build/build (para hermesc).
set -e
mkdir -p hermes_wasm && cd hermes_wasm
emcmake cmake -G Ninja ../hermes -DCMAKE_BUILD_TYPE=Release -DHERMES_ENABLE_INTL=OFF -DHERMES_ENABLE_TEST_SUITE=OFF \
 -DIMPORT_HOST_COMPILERS=$PWD/../hermes_build/build/ImportHostCompilers.cmake -DHERMES_ENABLE_DEBUGGER=OFF -DHERMES_UNICODE_LITE=ON -DHERMES_ENABLE_WERROR=OFF
cmake . -DCMAKE_EXE_LINKER_FLAGS="-sMODULARIZE=1 -sEXPORT_NAME=RNHost -sFORCE_FILESYSTEM=1 -sEXPORTED_RUNTIME_METHODS=FS,callMain -sALLOW_MEMORY_GROWTH=1 -sSTACK_SIZE=33554432 -sINITIAL_MEMORY=268435456 -sINVOKE_RUN=0 -sEXIT_RUNTIME=0 -sENVIRONMENT=web,node"
ninja rnhost
