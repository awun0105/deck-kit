# Release acceptance record

## Scope and architecture

Deck Kit keeps viewer code in vanilla JavaScript. A deck owns its HTML, local scripts and media. The runtime adapts either a deck-stage element or existing template navigation. The audience window owns slide state. Presenter controls relay actions and the current and next previews render the corresponding slide. Laser and ink coordinates are relative to the audience viewport. A separate Node process handles optional file writes. This separation keeps offline viewing independent of npm.

The shared runtime still combines adapters, editing, widgets and presenter state in one large file. Review new changes by role and event direction. Avoid introducing an additional state owner. Test the source, generated copies and real popup paths before splitting the runtime. The overview used to create one browsing context per slide. It now mounts visible frames and disconnects the observer when closed.

## Candidate checks

- Local Ubuntu, Node 24.11 and Chrome 157. The regression suites exercised 34 templates, 28 demo checks, 63 feature checks and 11 tool checks, plus chooser and presenter tests. Tests include drawing from both windows, laser, selection, widget interaction, saving and conflicting edits.
- Captured 238 cover images in Chrome at 1280×720, 1366×768, 1920×1080, 2560×1440, 3840×2160, 1024×768 and 1440×900. Reviewed contact sheets. This does not certify every slide or user font. Check long Vietnamese titles with the final fonts.
- All 34 templates booted in offline Chrome. Chart.js initialized on slide four in Cartesian, Coral and Retro Windows. External embeds need separate rehearsal.
- Firefox 162 and WebKit 27.2 on Linux passed navigation and presenter-to-audience advance on a six-slide Vietnamese Playful deck over localhost. This is limited coverage. Safari, mobile devices, screen readers and physical dual displays remain manual checks.
- [Cross-platform candidate run](https://github.com/awun0105/deck-kit/actions/runs/50655644200) covers clean ZIP installs and presenter controls in Chrome on Linux, macOS and Windows, plus Edge on Windows. Node versions are 22.12 on Linux and 24 on macOS and Windows. Recheck the latest commit before release.
- Codex skills/list and Gemini skills list discovered isolated installs. Claude plugin validate reported no warnings. These checks do not measure model output.
- Exported the 18-slide example to PDF and two forms of PPTX. LibreOffice converted both to 18-page PDFs. The editable title used a substitute font. Microsoft PowerPoint and projector output remain unverified.
- Default dry deployments are tested without publishing a site. Inspect public HTML and assets manually. See [security guidance](SECURITY.md).

## Performance sample

Run `node tests/benchmark.mjs` for synthetic Vietnamese text at 1280×720. Use --interactive to omit exports. Values are individual local runs with other tasks active. Measurements include automation overhead. Export runs used 40 ms minimum settling time and separate Chrome launches.

| Slides | Open ms | P ms | Next ms | Laser ms | Four-step stroke ms | Idle task ms / 1.5 s | JS heap MiB before / overview | PDF s / KB | PPTX s / KB |
|---|---|---|---|---|---|---|---|---|---|
| 50 | 224 | 339 | 22 | 25 | 74 | 289 | 9 / 18 | 17.9 / 70 | 21.9 / 882 |
| 100 | 113 | 183 | 19 | 21 | 74 | 315 | 8 / 20 | 35.7 / 128 | 42.2 / 1751 |
| 200 | 95 | 159 | 43 | 41 | 91 | 457 | 9 / 19 | 69.2 / 246 | 82.4 / 3491 |

Idle task time and JS heap sum the two page metrics. They exclude browser-wide CPU, GPU and native memory. The overview had 12 frames including the top document and two previews for every size. The 50-slide pilot had 53 before correcting grid sizing. Initial investigation thresholds on a similar machine are 1 second to open either window, 150 ms for input, 32 MiB of JS heap in overview and one second per slide for each export. Repeat three times before diagnosing a regression. These are review thresholds for the fixture only.

## Manual release gate

Use two physical displays. Check pointer alignment with different scaling, browser zoom and full screen. Try keyboard-only use, long notes, recovery after edits, and disconnected presentation. Compare image and editable exports in PowerPoint with and without the source fonts. Confirm licenses for the specific media and fonts in any downloadable sample. Record environment, failures and fixes before promoting to stable.
