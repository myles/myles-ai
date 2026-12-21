import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

// The config reads plugins/ next to itself, so a copy in a temporary
// tree sees only the fixture plugins.
test("a plugin without skills/ is still a valid scope", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "commitlint-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  mkdirSync(join(root, "plugins/with-skills/skills/some-skill"), {
    recursive: true,
  });
  mkdirSync(join(root, "plugins/no-skills"), { recursive: true });
  copyFileSync("commitlint.config.js", join(root, "commitlint.config.js"));

  const url = pathToFileURL(join(root, "commitlint.config.js"));
  const { default: config } = await import(url.href);
  const [, , scopes] = config.rules["scope-enum"];

  for (const scope of ["with-skills", "some-skill", "no-skills"]) {
    assert.ok(scopes.includes(scope), scope);
  }
});
