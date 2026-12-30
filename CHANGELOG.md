# Changelog

All notable iniCat releases are documented here. Version entries below describe recorded development and release milestones; intermediate builds are included where their changes and verification results were documented.

## 2.0.0.37 — Final release

### Highlights
- Completed the audio transport work for video seeking. The memory-safe shadow transport is enabled by default, uses lazy decoding and bounded LRU buffering, and removed the measured 55 ms seek gap in tested scenarios.
- Fixed audio-only WAV export accuracy. The verified output is sample-exact: 96,000 samples, zero measured delay and RMSE 0.
- Fixed ART transition end-of-file timing so the final frame is no longer lost.
- Fixed outlined and warm-colour text rendering by correcting fill/stroke order and adding a persistent style regression suite.
- Preserved segmented hardware export with NVENC and CPU restart fallback.

### Validation
- Basic Preview / Cache / Export golden: **88/88 PASS**
- Extended 23.976 fps golden: **99/99 PASS**
- Format, frame-rate, VFR, reverse, speed and LUT matrix: **188/188 PASS**
- Text-style suite: **80/80 PASS**
- Core regression: **8/8 PASS**
- Crash/recovery scenarios: **11 suites PASS**
- NVENC segmented export: **PASS**
- 30-minute 1080p and 120-second 4K soak: **PASS**
- Clean uninstall, reinstall and launch of the packaged application: **PASS**

### Known qualifications
Validation was performed on the available machine and hardware. QSV and AMF were not available for hardware validation; their fallback path was checked. Arbitrary VFR media, long 4K HEVC hardware exports, 30–60-minute projects with complex effects, physical disk-full conditions, and simultaneous writes to one project from separate profiles were not fully validated. See the final release report for the complete qualification list.

## 2.0.0.36
- Expanded the final verification programme with a broader frame-rate, VFR, reverse, speed and LUT matrix.
- Ran long-form segmented export and memory/cleanup checks, including a 30-minute 1080p soak and a 4K soak.
- The expanded matrix exposed an audio-only WAV sample-accuracy defect, corrected in 2.0.0.37.

## 2.0.0.35
- Made shadow audio transport memory-safe with lazy decoding and bounded LRU buffering, then enabled it by default after validation.
- Removed the measured video-seek audio gap in tested scenarios while keeping memory usage stable in a 40-clip test.
- Fixed crash/recovery cleanup issues, including stale temporary/partial/segment files after forced termination and a save race after restore.
- Revalidated the packaged build: basic golden **88/88 PASS**, extended golden **99/99 PASS**.

## 2.0.0.34
- Introduced the two-voice shadow transport as an opt-in path.
- Confirmed that it removed the measured 55 ms seek gap while retaining the basic and extended golden results.
- Kept the feature opt-in because multi-clip memory behaviour and a short A/V transition still required work.

## 2.0.0.33
- Fixed ART transition end-of-file timing, verified with a real EOF probe.
- Corrected outlined Montserrat text rendering by fixing the fill/stroke order.
- Repeated packaged-app golden tests and clean install/uninstall checks.

## 2.0.0.32
- Connected the shared frame plan across Preview, Cache and Export.
- Added text tracking and block/ticker animation rendering through Canvas.
- Added segmented-export disk preflight and startup cleanup work.
- Expanded the verification matrix and documented remaining audio-seek and text-style issues for subsequent releases.

## 2.0.0.31
- Fixed tracked-text rendering parity through Canvas rendering; closed the two remaining text gates in the extended golden suite.
- Reworked presentation-time drift handling to remove the persistent rate transient after start and seek in tested cases.
- Packaged validation: basic golden **88/88 PASS**, extended golden **99/99 PASS**, core regression **8/8 PASS**.

## 2.0.0.30
- Fixed a pre-roll freeze that could commit a frame roughly 180 ms ahead of the playhead and cause a temporary playback-rate correction.
- Improved startup timing and reduced measured drift in tested scenarios.
- Investigated text-rendering differences between Preview and Export without applying unsafe global scaling.

## 2.0.0.29
- Improved Cache/Export calibration and closed additional background and transition-phase parity issues.
- Investigated playback-rate behaviour and documented the distinction between time-stretch correction and pitch change.
- The extended golden suite still reported two text-related failures; these were addressed in later releases.

## 2.0.0.28
- Improved phase alignment for routed audio voices during fades using measured phase/correlation and delay compensation.
- Stabilised live and cache fade overlap in tested two-voice scenarios.
- Improved fade-phase and grade parity across Preview, Cache and Export.
- Recorded remaining text geometry/brightness and cache-phase issues rather than masking them with broad visual adjustments.

## 2.0.0.26
- Improved live video-audio hard cuts with controlled fade tails and incoming fade-ins.
- Added a smoother end-of-timeline fade across native, routed, track, cache and video audio.
- Improved segmented-export handling for NTSC and near-tail ranges; verified the tested 8-case matrix.
- Confirmed clean cancellation of segmented exports without leftover temporary files.

## 2.0.0.25
- Connected the shared frame plan to Preview, Cache and Export.
- Added user-facing opt-in controls for segmented export in Settings and Export, with five-language UI coverage.
- Verified the UI flow and a real segmented export through the export dialog.

## 2.0.0.24
- Fixed the audio handoff from cached video playback to live playback using a controlled hold and crossfade.
- Added an opt-in segmented-export backend while retaining the standard single-pass path.
- Verified the packaged build with core regression **8/8 PASS** and golden **88/88 PASS**.

## 2.0.0.22
- Fixed the seek-declick phase stepper so it runs in the per-tick audio path and can complete the fade-out, seek and fade-in sequence.
- Added a reproducible golden harness covering Preview, Preview Cache and Export.
- Verified the packaged golden scenario: **88/88 PASS**.

## 2.0.0.20
- Added a controlled seek-declick sequence for the native audio voice: fade out, seek at zero level, wait for positioning, then fade in.
- Verified the change with an independent WASAPI capture.

---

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
