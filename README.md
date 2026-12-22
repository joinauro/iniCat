<div align="center">

<a href="https://inicat.pro/">
  <img src="assets/logo.svg" alt="iniCat logo" width="132">
</a>

# iniCat

### Make videos. Keep your creative freedom.

**A free Windows video editor for personal and commercial projects.**

No subscription&nbsp; · &nbsp;No paywall&nbsp; · &nbsp;No paid activation

<p>
  <a href="https://github.com/joinauro/iniCat/releases">
    <img alt="Windows x64" src="https://img.shields.io/badge/WINDOWS-x64-2675d8?style=for-the-badge&logo=windows&logoColor=white">
  </a>
  <a href="https://github.com/joinauro/iniCat/releases">
    <img alt="Version 1.0.6" src="https://img.shields.io/badge/VERSION-1.0.6-6c63ff?style=for-the-badge">
  </a>
  <a href="LICENSE">
    <img alt="Proprietary Freeware" src="https://img.shields.io/badge/LICENSE-PROPRIETARY%20FREEWARE-2ea44f?style=for-the-badge">
  </a>
</p>

<p>
  <a href="https://inicat.pro/">
    <img alt="Visit official website" src="https://img.shields.io/badge/EXPLORE-inicat.pro-6c63ff?style=for-the-badge">
  </a>
  &nbsp;
  <a href="https://github.com/joinauro/iniCat/releases/download/v1.0.6/iniCat-1.0.6-x64.exe">
    <img alt="Download Windows Installer" src="https://img.shields.io/badge/GET%20THE%20APP-WINDOWS%20INSTALLER-1769aa?style=for-the-badge">
  </a>
  &nbsp;
  <a href="https://github.com/joinauro/iniCat/releases/download/v1.0.6/iniCat-1.0.6-portable.exe">
    <img alt="Download Portable Edition" src="https://img.shields.io/badge/DOWNLOAD-PORTABLE-20232a?style=for-the-badge">
  </a>
</p>

