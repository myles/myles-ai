# Repository Guidelines

## Project structure

Plugins live in `plugins/<plugin-name>/`. Keep `plugin.json` and `.claude-plugin/plugin.json` identical. Store the icon in `.claude-plugin/icon.png`.

Within each plugin, put instructions in `skills/<skill-name>/SKILL.md`, Codex metadata in the skill’s `agents/openai.yaml` and executable helpers in its `scripts/` directory.

## Adding a plugin

1. Register it in `.claude-plugin/marketplace.json`.
2. Add it to `.agents/plugins/marketplace.json` using the [README’s platform-specific format](README.md#adding-a-skill).
3. Set `initial-version` in `release-please-config.json` to match both manifests.
4. Record `0.0.0` in `.release-please-manifest.json` until the first release.

Leave subsequent version bumps and changelogs to Release Please.

## Style and naming

Use kebab-case for plugin and skill directories. Match the YAML frontmatter `name` to the skill directory. Write a one-sentence `description` explaining when to invoke the skill. Give each skill one job.

Use ES modules, two-space indentation and double quotes in JavaScript. Name helpers noun-first, as in `review-estimate`. Use Canadian spelling in prose and one line per Markdown paragraph.

## Development and testing

Use Node.js LTS, the pnpm version pinned in `package.json`, Bash and at least three commits of Git history. No build is required.

1. Run `pnpm install --frozen-lockfile` to install dependencies.
2. Add `node:test` cases in `tests/*.test.js` for metadata and commitlint rules. Test Git helpers in temporary repositories through `tests/git.sh`.
3. Cover every new function. For bugs, observe the regression test fail before fixing the bug.
4. Run `pnpm test` to verify both suites pass.
5. Run `pnpm run format` to check Oxfmt formatting.

For plugin changes, also check platform compatibility from the repository root.

1. Run `claude plugin validate .`.
2. Run `grok plugin validate plugins/<plugin-name>`.
3. Register the local marketplace with `codex plugin marketplace add ./`.
4. Confirm discovery with `codex plugin list`.

## Commits and pull requests

Use Conventional Commits with a plugin, skill or repository scope from `commitlint.config.js`. Limit headers to 72 characters. Check the proposed message with `echo "fix(review-changes): count blank untracked files" | pnpm exec commitlint`.

Describe affected skills, expected behaviour and verification results in the PR. Link relevant issues. Agents must report skipped checks, suggest a commit message and never commit or push.
