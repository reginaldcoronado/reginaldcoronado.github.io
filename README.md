# CORONA CUT STUDIO // Interactive Portfolio & Post-Production Suite

![Environment](https://img.shields.io/badge/Environment-Production-ef4444?style=flat-square)
![Hosting](https://img.shields.io/badge/Hosting-GitHub_Pages-10b981?style=flat-square)
![Compliance](https://img.shields.io/badge/Compliance-Privacy--First_%7C_WCAG_2.1_AA-3b82f6?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Zero--Dependency_HTML5%2FJS-f59e0b?style=flat-square)
![Export](https://img.shields.io/badge/Export-Print_%26_PDF_Ready-8b5cf6?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-6b7280?style=flat-square)

Welcome to **CORONA CUT STUDIO** (`https://reginaldcoronado.github.io`), the **Production** portfolio and browser-based studio ecosystem of **Reginald G. Coronado**—combining over a decade of enterprise **Remote IT Support & Complex Incident Management** with **Precision Video Editing & Post-Production Tooling**.

Rather than presenting a static resume, this repository hosts a responsive, print-ready, zero-dependency web application suite where recruiters, hiring managers, and creative collaborators can interact with live studio telemetry, role-based access controls, non-linear video editing workflows, and an embedded career assistant.

---

## Public GitHub Topics
`portfolio-website` · `github-pages` · `remote-it-support` · `incident-management` · `active-directory` · `rbac` · `video-editing` · `html5-canvas` · `zero-dependency` · `interactive-assistant`

---

## Production Ecosystem Modules

| Module | File | Environment & Capabilities |
| :--- | :--- | :--- |
| **Portfolio Hub** | `index.html` | Responsive command center with Production badge, live Active Directory & Pomodoro telemetry, one-click **Print / Save PDF** executive export (`@media print`), and the **Interactive Skill & Career Assistant**. |
| **Corona Cut Edit Bay (v13)** | `corona-cut.html` | Browser-based NLE & focus workspace featuring a Pomodoro cut timer, live summary stats bar, RBAC permission enforcement, HTML5 `<canvas>` rendering, and principal-tagged CSV session log exports. |
| **Studio Active Directory & RBAC (v12)** | `active-directory.html` | Simulated enterprise Identity & Access Management (`DC=coronacut,DC=studio`) across 5 Organizational Units (OUs) and 4 AGDLP security groups, complete with RFC 2849 LDIF object inspection and `localStorage` session handoff. |
| **Scene Vault & Cut Tracker** | `scene-vault.html` | Post-production asset pipeline for organizing timeline sequences, LUT color grading passes, and audio mixes across active deliverables. |
| **Interactive Skill Assistant** | `portfolio-assistant.js` | Zero-dependency, studio-themed career concierge that answers recruiter questions on remote IT support, Cisco/Juniper networking, IAM, video editing, and remote availability. |

---

## Compliance & Security Framework
* **100% Client-Side Privacy Architecture:** All video compositing, Active Directory simulations, and Skill Assistant queries execute locally inside the user's browser (`localStorage` isolation for `coronacut_active_session` and `coronaCutV13Logs`). No cookies, telemetry trackers, or uploaded media files are transmitted to external servers.
* **Accessibility & Print/PDF Portability:** High-contrast dark studio palette (`#0f1115` background with `#f3f4f6` primary text) aligned with WCAG 2.1 Level AA, semantic HTML5 landmarks, and dedicated `@media print` rules that convert the UI into a crisp, ink-efficient executive PDF brief.
* **Role-Based Access Control (RBAC) Modeling:** Demonstrates enterprise least-privilege security principles using AGDLP group nesting (`Account -> Global -> Domain Local -> Permission`).

---

## Governance, Contributions & Repository Standards
* **Changelog (`CHANGELOG.md`):** Full version and migration history from initial `reginaldcoronado.github.io` launch to canonical `reginaldcoronado.github.io` Production deployment.
* **Contributing (`CONTRIBUTING.md`):** Pull requests and enhancement suggestions for procedural B-roll generators, LUT presets, or assistant intents are welcome.
* **Code of Conduct (`CODE_OF_CONDUCT.md`):** Community standards aligned with the Contributor Covenant.
* **Security Policy (`SECURITY.md`):** Responsible disclosure guidelines for this 100% static client-side web application.
* **Citation (`CITATION.cff`):** Standardized academic and project attribution metadata.
* **License (`LICENSE`):** Distributed under the **MIT License**.

---

## Quick Start: Local Preview & Production Deployment

### 1. Clone the Repository
```bash
git clone https://github.com/reginaldcoronado/reginaldcoronado.github.io.git
cd reginaldcoronado.github.io
```

### 2. Preview Locally & Test Print/PDF
Open `index.html` in Chrome, Edge, Firefox, or Safari and click **Print / Save PDF** in the hero banner to verify the executive print stylesheet.

### 3. Deploy to Production (`main` branch)
```bash
git add .
git commit -m "chore(prod): migrate canonical URLs to reginaldcoronado.github.io and update governance docs"
git push origin main
```

---

## Connect & Contact
* **Live Portfolio:** [https://reginaldcoronado.github.io](https://reginaldcoronado.github.io)
* **Email:** reginaldcoronado@gmail.com
* **LinkedIn:** [in/regcor2726](https://www.linkedin.com/in/regcor2726)
* **YouTube:** [@UtoysTvmagz](https://www.youtube.com/@UtoysTvmagz)
