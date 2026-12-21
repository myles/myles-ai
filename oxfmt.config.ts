import mylesOxfmtConfig from "@mylesb/oxfmt-config";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...mylesOxfmtConfig,
  // Release Please writes these files. Tests enforce its JSON layout.
  ignorePatterns: [
    "dist",
    "plugins/*/CHANGELOG.md",
    "plugins/*/plugin.json",
    "plugins/*/.claude-plugin/plugin.json",
  ],
});
