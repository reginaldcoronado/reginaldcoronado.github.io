# 💼 Ofis DeskPal (v14.0 — Documents, Meetings & Presentations)

**Live Module URL:** `https://reginaldcoronado.github.io/ofis-deskpal/`  
**Development Branch:** `feat/v14-ofis-deskpal`  
**Parent Ecosystem:** [CORONA CUT STUDIO](https://reginaldcoronado.github.io)  
**Release History:** [`ofis-deskpal/CHANGELOG.md`](./CHANGELOG.md)  
**Architecture:** Zero-Dependency Single-File Web App (`HTML5` / `CSS3` / `Vanilla JS`) | **License:** `MIT`

---

## Overview
**Ofis DeskPal (v14.0)** is an executive productivity, document drafting, and meeting preparation workspace designed for IT operations, stakeholder briefings, and presentation deck delivery. Branched cleanly from `Simple To-Do Assistant v13.0` onto `feat/v14-ofis-deskpal`, it pairs **1-click Office Workflow Templates** with **Deep Work Focus Blocks**, a **1-click Workspace Switcher**, and one-click **Executive Status Report** generation.

---

## Ecosystem & Workspace Switcher
Ofis DeskPal includes the unified **1-Click Workspace Switcher** in its top navigation bar so you can jump seamlessly across your tools:
- **🎬 Studio (`Corona Forge`):** `../corona-forge/` — Video production pipelines and `@UtoysTvmagz` edit sprints.
- **💼 Office (`Ofis DeskPal`):** `../ofis-deskpal/` — Document drafts, meeting agendas, and presentation decks.
- **✅ Classic (`Simple To-Do v13`):** `../todo/` — General personal and IT task list.
- **✂️ Corona Cut Edit Bay:** `../corona-cut/` — Browser-based 30-second video clip stitcher.

---

## Core Capabilities (v14.0)

### 1. ⚡ 1-Click Office Workflow Templates
Generate structured deliverables with pre-built checklists and briefing notes in a single click:
- **+ Meeting Prep & Agenda:** Creates a 4-step preparation checklist covering attendees/bridge setup, SLA & ticket metrics, 3 decision talking points, and post-meeting action items.
- **+ Document / SOP Draft:** Scaffolds a 4-stage drafting workflow covering executive summary, numbered step-by-step procedures, version verification, and final PDF/Doc distribution.
- **+ Presentation Deck:** Builds a 4-step deck workflow covering storyline arc (`Problem -> Data -> Recommendation -> Next Steps`), single-takeaway slides, speaker notes, and dry-run screen-share check.

### 2. 📋 Corporate & IT Workstreams
- **Workstreams:** `Document / SOP Draft`, `Meeting Prep & Agenda`, `Presentation Deck`, `IT Ops / Bridge Call`, and `Stakeholder Follow-Up`.
- **Priority Tiers:** `Urgent / Executive`, `Standard Priority`, and `Backlog / Reference`.
- **Meeting Cadence:** Supports one-time deliverables, `↻ Daily Standup`, and `↻ Weekly Sync` auto-rescheduling.

### 3. ⏱️ Deep Work Focus Timer & Executive Telemetry
- **Live Office Stats Bar:** Tracks **Open / Delivered** counts, **Completion Rate (%)**, completed **Focus Blocks (`⏱️`)**, and cumulative **Total Deep Work** formatted in hours and minutes (`Xh Ym` or `Xm`).
- **Deliverable Focus Locking (`▶`):** Lock the timer onto any active document, agenda, or deck to log focus blocks directly onto that item.
- **Copy Status Report (`📋`):** Copies a clean Markdown standup/status summary straight to your clipboard alongside **Export CSV** and **Export / Import JSON**.

---

## Global Keyboard Shortcuts
| Key | Action |
| :--- | :--- |
| **`N`** | Focus the new deliverable input |
| **`/`** | Focus the live search bar (searches titles, workstreams, and briefing notes) |
| **`Space`** | Start or pause the Deep Work timer |
| **`R`** | Reset the active timer |
| **`T`** | Toggle between Dark and Light office themes |
| **`Esc`** | Cancel inline edit, clear search, or close open drawers/modals |
| **`?`** | Open or close the Keyboard Shortcuts reference modal |

---

## Isolated Browser `localStorage` Schema
To guarantee zero data collisions with **Corona Forge**, **Simple To-Do v13.0**, or **Corona Cut**, Ofis DeskPal stores all data under dedicated `reginald_ofisdeskpal_*` keys:
- `reginald_ofisdeskpal_tasks_v1` — Office deliverables, workstreams, nested agendas/checklists, briefing notes, and focus block counts
- `reginald_ofisdeskpal_theme_v1` — Persistent dark/light theme preference
- `reginald_ofisdeskpal_stats_v1` — Daily completed focus blocks and cumulative deep-work minutes
- `reginald_ofisdeskpal_cfg_v1` — Custom Deep Work, Desk Break, Reset Break, and daily block goal settings
- `reginald_ofisdeskpal_notif_v1` — Desktop alert preference
- `reginald_ofisdeskpal_autocycle_v1` — Auto-cycle focus/break toggle state
- `reginald_ofisdeskpal_sort_v1` — Active sort preference (`manual`, `priority`, `dueDate`)
