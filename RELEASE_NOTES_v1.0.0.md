# iniCat 1.0.5 — Windows x64

The current release is **iniCat 1.0.5**. The previous 1.0.0 release notes are superseded by [PATCH_NOTES_v1.0.5.md](PATCH_NOTES_v1.0.5.md).

## Downloads

Attach these two files to the GitHub Release:

1. `iniCat-1.0.5-x64.exe` — Windows x64 NSIS installer
2. `iniCat-1.0.5-portable.exe` — Windows x64 portable edition

## Release verification

- Full packaged smoke: 19/19 steps, 137/137 checks PASS.
- ART live scrub: 27/27 PASS.
- Transition menu and overlap DnD: 30/30 PASS.
- Clean-release audit: 14/14 PASS.
- UI fixes: 28/28 PASS; UI polish: 36/36 PASS.
- EULA, licenses and portable: 81/81 PASS.
- Install / upgrade / portable / uninstall: 81 PASS / 0 FAIL / 0 SKIP.
- Freeze: 450 records, VERIFIED.

## SHA-256

| File | Size | SHA-256 |
|---|---:|---|
| `iniCat-1.0.5-x64.exe` | 191,126,634 bytes | `95e39090755b318a64d525c3143e4c5feda3a4bd7acab30423043a9e41aa6ec0` |
| `iniCat-1.0.5-portable.exe` | 176,112,926 bytes | `656e9c03e4c61178efdc13bc657ceafff1ce75236e4f5af935ff1fde64ed6389` |

## Known limitations

- Windows binaries are unsigned; SmartScreen may show Unknown Publisher.
- No macOS package was built or tested.
- FFmpeg corresponding-source materials are incomplete: external dependency source archives remain outstanding.
- HEVC preview is platform-dependent; HEVC export uses CPU-based libx265.
- No automatic updater or media-relink dialog.

Read [PATCH_NOTES_v1.0.5.md](PATCH_NOTES_v1.0.5.md) for full details.
