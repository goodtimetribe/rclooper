#!/bin/sh
cd "$(dirname "$0")" || exit 1
export RCLOOPER_OPEN_BROWSER=1

printf 'Starting RCLooper...\n\n'
exec "./runtime/node" "./server.js"
