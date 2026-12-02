# Security Policy

## Supported Versions

| Version | Environment | Supported |
| :--- | :--- | :--- |
| `main` (Latest) | Production (`https://reginaldcoronado.github.io`) | Yes |
| Legacy (`reginaldcoronado.github.io`) | Deprecated / Migrated | No |

## Architecture & Compliance Posture
CORONA CUT STUDIO (`https://reginaldcoronado.github.io`) is a zero-dependency, 100% client-side static web application hosted on GitHub Pages over enforced HTTPS.
* **Zero Server-Side Attack Surface:** No backend runtime, database, or external API endpoints store visitor data.
* **Browser Storage Isolation:** Session state (`coronacut_active_session`) and Pomodoro cut logs (`coronaCutV13Logs`) remain strictly within the visitor's local browser `localStorage`.

## Reporting a Vulnerability
If you discover a client-side XSS vector, DOM injection issue, or privacy concern, please report it responsibly by emailing **reginaldcoronado@gmail.com** with steps to reproduce rather than opening a public issue. You will receive an acknowledgment within 48 hours.
