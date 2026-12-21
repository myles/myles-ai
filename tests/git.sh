#!/usr/bin/env bash
set -euo pipefail

skills="$PWD/plugins/myles-ai-coding/skills"
estimate="$skills/review-changes/scripts/review-estimate"
parent="$skills/pr-description/scripts/parent-find"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
export TMPDIR="$work"

git clone -q --no-local . "$work/repo"
cd "$work/repo"
git branch -f fixture-base HEAD~2
git switch -q -c fixture-child

candidate=$(bash "$parent" fixture-base)
[[ -z $candidate ]]
git branch fixture-parent HEAD~1
[[ $(bash "$parent" fixture-base) == fixture-parent ]]

if bash "$estimate" branch missing-base 2>"$work/error"; then
  exit 1
fi

git switch -q --detach
bash "$estimate" branch HEAD~1 | grep -E 'files=[1-9]'
bash "$estimate" repo > "$work/first" &
pid=$!
bash "$estimate" repo > "$work/second"
wait "$pid"
cmp "$work/first" "$work/second"
grep -E 'files=[1-9]' "$work/first"
[[ -s $work/error ]]
[[ -z $(find "$work" -maxdepth 1 -name 'review.*') ]]

git init -q "$work/new"
cd "$work/new"
echo staged > staged
git add staged
bash "$estimate" changes | grep 'files=1 '
echo text > $'new\nfile'
printf 'binary\0data' > binary
bash "$estimate" changes | grep 'files=2 '
