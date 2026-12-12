# Master Change Log — CORONA CUT STUDIO (`reginaldcoronado.github.io`)

Central release history for the **CORONA CUT STUDIO** portfolio hub and its 5 modular sub-applications.

---

### Module-Specific Change Logs

| Module | Current Version | Module Documentation | Independent Change Log |
| :--- | :--- | :--- | :--- |
| **Corona Cut Edit Bay** | `v14.2.0` | [`reginaldcoronado/corona-cut` README](https://github.com/reginaldcoronado/corona-cut/blob/main/README.md) | [`reginaldcoronado/corona-cut` CHANGELOG](https://github.com/reginaldcoronado/corona-cut/blob/main/CHANGELOG.md) |
| **Corona Forge Pipeline** | `v1.4.3` | [`reginaldcoronado/corona-forge` README](https://github.com/reginaldcoronado/corona-forge/blob/main/README.md) | [`reginaldcoronado/corona-forge` CHANGELOG](https://github.com/reginaldcoronado/corona-forge/blob/main/CHANGELOG.md) |
| **Ofis DeskPal PWA** | `v1.2.1` | [`reginaldcoronado/ofisdesk-pal` README](https://github.com/reginaldcoronado/ofisdesk-pal/blob/main/README.md) | [`reginaldcoronado/ofisdesk-pal` CHANGELOG](https://github.com/reginaldcoronado/ofisdesk-pal/blob/main/CHANGELOG.md) |
| **Studio Active Directory & RBAC** | `v12.0.0` | [`active-directory/README.md`](./active-directory/README.md) | [`active-directory/CHANGELOG.md`](./active-directory/CHANGELOG.md) |
| **SiTa (QR Sync, Rx Scanner & Grandparent Mode PWA)** | `v1.7.0` | [`reginaldcoronado/sita` README](https://github.com/reginaldcoronado/sita/blob/main/README.md) | [`reginaldcoronado/sita` CHANGELOG](https://github.com/reginaldcoronado/sita/blob/main/CHANGELOG.md) |
| **Scene Vault & Cut Tracker** | `v1.1.0` | [`scene-vault/README.md`](./scene-vault/README.md) | [`scene-vault/CHANGELOG.md`](./scene-vault/CHANGELOG.md) |
| **Interactive Skill Assistant** | `v1.2.0` | [`portfolio-assistant/README.md`](./portfolio-assistant/README.md) | [`portfolio-assistant/CHANGELOG.md`](./portfolio-assistant/CHANGELOG.md) |

---

## Site-Wide Release History

### [v3.5.0] – 2026-12-12 (Credentials Dossier, Canonical Edge Links & Privacy Hardening)

#### Added
* **Technical Foundation & Credentials Dossier (`index.html`):** Added `#credentials-dossier` above the Cloudflare Edge Ecosystem Launcher highlighting **Informatics Computer Institute (1999)** programming/web training (*Program Logic Formulation, Visual Basic, MS Access/Project, HTML/Web Design, CMS, SEO, Photoshop/ImageReady*), 15+ years of **Enterprise IT & Network Engineering (2011–2026)** (*McDonald's Ops Tech via Unisys/Atos/Concentrix, Comcast WiFi/VoIP, Verizon Ethernet/SONET, CCNA Boot Camp 2014, Atos IDM AIMS 2020*), and academic/leadership pedigree (**UP Diliman**, **PSBA**, and 20+ years in **San Jose, CA Facility Management, Operations & Public Governance**), linked directly to `https://reginaldcoronado-it-github-io.pages.dev/` (`v2.3.2`).

#### Updated
* **Standalone Cloudflare Pages Routing & Version Parity (`index.html`, `active-directory.html`, `corona-cut.html`, `scene-vault.html`):** Replaced all remaining legacy `./corona-forge/index.html` and `./ofis-deskpal/index.html` subfolder links with canonical standalone endpoints (`https://corona-forge.pages.dev/` `v1.4.3` and `https://ofisdesk-pal.pages.dev/` `v1.2.1`) and aligned homepage badges to **Corona Cut (`v14.2.0`)** and **Corona Forge (`v1.4.3`)**.
* **Privacy & Security Hardening (`portfolio-assistant.js`, `index.html`):** Synchronized `v2.3.2` privacy standards across the main hub—excluding residential addresses, city/province locations, and personal phone numbers from contact headers and assistant replies (`availability` intent), retaining email (`reginaldcoronado@gmail.com`) and verified portfolio/LinkedIn URLs only.

## [v3.3.0] — 2026-12-11 (SiTa v1.7.0 & Grandparent Mode Hub Sync)

### Updated
* **SiTa Ecosystem Card & Navigation (`index.html`):** Bumped SiTa from `v1.0.0` to `v1.7.0` (QR Sync, Camera Rx/Order Scanner, 5 Swiss Army Knife Blades & 1-tap Grandparent Mode) and added a direct secondary preview button (`👵 Grandparent Mode ↗` -> `https://senior-care.sita-dxk.pages.dev/`).
* **Hub Changelog Documentation (`changelog.html` & `CHANGELOG.md`):** Synchronized module version tags and external links with `reginaldcoronado/sita` `v1.7.0`.

### [v3.1.0] - 2026-12-03
#### Added
- Modular subfolder documentation architecture (`README.md` and `CHANGELOG.md`) across the studio modules (`corona-cut/`, `active-directory/`, `scene-vault/`, legacy `todo` archived to `reginaldcoronado/sita`, and `portfolio-assistant/`).
- Repository-level IT Governance topics (`environment-production`, `compliance-none-public-portfolio`) and matching **IT Governance Metadata** table in root `README.md`.

### [v3.0.0] - 2026-12-02
#### Changed
- Completed canonical GitHub Pages domain migration from `reginaldcoronado22.github.io` to `https://reginaldcoronado.github.io`.
- Standardized governance files (`SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CITATION.cff`, and MIT `LICENSE`).

### [v2.0.0] - 2026-11-29
#### Added
- Renamed video editing workspace from **STUDIO CUT** to **Corona Cut** (`corona-cut.html`).
- Integrated cross-module RBAC session handoff between `active-directory.html` and `corona-cut.html`.

### [v1.0.0] - 2026-11-24
#### Added
- Initial public deployment of **CORONA CUT STUDIO** responsive portfolio hub (`index.html`), print/PDF executive stylesheet, and zero-dependency client-side modules.