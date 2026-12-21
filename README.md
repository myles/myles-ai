# myles-ai

[myles](https://myles.garden)'s personal marketplace of Claude skills and plugins. One repo, every skill I've written.

## Install

Install a plugin in one step (Claude Code 2.1.275 or later):

```
/plugin install myles-ai-coding --marketplace myles/myles-ai
```

Or add the marketplace first and browse:

1. Add the marketplace:

   ```
   /plugin marketplace add myles/myles-ai
   ```

2. Browse what's available:

   ```
   /plugin
   ```

3. Install a plugin:

   ```
   /plugin install PLUGIN_NAME@myles-ai
   ```

To pull in new or updated skills later:

```
/plugin marketplace update myles-ai
```

### Codex and ChatGPT

1. Add the marketplace:

   ```
   codex plugin marketplace add myles/myles-ai
   ```

2. Install a plugin, from the CLI or the ChatGPT desktop app's Plugins Directory:

   ```
   codex plugin add myles-ai-coding@myles-ai
   ```

To pull in updates later:

```
codex plugin marketplace upgrade myles-ai
```

### Grok

Grok Build reads the Claude marketplace directly, so there are no extra files.

1. Add the marketplace:

   ```
   grok plugin marketplace add myles/myles-ai
   ```

2. Install a plugin, or use `/plugins` inside Grok:

   ```
   grok plugin install myles-ai-coding@myles-ai
   ```

To pull in updates later:

```
grok plugin marketplace update myles-ai
```

## What's inside

| Plugin                | Skills                                                                               | What it's for                                                     |
| --------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `myles-ai-coding`     | `commit-message`, `pr-description`, `review-changes`                                 | Commit messages, PR descriptions, and cost-estimated code reviews |
| `myles-ai-disability` | `read-with-me`, `find-the-word`, `check-word-choice`, `get-started`, `pick-up-again` | Understand text, find and check words, start and resume tasks     |
| `myles-ai-writing`    | `readability-review`, `alt-text-writer`                                              | Readability reviews and WCAG alt text for images                  |

<!-- Keep this table in sync with both marketplace.json files -->

## Layout

```
myles-ai/
├── .claude-plugin/
│   └── marketplace.json        # Claude catalogue of every plugin
├── .agents/plugins/
│   └── marketplace.json        # Codex/ChatGPT catalogue of every plugin
└── plugins/
    └── example-plugin/
        ├── .claude-plugin/
        │   └── plugin.json     # Claude manifest: name, version, description
        ├── plugin.json         # Codex/ChatGPT manifest: same fields
        └── skills/
            └── example-skill/
                ├── SKILL.md    # Frontmatter + instructions
                └── references/ # Optional supporting files
```

- **Marketplace** — `.claude-plugin/marketplace.json` (Claude) and `.agents/plugins/marketplace.json` (Codex/ChatGPT) list every plugin and where it lives.
- **Plugin** — a folder with its own `plugin.json` for each platform. Groups related skills.
- **Skill** — a folder with a `SKILL.md`. The unit Claude actually loads.

## Adding a skill

1. Pick a plugin under `plugins/`, or create a new one.
2. Create `skills/<skill-name>/SKILL.md`.
3. Add the frontmatter:

   ```markdown
   ---
   name: skill-name
   description: When Claude should use this skill, in one sentence.
   ---
   ```

4. Write the instructions below the frontmatter.
5. If it's a new plugin, give it both manifests: `.claude-plugin/plugin.json` and a root `plugin.json` with the same fields.
6. If it's a new plugin, add an entry to `.claude-plugin/marketplace.json`:

   ```json
   {
     "name": "new-plugin",
     "source": "./plugins/new-plugin",
     "description": "What this plugin bundles"
   }
   ```

7. If it's a new plugin, add an entry to `.agents/plugins/marketplace.json`:

   ```json
   {
     "name": "new-plugin",
     "source": { "source": "local", "path": "./plugins/new-plugin" },
     "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
     "category": "Productivity"
   }
   ```

8. Run `bash tests/platforms.sh` to validate the marketplace and plugins.
9. If it's a new plugin, register it for releases. Add a `packages` entry to `release-please-config.json` with `initial-version` matching both plugin manifests, and `"plugins/new-plugin": "0.0.0"` to `.release-please-manifest.json`.
10. Commit with a [Conventional Commit](#commits-and-releases). Don't bump `version` by hand.

## Checks

Run `pnpm install --frozen-lockfile`, then `pnpm test` and `pnpm run format`. CI runs both checks. Tests compare both catalogues, manifests and release versions, parse skill frontmatter and exercise the Git scripts in temporary repositories. The Git tests need Bash and at least three commits in the checkout.

The PR and review skills run the scripts bundled in their respective `scripts/` directories. They require Bash, Git and standard Unix utilities.

CI also runs `bash tests/platforms.sh` on macOS. To run it locally, install jq and the three CLIs (on macOS, `brew install --cask claude-code grok-build codex` installs the CLIs). The script validates the Claude marketplace, checks each plugin with Claude and Grok, and compares the plugins Codex discovers in a temporary home with the catalogue.

## Commits and releases

The release manifest records the last published version. A value of `0.0.0` marks an unreleased plugin. Each plugin starts at `0.1.0`, set by `initial-version` in the release configuration.

Commits follow [Conventional Commits](https://www.conventionalcommits.org/), scoped by skill or plugin name:

| Change                  | Example                                                |
| ----------------------- | ------------------------------------------------------ |
| New skill or feature    | `feat(pr-description): detect stacked branches`        |
| Bug fix                 | `fix(review-changes): price the target, not the floor` |
| Renamed skill or plugin | `feat(myles-ai-coding)!: rename coding plugin`         |
| Repo plumbing           | `docs(readme): …`, `chore(marketplace): …`, `ci: …`    |

- **Scopes** are the folder names under `plugins/` and `plugins/*/skills/`, plus `readme`, `marketplace`, `ci`, `deps` and `release`. A new skill becomes a valid scope automatically.
- **Check a message locally:** `echo "feat(pr-description): …" | pnpm exec commitlint`. CI runs the same check on pushes to main and on pull requests.
- **Releases** are made by [release-please](https://github.com/googleapis/release-please). It works out the bump from which plugin folder a commit touched, then opens a release PR that updates both `plugin.json` files and the plugin's `CHANGELOG.md`. Merging it tags `<plugin>-v<version>`.
- **Before 1.0,** `feat` bumps the minor version, and so does a breaking change (`!`). `fix` bumps the patch version.

## Conventions

- Kebab-case for plugin and skill names.
- The `description` decides when a skill triggers, so make it specific.
- One job per skill. Split it if the `SKILL.md` is doing two things.
- Supporting files go next to `SKILL.md`, not in `.claude-plugin/`.

## Licence

MIT
