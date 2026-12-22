# Deck Kit 2.1.0

Build a presentation with your coding agent, compare three covers on one page and present from two synchronized windows. The tools require Node.js 22.12 or later and Chrome. To explore the new five-minute Vietnamese introduction, open `examples/intro/index.html` in the full download.

## Choose a download

- **deck-kit-v2.1.0.zip** contains the agent skill, CLI, 34 templates, runtime and examples. Extract it, enter the deck-kit folder and run the commands below.
- **deck-kit-templates-v2.1.0.zip** contains the template folders and runtime. Open a template.html directly and keep its sibling scripts. Remote fonts, math, QR and web embeds may require internet.
- **SHA256SUMS** lists the two archive hashes. Run `sha256sum -c SHA256SUMS` on Linux, `shasum -a 256 -c SHA256SUMS` on macOS, or compare `Get-FileHash *.zip` on Windows.

```sh
npm ci --include=dev --ignore-scripts
npm run doctor
node scripts/cli.mjs new playful ./talk --lang=vi
node scripts/cli.mjs serve ./talk
```

Open the local URL and press **P**. To install the skill, run `node scripts/install.mjs --agent=codex` or use `claude` or `gemini`. Restart the agent. Use the installer from the new archive with `--action=update` to upgrade an installer-managed copy. Keep projects outside the skill folder.

## Present and share

- Compare three personalized covers on one page. Open a full-size cover by clicking it.
- In the presenter, draw, undo, use a widget, select text, resize notes and save with Ctrl/Cmd+S.
- Export PDF or image-based PPTX for predictable layout. Editable PPTX may substitute fonts.
- Rehearse offline before presenting. Bundles keep speaker notes. Inspect the output before sharing.

Report the browser, OS, version and reproduction steps in [Issues](https://github.com/awun0105/deck-kit/issues). Omit notes, private local URLs and sensitive slides.
