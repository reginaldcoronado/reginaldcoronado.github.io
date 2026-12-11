# Master Change Log — CORONA CUT STUDIO (`reginaldcoronado.github.io`)

Central release history for the **CORONA CUT STUDIO** portfolio hub and its 5 modular sub-applications.

---

## Module-Specific Change Logs

| Module | Current Version | Module Documentation | Independent Change Log |
| :--- | :--- | :--- | :--- |
| **Corona Cut Edit Bay** | `v13.0.0` | [`corona-cut/README.md`](./corona-cut/README.md) | [`corona-cut/CHANGELOG.md`](./corona-cut/CHANGELOG.md) |
| **Studio Active Directory & RBAC** | `v12.0.0` | [`active-directory/README.md`](./active-directory/README.md) | [`active-directory/CHANGELOG.md`](./active-directory/CHANGELOG.md) |
| **SiTa (QR Sync, Rx Scanner & Grandparent Mode PWA)** | `v1.7.0` | [`reginaldcoronado/sita` README](https://github.com/reginaldcoronado/sita/blob/main/README.md) | [`reginaldcoronado/sita` CHANGELOG](https://github.com/reginaldcoronado/sita/blob/main/CHANGELOG.md) |(https://github.com/reginaldcoronado/sita/blob/main/README.md) | [`reginaldcoronado/sita` CHANGELOG](https://github.com/reginaldcoronado/sita/blob/main/CHANGELOG.md) |
| **Scene Vault & Cut Tracker** | `v1.1.0` | [`scene-vault/README.md`](./scene-vault/README.md) | [`scene-vault/CHANGELOG.md`](./scene-vault/CHANGELOG.md) |
| **Interactive Skill Assistant** | `v1.1.0` | [`portfolio-assistant/README.md`](./portfolio-assistant/README.md) | [`portfolio-assistant/CHANGELOG.md`](./portfolio-assistant/CHANGELOG.md) |

---

## Site-Wide Release History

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