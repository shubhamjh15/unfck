#!/usr/bin/env bash
# usage: scripts/commit.sh "message" path...
msg="$1"; shift
git add -- "$@" && git commit -q -m "$msg" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && echo "✓ $msg"
