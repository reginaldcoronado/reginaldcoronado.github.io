# Simple To-Do Assistant (v13.0)

**Live Module:** `https://reginaldcoronado.github.io/todo/`  
**Parent Ecosystem:** [CORONA CUT STUDIO](https://reginaldcoronado.github.io)  
**Version History:** [`todo/CHANGELOG.md`](./CHANGELOG.md)  
**Environment:** `Production` | **License:** `MIT`

---

## Overview
**Simple To-Do Assistant (v13.0)** is a zero-dependency, single-file HTML5, CSS3, and vanilla JavaScript task manager and Pomodoro focus suite. Built to run 100% locally in the browser with zero external libraries or cloud logins, it combines task organization, nested subtasks, notes, and deep-work focus telemetry in one portable ~34–56 KB file.

---

## Key Capabilities (v1.0.0 – v13.0.0)
- **Live Summary Stats Bar (`v12`–`v13`):** Tracks real-time **Active / Done** counts, **Completion Rate (%)**, **Total Pomodoros**, and **Total Focus Time** formatted in hours and minutes (`Xh Ym` or `Xm`).
- **Built-In Pomodoro Focus Timer (`v6`–`v10`):**
  - Customizable **Focus** (1–120m), **Short Break** (1–60m), and **Long Break** (1–60m) intervals in the `⚙️` settings drawer.
  - Task focus locking (`▶` button on any task) with per-task `🍅` session counters (`v11`).
  - Optional **Auto-Cycle** (`🔁`) mode (triggering a long break every 4th focus session), **Web Audio** completion chimes, **Browser Desktop Notifications** (`🔔`), and a customizable **Daily Goal Progress Bar** (1–24 sessions).
- **Rich Task Management (`v1`–`v9`):**
  - Categories (`Work / IT`, `Portfolio / Video`, `Personal`, `Urgent`), priorities (`High`, `Normal`, `Low`), due dates with automatic overdue alerts, and recurring schedules (`↻ Daily` / `↻ Weekly`).
  - Expandable nested **Subtask Checklists (`☑`)** and auto-saved multi-line **Task Notes (`📝`)**.
  - Drag-and-drop manual reordering (`⋮⋮`) plus multi-mode sorting (**Manual**, **Priority**, **Due Date**).
  - Double-click inline editing (`✎`), real-time keyword search across titles/categories/notes, and persistent **Dark / Light Theme** toggle (`🌓`).
- **Portable Reports & Backups (`v2` & `v11`):** One-click **Export CSV** for spreadsheets plus **Export / Import JSON** backups to move tasks cleanly between devices.

---

## Global Keyboard Shortcuts (`v8.0+`)
| Key | Action |
| :--- | :--- |
| **`N`** | Focus the new task input box |
| **`/`** | Focus the live keyword search bar |
| **`Space`** | Start or pause the Pomodoro timer |
| **`R`** | Reset the active Pomodoro timer |
| **`T`** | Toggle between Dark and Light themes |
| **`Esc`** | Cancel inline edit, clear search, or close open drawers/modals |
| **`?`** | Open or close the Keyboard Shortcuts reference modal |

---

## Browser `localStorage` Isolation Keys
All data is stored locally in the browser under dedicated keys to prevent collisions with **Corona Cut** or **Studio Active Directory**:
- `reginald_todo_assistant_v2` — Tasks, nested subtasks, notes, and per-task Pomodoro counts
- `reginald_todo_theme_v1` — Persistent dark/light theme preference
- `reginald_todo_pomo_stats_v1` — Daily completed Pomodoro count and cumulative focus minutes
- `reginald_todo_pomo_config_v1` — Custom timer intervals and daily Pomodoro goal
- `reginald_todo_notif_pref_v1` — Desktop notification toggle state
- `reginald_todo_auto_cycle_v1` — Auto-cycle break/focus toggle state
- `reginald_todo_sort_pref_v1` — Selected task sort order (`manual`, `priority`, `dueDate`)