<div align="center">

<a href="https://inicat.pro/">
  <img src="assets/logo.svg" alt="iniCat logo" width="132">
</a>

# iniCat

### Make videos. Keep your creative freedom.

**A free Windows x64 desktop video editor for personal and commercial projects.**

No subscription · No paywall · No paid activation

<p>
  <a href="https://github.com/joinauro/iniCat/releases">
    <img alt="Windows x64" src="https://img.shields.io/badge/WINDOWS-x64-2675d8?style=for-the-badge&logo=windows&logoColor=white">
  </a>
  <a href="https://github.com/joinauro/iniCat/releases">
    <img alt="Version 1.0.13" src="https://img.shields.io/badge/VERSION-1.0.13-6c63ff?style=for-the-badge">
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
  <a href="https://github.com/joinauro/iniCat/releases">
    <img alt="Download iniCat" src="https://img.shields.io/badge/DOWNLOAD-WINDOWS%20x64-1769aa?style=for-the-badge">
  </a>
</p>

[Official website](https://inicat.pro/) · [Latest release](https://github.com/joinauro/iniCat/releases) · [All releases](https://github.com/joinauro/iniCat/releases) · [License](LICENSE) · [Report an issue](https://github.com/joinauro/iniCat/issues)

</div>

---

## About iniCat

iniCat is a Windows desktop video editor built around a multi-layer timeline, real-time preview, visual transitions, audio editing and configurable export.

The official application is free for personal and commercial use, including client work and monetised content. There are no subscriptions, paid activation steps or feature paywalls.

> This repository contains public downloads, release documentation and third-party notices. The proprietary iniCat application source code is not published here.

**Website:** [https://inicat.pro/](https://inicat.pro/)

## Current release: 1.0.13

<badge>Production Stable · Windows x64 · Unsigned</badge>

Version **1.0.13** passed the final release gate reported for this build. The release acceptance record reports 15/16 checks passed, with no mandatory product, harness or not-run failures. The remaining external blocker is the absence of a trusted Authenticode signing certificate.

### What is included

- **Multi-layer editing:** combine video, visual and audio elements on a timeline.
- **Transition engine:** 80 transitions, including ART effects.
- **Live ART preview:** inspect ART transitions while scrubbing the timeline.
- **Adaptive preview quality:** Full, Draft and Auto modes.
- **Audio workflow:** edit and mix audio alongside video.
- **Export controls:** configure output format, codec, resolution and quality.
- **High-resolution workflows:** 4K projects and 60 FPS workflows, subject to media format, codec and hardware limitations.

### 1.0.13 quality and stability

The supplied 1.0.13 release report records:

| Verification area | Result |
|---|---:|
| Final release gate | 15/16 PASS |
| Mandatory release failures | 0 |
| Self-test | 23/23 PASS |
| Reverse compatibility matrix | 121/121 PASS |
| Lead regression checks | 15/15 PASS |
| Safe installer end-to-end | 43/43 PASS |
| Installed-app smoke test | 19 steps / 137 checks |
| Normal 30-minute soak | PASS, 38/38 |
| Stress soak | PASS, 21/21 |

The report also records zero dropped frames in steady-state playback probes. Cold-cache startup showed 4 isolated dropped frames across 36 startup runs, so cold-start playback remains an active optimisation area. Those warm-up events are not excluded from the reported observations.

Lossy export is evaluated against an explicit visual-quality contract rather than requiring byte-identical frames. The 1.0.13 report records minimum SSIM 0.993617, VMAF 97.4616 and PSNR 46.5812 dB for the tested lossy-export set.

These figures describe the documented test environment and test cases; they are not a guarantee that every media file or hardware configuration will behave identically.

## Download

Get the current Windows x64 installer or portable build from the **[GitHub Releases page](https://github.com/joinauro/iniCat/releases)**.

- **Installer:** recommended for a conventional per-user installation.
- **Portable:** run the portable executable without a conventional installation.

Always use the files attached to the latest release. Verify downloaded binaries against the SHA-256 manifest attached to that same release.

### Windows security notice

The 1.0.13 binaries are not signed with a trusted Authenticode certificate. Windows SmartScreen may therefore display an **Unknown publisher** warning. This is a signing/trust limitation, not a statement that the application has been independently security-audited. Check the release's SHA-256 manifest before running downloaded files.

## Known limitations

The following limitations are documented for the 1.0.13 release:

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

[Official Website](https://inicat.pro/) · [Latest Release](https://github.com/joinauro/iniCat/releases) · [Licence](LICENSE)

</div>
