# Master Change Log — CORONA CUT STUDIO (`reginaldcoronado.github.io`)

All notable changes, architecture milestones, and domain migrations for **CORONA CUT STUDIO** (`https://reginaldcoronado.github.io` / `https://reginaldcoronado-github-io.pages.dev`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

### Module-Specific Change Logs

| Module | Current Version / Status | Module Documentation | Independent Change Log |
| :--- | :--- | :--- | :--- |
| **Corona Cut Edit Bay** | `v17.1` (`edit-bay.html`, `corona-cut.pages.dev/edit-bay`) | [`reginaldcoronado/corona-cut` README](https://github.com/reginaldcoronado/corona-cut/blob/main/README.md) | [`reginaldcoronado/corona-cut` CHANGELOG](https://github.com/reginaldcoronado/corona-cut/blob/main/CHANGELOG.md) |
| **Corona Forge Pipeline** | `v1.4.3 -> v2.0.0` (`corona-forge.pages.dev/edit-bay`) | [`reginaldcoronado/corona-forge` README](https://github.com/reginaldcoronado/corona-forge/blob/main/README.md) | [`reginaldcoronado/corona-forge` CHANGELOG](https://github.com/reginaldcoronado/corona-forge/blob/main/CHANGELOG.md) |
| **SiTa (QR Sync, Rx Scanner & Grandparent Mode PWA)** | `v1.7.0` (`sita-dxk.pages.dev` / `senior-care.sita-dxk.pages.dev`) | [`reginaldcoronado/sita` README](https://github.com/reginaldcoronado/sita/blob/main/README.md) | [`reginaldcoronado/sita` CHANGELOG](https://github.com/reginaldcoronado/sita/blob/main/CHANGELOG.md) |
| **Ofis DeskPal PWA** | `v1.2.1` (`ofisdesk-pal.pages.dev`) | [`reginaldcoronado/ofisdesk-pal` README](https://github.com/reginaldcoronado/ofisdesk-pal/blob/main/README.md) | [`reginaldcoronado/ofisdesk-pal` CHANGELOG](https://github.com/reginaldcoronado/ofisdesk-pal/blob/main/CHANGELOG.md) |
| **Studio Active Directory & RBAC** | Owned by **Corona Forge** (`v1.4.3 -> v2.0.0`) | [`active-directory/README.md`](./active-directory/README.md) | [`active-directory/CHANGELOG.md`](./active-directory/CHANGELOG.md) |
| **Scene Vault & Cut Tracker** | Owned by **Corona Forge** (`v1.4.3 -> v2.0.0`) | [`scene-vault/README.md`](./scene-vault/README.md) | [`scene-vault/CHANGELOG.md`](./scene-vault/CHANGELOG.md) |
| **Interactive Skill Assistant** | `v1.2.0` (`portfolio-assistant.js`) | [`portfolio-assistant/README.md`](./portfolio-assistant/README.md) | [`portfolio-assistant/CHANGELOG.md`](./portfolio-assistant/CHANGELOG.md) |

---

## Site-Wide Release History

### [v3.5.0-align] – 2026-12-14 (Corona Cut v17.1, Corona Forge Ownership & SiTa v1.7.0 Alignment)

#### Changed
- **Portfolio Hub (`index.html`) & Changelog (`changelog.html`):** Aligned the multi-section hub layout and release timeline with **Corona Cut v17.1**, **Corona Forge** (`v1.4.3 -> v2.0.0`, `https://corona-forge.pages.dev/edit-bay`), and **SiTa v1.7.0** (`https://sita-dxk.pages.dev/` and `https://senior-care.sita-dxk.pages.dev/`), keeping **Overview & Tour** actions and `#credentials-dossier`.
- **Corona Cut v17.1 Scope:** Reflected `edit-bay.html` primary face (`Free (Live) • Pro Labs (soon)`), 30s–300s synced timeline/playhead, `Playhead / Timeline` and `Track Controls` tabs, clean clip ejection, empty initial stage with `Grab Video Frame to Stage` and `#bay-media-notice`, `.png/.webp/.jpg` + original export via `showSaveFilePicker()` with download fallback, `./corona-bridge.js`, and `./icons/` + `manifest.webmanifest` + `sw.js` (`corona-cut-v17-1`), owning on-the-fly capture, cuts, looks, and add-audio-only on the Cut Bay timeline.
- **Corona Forge Sole Ownership:** Documented **Corona Forge** (`v1.4.3 -> v2.0.0`) as sole owner of **Cut Command**, **audio silencing/muting**, **Scene Vault**, and **Studio AD & RBAC**, alongside multi-track NLE assembly, BPM beat sync, and mastering.
- **Privacy & Link Hygiene:** Maintained strict privacy hygiene (no residential street addresses, city/province locations, or phone numbers) with zero legacy `reginaldcoronado22.github.io` or `./todo/index.html` links.

---

### [v3.5.0] – 2026-12-12 (Credentials Dossier, Canonical Edge Links & Privacy Hardening)

#### Added
- **Technical Foundation & Credentials Dossier (`index.html`):** Added `#credentials-dossier` highlighting 1999 Informatics Computer Institute programming/web training, 15+ years of Enterprise IT & Network Engineering (2011–2026), and academic/facility leadership, linked to `https://reginaldcoronado-it-github-io.pages.dev/`.

#### Updated
- **Standalone Cloudflare Pages Routing & Privacy Hardening:** Standardized routing across live `.pages.dev` and `.github.io` endpoints and enforced privacy hygiene across `index.html` and `portfolio-assistant.js`.

---

### [v3.3.0] – 2026-12-11 (SiTa v1.7.0 & Grandparent Mode Hub Sync)

#### Updated
- **SiTa Ecosystem Card & Navigation (`index.html`):** Synchronized SiTa `v1.7.0` and Grandparent Mode (`https://senior-care.sita-dxk.pages.dev/`) across hub navigation, cards, and changelog docs.

---

### [v3.1.0] – 2026-12-03 (Modular Docs & Repository Governance Topics)

#### Added
- Modular documentation structure across studio modules and repository-level IT Governance topics.

---

### [v2.0.0 / v3.0.0] – 2026-12-02 (Canonical Account & Domain Migration)

#### Changed
- Migrated GitHub username and primary GitHub Pages production domain from `reginaldcoronado22.github.io` to `https://reginaldcoronado.github.io`.
- Updated canonical repository links, live URLs, and security scope across `README.md`, `SECURITY.md`, `CONTRIBUTING.md`, `CITATION.cff`, and `index.html`, and standardized local repository paths and Git `origin` remotes.

#### Added
- Added `CHANGELOG.md`, `changelog.html`, and open-source governance files (`LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CITATION.cff`).

---

### [v1.2.0] – 2026-11-30 (Executive Print/PDF & Career Assistant)

#### Added
- Added `@media print` executive PDF stylesheet, **Print / Save PDF** action, `portfolio-assistant.js` career assistant, and the `PRODUCTION` badge.

---

### [v1.1.0] – 2026-11-29 (Interactive Studio Modules)

#### Added
- Added Corona Cut Edit Bay (`corona-cut.html` v13), Studio Active Directory & RBAC (`active-directory.html` v12, `DC=coronacut,DC=studio`), and Scene Vault (`scene-vault.html`).

---

### [v1.0.0] – 2026-11-28 (Initial Launch)

#### Added
- Launched initial zero-dependency static HTML5/CSS3/ES6+ portfolio hub (`index.html`) on `reginaldcoronado22.github.io`.
Would you like to use this merged CHANGELOG.md and move on to README.md or