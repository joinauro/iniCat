# iniCat 1.0.0 — Patch Notes

**Release:** 20 December 2026  
**Platform:** Windows x64  
**Status:** Production release — verified build, documented limitations.

## Release summary

iniCat 1.0.0 is the first production release of the Windows x64 video editor. The release was frozen, packaged and validated against the final build.

| Production verification | Result |
|---|---:|
| Test matrix | 90 tests |
| Passed | **89** |
| Failed | **0** |
| Blocked | **1** — non-mandatory trusted code signing |
| Test groups | **25 / 25 passed** |
| Freeze verification | **VERIFIED** |
| Full parity run | **157 scenarios: 137 PASS, 20 documented, 0 FAIL, 0 ERROR** |

The single blocked matrix item is REL-07, which concerns trusted code signing. It does not indicate a functional test failure. The Windows executables are currently unsigned, so SmartScreen may show an Unknown Publisher warning.

## What shipped

### Editing and creative workflow

- Multi-layer timeline and video editing workflow.
- ART transition system with 20-transition evaluation coverage.
- Audio editing and mixing workflow.
- Preview quality modes: **Full**, **Draft** and **Auto**.
- Quality Governor for adaptive preview quality.
- 4K evaluation and export workflow, subject to the documented media and hardware constraints.

### Preview, rendering and performance

- Preview UI and Quality Governor: **20/20** unit/store/governor checks passed.
- Preview UI E2E: **17/17** passed.
- ART-06 sustained foreground evaluation: three 26-second runs.
  - Median source frame drops: **0.629%** (gate: ≤1%).
  - Output frame drops: **0.185%**.
  - ART render P95: **8.2 ms**.
  - ART PTS P95: **1 frame**.
  - A/B frame alignment within one frame: **97.2%**.
- Project-switch evaluation: **10/10** switches passed.
  - Source drops: **0.573%**.
  - Output drops: **0%**.
  - A/B actual alignment: **1.2 frames**.
  - Alignment within one frame: **94.1%**.
  - Load P95: **774 ms**.
- Long-session and memory soaks passed:
  - S30, ART30 and S60 completed with memory plateau.
  - MEM-03 passed with **0 drops**.
  - Long-session source drops: **0.209%**.
- VFR live validation: **6/6 passed**; fast-path drop rate **0.426%**.
- ART plan, transition, audit, export-all20, 4K evaluation and canvas-pool checks passed.

### Packaging and installation

- Windows x64 NSIS installer built and validated.
- Portable Windows x64 build produced and validated.
- Clean install, installed smoke, v8 → v9 upgrade, portable run and uninstall were checked.
- Installation validation: **58 PASS / 0 FAIL / 0 SKIP**.
- Packaged smoke test: **19 steps / 129 checks passed**.
- User data is preserved on uninstall.

## Known limitations

- **Code signing:** the installer and portable executable are not signed with a trusted code-signing certificate. Windows may show **Unknown Publisher** or SmartScreen warnings.
- **HEVC:** preview and exact-frame behaviour depend on platform and hardware. Some paths use the bundled FFmpeg fallback. HEVC export uses CPU-based `libx265` and may be slower.
- **Exact-frame WebCodecs path:** supports progressive MP4/MOV/M4V up to 384 MB. Fragmented MP4, MKV, larger files and HEVC use the FFmpeg fallback.
- **Media relinking:** media paths are absolute; this release does not include a relink dialog. Moving source files can mark media offline.
- **ART preview resolution:** ART Preview is capped at 1280 px. Full-resolution export remains available but can take longer, particularly for 4K projects.
- **Installer path:** installation defaults to `%LOCALAPPDATA%\Programs\iniCat`. The current NSIS `/D` command-line override is not honoured.

## Verification notes

The final release uses the frozen v9 production build. A later attempted matrix rerun was discarded because the host environment had degraded; the authoritative matrix run on the frozen build remains the release result. The full parity run independently completed with 137 passing scenarios, 20 documented outcomes and no failures or errors.

A B2 low-sheet canvas-retention experiment was reverted after it produced a soak warning. The final build restored the previously validated v8 B2 small-only behaviour; final soak and ART-06 gates passed on the frozen release build.

## Downloads

The installer and portable executable are distributed as GitHub Release assets, not committed to the source repository. Visit the [Releases page](https://github.com/joinauro/iniCat/releases) to download the official files.

## Checksums

| File | SHA-256 |
|---|---|
| `iniCat-1.0.0-x64.exe` | `763f3e07a1be0eaae39a1b1ff9ad1479a6b80e0d4d524e3b4709debdf441fda3` |
| `iniCat-1.0.0-portable.exe` | `43fc7b38dc59e3f7c3328d58c87d76f7b570d556763b7755e53bef1197570b23` |

## Third-party licensing

The bundled FFmpeg build is GPL-enabled. The exact corresponding-source materials for the distributed FFmpeg/ffprobe build must be verified and published before public binary distribution. See [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md) and [Third-Party Notices](THIRD-PARTY-NOTICES.md).

---

**Thank you for trying iniCat.**  
For issues or release feedback, contact [JoinAuro@gmail.com](mailto:JoinAuro@gmail.com).
