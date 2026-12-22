# iniCat 1.0.5 — Patch Notes

**Release date:** 21 December 2026  
**Platform:** Windows x64  
**Build:** `inicat-1.0.5-win-x64-20261221T152623Z-license-v1.0.5`  
**Freeze:** `inicat-1.0.5-clean-release-art-live`

iniCat 1.0.5 is a focused product-quality release. It fixes the ART preview experience during timeline scrubbing, restores the classic transition menu, corrects drag-and-drop on overlapped clip joins, and removes development-only UI traces while preserving the working features delivered in 1.0.3 and 1.0.4.

## Highlights

### Live ART preview while scrubbing

ART transitions now render while the user drags the transport playhead or timeline ruler through a transition.

- The first ART frame is drawn immediately when entering an ART window. If the incoming B frame is not ready yet, an A-frame placeholder is shown and replaced when B becomes available.
- The ART runtime is created once and reused during scrubbing; it is not rebuilt for every pointer movement.
- Seek and engine events are coalesced through `requestAnimationFrame`, limiting redraw scheduling to one per display frame.
- The renderer measures actual paint cost. Lightweight effects update at frame pace; expensive effects automatically reduce their update rate while keeping the last ART frame visible.
- Releasing the pointer forces the final frame to render. Normal Play keeps its existing synchronous rendering path.

**Measured on the final build (27/27 checks passed):**

| Effect | Live frames during drag | Average paint cost | Runtime builds |
|---|---:|---:|---:|
| Brush | 9 | 19.3 ms | 1 |
| Watercolor | 6 | 27.6 ms | 1 |
| Pencil (heavy effect) | 3 | 106.8 ms | 1 |

The heavier Pencil effect updates less frequently by design, but the ART canvas remains visible. The test verifies that the first frame appears immediately, the canvas does not disappear, and progress/pixels change during the drag.

### Classic transition menu restored

- Restored the classic **Transition at Join** menu.
- Eight standard transitions are available directly.
- Added access to the full **80-transition catalog**.
- Restored transition removal (Delete), duration presets of 0.3 / 0.5 / 0.8 / 1.2 seconds and the close control.
- The menu is opened by clicking the centred 18×18 transition icon; it no longer auto-opens after every drag.
- Escape and outside click close the menu. Portal positioning keeps it above the editor UI and within tested 1120×640 and 1440×900 windows.

### Drag-and-drop on overlapped joins fixed

Dropping a transition card onto an existing overlap now targets the centre of the overlap and the incoming clip. The selected transition is applied to both sides of the join, preserving the overlap. Previously, only the incoming transition property of the wrong clip was changed, so the visual result could appear unchanged.

### Cleaner release interface

Removed development and diagnostic traces from the production UI:

- automatic-overlap and legacy-migration technical toasts;
- quality-menu descriptions, percentages, badges and advice text;
- Quality Governor terminology and percentages in settings;
- percentage labels in the preview-quality status;
- the technical Media Engine dump from the FPS panel.

The useful tools remain: magnet, grid, rulers, PROXY and FPS, along with Full / Draft / Auto preview quality modes and their synchronisation across the title bar, transport, settings and native menu.

### QA hooks disabled in normal launch

`window.__inicat` and ART diagnostic attributes are no longer exposed during an ordinary user launch. They are enabled only by an explicit QA flag: `INICAT_QA_HOOKS=1` or `--inicat-qa=1`.

## Verification

The final Windows x64 build was frozen and verified. The freeze manifest contains 450 records; source, scripts and distribution hashes match.

| Test area | Final result |
|---|---:|
| Full packaged smoke | **19/19 steps; 137/137 checks PASS** |
| ART live scrub | **27/27 PASS** |
| Transition menu and overlap DnD | **30/30 PASS** |
| Clean-release audit | **14/14 PASS** |
| UI fixes | **28/28 PASS** |
| UI polish | **36/36 PASS** |
| Button audit | **71 states; 4,812 buttons; 0 findings; 0 overflows** |
| EULA, licenses and portable | **81/81 PASS** |
| Install / upgrade / portable / uninstall | **81 PASS / 0 FAIL / 0 SKIP** |
| Legacy transition engine | **PASS** — 80 transition records, masks, geometry and seam checks |
| Typecheck | **PASS** |
| Freeze verification | **450 records; VERIFIED** |

The install validation covered a clean install, upgrade from 1.0.4 to 1.0.5, portable launch and uninstall. User settings under `%APPDATA%\iniCat` are intentionally preserved on uninstall.

## Preserved functionality

This is not a downgrade. Working functionality from 1.0.3 and 1.0.4 remains:

- preview toolbar tools: magnet, grid, rulers, PROXY and FPS;
- Full / Draft / Auto preview quality modes and synchronisation;
- NSIS installer registration, InstallLocation, Uninstall shortcut and normal Windows uninstall;
- portable edition;
- EULA, third-party notices and SBOM;
- 80-transition engine, ART export and automatic overlap;
- drag-to-adjust transition duration and previous UI / encoding fixes.

## Downloads and checksums

The Windows x64 installer and portable build are distributed as GitHub Release assets.

| File | Size | SHA-256 |
|---|---:|---|
| `iniCat-1.0.5-x64.exe` | 191,126,634 bytes | `95e39090755b318a64d525c3143e4c5feda3a4bd7acab30423043a9e41aa6ec0` |
| `iniCat-1.0.5-portable.exe` | 176,112,926 bytes | `656e9c03e4c61178efdc13bc657ceafff1ce75236e4f5af935ff1fde64ed6389` |

PowerShell checksum verification:

```powershell
Get-FileHash .\iniCat-1.0.5-x64.exe -Algorithm SHA256
Get-FileHash .\iniCat-1.0.5-portable.exe -Algorithm SHA256
```

## Known limitations and release disclosures

- The Windows executables are unsigned. Windows SmartScreen may show an Unknown Publisher warning.
- No macOS DMG or MAS package was built or tested for 1.0.5. A separate Mac build, signing/notarisation and acceptance testing are required.
- The complete FFmpeg corresponding-source package, including the 72 pinned external dependency source archives, is published in this repository: [FFmpeg GPLv3 Corresponding Source](FFmpeg-GPLv3-1.0.5/README.md). See [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md). The application does not download these archives automatically; the About / Licenses links open the GitHub page in the browser.
- HEVC preview is platform-dependent; the current build uses the FFmpeg fallback. HEVC export is CPU-based through `libx265`.
- The exact WebCodecs frame path supports progressive MP4/MOV/M4V up to 384 MB; other formats and cases use the FFmpeg fallback.
- There is no automatic updater.
- Media relinking is not available; media paths are absolute.
- Uninstall intentionally preserves user settings under `%APPDATA%\iniCat`.
- The current NSIS environment ignores the `/D=` install-path override.

## Quick manual check

1. Open a project containing an ART transition and slowly drag the transport playhead or timeline ruler through the transition. The ART image should update during the drag and remain visible.
2. Click the transition icon at an overlapped join. The classic menu should open with standard transitions, catalog, durations and removal.
3. Drag a transition from the catalog onto an existing overlap. It should apply to both sides of the join.
4. Check the compact quality menu and FPS panel for the clean user-facing UI.
5. Confirm the installed version is shown as iniCat 1.0.5 in Windows Apps / Programs and Features.

---

For issues and feedback: [JoinAuro@gmail.com](mailto:JoinAuro@gmail.com).