[Official website](https://inicat.pro/) &nbsp;·&nbsp; [Release notes 1.0.6](https://github.com/joinauro/iniCat/releases/tag/v1.0.6) &nbsp;·&nbsp; [Previous version: 1.0.5](PATCH_NOTES_v1.0.5.md) &nbsp;·&nbsp; [All releases](https://github.com/joinauro/iniCat/releases) &nbsp;·&nbsp; [License](LICENSE) &nbsp;·&nbsp; [FFmpeg GPLv3 Source](FFmpeg-GPLv3-1.0.5/README.md)

</div>

---

## Video editing without subscriptions

iniCat is a Windows desktop video editor built around a multi-layer editing workflow, visual transitions, audio tools and adaptive preview quality.

The official Windows x64 application is free for personal and commercial use. Use it for your own videos, client projects, monetised content and creative work. There are no subscriptions or paid feature unlocks in the 1.0.6 release.

> This is the public download and documentation repository. The proprietary iniCat application source code is not published here.

**Official website:** <a href="https://inicat.pro/" target="_blank" rel="noopener noreferrer">https://inicat.pro/</a>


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

## What you can do

<table>
<tr>
<td width="50%" valign="top">

### Multi-layer editing
Build projects with a multi-layer timeline and combine visual and audio elements.

</td>
<td width="50%" valign="top">

### 80 transitions
Use the transition engine and browse a catalogue of 80 transitions, including ART effects.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Live ART scrubbing
See ART transitions update while dragging the playhead or timeline ruler through a transition.

</td>
<td width="50%" valign="top">

### Preview quality
Choose Full, Draft or Auto preview quality. Switch modes from the editor interface and settings.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Audio workflow
Edit and mix audio as part of your video projects.

</td>
<td width="50%" valign="top">

### High-resolution workflows
Work with 4K projects and 60 FPS workflows, subject to media format, codec and hardware limitations.

</td>
</tr>
</table>

## Download iniCat 1.0.6

<div align="center">

| Windows Installer | Portable Edition |
|:---:|:---:|
| Recommended for most users | Run without conventional installation |
| [**Download Installer**](https://github.com/joinauro/iniCat/releases/download/v1.0.6/iniCat-1.0.6-x64.exe) | [**Download Portable**](https://github.com/joinauro/iniCat/releases/download/v1.0.6/iniCat-1.0.6-portable.exe) |
| `iniCat-1.0.6-x64.exe` | `iniCat-1.0.6-portable.exe` |

**Both editions are free.**

<a href="https://inicat.pro/" target="_blank" rel="noopener noreferrer">Visit the official website</a>

</div>

The installer uses a per-user location by default:

`%LOCALAPPDATA%\Programs\iniCat`

[Visit the Releases page](https://github.com/joinauro/iniCat/releases)

### Windows security notice

The v1.0.5 executables were not signed with a trusted code-signing certificate. The v1.0.6 release notes do not specify the signing status of the new binaries. If Windows displays a SmartScreen warning, verify the download using the SHA-256 manifest attached to the release.

## Previous release highlights: 1.0.5

The 1.0.5 release focuses on making editing interactions feel correct and predictable:

- **Live ART preview while scrubbing:** ART frames update during a drag; the runtime is reused instead of rebuilt for every pointer movement.
- **Adaptive rendering cadence:** heavier effects update less frequently when needed, while the last ART frame remains visible.
- **Classic transition menu restored:** eight standard transitions, access to the 80-transition catalogue, duration presets and Delete action.
- **Overlap drag-and-drop fixed:** dropping a transition onto an existing overlap now applies it to both sides of the join.
- **Cleaner production UI:** removed development toasts, diagnostic wording and internal engine details from user-facing panels.
- **QA hooks disabled by default:** diagnostics are available only with an explicit QA launch flag.

Read the full **[iniCat 1.0.5 Patch Notes](PATCH_NOTES_v1.0.5.md)** for implementation details, test evidence and known limitations.

## Production verification for 1.0.5

The v1.0.5 Windows x64 build was frozen and verified.

<div align="center">

| 137/137 | 27/27 | 30/30 | 81/81 |
|:---:|:---:|:---:|:---:|
| Full smoke checks | ART live scrub | Transition menu & DnD | Install / update / uninstall |

**Freeze manifest:** 450 records · **VERIFIED**  
**Install validation:** 81 PASS · 0 FAIL · 0 SKIP

</div>

Additional final checks:
- Clean-release audit: 14/14 PASS.
- UI fixes: 28/28 PASS.
- UI polish: 36/36 PASS.
- Button audit: 4,812 buttons across 71 states; 0 findings and 0 overflows.
- EULA, licenses and portable checks: 81/81 PASS.
- Legacy transition engine: 80 transition records and geometry/seam checks passed.

## FFmpeg GPLv3 Corresponding Source

The complete Corresponding Source for the GPL-enabled FFmpeg/ffprobe build is published in this repository:

**[FFmpeg GPLv3 Corresponding Source — iniCat 1.0.5](https://github.com/joinauro/iniCat/tree/main/FFmpeg-GPLv3-1.0.5)**

- FFmpeg source commit `e47273f4d9227152dcbf543cebaf9e2430ddbcc4`, exact FFmpeg-Builds recipe commit `8267213e26c1031621e6e1210fe3aa4867214f6a`, and **all 72 pinned external source repositories** (68 `scripts.d` entries; 69 Git commits, 1 tag, 2 SVN revisions).
- Verification: **72/72 archives OK, 15/15 checks PASS**; full archive SHA-256 values are in the bundle.
- The four largest archives are split into ≤20 MiB parts for GitHub; reassembly/verification instructions are in the bundle README.
- **Official FFmpeg repository on GitHub:** [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) · [pinned commit](https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9227152dcbf543cebaf9e2430ddbcc4) · [FFmpeg legal](https://ffmpeg.org/legal.html)
- The application does **not** download source archives automatically, and the installer does not embed them: the About / Licenses links simply open the public GitHub pages in your browser. See [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md) and [Third-Party Notices](THIRD-PARTY-NOTICES.md).

## Known limitations documented for 1.0.5

- **Code signing:** Windows binaries are unsigned; SmartScreen may show an Unknown Publisher warning.
- **macOS:** no macOS DMG or MAS package was built or tested for 1.0.5. A separate Mac build and acceptance process is required.
- **HEVC:** preview is platform-dependent and uses the FFmpeg fallback in this build. HEVC export is CPU-based through `libx265`.
- **WebCodecs exact-frame path:** progressive MP4/MOV/M4V up to 384 MB; other formats and cases use the FFmpeg fallback.
- **Media relinking:** media paths are absolute; there is no relink dialog.
- **Automatic updates:** no auto-updater is included.
- **Uninstall:** user settings in `%APPDATA%\iniCat` are intentionally preserved.
- **Installer path:** NSIS `/D=` override is not honoured in the current environment.

## Verify your download

Download the official [SHA256SUMS.txt manifest for v1.0.6](https://github.com/joinauro/iniCat/releases/download/v1.0.6/SHA256SUMS.txt) from the release. Calculate the hashes of your downloaded files in PowerShell:

```powershell
Get-FileHash .\iniCat-1.0.6-x64.exe -Algorithm SHA256
Get-FileHash .\iniCat-1.0.6-portable.exe -Algorithm SHA256
```

Compare the resulting hashes with the matching entries in `SHA256SUMS.txt`. Do not use the historical v1.0.5 hashes to verify v1.0.6 files.

## License and third-party software

The proprietary iniCat application components are distributed under the **[iniCat Proprietary Freeware License](LICENSE)**. This permits free personal and commercial use of the unmodified official application. It is a proprietary freeware license, not an open-source license.

Third-party components remain subject to their own licenses. The bundled FFmpeg build is GPL-enabled. Its complete corresponding source, including all statically linked external dependency sources, is published in [FFmpeg GPLv3 Corresponding Source](FFmpeg-GPLv3-1.0.5/README.md) and documented in [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md) and [Third-Party Notices](THIRD-PARTY-NOTICES.md). The official upstream FFmpeg repository is [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg).

## Support

- Website: <a href="https://inicat.pro/" target="_blank" rel="noopener noreferrer">https://inicat.pro/</a>
- Email: [JoinAuro@gmail.com](mailto:JoinAuro@gmail.com)
- [Report an issue](https://github.com/joinauro/iniCat/issues)
- [Read 1.0.5 historical Patch Notes](PATCH_NOTES_v1.0.5.md)

---

<div align="center">

**iniCat — your ideas, your videos, your freedom.**

© 2026 Lyashko A.V. / Ляшко Андрей Викторович. All rights reserved.

<a href="https://inicat.pro/" target="_blank" rel="noopener noreferrer">Official Website</a> · [Download iniCat 1.0.6](https://github.com/joinauro/iniCat/releases/tag/v1.0.6) · [Previous Patch Notes](PATCH_NOTES_v1.0.5.md) · [License](LICENSE)

</div>
