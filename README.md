<div align="center">

<a href="https://inicat.pro/">
  <img src="assets/logo.svg" alt="iniCat logo" width="132">
</a>

# iniCat

### Make videos. Keep your creative freedom.

**A free Windows x64 desktop video editor for personal and commercial projects.**

No subscription · No paywall · No paid activation

<p>
  <a href="https://github.com/joinauro/iniCat/releases/latest">
    <img alt="Windows x64" src="https://img.shields.io/badge/WINDOWS-x64-2675d8?style=for-the-badge&logo=windows&logoColor=white">
  </a>
  <a href="https://github.com/joinauro/iniCat/releases/tag/v2.0.0.37">
    <img alt="Version 2.0.0.37" src="https://img.shields.io/badge/VERSION-2.0.0.37-6c63ff?style=for-the-badge">
  </a>
  <a href="LICENSE">
    <img alt="Proprietary Freeware" src="https://img.shields.io/badge/LICENSE-PROPRIETARY%20FREEWARE-2ea44f?style=for-the-badge">
  </a>
</p>

<p>
  <a href="https://inicat.pro/">
    <img alt="Official website" src="https://img.shields.io/badge/EXPLORE-inicat.pro-6c63ff?style=for-the-badge">
  </a>
  &nbsp;
  <a href="https://github.com/joinauro/iniCat/releases/latest">
    <img alt="Download iniCat" src="https://img.shields.io/badge/DOWNLOAD-WINDOWS%20x64-1769aa?style=for-the-badge">
  </a>
</p>

