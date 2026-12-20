<a id="top"></a>

<div align="center">

# deck-kit

<img src="./assets/banner.png" alt="deck kit — beautiful HTML slide templates" />

**34 designed HTML slide templates with built-in presenter tools, for building talks with a coding agent.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Tests](https://github.com/awun0105/deck-kit/actions/workflows/test.yml/badge.svg)](https://github.com/awun0105/deck-kit/actions/workflows/test.yml)

[Tiếng Việt: README.md](README.md)

</div>

## Try the release candidate

Download the full ZIP from [Releases](https://github.com/awun0105/deck-kit/releases) when available, or clone the release/2.1.0 branch. Extract the folder and open a terminal there. Use Node.js 22.12+ and Chrome. To browse without installing tools, open a template.html in templates/.

```sh
npm ci --include=dev --ignore-scripts
npm run doctor
node scripts/cli.mjs new playful ./talk --lang=vi
node scripts/cli.mjs serve ./talk
```

Open the printed URL and press **P**. Use **Ctrl/Cmd+S** to save notes. Stop the local editor with Ctrl+C. Run `npm link` only if you want the global `deck-kit` command.

To install the skill, run `node scripts/install.mjs --agent=codex`. Replace codex with claude or gemini as needed. Restart the agent. For updates, run the installer from a new archive with `--action=update`. Use `--action=rollback` to restore the previous version or `--action=uninstall` to move the installation to the agent’s deck-kit-backups directory. Existing unmanaged folders and links are preserved. Keep decks outside the installation.

[20-second demo](assets/walkthrough.mp4) · [Cover chooser](assets/choose.jpg) · [Presenter](assets/presenter.jpg) · [Support matrix](QA.md) · [Privacy](SECURITY.md)

[![Deck Kit demo](assets/demo.gif)](assets/walkthrough.mp4)

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Advanced Usage](#advanced-usage)
- [Contributing](#contributing)
- [Acknowledgement](#acknowledgement)
- [License](#license)

---

## Overview

deck-kit lets you build HTML presentations with a coding agent such as Claude Code, Codex or Gemini CLI. Describe the talk: the agent picks one of 34 templates, writes the slides and speaker notes, and hands back one HTML file. Open it in a browser to present — no PowerPoint, no internet needed.

## Screenshots

<p>
  <img src="./screenshots/soft-editorial-4.png" width="32.5%" alt="Soft Editorial" />
  <img src="./screenshots/vellum-1.png" width="32.5%" alt="Vellum" />
  <img src="./screenshots/creative-mode-1.png" width="32.5%" alt="Creative Mode" />
  <img src="./screenshots/8-bit-orbit-1.png" width="32.5%" alt="8-Bit Orbit" />
  <img src="./screenshots/emerald-editorial-1.png" width="32.5%" alt="Emerald Editorial" />
  <img src="./screenshots/daisy-days-1.png" width="32.5%" alt="Daisy Days" />
</p>

<details>
<summary><b>All 34 templates</b></summary>

All 34 templates, three slides each (cover · mid-deck · later). Click a name to open its folder.

### [Soft Editorial](./templates/soft-editorial/)

<p>
  <img src="./screenshots/soft-editorial-4.png" width="32.5%" alt="Soft Editorial — slide 4" />
  <img src="./screenshots/soft-editorial-6.png" width="32.5%" alt="Soft Editorial — slide 6" />
  <img src="./screenshots/soft-editorial-10.png" width="32.5%" alt="Soft Editorial — slide 10" />
</p>

> Cormorant Garamond serif on warm paper with sage, blush, and lemon accents.

### [Editorial Forest](./templates/editorial-forest/)

<p>
  <img src="./screenshots/editorial-forest-1.png" width="32.5%" alt="Editorial Forest — slide 1" />
  <img src="./screenshots/editorial-forest-2.png" width="32.5%" alt="Editorial Forest — slide 2" />
  <img src="./screenshots/editorial-forest-5.png" width="32.5%" alt="Editorial Forest — slide 5" />
</p>

> Forest green, dusty pink, and warm cream in Source Serif 4 — quiet, intentional quarterly-review aesthetic.

### [Pin & Paper](./templates/pin-and-paper/)

<p>
  <img src="./screenshots/pin-and-paper-1.png" width="32.5%" alt="Pin & Paper — slide 1" />
  <img src="./screenshots/pin-and-paper-11.png" width="32.5%" alt="Pin & Paper — slide 11" />
  <img src="./screenshots/pin-and-paper-3.png" width="32.5%" alt="Pin & Paper — slide 3" />
</p>

> Yellow paper with safety-pin illustrations, ink-blue handwritten Caveat, paper-grain texture.

### [Sakura Chroma](./templates/sakura-chroma/)

<p>
  <img src="./screenshots/sakura-chroma-1.png" width="32.5%" alt="Sakura Chroma — slide 1" />
  <img src="./screenshots/sakura-chroma-3.png" width="32.5%" alt="Sakura Chroma — slide 3" />
  <img src="./screenshots/sakura-chroma-4.png" width="32.5%" alt="Sakura Chroma — slide 4" />
</p>

> Vintage Japanese cassette-package aesthetic: cream paper, diagonal rainbow ribbons, condensed bold type, JIS-style spec checkboxes.

### [Stencil & Tablet](./templates/stencil-tablet/)

<p>
  <img src="./screenshots/stencil-tablet-1.png" width="32.5%" alt="Stencil & Tablet — slide 1" />
  <img src="./screenshots/stencil-tablet-3.png" width="32.5%" alt="Stencil & Tablet — slide 3" />
  <img src="./screenshots/stencil-tablet-8.png" width="32.5%" alt="Stencil & Tablet — slide 8" />
</p>

> Bone paper with stencil-cut headlines and a six-color earth palette: archaeology meets brand.

### [Cobalt Grid](./templates/cobalt-grid/)

<p>
  <img src="./screenshots/cobalt-grid-1.png" width="32.5%" alt="Cobalt Grid — slide 1" />
  <img src="./screenshots/cobalt-grid-3.png" width="32.5%" alt="Cobalt Grid — slide 3" />
  <img src="./screenshots/cobalt-grid-5.png" width="32.5%" alt="Cobalt Grid — slide 5" />
</p>

> Electric cobalt italic serifs on a graph-paper canvas, anchored by stair-stepped pixel-glitch decorations and slim hairline rules.

### [Vellum](./templates/vellum/)

<p>
  <img src="./screenshots/vellum-1.png" width="32.5%" alt="Vellum — slide 1" />
  <img src="./screenshots/vellum-4.png" width="32.5%" alt="Vellum — slide 4" />
  <img src="./screenshots/vellum-8.png" width="32.5%" alt="Vellum — slide 8" />
</p>

> Deep navy canvas with warm-yellow italic Cormorant serifs and a single dusty teal accent. A quiet, scholarly aesthetic.

### [Emerald Editorial](./templates/emerald-editorial/)

<p>
  <img src="./screenshots/emerald-editorial-1.png" width="32.5%" alt="Emerald Editorial — slide 1" />
  <img src="./screenshots/emerald-editorial-3.png" width="32.5%" alt="Emerald Editorial — slide 3" />
  <img src="./screenshots/emerald-editorial-6.png" width="32.5%" alt="Emerald Editorial — slide 6" />
</p>

> Magazine-cover business deck: emerald + navy + paper with double-rule masthead ornaments and a heavy Bodoni-style display serif.

### [Neo-Grid Bold](./templates/neo-grid-bold/)

<p>
  <img src="./screenshots/neo-grid-bold-1.png" width="32.5%" alt="Neo-Grid Bold — slide 1" />
  <img src="./screenshots/neo-grid-bold-3.png" width="32.5%" alt="Neo-Grid Bold — slide 3" />
  <img src="./screenshots/neo-grid-bold-8.png" width="32.5%" alt="Neo-Grid Bold — slide 8" />
</p>

> Editorial neo-brutalism with a single neon yellow accent on off-white paper.

### [Editorial Tri-Tone](./templates/editorial-tri-tone/)

<p>
  <img src="./screenshots/editorial-tri-tone-1.png" width="32.5%" alt="Editorial Tri-Tone — slide 1" />
  <img src="./screenshots/editorial-tri-tone-4.png" width="32.5%" alt="Editorial Tri-Tone — slide 4" />
  <img src="./screenshots/editorial-tri-tone-3.png" width="32.5%" alt="Editorial Tri-Tone — slide 3" />
</p>

> Three-color editorial system: dusty pink, mustard cream, and deep burgundy, set in Bricolage + Instrument Serif.

### [Creative Mode](./templates/creative-mode/)

<p>
  <img src="./screenshots/creative-mode-1.png" width="32.5%" alt="Creative Mode — slide 1" />
  <img src="./screenshots/creative-mode-4.png" width="32.5%" alt="Creative Mode — slide 4" />
  <img src="./screenshots/creative-mode-6.png" width="32.5%" alt="Creative Mode — slide 6" />
</p>

> Cream paper canvas with confident multi-color (green, pink, orange, yellow) accents and Archivo Black display.

### [Monochrome](./templates/monochrome/)

<p>
  <img src="./screenshots/monochrome-1.png" width="32.5%" alt="Monochrome — slide 1" />
  <img src="./screenshots/monochrome-4.png" width="32.5%" alt="Monochrome — slide 4" />
  <img src="./screenshots/monochrome-12.png" width="32.5%" alt="Monochrome — slide 12" />
</p>

> Ivory ledger paper with all-black type; Lora serif headlines, Jost body, no color at all.

### [People's Platform (Block & Bold)](./templates/peoples-platform/)

<p>
  <img src="./screenshots/peoples-platform-1.png" width="32.5%" alt="People's Platform (Block & Bold) — slide 1" />
  <img src="./screenshots/peoples-platform-4.png" width="32.5%" alt="People's Platform (Block & Bold) — slide 4" />
  <img src="./screenshots/peoples-platform-8.png" width="32.5%" alt="People's Platform (Block & Bold) — slide 8" />
</p>

> Activist poster energy: blue, orange, red on cream, with Alfa Slab + Caveat Brush.

### [Pink Script — After Hours](./templates/pink-script/)

<p>
  <img src="./screenshots/pink-script-1.png" width="32.5%" alt="Pink Script — After Hours — slide 1" />
  <img src="./screenshots/pink-script-4.png" width="32.5%" alt="Pink Script — After Hours — slide 4" />
  <img src="./screenshots/pink-script-8.png" width="32.5%" alt="Pink Script — After Hours — slide 8" />
</p>

> Black canvas, hot pink accent, pearl-cream paper, Instrument Serif headlines: late-night editorial luxury.

### [8-Bit Orbit](./templates/8-bit-orbit/)

<p>
  <img src="./screenshots/8-bit-orbit-1.png" width="32.5%" alt="8-Bit Orbit — slide 1" />
  <img src="./screenshots/8-bit-orbit-6.png" width="32.5%" alt="8-Bit Orbit — slide 6" />
  <img src="./screenshots/8-bit-orbit-5.png" width="32.5%" alt="8-Bit Orbit — slide 5" />
</p>

> Pixel-art neon arcade aesthetic on a deep navy void.

### [BlockFrame](./templates/block-frame/)

<p>
  <img src="./screenshots/block-frame-1.png" width="32.5%" alt="BlockFrame — slide 1" />
  <img src="./screenshots/block-frame-4.png" width="32.5%" alt="BlockFrame — slide 4" />
  <img src="./screenshots/block-frame-8.png" width="32.5%" alt="BlockFrame — slide 8" />
</p>

> Neobrutalist deck with pastel-neon color blocks and chunky black borders.

### [Blue Professional](./templates/blue-professional/)

<p>
  <img src="./screenshots/blue-professional-1.png" width="32.5%" alt="Blue Professional — slide 1" />
  <img src="./screenshots/blue-professional-6.png" width="32.5%" alt="Blue Professional — slide 6" />
  <img src="./screenshots/blue-professional-8.png" width="32.5%" alt="Blue Professional — slide 8" />
</p>

> Cream paper background with electric cobalt blue accents; clean modern professional.

### [Bold Poster](./templates/bold-poster/)

<p>
  <img src="./screenshots/bold-poster-1.png" width="32.5%" alt="Bold Poster — slide 1" />
  <img src="./screenshots/bold-poster-4.png" width="32.5%" alt="Bold Poster — slide 4" />
  <img src="./screenshots/bold-poster-8.png" width="32.5%" alt="Bold Poster — slide 8" />
</p>

> Editorial poster aesthetic with massive Shrikhand display and a single fire-engine red accent.

### [Broadside](./templates/broadside/)

<p>
  <img src="./screenshots/broadside-1.png" width="32.5%" alt="Broadside — slide 1" />
  <img src="./screenshots/broadside-4.png" width="32.5%" alt="Broadside — slide 4" />
  <img src="./screenshots/broadside-13.png" width="32.5%" alt="Broadside — slide 13" />
</p>

> Dark editorial canvas with a single fire orange accent and bilingual Latin/Chinese type stack.

### [Capsule](./templates/capsule/)

<p>
  <img src="./screenshots/capsule-1.png" width="32.5%" alt="Capsule — slide 1" />
  <img src="./screenshots/capsule-4.png" width="32.5%" alt="Capsule — slide 4" />
  <img src="./screenshots/capsule-8.png" width="32.5%" alt="Capsule — slide 8" />
</p>

> Modular pill-shaped cards on warm bone with a full pastel-pop palette.

### [Cartesian](./templates/cartesian/)

<p>
  <img src="./screenshots/cartesian-1.png" width="32.5%" alt="Cartesian — slide 1" />
  <img src="./screenshots/cartesian-4.png" width="32.5%" alt="Cartesian — slide 4" />
  <img src="./screenshots/cartesian-8.png" width="32.5%" alt="Cartesian — slide 8" />
</p>

> Quiet warm-neutral palette with classical Playfair serifs; tasteful and unhurried.

### [Coral](./templates/coral/)

<p>
  <img src="./screenshots/coral-1.png" width="32.5%" alt="Coral — slide 1" />
  <img src="./screenshots/coral-4.png" width="32.5%" alt="Coral — slide 4" />
  <img src="./screenshots/coral-8.png" width="32.5%" alt="Coral — slide 8" />
</p>

> Cream and coral on near-black, set in oversized Bebas Neue.

### [Daisy Days](./templates/daisy-days/)

<p>
  <img src="./screenshots/daisy-days-1.png" width="32.5%" alt="Daisy Days — slide 1" />
  <img src="./screenshots/daisy-days-4.png" width="32.5%" alt="Daisy Days — slide 4" />
  <img src="./screenshots/daisy-days-8.png" width="32.5%" alt="Daisy Days — slide 8" />
</p>

> Cheerful pastel deck with hand-drawn daisies, stars, and rainbows. Friendly, soft, and warm.

### [Grove](./templates/grove/)

<p>
  <img src="./screenshots/grove-1.png" width="32.5%" alt="Grove — slide 1" />
  <img src="./screenshots/grove-4.png" width="32.5%" alt="Grove — slide 4" />
  <img src="./screenshots/grove-8.png" width="32.5%" alt="Grove — slide 8" />
</p>

> Forest-green canvas with cream type, classical Playfair serifs, and a single rust accent.

### [Mat](./templates/mat/)

<p>
  <img src="./screenshots/mat-1.png" width="32.5%" alt="Mat — slide 1" />
  <img src="./screenshots/mat-4.png" width="32.5%" alt="Mat — slide 4" />
  <img src="./screenshots/mat-8.png" width="32.5%" alt="Mat — slide 8" />
</p>

> Dark sage canvas with bone paper and burnt-orange accent; mid-century modern with wood undertones.

### [Playful](./templates/playful/)

<p>
  <img src="./screenshots/playful-1.png" width="32.5%" alt="Playful — slide 1" />
  <img src="./screenshots/playful-6.png" width="32.5%" alt="Playful — slide 6" />
  <img src="./screenshots/playful-8.png" width="32.5%" alt="Playful — slide 8" />
</p>

> Sun-warm peach background with Syne display: a friendly indie launch deck.

### [Raw Grid](./templates/raw-grid/)

<p>
  <img src="./screenshots/raw-grid-1.png" width="32.5%" alt="Raw Grid — slide 1" />
  <img src="./screenshots/raw-grid-4.png" width="32.5%" alt="Raw Grid — slide 4" />
  <img src="./screenshots/raw-grid-8.png" width="32.5%" alt="Raw Grid — slide 8" />
</p>

> Neo-brutalist deck with thick borders, offset shadows, and a pink/sage/ink palette.

### [Retro Windows](./templates/retro-windows/)

<p>
  <img src="./screenshots/retro-windows-1.png" width="32.5%" alt="Retro Windows — slide 1" />
  <img src="./screenshots/retro-windows-4.png" width="32.5%" alt="Retro Windows — slide 4" />
  <img src="./screenshots/retro-windows-8.png" width="32.5%" alt="Retro Windows — slide 8" />
</p>

> Windows 95 chrome: gray title bars, MS Sans Serif, pixel typography, full nostalgia.

### [Retro Zine](./templates/retro-zine/)

<p>
  <img src="./screenshots/retro-zine-1.png" width="32.5%" alt="Retro Zine — slide 1" />
  <img src="./screenshots/retro-zine-4.png" width="32.5%" alt="Retro Zine — slide 4" />
  <img src="./screenshots/retro-zine-8.png" width="32.5%" alt="Retro Zine — slide 8" />
</p>

> Beige paper with green accent and Bebas Neue + Caveat: a riso-printed zine in HTML form.

### [Scatterbrain](./templates/scatterbrain/)

<p>
  <img src="./screenshots/scatterbrain-1.png" width="32.5%" alt="Scatterbrain — slide 1" />
  <img src="./screenshots/scatterbrain-4.png" width="32.5%" alt="Scatterbrain — slide 4" />
  <img src="./screenshots/scatterbrain-8.png" width="32.5%" alt="Scatterbrain — slide 8" />
</p>

> Post-it inspired: pastel sticky notes, Caveat handwriting, Shrikhand and Zilla Slab type stack.

### [Signal](./templates/signal/)

<p>
  <img src="./screenshots/signal-1.png" width="32.5%" alt="Signal — slide 1" />
  <img src="./screenshots/signal-18.png" width="32.5%" alt="Signal — slide 18" />
  <img src="./screenshots/signal-8.png" width="32.5%" alt="Signal — slide 8" />
</p>

> Deep navy canvas with bone paper and a single muted-gold accent; institutional with quiet weight.

### [Studio](./templates/studio/)

<p>
  <img src="./screenshots/studio-1.png" width="32.5%" alt="Studio — slide 1" />
  <img src="./screenshots/studio-4.png" width="32.5%" alt="Studio — slide 4" />
  <img src="./screenshots/studio-8.png" width="32.5%" alt="Studio — slide 8" />
</p>

> Black canvas with electric-yellow type; high-voltage design studio aesthetic.

### [Biennale Yellow](./templates/biennale-yellow/)

<p>
  <img src="./screenshots/biennale-yellow-1.png" width="32.5%" alt="Biennale Yellow — slide 1" />
  <img src="./screenshots/biennale-yellow-5.png" width="32.5%" alt="Biennale Yellow — slide 5" />
  <img src="./screenshots/biennale-yellow-8.png" width="32.5%" alt="Biennale Yellow — slide 8" />
</p>

> Solar yellow on warm parchment with deep indigo serif and atmospheric sun-glow gradients. Dutch-editorial poster energy.

### [Long Table](./templates/long-table/)

<p>
  <img src="./screenshots/long-table-1.png" width="32.5%" alt="Long Table — slide 1" />
  <img src="./screenshots/long-table-3.png" width="32.5%" alt="Long Table — slide 3" />
  <img src="./screenshots/long-table-7.png" width="32.5%" alt="Long Table — slide 7" />
</p>

> Warm cream and rust-red supper-club aesthetic with bold uppercase grotesk headlines, italic Fraunces, and pill-shaped outlined buttons.

</details>

## Key Features

- **Presenting:** presenter view on the laptop (next slide, notes, timer), laser pointer, drawing, zoom into a region.
- **Interactive slides:** step reveals, maths, highlighted code, quizzes, charts, video — each is one HTML attribute.
- **Editing in the browser:** move, resize and retype, then save straight into the file.
- **Import and export:** Markdown or PowerPoint to deck; deck to PDF, PowerPoint or a shareable link.

## Repository Structure

| Path | Description |
|---|---|
| `templates/` | The 34 templates, one self-contained folder each |
| `runtime/` | The presenter toolkit `deck-kit.js`, shared by every template |
| `scripts/` | Commands to create, import, check, export and publish decks |
| `examples/deck-kit-demo/` | A deck showing every feature |
| `AGENTS.md` | The full guide for agents (also `SKILL.md`) |

## Getting Started

You need Node.js 22.12+ and Google Chrome (Chrome is used to check and export decks; rehearse in the target browser).

### 1. Install

In Claude Code, install the plugin:

```text
/plugin marketplace add awun0105/deck-kit
/plugin install deck-kit@deck-kit
```

With other agents, clone the repository and start the agent inside the `deck-kit` folder (it reads `AGENTS.md`):

```bash
git clone https://github.com/awun0105/deck-kit.git
cd deck-kit && npm ci --include=dev --ignore-scripts
```

Open `examples/deck-kit-demo/index.html` to see what deck-kit can do.

### 2. Make a deck

Ask your agent, for example:

> Use deck-kit to make me a 20-minute deck about Kalman filters for my class.

The agent asks a few questions, opens one page with three covers for you to choose from, then builds the deck. To work by hand (template names are the folders in `templates/`):

```bash
node scripts/new-deck.mjs vellum ~/slides/kalman       # from a template
node scripts/md-to-deck.mjs outline.md --theme=vellum  # from Markdown
node scripts/pptx-to-deck.mjs talk.pptx --theme=vellum # from PowerPoint
```

To rebuild the comparison page, save three personalized covers as `<slug>.html` in a dedicated `previews/` folder. Use their slugs in display order. Omit `--open` if the page is already open.

```bash
node scripts/preview.mjs ./previews daisy-days pin-and-paper playful --title="Deck Kit basics" --lang=en --open
```

### 3. Present

Open the deck's `index.html` in a browser. The keys you'll use most:

| Key | Action |
|---|---|
| `←` `→` | Navigate and reveal steps |
| `P` | Presenter view (second window) |
| `N` / `T` | Notes / timer |
| `L` / `D` / `Z` | Laser / draw / zoom |
| `E` | Edit in place; press again to save |
| `?` | All shortcuts |

### Edit and save speaker notes

From the Deck Kit root, run:

```bash
node scripts/serve.mjs ~/slides/kalman/index.html
```

Open the printed local URL, press **P**, choose **Edit** and press **Ctrl+S** (Cmd+S on macOS). The server saves to the specified HTML file without a picker. Use only trusted decks, keep the URL private and stop with Ctrl+C after saving. Assets must be inside the deck directory. Use a standalone bundle for decks with external local assets. On a source deck, add `--bundle` to rebuild and overwrite its sibling bundle on each save. Editing an existing bundle changes that copy alone.

Opening HTML directly still works. Chrome/Edge can remember the chosen file but may request permission again. Browsers without write access can download notes.json for scripts/apply-notes.mjs. Drafts belong to the current browser and URL. After an external change, reload and review the draft before saving.

- Settings include Save As (Ctrl/Cmd+Shift+S), restore notes, unlink file, notes width, scroll speed and timer warnings.
- Use **M** for thumbnails, click the slide number to jump, or use the reader controls to resize, expand and scroll notes.
- Press **D** for pen, highlighter, stroke eraser, color and width. Backspace undoes, Shift+Backspace redoes and C clears this slide. Ink lasts for the current session.

## Advanced Usage

- **Interactive slides:** every attribute, with examples, is in [widgets-reference.md](widgets-reference.md). Usually it's enough to ask the agent, e.g. "add a quiz at the end of part 2".
- **Precise changes through the agent:** press `K`, click the element to copy its location, and paste it into the chat with what to change.
- **Export and share:** press `X` in the deck to print a PDF or get ready-made commands, or run:

  ```bash
  node scripts/export.mjs ~/slides/kalman/index.html --pdf --pptx
  node scripts/deploy.mjs ~/slides/kalman/index.html --to=vercel   # or cloudflare, github
  ```

  A published deck is public; speaker notes are left out of it.

Every other command and option is described in [AGENTS.md](AGENTS.md), sections 8 and 9.


## Troubleshooting

- If Chrome is missing, set CHROME_PATH to its executable and rerun npm run doctor. Allow popups for P.
- If saving reports a conflict, copy pending text before reloading. Open the printed URL for direct writes. With file URLs, the browser can ask you to choose the file.
- For offline use run `node scripts/cli.mjs bundle ./talk` and rehearse index.bundle.html with networking disabled. Review font warnings and remote embeds. A bundle retains speaker notes.
- Try `node scripts/cli.mjs deploy ./talk --to=github --dry-run` before publishing. Inspect the staged HTML. Do not share the editor URL.

## Contributing

[Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

Report bugs and ideas in [GitHub Issues](https://github.com/awun0105/deck-kit/issues). For pull requests, edit the runtime only in `runtime/`, then run `npm run sync` and `npm test`.

## Acknowledgement

deck-kit grew out of Zara Zhang's [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates) (MIT; the 34 designs come from the original project), with ideas from [frontend-slides](https://github.com/zarazhangrui/frontend-slides) (MIT) and [ai-deck-builder](https://github.com/Faris-Alanazi/ai-deck-builder) (MIT).

## License

MIT — see [LICENSE](LICENSE).

---

<div align="center">

[Back to Top](#top)

</div>
