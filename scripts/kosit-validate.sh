#!/usr/bin/env bash
# Validates generated invoices with the official KoSIT validator + XRechnung configuration (needs Java 11+ and gh/curl).
set -euo pipefail
cd "$(dirname "$0")/.."
VAL_VER=1.6.3
CFG_TAG=v2026-08-31
W=.kosit
mkdir -p $W
if [ ! -f $W/validator.jar ]; then
  curl -sSL -o $W/validator.jar "https://github.com/itplr-kosit/validator/releases/download/v$VAL_VER/validator-$VAL_VER-standalone.jar"
fi
if [ ! -d $W/cfg ]; then
  curl -sSL -o $W/cfg.zip "https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/download/$CFG_TAG/xrechnung-3.0.2-validator-configuration-2026-08-31.zip"
  unzip -q $W/cfg.zip -d $W/cfg
fi
rm -rf $W/in $W/out && node scripts/fixtures.js $W/in
java -jar $W/validator.jar -s $W/cfg/scenarios.xml -r $W/cfg -o $W/out $W/in/*.xml | tee $W/report.txt
grep -q "Rejected:  0" $W/report.txt
