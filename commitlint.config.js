import { existsSync, readdirSync } from "node:fs";

const PLUGINS_DIR = new URL("./plugins/", import.meta.url);
const MAX_LINE_CHARS = 72;
const LEVEL_WARNING = 1;
const LEVEL_ERROR = 2;

// Repo-level scopes that aren't a plugin or skill folder. `main` is the
// scope release-please uses for its "chore(main): release …" commits.
const REPO_SCOPES = ["readme", "marketplace", "ci", "deps", "release", "main"];

function listDirs(url) {
  return readdirSync(url, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

// Read plugin and skill names from disk, so a new skill is a valid scope
// without editing this file. e.g. plugins/myles-ai-coding/skills/pr-description
// allows both `myles-ai-coding` and `pr-description`.
function listScopes() {
  const plugins = listDirs(PLUGINS_DIR);
  // A plugin may not have a skills/ folder yet; it still counts as a scope.
  const skills = plugins
    .map((plugin) => new URL(`${plugin}/skills/`, PLUGINS_DIR))
    .filter((url) => existsSync(url))
    .flatMap((url) => listDirs(url));

  return [...new Set([...plugins, ...skills, ...REPO_SCOPES])].sort();
}

export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-enum": [LEVEL_ERROR, "always", listScopes()],
    "header-max-length": [LEVEL_ERROR, "always", MAX_LINE_CHARS],

    // A warning, not an error: long URLs in a body can't be wrapped.
    "body-max-line-length": [LEVEL_WARNING, "always", MAX_LINE_CHARS],
  },
};
