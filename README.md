<div align="center">

# iniCat

### Make videos. Keep your creative freedom.

**A free Windows video editor for personal and commercial projects.**  
No subscription. No paywall for the features included in v1.0.0.

[![Windows x64](https://img.shields.io/badge/Windows-x64-2675d8?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/joinauro/iniCat/releases)
[![Version](https://img.shields.io/badge/version-1.0.0-6c63ff?style=for-the-badge)](https://github.com/joinauro/iniCat/releases)
[![License](https://img.shields.io/badge/license-Proprietary_Freeware-2ea44f?style=for-the-badge)](LICENSE)

<br/>

<a href="https://github.com/joinauro/iniCat/releases/latest/download/iniCat-1.0.0-x64.exe">
  <img alt="Download Windows Installer" src="https://img.shields.io/badge/⬇%20Download%20for%20Windows-Installer-1769aa?style=for-the-badge">
</a>
&nbsp;
<a href="https://github.com/joinauro/iniCat/releases/latest/download/iniCat-1.0.0-portable.exe">
  <img alt="Download Portable" src="https://img.shields.io/badge/⬇%20Download-Portable-20232a?style=for-the-badge">
</a>

<br/>

[Release notes](PATCH_NOTES_v1.0.0.md) · [All releases](https://github.com/joinauro/iniCat/releases) · [License](LICENSE) · [Русская версия](LICENSE.ru.md)

</div>

---

## Create without subscriptions

iniCat brings together a multi-layer editing workflow, visual transitions, audio tools and adaptive preview modes in a Windows desktop application.

The official v1.0.0 release is free to download and use for both personal and commercial video projects. You can publish, monetise and deliver videos you create with iniCat. Your exported content remains yours, subject to the rights in the media you use.

> **A note about the project:** this is the public download and documentation repository. The proprietary iniCat application source code is not published here.

## What you can do with iniCat

<table>
<tr>
<td width="50%" valign="top">

### 🎬 Multi-layer video editing
Work with a multi-layer timeline and build your edit from multiple visual and audio elements.

</td>
<td width="50%" valign="top">

### ✨ ART transitions
Use the ART transition system and its collection of 20 evaluated transitions to shape scene changes.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎧 Audio workflow
Edit and mix audio as part of your video project.

</td>
<td width="50%" valign="top">

### ⚙️ Adaptive preview
Choose Full, Draft or Auto preview quality. The Quality Governor helps adapt preview behaviour to the current workload.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🖥️ High-resolution projects
Work with 4K project and export workflows, subject to media format, codec and hardware constraints.

</td>
<td width="50%" valign="top">

### 🎞️ Frame-rate and codec support
Includes 60 FPS workflows and H.265/HEVC paths with documented platform-dependent limitations and FFmpeg fallback.

</td>
</tr>
</table>

## Download iniCat

<div align="center">

### Choose your Windows version

<table>
<tr>
<td align="center" width="50%">

### Windows Installer

**Recommended for most users**

Standard installation for your Windows account.

<a href="https://github.com/joinauro/iniCat/releases/latest/download/iniCat-1.0.0-x64.exe">
<img alt="Download Installer" src="https://img.shields.io/badge/Download-iniCat%20Installer-1769aa?style=for-the-badge">
</a>

<sub>`iniCat-1.0.0-x64.exe`</sub>

</td>
<td align="center" width="50%">

### Portable Edition

**Run without a conventional install**

Download and launch from a folder where you have write permission.

<a href="https://github.com/joinauro/iniCat/releases/latest/download/iniCat-1.0.0-portable.exe">
<img alt="Download Portable" src="https://img.shields.io/badge/Download-Portable%20Edition-20232a?style=for-the-badge">
</a>

<sub>`iniCat-1.0.0-portable.exe`</sub>

</td>
</tr>
</table>

**Both editions are free.** The installer uses a per-user location by default:  
`%LOCALAPPDATA%\Programs\iniCat`

[Open the GitHub Releases page](https://github.com/joinauro/iniCat/releases)

</div>

> **Release availability:** the download buttons point to the official v1.0.0 Release assets. They become active after the two EXE files are attached to the GitHub Release.

### Windows security notice

The v1.0.0 executables are not signed with a trusted code-signing certificate. Windows may display **Unknown publisher** or a SmartScreen warning. This is disclosed rather than hidden. Download only from this official repository and verify the SHA-256 checksums below before running the files.

## v1.0.0 — What we achieved

The first production release was frozen, packaged and validated against the final build.

<div align="center">

| 90 | 89 | 0 | 25/25 |
|:---:|:---:|:---:|:---:|
| Tests in matrix | Passed | Failed | Groups passed |

**1 BLOCKED** — non-mandatory trusted code-signing item.  
**Freeze verification: VERIFIED.**

</div>

### Performance and reliability highlights

- **ART foreground evaluation:** three 26-second runs; median source drops **0.629%**, output drops **0.185%**, ART render P95 **8.2 ms**.
- **Project switching:** **10/10** switches passed; source drops **0.573%**, output drops **0%**, load P95 **774 ms**.
- **VFR live validation:** **6/6** passed; fast-path drop rate **0.426%**.
- **Preview quality modes:** **20/20** unit/store/governor checks and **17/17** UI end-to-end checks passed.
- **Long-session and memory soaks:** S30, ART30 and S60 passed with memory plateau; MEM-03 recorded **0 drops**.
- **Packaged installation:** **58 PASS / 0 FAIL / 0 SKIP**, including clean install, installed smoke, v8 → v9 upgrade, portable run and uninstall.
- **Packaged smoke:** 19 steps and 129 checks passed.
- **Full parity run:** 157 scenarios — 137 PASS, 20 documented, 0 FAIL and 0 ERROR.

For the full engineering report, detailed metrics, known limitations and verification notes, read the **[v1.0.0 Patch Notes](PATCH_NOTES_v1.0.0.md)**.

## Known limitations

We prefer to document the current boundaries clearly:

- **HEVC:** preview and exact-frame behaviour depend on platform and hardware. Some paths use the bundled FFmpeg fallback. HEVC export uses CPU-based `libx265` and may take longer.
- **WebCodecs exact-frame path:** progressive MP4/MOV/M4V up to 384 MB. Fragmented MP4, MKV, larger files and HEVC use the FFmpeg fallback.
- **Media paths:** source media are referenced by absolute path. There is no relink dialog in v1.0.0; moving source files may mark media offline.
- **ART Preview:** capped at 1280 px. Full-resolution export can take longer, especially for 4K projects.
- **Installer:** defaults to a per-user location. The current NSIS `/D` command-line override is not honoured.

## Verify your download

Compare the SHA-256 hash of the downloaded file with the official values below.

| Release asset | SHA-256 |
|---|---|
| `iniCat-1.0.0-x64.exe` | `763f3e07a1be0eaae39a1b1ff9ad1479a6b80e0d4d524e3b4709debdf441fda3` |
| `iniCat-1.0.0-portable.exe` | `43fc7b38dc59e3f7c3328d58c87d76f7b570d556763b7755e53bef1197570b23` |

PowerShell:

```powershell
Get-FileHash .\iniCat-1.0.0-x64.exe -Algorithm SHA256
Get-FileHash .\iniCat-1.0.0-portable.exe -Algorithm SHA256
```

## License and third-party software

iniCat's proprietary application components are distributed under the **[iniCat Proprietary Freeware License](LICENSE)**. The license permits free personal and commercial use of the unmodified official application. It is a proprietary freeware license, not an open-source license.

Third-party components retain their own licenses. In particular, the bundled FFmpeg build is GPL-enabled. The complete corresponding source materials for the exact distributed FFmpeg/ffprobe build must be verified and published before public binary distribution. See:

- [Third-Party Notices](THIRD-PARTY-NOTICES.md)
- [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md)

## Support

Found a reproducible issue or have feedback?

- Email: [JoinAuro@gmail.com](mailto:JoinAuro@gmail.com)
- [Open an issue](https://github.com/joinauro/iniCat/issues)
- [View release notes and updates](PATCH_NOTES_v1.0.0.md)

When reporting a problem, include your iniCat version, Windows version and steps to reproduce. Please remove private information from logs.

---

<div align="center">

**iniCat — your ideas, your videos, your freedom.**

© 2026 Lyashko A.V. / Ляшко Андрей Викторович. All rights reserved.

[⬇ Download iniCat](https://github.com/joinauro/iniCat/releases) · [Patch Notes](PATCH_NOTES_v1.0.0.md) · [License](LICENSE)

</div>
