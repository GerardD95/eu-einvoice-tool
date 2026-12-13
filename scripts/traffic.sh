#!/usr/bin/env bash
# Account-free traffic snapshot from the GitHub traffic API (repo owner only; covers the last 14 days).
set -euo pipefail
R=${1:-GerardD95/eu-einvoice-tool}
echo "== Page views (repo page, not the website) =="; gh api repos/$R/traffic/views --jq '.count, .uniques'
echo "== Referrers =="; gh api repos/$R/traffic/popular/referrers --jq '.[] | "\(.referrer) \(.count) \(.uniques)"'
