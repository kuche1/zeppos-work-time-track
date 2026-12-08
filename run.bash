#! /usr/bin/env bash

set -euo pipefail

#########################################

CODE="page/ utils/"

#########################################

# cwd
cd "$(dirname "${BASH_SOURCE[0]}")"

#########################################

# delete old js
find $CODE -name '*.js' -delete

#########################################

echo 'vvv ========== Static Analysis 1/2 ========== vvv'

# check types, generate .js
tsc
# install with:
# [fedora] sudo dnf install tsc

#########################################

echo 'vvv ========== Static Analysis 2/2 ========== vvv'

# dependency:
# npm i -D eslint typescript-eslint typescript
## actually, i think this is for the .lock (as to speak) file

# linter
npx eslint $CODE
# if you dont have this installed you will get a prompt

echo '^^^ ========== Done ========== ^^^'

#########################################

### we are now using `tsc` with `"noEmit": false` for this
# add new js
# esbuild utils/ai_animation_radar.ts utils/device_info.ts utils/music_player.ts utils/screen.ts --outdir=utils

#########################################

# zeus build
# this will automatically delete the old package from dist/

zeus install --path . --target 'Amazfit Bip Max'
# install with:
# npm i -g --prefix ~/data/npm @zeppos/zeus-cli

# this does not display the images properly on the simulator
# zeus install --path dist/*.zab --target 'Amazfit Bip Max'

### we don't want to keep on watching for any new changes in the project
# # run on simulator
# zeus dev --target 'Amazfit Bip Max'
