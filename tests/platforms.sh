#!/usr/bin/env bash
set -euo pipefail

claude plugin validate .
for plugin in plugins/*/; do
  claude plugin validate "$plugin"
  grok plugin validate "$plugin"
done

# Register locally without changing the contributor's marketplaces.
CODEX_HOME=$(mktemp -d)
export CODEX_HOME
trap 'rm -rf "$CODEX_HOME"' EXIT

catalogue=.agents/plugins/marketplace.json
name=$(jq -er '.name' "$catalogue")
codex plugin marketplace add ./
codex plugin list --marketplace "$name" --available --json |
  jq -e --slurpfile catalogue "$catalogue" '
    ($catalogue[0].plugins | map(.name) | sort) as $expected |
    (.available | map(.name) | sort) as $actual |
    if $actual == $expected then $actual
    else error("Codex listed \($actual), expected \($expected)")
    end
  '
