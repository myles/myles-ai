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

# Forced colour must not leak escape codes into the estimate.
bash "$estimate" branch HEAD~1 > "$work/plain"
git config color.ui always
bash "$estimate" repo | cmp - "$work/first"
bash "$estimate" branch HEAD~1 | cmp - "$work/plain"
git config --unset color.ui

# A branch merged into the child is not its parent, even when closer.
export GIT_AUTHOR_NAME=test GIT_AUTHOR_EMAIL=test@example.com
export GIT_COMMITTER_NAME=test GIT_COMMITTER_EMAIL=test@example.com
git switch -q -c fixture-side fixture-base
git commit -q --allow-empty -m 'side one'
git commit -q --allow-empty -m 'side two'
git switch -q fixture-child
git merge -q --no-ff --no-edit fixture-side
[[ $(bash "$parent" fixture-base) != fixture-side ]]

git init -q "$work/new"
cd "$work/new"
echo staged > staged
git add staged
bash "$estimate" changes | grep 'files=1 '
echo text > $'new\nfile'
printf 'binary\0data' > binary
bash "$estimate" changes | grep 'files=2 '
printf '\n\n' > blank
bash "$estimate" changes | grep 'files=3 '

# A working tree reversal must not hide a staged edit.
cd "$work/repo"
git switch -q fixture-child
echo staged >> README.md
git add README.md
git restore --source=HEAD --worktree README.md
bytes=$( { git diff --cached; git diff; } | wc -c)
bash "$estimate" changes | grep -Fx "files=1 bytes=$((bytes))"
