---
name: review-changes
description: Work out what should be reviewed from the current git state — uncommitted work, the branch, or the whole repository — estimate what the review will cost in tokens, money, and time, then run it once approved. Use when the user asks for a code review, says "review this", "review my branch", "review the repo", or wants to know what a review will cost before starting it.
---

# Review changes

Decide what to review, say what it will cost, get approval, then review. This skill owns scope and cost — it does not replace the review itself. A whole-repository review of a large project costs a hundred times what a branch diff costs, and the point of the estimate is that the user finds that out before paying for it, not after.

## Choosing the target

Top-down, first match wins.

| Git state                      | Target                                                | Scope                         |
| ------------------------------ | ----------------------------------------------------- | ----------------------------- |
| Working tree is dirty          | Uncommitted work                                      | Staged + unstaged + untracked |
| Clean, on a non-default branch | The branch                                            | `<remote>/<default>...HEAD`   |
| Clean, on the default branch   | **Ask first**                                         | The whole repository          |
| Clean, detached HEAD           | Offer `<remote>/<default>...HEAD`, else ask           | —                             |
| No commits yet                 | Staged and untracked files; stop if the tree is empty | Working tree                  |
| Not a git repository           | Stop and say so                                       | —                             |

Dirty beats everything, so on the default branch with uncommitted changes you review the changes and never ask. Always say which row you took.

## Steps

1. Establish the repository state. Run the repo check first — every other probe lies outside a repository.

   ```sh
   git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit   # not a repo
   git rev-parse --verify -q HEAD >/dev/null 2>&1                # false => no commits
   [ -z "$(git branch --show-current)" ]                         # true  => detached HEAD
   [ -n "$(git status --porcelain --untracked-files=all | head -1)" ]   # => dirty
   ```

   Test for zero commits _before_ detached HEAD. Do not use `git rev-parse --abbrev-ref HEAD`: it prints `HEAD` for both an unborn branch and a detached one, and writes a fatal to stderr on a repository with no commits. `git branch --show-current` returns the unborn branch name and is empty only when genuinely detached, which makes it the only reliable discriminator.

2. For branch comparisons only, resolve the default branch. Run steps 2 and 3 in the same shell and print the resolved ref. Try these in order, and if none of them resolves, do not guess `main` — skip the branch row and ask instead.

   ```sh
   base=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|^origin/||')
   [ -n "$base" ] || for b in main master trunk develop; do
     git show-ref --verify -q "refs/heads/$b" && { base=$b; break; }
   done
   [ -n "$base" ] || base=$(git config --get init.defaultBranch 2>/dev/null)
   ```

   The default branch is whatever this reports, even when it is neither `main` nor `master` — plenty of repositories default to `staging` or `develop`, and a hardcoded pair silently reviews the wrong range.

3. Prefer the remote-tracking ref over the local branch, and `upstream` over `origin` when both exist. On a fork, `origin/HEAD` points at the fork, whose default branch trails the real base.

   ```sh
   : "${base:?no default branch resolved - ask, do not diff}"
   for r in upstream origin; do
     git show-ref --verify -q "refs/remotes/$r/$base" && { ref="$r/$base"; break; }
   done
   : "${ref:=$base}"
   printf '%s\n' "$ref"
   ```

   A stale local default branch overstates the range by an order of magnitude, so this is not cosmetic. Use three dots: two-dot folds the default branch's own commits into the diff as reversals. Print the ref you chose so the user can override it.

   Do not let `ref` reach step 4 empty. `"$ref...HEAD"` with an empty `ref` expands to `...HEAD`, which git reads as `HEAD...HEAD`: zero bytes, **exit 0**, nothing on stderr to catch. The skill then quotes the floor price for a branch of any size and reviews nothing, which is indistinguishable from an honest empty diff. Bail to the ask instead.

4. Run the bundled estimator from the target repository. Replace `<skill-directory>` with the absolute directory containing this SKILL.md and pass the actual ref from step 3. Only branch estimates need a ref. Stop and report any command failure.

   ```sh
   bash "<skill-directory>/scripts/review-estimate" changes
   bash "<skill-directory>/scripts/review-estimate" branch "<ref>"
   bash "<skill-directory>/scripts/review-estimate" repo
   ```

   Run only the command for the chosen target. The estimator counts tracked diffs and untracked text for changes, the three-dot diff for a branch, or tracked text excluding generated files for a repository. It allows more surrounding context for diffs and includes per-file and session overhead.

5. Sanity-check the count before estimating. `--exclude-standard` is necessary but not sufficient: an untracked directory that was never gitignored — a `build/`, a virtualenv — still lands in the total. Count files first, and if untracked files dominate, name the offenders with `git ls-files -o --exclude-standard --directory` and offer to gitignore them rather than review them.

6. Print the target, the ref it came from, the byte and file counts, and the estimate — then ask to proceed. Every time, for every target. When the estimate is large, lead with the pass count rather than the money: "this needs 98 passes" ends the conversation where a dollar figure invites haggling.

7. On approval, hand the resolved target to the harness's code-review tooling, passing the target explicitly so it cannot re-derive a different scope, and forwarding any effort level the user asked for. If the harness has no review tooling, review inline: correctness bugs first, then reuse and simplification, reporting each finding as `file:line`, one sentence naming the defect, and a concrete failure scenario. Say which of the two paths you took.

   Search adversarially, report neutrally. Go in assuming the change is broken and that the author was wrong about something, because the default failure of a review is agreement rather than harshness. Do not carry that assumption into the verdict: a finding needs concrete inputs or state that produce a wrong result, and whatever cannot be stated that way is not a finding. "No defects found" remains a legal outcome. Aiming to reject trades a false-negative problem for a false-positive one, which is the worse of the two — a confident invented defect costs more to disprove than a missed one costs to catch later.

## Rules

- Never `git commit`, `git add`, `git stash`, or `git push`. Resolving scope must not touch the tree — in particular, never stash to get a clean diff.
- Never skip the approval step, however small the target. An unasked-for review is the failure this skill exists to prevent.
- State the target and its ref before the estimate. A precise estimate for the wrong scope is worse than no estimate.
- A submodule shows up as one dirty entry and a pointer change. Report `submodule <x> moved <old> → <new>, not reviewed`, and never recurse into it without asking.
- A missing `origin/HEAD` happens after `clone --single-branch` even when a remote exists. Suggest `git remote set-head origin -a`; do not run it, because it hits the network.
- The rates are list prices and ignore prompt caching, so a second review in the same session costs less than quoted. The constants are calibration, not measurement — say the estimate is order-of-magnitude, and say the time range is the least reliable of the three figures.
- Flag anything resembling a secret, credential, or customer data the moment you see it in the target, ahead of every other finding.
- Never pad a review to justify what it cost. Quoting a price first makes a clean result feel like money wasted, and that pressure is this skill's own doing — a review that found nothing and says so is the estimate being spent correctly.
