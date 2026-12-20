# Contributing

Use Node 22.12+ and Chrome. Run `npm ci --include=dev --ignore-scripts`, `npm run doctor`, then `npm test`. Set CHROME_PATH if detection fails. Install pdfinfo for page-count assertions.

## Where to work

- Edit shared behavior in runtime/deck-kit.js and run `npm run sync`. Commit the generated template copies. A viewer opens HTML directly without a build. Keep authoring tools in scripts/.
- A template owns its layout and navigation adapter. Follow [AGENTS.md](AGENTS.md) for authoring. Use scripts/new-template.mjs, provide design.md and template.json, rebuild index.json with scripts/build-index.mjs and update counts, gallery and tests.
- For widgets, add a minimal demo, document attributes and fallback content in [widgets-reference.md](widgets-reference.md), and test keyboard input, repeated navigation, printing and both windows. Avoid duplicate event handlers when enhancing a slide again.
- Keep the agent instructions in SKILL.md and AGENTS.md aligned. Never skip the single comparison page unless the user has already chosen a template.

## Before review

Run `node tests/offline.mjs`, `node tests/screens.mjs` and `node tests/benchmark.mjs --interactive` for visual or performance changes. Review the cover screenshots in dist/screens. Use `node scripts/test-templates.mjs playful` for a focused check. Run demo, features and tools separately when filtering.

For a release, update package.json, lockfile, runtime API, plugin manifest, release notes and changelog together. Sync, run npm test, npm audit and npm run pack:release, then node tests/distribution.mjs. A version tag triggers CI and prepares a draft only after all jobs pass. Inspect checksums, install the exact archives and review the [acceptance record](QA.md) before publishing. Keep tags immutable.