[Official website](https://inicat.pro/) · [Latest release](https://github.com/joinauro/iniCat/releases/latest) · [All releases](https://github.com/joinauro/iniCat/releases) · [License](LICENSE) · [Report an issue](https://github.com/joinauro/iniCat/issues)

</div>

---

## About iniCat

iniCat is a Windows desktop video editor built around a multi-layer timeline, real-time preview, visual transitions, audio editing and configurable export.

The official application is free for personal and commercial use, including client work and monetised content. There are no subscriptions, paid activation steps or feature paywalls.

> This repository contains public downloads, release documentation and third-party notices. The proprietary iniCat application source code is not published here.

**Website:** [https://inicat.pro/](https://inicat.pro/)

## Current release: 2.0.0.37

**Latest release · Windows x64 · Installer + Portable**

Version **2.0.0.37** is the current release of iniCat for Windows x64. The GitHub release provides two ready-to-use application builds: a standard installer and a portable executable.

The application remains free for personal and commercial use. No subscription, paid activation or feature paywall is required.

**[View v2.0.0.37 release notes](https://github.com/joinauro/iniCat/releases/tag/v2.0.0.37)**

### Downloads

| Build | Description | Download |
|---|---|---|
| Installer | Standard Windows installation | [iniCat-2.0.0.37-x64.exe](https://github.com/joinauro/iniCat/releases/download/v2.0.0.37/iniCat-1.0.19-x64.exe) |
| Portable | Run without a conventional installation | [iniCat-2.0.0.37-portable.exe](https://github.com/joinauro/iniCat/releases/download/v1.0.19/iniCat-1.0.19-portable.exe) |

### SHA-256 checksums

Verify the downloaded files before running them.

| File | SHA-256 |
|---|---|
| **iniCat-1.0.19-x64.exe** | **ff56e7363e27a1232023b9ebd190994f3a5d5bc84fbba51ec0f61391b7f0af3a** |
| **iniCat-1.0.19-portable.exe** | **e11d76f916f9fd99df2b39f605f4a3b9e716ea1f6fcd0976d46a79c8f02e7f71** |

The release package contains the standard installer and portable executable. Verify the SHA-256 values published alongside the release assets before running downloaded files.

### What's included

- **Multi-layer editing:** combine video, visual and audio elements on a timeline.
- **Transition engine:** 80 transitions, including ART effects.
- **Live ART preview:** inspect ART transitions while scrubbing the timeline.
- **Adaptive preview quality:** Full, Draft and Auto modes.
- **Audio workflow:** edit and mix audio alongside video.
- **Export controls:** configure output format, codec, resolution and quality.
- **High-resolution workflows:** 4K projects and 60 FPS workflows, subject to media format, codec and hardware limitations.

<details>
<summary>Previous release validation and notes — 1.0.15</summary>

## Previous release: 1.0.15

**Latest patch · Windows x64 · Unsigned · Targeted patch QA PASS**

Version **1.0.15** is a targeted patch built on the 1.0.13 / 1.0.14 Production Stable line. It introduces the Warm Play startup path for cold preview playback and two preview UI refinements. The patch passed its targeted QA scope; the complete Final Release Gate and full release-wide test suites were **not rerun** for 1.0.15.

The 1.0.13 and 1.0.14 builds remain unchanged and preserved as separate releases. The 1.0.15 binaries are unsigned because a trusted Authenticode certificate is not available.

### What is included

- **Multi-layer editing:** combine video, visual and audio elements on a timeline.
- **Transition engine:** 80 transitions, including ART effects.
- **Live ART preview:** inspect ART transitions while scrubbing the timeline.
- **Adaptive preview quality:** Full, Draft and Auto modes.
- **Audio workflow:** edit and mix audio alongside video.
- **Export controls:** configure output format, codec, resolution and quality.
- **High-resolution workflows:** 4K projects and 60 FPS workflows, subject to media format, codec and hardware limitations.

### What's new in 1.0.15

#### Warm Play — cold-cache startup

- On cold Play, preview-cache work is held before playback clocks start: new cache tasks are blocked, active FFmpeg/ART workers are cancelled, and the hold waits for their full shutdown.
- The live playback path pre-rolls the first frame of visible video layers while the playhead remains frozen. Playback clocks commit from that same playhead after the first presented frames are ready, with a bounded startup gate.
- The current frame remains visible during preparation. There is no cache-wait spinner or black-frame transition.
- Cache remains stopped during cold live playback and resumes after pause. If a ready cached chunk already covers the playhead, the immediate cached-play path is preserved.
- The soak harness was corrected to enable preview cache explicitly and verify that cache data was actually generated.

#### Preview UI refinements

- The lower preview-quality control is now an eye icon only. Clicking it opens the existing Full / Draft / Auto menu, with the active mode indicated. The upper quality control is unchanged.
- The “Export” label has been optically aligned with its icon using a dedicated style; the shared button styling was not changed.

### 1.0.15 targeted QA results

| Verification area | Result |
|---|---:|
| Source manifest | 47/47 PASS |
| Cold-start regression | 20/20 PASS |
| Cold starts tested | 24 |
| Startup dropped frames | 0 / 24 |
| Cache workers active during cold Play | 0 in all 12 cache-ON starts |
| Cache resumed after pause | 12/12 |
| Startup gate latency | p50 144.1 ms · p95 163.2 ms · max 163.3 ms |
| Warm cached Play | 5/5 PASS; overlay drops 0; coverage 1.0 |
| Final UI checks | 13/13 PASS |
| Full UI matrix | 245/245 PASS |
| Packaged application smoke | 19 steps / 137 checks PASS |

The 24 cold-start checks covered four scenarios (compat-12s, autosave-288s, mixed-formats-9s and heavy-47s), with cache ON/OFF and both immediate and normal Play timing.

**Important correction to the 1.0.13 evidence:** the 1.0.13 soak harness had set `INICAT_PREVIEW_CACHE='0'`; its reported “cold-cache” probes therefore ran with preview cache disabled (zero cache-state bytes and zero cache display coverage). The four isolated drops recorded there were cache-OFF live starts, not cold starts competing with an active preview cache. The original 1.0.13 evidence has not been rewritten; this correction is documented as an erratum in the 1.0.15 report.

### Known playback qualification

The 1.0.15 targeted tests recorded four isolated drops at transition seams in two mixed-format runs, outside the startup measurement window. Similar seam drops were reproduced on the 1.0.14 baseline. This patch does **not** claim zero dropped frames throughout every playback sample; it demonstrates zero startup drops in the tested cold-start matrix and no active cache workers during cold Play.

The complete quality-lab, lead and reverse suites, native diagnostics, 30-minute soak, installer E2E and full Final Release Gate were **not rerun** for 1.0.15. These results are targeted patch QA, not a replacement for the broader 1.0.13 release acceptance evidence.

All figures describe the recorded test cases and environment; they are not a guarantee for every media file or hardware configuration.

</details>

## Download

Download the current Windows x64 builds directly:

- **[Download Installer](https://github.com/joinauro/iniCat/releases/download/v1.0.19/iniCat-1.0.19-x64.exe)** — standard installation.
- **[Download Portable](https://github.com/joinauro/iniCat/releases/download/v1.0.19/iniCat-1.0.19-portable.exe)** — run without a conventional installation.

Verify each download using the SHA-256 values listed in the [v1.0.19 release section](https://github.com/joinauro/iniCat/releases/tag/v1.0.19). For future versions, use the [latest release page](https://github.com/joinauro/iniCat/releases/latest).

### Windows security notice

The v1.0.19 release metadata does not specify the Authenticode signing status of the binaries. Check the file properties in Windows before running the application; SmartScreen warnings may appear when Windows cannot establish publisher reputation. Verify the SHA-256 checksum against the values published above.

## Release history

See the detailed, version-by-version [CHANGELOG](CHANGELOG.md) for fixes, improvements and validation results from the 2.0.0 release line.

## Known limitations

The following limitations are documented for the 1.0.13 baseline and remain applicable unless a later release note explicitly says otherwise:

- **Code signing:** no trusted Authenticode certificate; SmartScreen may show Unknown publisher.
- **Media relinking:** project media references use absolute paths; moving source files or drives may require restoring the original paths.
- **HDR formats:** HDR, BT.2020 and Dolby Vision inputs are rejected when the required tone-mapping path is unavailable.
- **Hardware encoding:** NVENC, QSV and AMF paths are experimental; CPU-based FFmpeg encoding is the established route.
- **Reverse audio preview:** preview processing is omitted for source audio longer than 15 minutes or larger than 512 MB; export reverses audio.
- **Audio transitions:** hard cuts can switch audio abruptly; automatic fade duration is overlap-dependent and may not exactly match the visual transition window.
- **Automatic updates:** no automatic updater is included.

Check the release notes for the exact scope and status of each limitation.

## Screenshots

<div align="center">

<table>
<tr>
<td width="50%" valign="top">

**Editor workspace**

<img src="assets/screenshots/editor-workspace.webp" alt="iniCat video editor workspace with multi-track timeline" width="100%">

</td>
<td width="50%" valign="top">

**Export settings**

<img src="assets/screenshots/export-settings.webp" alt="iniCat export dialog with format, codec, resolution and quality settings" width="100%">

</td>
</tr>
</table>

</div>

## FFmpeg GPLv3 Corresponding Source

The repository publishes the Corresponding Source for the GPL-enabled FFmpeg/ffprobe build in the [FFmpeg GPLv3 source directory](FFmpeg-GPLv3-1.0.5/README.md).

The source bundle and its verification instructions are documented in [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md) and [Third-Party Notices](THIRD-PARTY-NOTICES.md). Third-party components remain subject to their respective licences.

## Licence

The proprietary iniCat application is distributed under the [iniCat Proprietary Freeware Licence](LICENSE). The official application may be used free of charge for personal and commercial projects. This is freeware, **not an open-source licence**; the application source code is not published in this repository.

Third-party software is governed by its own licences. See the corresponding source and third-party notices for details.

## Support

- Website: [inicat.pro](https://inicat.pro/)
- Email: [JoinAuro@gmail.com](mailto:JoinAuro@gmail.com)
- Issues and bug reports: [GitHub Issues](https://github.com/joinauro/iniCat/issues)
- Downloads and release notes: [GitHub Releases](https://github.com/joinauro/iniCat/releases)

---

<div align="center">

**iniCat — your ideas, your videos, your freedom.**

© 2026 Lyashko A.V. / Ляшко Андрей Викторович. All rights reserved.

[Official Website](https://inicat.pro/) · [Latest Release](https://github.com/joinauro/iniCat/releases/latest) · [Licence](LICENSE)

</div>
