# Changelog

All notable iniCat releases are documented here.

## 1.0.5 — 2026-12-21

- Added live ART transition rendering while scrubbing the transport playhead and timeline ruler.
- Reused the ART runtime across scrub frames and coalesced redraws with requestAnimationFrame.
- Added adaptive update cadence for expensive ART effects while keeping the last rendered ART frame visible.
- Restored the classic transition-at-join menu with eight standard transitions, 80-transition catalogue access, duration presets and removal.
- Fixed drag-and-drop of transition cards onto existing overlaps; both sides of the join are updated.
- Removed development-only toasts, quality-menu diagnostics and internal Media Engine details from the production UI.
- Disabled QA hooks during normal application launches; explicit QA flag required.
- Preserved the existing preview tools, quality modes, installer, portable edition, EULA, SBOM, transition engine and ART export.
- Final verification: full smoke 137/137, ART scrub 27/27, transition menu/DnD 30/30, clean release 14/14, install/update/uninstall 81 PASS, freeze 450 records VERIFIED.

See [PATCH_NOTES_v1.0.5.md](PATCH_NOTES_v1.0.5.md) for full details, checksums and known limitations.

## 1.0.0 — 2026-12-20

- First Windows x64 production release.
- Multi-layer editing workflow, ART transition system, audio workflow and adaptive preview modes.
- Production QA matrix: 89 PASS, 0 FAIL, 1 non-mandatory BLOCKED item (trusted code signing).
- Installer and portable editions.
