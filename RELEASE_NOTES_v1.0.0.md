# iniCat 1.0.0 — Windows x64

The first production release of iniCat for Windows x64.

## Downloads

Attach exactly these two files to the GitHub Release:

1. `iniCat-1.0.0-x64.exe` — NSIS installer
2. `iniCat-1.0.0-portable.exe` — portable edition

Do not upload the application's source code to this repository.

## What's included

- Windows x64 video editor.
- Multi-layer editing and timeline workflows.
- 20 ART transitions and additional effects.
- Full / Draft / Auto Preview quality modes.
- Audio editing and mixing.
- 4K project/export workflows and 60 FPS playback support, subject to hardware and media-format limitations.
- H.265/HEVC workflows with platform-dependent preview support.

## Production verification

Release identity:

- Version: `1.0.0`
- Build ID / dist SHA-256: `50723578827462162549ac0bdd081dee661129211449c1dc2b71aeeffe5eadbb`
- Freeze manifest SHA-256: `a10cf6c9ab904d5c665b13b34def293b1c6fda64553e14a165c6136d7f4ff650`
- Release source-tree SHA-256: `4c4b8e7ae953473499a4d72a4afad99ac4ba6068a8aa4ca36f4bcb5521b74259`

The final production matrix recorded 90 tests: 89 PASS, 0 FAIL and 1 non-mandatory BLOCKED item (trusted code signing). All 25 test groups passed. The freeze was verified against the final build.

## SHA-256 checksums

| File | Size | SHA-256 |
|---|---:|---|
| `iniCat-1.0.0-x64.exe` | 190,965,093 bytes | `763f3e07a1be0eaae39a1b1ff9ad1479a6b80e0d4d524e3b4709debdf441fda3` |
| `iniCat-1.0.0-portable.exe` | 175,997,847 bytes | `43fc7b38dc59e3f7c3328d58c87d76f7b570d556763b7755e53bef1197570b23` |

PowerShell verification:

```powershell
Get-FileHash .\iniCat-1.0.0-x64.exe -Algorithm SHA256
Get-FileHash .\iniCat-1.0.0-portable.exe -Algorithm SHA256
```

Compare the returned hashes with the values above.

## Installation

The installer uses a per-user installation location by default:

`%LOCALAPPDATA%\Programs\iniCat`

The portable edition can be run without a conventional installation.

## Windows SmartScreen

The executables are not signed with a trusted code-signing certificate. Windows may show **Unknown publisher** or **Windows protected your PC**. The user may need to select **More info → Run anyway**. Download only from the official repository and verify the checksums.

## Known limitations

- HEVC support depends on platform/hardware. Some preview and exact-frame paths use the bundled FFmpeg fallback; HEVC export uses CPU-based `libx265` and can be slower.
- The exact WebCodecs frame path covers progressive MP4/MOV/M4V files up to 384 MB. Fragmented MP4, MKV, larger files and HEVC use the FFmpeg fallback.
- Source media are referenced by absolute path. There is no media-relink dialog in this release.
- ART Preview is capped at 1280 px; high-resolution ART export can be slower.
- The installer defaults to a per-user location; the NSIS `/D` command-line override is not honoured by this installer.

## License

iniCat's proprietary application components are distributed under the [iniCat Proprietary Freeware License](LICENSE). Personal and commercial use of the unmodified official application is permitted free of charge. The proprietary source code is not published.

Third-party components have their own licenses. In particular, the included FFmpeg build is GPL-enabled. Read [Third-Party Notices](THIRD-PARTY-NOTICES.md) and make sure the verified corresponding-source URL is published in [FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md) before public distribution.
