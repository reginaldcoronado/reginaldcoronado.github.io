\# 🎬 Corona Forge (v14.0 — Studio Production \& Video Pipeline)



\*\*Live Module URL:\*\* `https://reginaldcoronado.github.io/corona-forge/`  

\*\*Development Branch:\*\* `feat/v14-corona-forge`  

\*\*Parent Ecosystem:\*\* \[CORONA CUT STUDIO](https://reginaldcoronado.github.io)  

\*\*Channel Integration:\*\* \[@UtoysTvmagz](https://www.youtube.com/@UtoysTvmagz)  

\*\*Release History:\*\* \[`corona-forge/CHANGELOG.md`](./CHANGELOG.md)  

\*\*Architecture:\*\* Zero-Dependency Single-File Web App (`HTML5` / `CSS3` / `Vanilla JS`) | \*\*License:\*\* `MIT`



\---



\## Overview

\*\*Corona Forge (v14.0)\*\* is a specialized video production, post-production pipeline, and creator sprint tracker built for \*\*CORONA CUT STUDIO\*\* and the \*\*@UtoysTvmagz\*\* YouTube channel. Evolved from the `Simple To-Do Assistant v13.0` engine onto its own isolated Git branch (`feat/v14-corona-forge`), it replaces generic task tracking with creator-focused post-production stages, 1-click episode/reel checklist generators, \*\*Edit Sprint\*\* telemetry, and seamless navigation across your studio ecosystem.



\---



\## Ecosystem \& Workspace Switcher

Corona Forge includes a built-in \*\*1-Click Workspace Switcher\*\* in the top navigation bar so you can move across your studio and office tools without losing context:

\- \*\*🎬 Studio (`Corona Forge`):\*\* `../corona-forge/` — Video production pipelines, edit sprints, and release logs.

\- \*\*💼 Office (`Ofis DeskPal`):\*\* `../ofis-deskpal/` — Document drafts, meeting prep, and presentation decks.

\- \*\*✅ Classic (`Simple To-Do v13`):\*\* `../todo/` — General personal and IT task manager.

\- \*\*✂️ Corona Cut Edit Bay:\*\* `../corona-cut/` — Browser-based 30-second video clip stitcher and `<canvas>` renderer.



\---



\## Core Capabilities (v14.0)



\### 1. ⚡ 1-Click Production Pipeline Generators

Instantiate complete, multi-step production deliverables with pre-populated checklists and metadata notes in a single click:

\- \*\*+ YouTube Episode (`@UtoysTvmagz`):\*\* Generates a 5-stage production checklist covering raw clip ingest in \*\*Corona Cut\*\*, B-roll \& LUT grading in \*\*Scene Vault\*\*, `-14 LUFS` audio normalization, thumbnail/SEO metadata, and final 1080p/4K upload.

\- \*\*+ 30s Corona Cut Reel:\*\* Sets up a fast-turnaround highlight reel workflow capped at `<= 30.0s` for browser stitching and export.

\- \*\*+ Tech / Gear Review:\*\* Builds a structured hardware showcase checklist covering macro B-roll, voiceover verdict, and lower-third spec callouts.



\### 2. 🎞️ Post-Production Pipeline Stages

Every deliverable is organized by studio production stage and release priority:

\- \*\*Stages:\*\* `A-Roll / Rough Cut`, `B-Roll \& Color / LUT`, `Audio / SFX \& Mix`, `Thumbnail \& SEO`, and `YouTube Upload`.

\- \*\*Release Priorities:\*\* `High / Release Critical`, `Normal Priority`, and `Backlog / B-Roll`.

\- \*\*Recurring Schedules:\*\* Supports one-time cuts, `↻ Daily Short`, and `↻ Weekly Episode` auto-rescheduling upon completion.



\### 3. ⏱️ Edit \& Render Sprint Telemetry

\- \*\*Live Studio Stats Bar:\*\* Displays \*\*Active / Shipped\*\* counts, \*\*Pipeline Rate (%)\*\*, total completed \*\*Edit Sprints (`🎬`)\*\*, and cumulative \*\*Total Edit Time\*\* formatted in hours and minutes (`Xh Ym` or `Xm`).

\- \*\*Task Focus Locking (`▶`):\*\* Lock the sprint timer onto any active deliverable to automatically log completed edit sprints (`🎬 N`) directly onto that card.

\- \*\*Customizable Intervals (`⚙️`):\*\* Configure \*\*Edit Sprint\*\* (1–120m), \*\*Eye Rest\*\* (1–60m), \*\*Render Break\*\* (1–60m), and \*\*Daily Sprints Goal\*\* (1–24 sessions), with optional \*\*Auto-Cycle (`🔁`)\*\*, \*\*Web Audio\*\* chime, and \*\*Desktop Notifications (`🔔`)\*\*.



\### 4. 📋 Portable Production Logs \& Backups

\- \*\*Copy Production Log (`📋`):\*\* Copies a formatted Markdown production status report straight to your clipboard for release notes or channel planning.

\- \*\*Export CSV / JSON \& Import JSON:\*\* Export spreadsheet-ready production reports (`.csv`) or full portable JSON backups (`.json`) with nested checklists and timecode/LUT notes intact.



\---



\## Global Keyboard Shortcuts

| Key | Action |

| :--- | :--- |

| \*\*`N`\*\* | Focus the new video deliverable input |

| \*\*`/`\*\* | Focus the live search bar (searches titles, stages, and notes) |

| \*\*`Space`\*\* | Start or pause the Edit Sprint timer |

| \*\*`R`\*\* | Reset the current timer |

| \*\*`T`\*\* | Toggle between Dark Studio and Light themes |

| \*\*`Esc`\*\* | Cancel inline edit, clear search, or close open drawers/modals |

| \*\*`?`\*\* | Open or close the Keyboard Shortcuts reference modal |



\---



\## Isolated Browser `localStorage` Schema

To guarantee zero data collisions with \*\*Ofis DeskPal\*\*, \*\*Simple To-Do v13.0\*\*, or \*\*Corona Cut\*\*, Corona Forge stores all data under dedicated `reginald\_coronaforge\_\*` keys:

\- `reginald\_coronaforge\_tasks\_v1` — Video deliverables, production stages, nested checklists, timecode/LUT notes, and sprint counts

\- `reginald\_coronaforge\_theme\_v1` — Persistent dark/light theme preference

\- `reginald\_coronaforge\_stats\_v1` — Daily completed edit sprints and cumulative edit minutes

\- `reginald\_coronaforge\_cfg\_v1` — Custom Edit Sprint, Eye Rest, Render Break, and daily goal configuration

\- `reginald\_coronaforge\_notif\_v1` — Browser desktop notification preference

\- `reginald\_coronaforge\_autocycle\_v1` — Auto-cycle sprint/break toggle state

\- `reginald\_coronaforge\_sort\_v1` — Active timeline sort mode (`manual`, `priority`, `dueDate`)



\---



\## Local Development \& Git Workflow

1\. Ensure \*\*GitHub Desktop\*\* is switched to the \*\*`feat/v14-corona-forge`\*\* branch inside `reginaldcoronado.github.io`.

2\. Preview `corona-forge/index.html` locally in Chrome or Edge (`Ctrl + F5` for a clean cache reload).

3\. Commit and push updates to `feat/v14-corona-forge`, and merge into `main` when ready to publish live at `https://reginaldcoronado.github.io/corona-forge/`.

