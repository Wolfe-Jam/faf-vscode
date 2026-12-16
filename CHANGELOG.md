# Changelog

All notable changes to the **FAF — Project Context** extension are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.1] - 2026-12-16

**The FAF mark in the Activity Bar, and Drift rows that read right after a Sync.**

### Fixed
- **The Activity Bar icon is the FAF mark:** a face with lightning-bolt eyes. VS Code draws that column in one colour, so the old placeholder read as a plain smiley (#11).
- At Trophy, the sidebar header names the tier once (#12).
- A file newer than `project.faf`, which is what Sync leaves behind, shows a neutral arrow instead of a pencil. Its tooltip names the command that writes it: Sync for CLAUDE.md, `faf export` for the others (#13).

## [0.3.0] - 2026-12-16

**faf-cli 8.17.0 inside: Sync writes CLAUDE.md from project.faf, one way, and the Drift group says which files need it.**

### Changed
- **faf-cli `^8.17.0`** (was `^8.0.1`). Scoring, tiers, slots, drift and the context card come from faf-cli 8.17.0, so the HUD shows the number current `faf score` prints.
- **Sync is one way.** **FAF: Sync Context Files** runs `faf sync`, which writes CLAUDE.md from `project.faf`. 0.2.0 ran `faf sync --direction auto`, which current faf-cli no longer has; `faf export` writes AGENTS.md, .cursorrules and GEMINI.md.
- **Drift labels.** A file older than `project.faf` reads `needs sync` (CLAUDE.md) or `out of date` (the others), with its age; a newer file reads `newer`. The Drift group counts only the files that are out of date, and each row's tooltip says what to do: Sync for CLAUDE.md, `faf export` for the others, and for a newer file, put the new facts in `project.faf`.
- **When Init or Sync stops, the message says why**, using faf's own first line (for example, a subfolder of a repo: `project.faf` belongs in the repo's root folder).
- An about-repo `project.faf` with no score shows `unknown (—)` instead of a number or a tier.

### Fixed
- The business card badge ships as a PNG, so the Marketplace page shows it (#8).

## [0.2.0] - 2026-10-01

**The Always33 engine: the extension now gives your file the same score as faf-cli and every other FAF tool.**

### Changed
- **faf-cli `^8.0.1`** (was `^7.11.0`). Scoring, tiers, slots, drift and the context card come from faf-cli 8's always-33 kernel, so the status bar and sidebar show the number `faf score` prints. Under 7.11 the extension scored 21 slots while `faf score` scored 33.
- **Scores can move.** A `project.faf` without the 12 enterprise `slotignored` markers now counts them as empty (21 filled is 64%). Run `faf auto` (faf-cli) once and the score returns.
- **The sidebar has a fourth group, Enterprise**, for the 12 enterprise slots (infra, app, ops), which most projects mark `slotignored`. They no longer fold into Stack. The `monorepo:` section gets its own CodeLens tally.
- The context card renders with `renderProjectHtml` (faf-cli 8's name; `generateProjectHtml` is deprecated).

## [0.1.4] - 2026-09-24

### Changed
- **The marketplace listing leads with the files a reader already knows.** The short description — the one line search results show — opened with `project.faf`, a word no stranger has met. It now names the score, the tier and drift against `AGENTS.md`, `CLAUDE.md` and `.cursorrules`. The README's lead paragraph follows suit.
- **Search keywords widened** to the filenames people actually type: `claude-md`, `cursorrules`, `agents`, `gemini`.

### Fixed
- **README badges.** shields.io retired its VS Code Marketplace badges, so they rendered "retired badge". The version badge now comes from vsmarketplacebadges.dev. The installs badge is removed: the replacement reports 0 while the Marketplace reports downloads.

## [0.1.3] - 2026-09-13

### Changed
- **Sidebar slot rows say `slotignored`, never N/A.** A slot has three states: empty, `slotignored` (from the app-type: not required, not scored) and populated. Each row's description now names the state.

## [0.1.2] - 2026-09-08

### Added

- **FAF: Score a GitHub Repo** — prompt for any public GitHub URL, score it
  via the bundled CLI (`faf git`), and open the result in the same
  context-card webview used for your own workspace. The clone happens in a
  temp dir, cleaned up immediately after.
- **README badges** — live VS Code Marketplace version and install count,
  and the Open VSX version.

## [0.1.1] - 2026-09-08

### Added

- **Marketplace screenshot** — the README now leads with a screenshot of the
  sidebar and the rendered context card side by side, scoring `faf-cli` itself
  at 100% Trophy.

## [0.1.0] - 2026-09-08

First public release. The extension is a human-facing HUD for your
`project.faf` — it shows where the file stands (score, tier, drift) and renders
its context card, all without leaving the editor. Scoring, tiers, slots, drift,
and the card render are imported wholesale from [`faf-cli`](https://www.npmjs.com/package/faf-cli);
the extension re-derives none of it. This is the developer's half of FAF — the
AI's half is the [`faf-mcp`](https://www.npmjs.com/package/faf-mcp) server.

### Added

- **Status bar** — tier glyph + score (`✪ FAF 100%`), with a tooltip carrying
  the tier, the gap to the next tier, and the populated-slot count. Click opens
  the context card.
- **Sidebar** (Activity Bar → FAF Context) — a score/tier header with the gap to
  the next tier; the 21 scored slots folded into three groups (Project / Human
  Context / Stack) with per-slot state; and a **Drift** group with one row per
  AI-context file (`CLAUDE.md`, `AGENTS.md`, `.cursorrules`, `GEMINI.md`) showing
  its mtime relationship to `project.faf`, plus an inline Sync action.
- **Context card** — a webview rendering `faf-cli`'s single-source context-card
  output beside the editor: fully static, strict `default-src 'none'` CSP,
  scripts disabled.
- **CodeLens on `project.faf`** — one lens above each section header
  (`project:` / `human_context:` / `stack:`) with that section's fill tally;
  click to jump to the first empty slot.
- **Drift** — `computeDrift` from `faf-cli` 7.11.0, read in-process, powers the
  Drift group and the status-channel line.
- **Commands** — **FAF: Refresh Score**, **FAF: Open Context Card**,
  **FAF: Open project.faf**, **FAF: Sync Context Files**
  (`faf sync --direction auto`), **FAF: Initialize project.faf** (`faf init`,
  palette-visible only when the workspace has none), **FAF: Show DNA Journey**
  (`faf dna`).
- **Init / Sync / DNA** spawn the version-locked `faf-cli` shipped inside the
  `.vsix` with VS Code's own Node (`process.execPath` + `ELECTRON_RUN_AS_NODE`) —
  no dependency on the user's `PATH`, no `npx`, no network.
- **Walkthrough** — *Get started with FAF*: author the file, fill the six W's,
  watch the score climb.
- **Watch** — `project.faf` and the four context files are watched; any change
  re-scores the HUD once, debounced 150 ms. The card re-renders only when
  `project.faf` itself changed or the score moved.
- **Trust** — `capabilities.untrustedWorkspaces` is `limited`: scoring, the
  sidebar, the card, and drift work in an untrusted workspace; Init, Sync, and
  DNA warn and no-op until the workspace is trusted.

[0.1.3]: https://github.com/Wolfe-Jam/faf-vscode/releases/tag/v0.1.3
[0.1.2]: https://github.com/Wolfe-Jam/faf-vscode/releases/tag/v0.1.2
[0.1.1]: https://github.com/Wolfe-Jam/faf-vscode/releases/tag/v0.1.1
[0.1.0]: https://github.com/Wolfe-Jam/faf-vscode/releases/tag/v0.1.0
