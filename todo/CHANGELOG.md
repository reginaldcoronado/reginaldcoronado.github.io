# Change Log — Simple To-Do Assistant

Complete release history for **Simple To-Do Assistant**, a zero-dependency, single-file HTML5, CSS3, and vanilla JavaScript task manager and Pomodoro focus suite inside **CORONA CUT STUDIO** (`https://reginaldcoronado.github.io/todo/`).

---

## [v13.0.0] - 2026-12-03
### Added
- **Total Focus Time Formatting:** Added human-readable total focus time formatted in hours and minutes (`Xh Ym` or `Xm` via `formatDurationHoursMinutes`) alongside total Pomodoro sessions in the live **Summary Stats Bar** (~56 KB single-file footprint).
- **Modular Repository Documentation:** Added standalone `todo/README.md` and full `v1.0.0`–`v13.0.0` `todo/CHANGELOG.md` under `https://reginaldcoronado.github.io/todo/`.

---

## [v12.0.0] - 2026-11-28
### Added
- **Live Summary Stats Bar:** Displays real-time active vs. completed task counts, overall completion percentage (`%`), and total Pomodoro sessions logged across all tasks.

---

## [v11.0.0] - 2026-11-28
### Added
- **Per-Task Pomodoro Session Counters:** Added individual `🍅 N` session badges on each task item to track time invested per deliverable.
- **Spreadsheet CSV Export:** Added one-click **Export CSV** functionality alongside JSON backups for external reporting.

---

## [v10.0.0] - 2026-11-28
### Added
- **Multi-Mode Task Sorting:** Added `Sort: Manual`, `Sort: Priority`, and `Sort: Due Date` ordering controls.
- **Daily Pomodoro Goal Progress Bar:** Added a customizable daily target tracker (`Daily Goal: 1–24 sessions`) inside the `⚙️` settings drawer.

---

## [v9.0.0] - 2026-11-28
### Added
- **Customizable Pomodoro Durations:** Added adjustable timer intervals inside the `⚙️` settings drawer (`Focus`: 1–120m, `Short Break`: 1–60m, `Long Break`: 1–60m).
- **Expandable Multi-Line Task Notes:** Added a collapsible `📝 Notes` drawer per task, fully indexed in live keyword search and included in JSON backups.

---

## [v8.0.0] - 2026-11-28
### Added
- **Auto-Cycle Break/Focus Toggle:** Added `🔁 Auto-Cycle Off/On` to automatically transition between focus and break intervals, triggering a 15-minute long break every 4th focus session.
- **Global Keyboard Shortcuts & Cheat Sheet:** Added `N` (new task), `/` (search), `Space` (start/pause timer), `R` (reset timer), `T` (toggle theme), `Esc` (cancel edit/clear search), and `?` (shortcuts reference modal).

---

## [v7.0.0] - 2026-11-28
### Added
- **Daily Pomodoro Session Counter:** Added a `🍅 0` daily completed session counter with manual reset (`↺`) and automatic midnight rollover.
- **Browser Desktop Notifications & Live Tab Countdown:** Added optional Web Notifications API alerts (`🔔 Alerts Off/On`) and real-time countdown updates in the browser tab title.

---

## [v6.0.0] - 2026-11-28
### Added
- **Built-In Pomodoro Focus Timer:** Added 25m Focus / 5m Short Break / 15m Long Break timer with Web Audio API completion chime and task focus locking (`▶`).
- **Recurring Tasks:** Added `↻ Daily` and `↻ Weekly` recurrence options that automatically reschedule tasks upon completion.

---

## [v5.0.0] - 2026-11-28
### Added
- **Mobile Touch Drag-and-Drop:** Added touch gesture reordering (`touchstart`, `touchmove`, `touchend`) on the `⋮⋮` drag handle for phones and tablets.
- **Expandable Subtask Checklists:** Added nested subtask lists inside tasks with live subtask completion counters.

---

## [v4.0.0] - 2026-11-28
### Added
- **Desktop Drag-and-Drop Reordering:** Added manual drag-and-drop task prioritization via the `⋮⋮` handle.
- **Persistent Light/Dark Theme Toggle:** Added studio dark mode and high-contrast light mode saved to `localStorage` (`reginald_todo_theme_v1`).

---

## [v3.0.0] - 2026-11-28
### Added
- **Inline Task Editing:** Added quick in-place editing via the `✎` button or double-clicking any task title.
- **Real-Time Keyword Search:** Added instant filtering across task titles and categories.

---

## [v2.0.0] - 2026-11-28
### Added
- **Due Dates & Overdue Alerts:** Added due date scheduling with automatic visual overdue detection.
- **Task Categories & Filtering:** Added category tagging and category filter pills.
- **JSON Export/Import Backup:** Added portable JSON backup download and restore (`reginald_todo_assistant_v2`).

---

## [v1.0.0] - 2026-11-28
### Added
- **Initial Single-File Release (~12 KB):** Zero-dependency HTML, CSS, and JavaScript task manager featuring priority tags (`High`, `Normal`, `Low`), status filters (`All`, `Active`, `Done`), and browser `localStorage` persistence (`reginald_todo_assistant_v1`).