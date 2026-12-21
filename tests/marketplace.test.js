import { load } from "js-yaml";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function listDirectories(path) {
  return readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

const claude = readJson(".claude-plugin/marketplace.json");
const codex = readJson(".agents/plugins/marketplace.json");
const releases = readJson(".release-please-manifest.json");
const { packages } = readJson("release-please-config.json");
const plugins = listDirectories("plugins");

test("catalogues and release packages match plugin directories", () => {
  assert.equal(claude.name, codex.name);
  assert.ok(plugins.length);

  // Plugins are versioned one by one; nothing would bump a catalogue
  // version, so it could only go stale.
  assert.equal(claude.version, undefined);

  for (const catalogue of [claude, codex]) {
    const names = catalogue.plugins.map((entry) => entry.name);
    assert.deepEqual(names.sort(), plugins);
  }

  const paths = plugins.map((name) => `plugins/${name}`);
  assert.deepEqual(Object.keys(releases).sort(), paths);
  assert.deepEqual(Object.keys(packages).sort(), paths);
});

for (const name of plugins) {
  const path = `plugins/${name}`;
  const skills = listDirectories(`${path}/skills`);

  test(`${name} paths, metadata and release version agree`, () => {
    const entry = claude.plugins.find((item) => item.name === name);
    const { source } = codex.plugins.find((item) => item.name === name);
    assert.equal(entry.source, `./${path}`);
    assert.deepEqual(source, { source: "local", path: entry.source });

    const manifest = readJson(`${path}/.claude-plugin/plugin.json`);
    const plugin = readJson(`${path}/plugin.json`);
    assert.equal(manifest.name, name);
    assert.equal(manifest.description, entry.description);
    const { $schema, ...metadata } = plugin;
    assert.equal(
      $schema,
      "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    );
    assert.deepEqual(metadata, manifest);
    assert.match(plugin.version, /^\d+\.\d+\.\d+$/);

    const version = releases[path];
    const initial = packages[path]["initial-version"];
    assert.equal(plugin.version, version === "0.0.0" ? initial : version);
    assert.ok(skills.length);
  });

  for (const skill of skills) {
    test(`${name}/${skill} has valid frontmatter`, () => {
      const file = `${path}/skills/${skill}/SKILL.md`;
      const text = readFileSync(file, "utf8").replaceAll("\r\n", "\n");
      const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
      assert.ok(match, file);

      const metadata = load(match[1]);
      assert.equal(metadata.name, skill);
      assert.match(metadata.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.match(metadata.description, /\S/);
    });
  }
}

test("plugin manifests match Release Please JSON formatting", () => {
  for (const name of plugins) {
    for (const file of ["plugin.json", ".claude-plugin/plugin.json"]) {
      const path = `plugins/${name}/${file}`;
      const expected = JSON.stringify(readJson(path), null, 2) + "\n";
      assert.equal(readFileSync(path, "utf8"), expected, path);
    }
  }
});
