# FFmpeg Corresponding Source — iniCat 1.0.5

## Status: PUBLISHED AND VERIFIED

The complete Corresponding Source for the GPLv3 FFmpeg / ffprobe executables shipped with
iniCat 1.0.5 is published in this repository:

**https://github.com/joinauro/iniCat/tree/main/FFmpeg-GPLv3-1.0.5**

The bundle contains the exact FFmpeg source tree, the exact FFmpeg-Builds (BtbN) recipe, and
source archives for **all 72 pinned external repositories** (68 `scripts.d` entries): 69 Git
commits, the `openssl-3.6.3` Git tag, and SVN revisions `libmp3lame` r6761 and `xvid` r2204.
Verification: **72/72 pins/archives OK, 15/15 checks PASS**, total archive size
**609,592,657 bytes**.

The application does **not** download source archives automatically and the installer does
not embed them. The links in iniCat (Help → About and License → FFmpeg / Source,
Third-party notices) simply open this public GitHub page in the default browser.

## Binary identity

- FFmpeg / ffprobe version: `n9.0.1-11-ge47273f4d9-20260831`
- FFmpeg source commit: `e47273f4d9227152dcbf543cebaf9e2430ddbcc4`
- FFmpeg-Builds recipe commit: `8267213e26c1031621e6e1210fe3aa4867214f6a` (release `autobuild-2026-08-31-13-27`)
- Build date: `2026-08-31`
- Configure options include `--enable-gpl` and `--enable-version3`.
- `ffmpeg.exe` SHA-256: `daeea959fd6a400eec29bf1ede560962e92546ec31fe5f60ccdc076a4c3db3fa`
- `ffprobe.exe` SHA-256: `fe3a94d2b2899191234870d95e85fd2bcc9c0cee830e7d8d78fcea8a2375155f`

The binaries are byte-for-byte identical to the official FFmpeg-Builds/BtbN release asset
`ffmpeg-n9.0.1-11-ge47273f4d9-win64-gpl-9.0.zip`. No FFmpeg binary, patch or build setting
was changed by the source-link update.

## Published source materials

All paths below are inside
**[`FFmpeg-GPLv3-1.0.5/`](FFmpeg-GPLv3-1.0.5/README.md)** in this repository:

- `FFmpeg-e47273f4d9227152dcbf543cebaf9e2430ddbcc4.tar.gz` — exact FFmpeg source tree
  (SHA-256 `6491dae95e3cf3cdbac02933b55860e782b0c4f0a6bd8f37cef30fded259283c`);
- `FFmpeg-Builds-8267213e26c1031621e6e1210fe3aa4867214f6a.tar.gz` — exact build recipe:
  `build.sh`, `variants/win64-gpl.sh`, `scripts.d/*.sh`, `patches/`, `images/`, `util/`
  (SHA-256 `08279484656a586c149e119a20d3853f2596ee08192d97595edd2a5ba3b4fd51`);
- `external/` — **72** source-only `.tar.gz` archives at the exact pins, their SHA-256 sums
  (`external/SHA256SUMS.txt`) and fetch/verification provenance
  (`external-fetch-results.json`, `external-verify.json`, `EXTERNAL-SOURCES.md`);
- `FFMPEG-SOURCE-MANIFEST.json`, `COPYING.GPLv3`, `README.md`, `PUBLISHING.md`,
  `EXTERNAL-FETCH-REPORT.md` and verification/reassembly scripts.

Four large archives (`openssl-0`, `openapv-0`, `openh264-0`, `openmpt-0`) are split into
≤20 MiB parts (`*.tar.gz.part-NN`) so every file is under GitHub's 25 MB upload limit;
`reassemble-large-archives.cjs` restores them, and `verify-external-sources.cjs` verifies
parts and reassembles them in a temporary directory. Full archive SHA-256 values are
recorded in `external/SHA256SUMS.txt` and `external/LARGE-ARCHIVES.json`.

### Verification

On a fresh clone of this repository:

```bash
cd FFmpeg-GPLv3-1.0.5
node verify-external-sources.cjs .
```

Expected result: **15/15 PASS**, `archives=72`, `bytes=609592657`.

Documented, recipe-justified exceptions: `amf-0.tar.gz` excludes `Thirdparty/` because
`50-amf.sh` runs `rm -rf .git Thirdparty` and installs only `amf/public/include`; the
`pulseaudio-0` archive contains one colon filename that requires Linux/macOS/WSL extraction;
`gnulib` was fetched from the trusted `coreutils/gnulib` GitHub mirror and verified by commit
hash. Details are in `FFmpeg-GPLv3-1.0.5/EXTERNAL-FETCH-REPORT.md`.

## Official FFmpeg repositories on GitHub

- Official FFmpeg source repository: **https://github.com/FFmpeg/FFmpeg**
- Pinned FFmpeg commit: https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9227152dcbf543cebaf9e2430ddbcc4
- FFmpeg project site / downloads: https://ffmpeg.org/download.html
- Build recipe used for the binaries (BtbN FFmpeg-Builds):
  https://github.com/BtbN/FFmpeg-Builds and
  https://github.com/FFmpeg-Builds/FFmpeg-Builds/tree/8267213e26c1031621e6e1210fe3aa4867214f6a
- FFmpeg legal information: https://ffmpeg.org/legal.html
- GNU GPLv3: https://www.gnu.org/licenses/gpl-3.0.html

The official FFmpeg repository is upstream source for the FFmpeg project itself; the
complete build-specific Corresponding Source (including all statically linked external
libraries) is the `FFmpeg-GPLv3-1.0.5/` bundle linked above.

## Written source offer

For at least three (3) years from the date iniCat 1.0.5 is distributed, the Licensor will
provide the complete Corresponding Source for this FFmpeg build on request at
**JoinAuro@gmail.com**, at no charge beyond reasonable physical delivery cost if a physical
copy is requested. The source is also published in this repository; the email offer is an
additional route, not the sole one.

## Scope

This document concerns the separately distributed FFmpeg and ffprobe helper executables. It
does not publish the proprietary iniCat application source. The legal treatment of the
complete distribution should be checked against the actual packaging and integration by
counsel familiar with GPLv3.
