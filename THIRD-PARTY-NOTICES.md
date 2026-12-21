# Third-Party Notices — iniCat 1.0.0

This file is a summary for the public distribution repository. The release binaries also contain third-party notices and license texts in their packaged resources. Those packaged notices must remain intact.

The proprietary iniCat license applies only to the original proprietary parts of iniCat. It does not replace the licenses below.

## FFmpeg / ffprobe

The iniCat 1.0.0 release includes `ffmpeg.exe` and `ffprobe.exe` as separate helper executables.

Build identity recorded in the release manifest:

- FFmpeg: `n9.0.1-11-ge47273f4d9-20260831`
- FFprobe: `n9.0.1-11-ge47273f4d9-20260831`
- FFmpeg source revision recorded in the version string: `e47273f4d9`
- Build date: `2026-08-31`
- Configure options include `--enable-gpl` and `--enable-version3`.
- The release manifest marks this build as `gpl: true`.
- The package contains `COPYING.GPLv3`, `FFMPEG-BUILD-CONFIG.txt` and `NOTICE-FFMPEG.txt`.

This is a GPL-enabled FFmpeg build. The FFmpeg project explains that enabling optional GPL components changes the applicable license for FFmpeg. The FFmpeg executable remains a third-party component and is not owned by the iniCat rightsholder.

- FFmpeg project: https://ffmpeg.org/
- FFmpeg source revision: https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9
- Build service / autobuild tag: not explicitly recorded in the supplied release manifest; do not infer it from the date alone.
- BtbN build releases: https://github.com/BtbN/FFmpeg-Builds/releases
- GPLv3 text: https://www.gnu.org/licenses/gpl-3.0.html
- FFmpeg legal information: https://ffmpeg.org/legal.html

**Corresponding source requirement:** before distributing the binaries publicly, make sure the complete corresponding source for the exact FFmpeg build is available to recipients as required by the applicable GPL terms. The FFmpeg source commit by itself may not be sufficient for this static build because the recorded configuration enables numerous external libraries. The supplied release manifest does not identify the exact BtbN build-scripts commit/tag or dependency-source archive. Recover these from the original build inputs. The corresponding source materials must cover the exact FFmpeg revision, relevant build scripts/configuration, patches and source inputs for the included external libraries. See `FFMPEG-CORRESPONDING-SOURCE.md`.

The main iniCat GitHub Release can contain only the two iniCat EXE files. The corresponding FFmpeg source can be hosted separately, with a clear link placed next to the downloads and in `FFMPEG-CORRESPONDING-SOURCE.md`.

## Electron and Chromium

The application is built with Electron 40.10.6 and Chromium 144.0.7559.236.

Their respective copyright notices and license texts are included in the packaged application (including the Electron license and Chromium third-party license page). They remain subject to their own terms.

- Electron: https://www.electronjs.org/
- Electron license: https://github.com/electron/electron/blob/main/LICENSE
- Chromium: https://www.chromium.org/
- Chromium third-party notices: https://chromium.googlesource.com/chromium/src/+/main/LICENSE

## Fonts

The v1.0.0 package records 24 bundled font families (43 TTF files) with corresponding SIL Open Font License texts included in the application resources. Other Google Fonts may be downloaded on demand by the application.

Each font remains subject to its own font license. Do not remove the font license files from the packaged application.

- SIL Open Font License: https://openfontlicense.org/
- Google Fonts: https://fonts.google.com/

## Other bundled dependencies

The release package includes additional license notices for components under licenses such as MIT, BSD and ISC. Consult the license directory and `THIRD-PARTY-NOTICES.txt` shipped with the application for the complete package-level notices.

This repository summary is not a substitute for the complete notices shipped in the application. Do not remove or overwrite those files.

## No transfer of third-party ownership

No third-party component is claimed as original proprietary work of the iniCat rightsholder. Where a third-party license grants rights that differ from the iniCat Proprietary Freeware License, that third-party license controls for the relevant component.
