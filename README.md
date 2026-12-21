# iniCat

**Free Windows x64 video editor. Proprietary freeware.**

iniCat is a Windows x64 video editor for personal and commercial video work. Version 1.0.0 is distributed free of charge, with all features of this release available without a subscription.

- **Product:** iniCat 1.0.0
- **Platform:** Windows x64
- **License:** Proprietary Freeware (custom license; not an OSI open-source license)
- **Copyright:** © 2026 Lyashko A.V. / Ляшко Андрей Викторович
- **Contact:** [JoinAuro@gmail.com](mailto:JoinAuro@gmail.com)

> This is a public distribution repository. It does **not** contain the iniCat application source code.

## Download

The official downloads are published in **GitHub Releases**.

| Edition | Download |
|---|---|
| Windows x64 Installer (NSIS) | [Download iniCat-1.0.0-x64.exe](https://github.com/joinauro/iniCat/releases/latest/download/iniCat-1.0.0-x64.exe) |
| Portable edition | [Download iniCat-1.0.0-portable.exe](https://github.com/joinauro/iniCat/releases/latest/download/iniCat-1.0.0-portable.exe) |

You can also open the [Releases page](https://github.com/joinauro/iniCat/releases).

## Installation

### Installer

1. Download `iniCat-1.0.0-x64.exe` from the official Releases page.
2. Run the installer.
3. By default, the application is installed for the current Windows user under `%LOCALAPPDATA%\\Programs\\iniCat`.

### Portable

1. Download `iniCat-1.0.0-portable.exe`.
2. Run it from a folder where you have write permission.

### Windows SmartScreen

The v1.0.0 executables are not signed with a trusted code-signing certificate. Windows may show **Unknown publisher** or **Windows protected your PC**. This is disclosed in the release notes. Download the files only from this repository's official Releases page and verify their SHA-256 checksums before running them.

## Highlights

- Video editing with a multi-layer timeline.
- ART transitions and visual effects.
- Preview quality modes: Full, Draft and Auto.
- Audio editing and mixing.
- Export up to 4K where supported by the project and system.
- 60 FPS workflows and H.265/HEVC support subject to the documented codec and hardware limitations.

## Known limitations of v1.0.0

- HEVC preview and exact-frame operations are platform/hardware dependent. Some paths use the bundled FFmpeg fallback; HEVC export uses CPU-based `libx265` and can be slower.
- The exact WebCodecs frame path covers progressive MP4/MOV/M4V files up to 384 MB. Fragmented MP4, MKV, larger files and HEVC use the FFmpeg fallback.
- Media are referenced by absolute path. There is no media-relink dialog in this release. Moving source files can mark media offline.
- ART Preview is capped at 1280 px; full-resolution export can take longer, especially for 4K projects.
- The installer defaults to a per-user location. The NSIS `/D` command-line override is not honoured by the current installer.

## License and ownership

iniCat's proprietary application code and branding are not published under an open-source license. The application is offered under the [iniCat Proprietary Freeware License](LICENSE), which permits free personal and commercial use of the unmodified official application while reserving the proprietary software rights to the stated rightsholder.

You may use iniCat to create and commercially exploit your own videos. The license does not transfer ownership of iniCat or grant rights to modify, repackage, sell or distribute modified versions of the proprietary application.

Third-party components bundled with the application remain subject to their own licenses. See [Third-Party Notices](THIRD-PARTY-NOTICES.md) and [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md).

## Support and contact

For general questions, licensing questions or reports about the official release, contact:

**Andrey Lyashko (Ляшко Андрей Викторович)**  
[JoinAuro@gmail.com](mailto:JoinAuro@gmail.com)

Please include the iniCat version, Windows version and a brief description of the issue. Do not send private project files or media unless they are necessary and you are comfortable sharing them.

## Repository contents

This repository contains product information, license notices, release notes and checksums. The proprietary iniCat source code is not included. Installers and portable builds are attached to GitHub Releases, not committed to the repository history.
