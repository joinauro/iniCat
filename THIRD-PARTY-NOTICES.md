# Third-Party Notices — iniCat 1.0.5

This file is a summary for the public distribution repository. The release binaries also contain
third-party notices and license texts in their packaged `resources/legal` and
`resources/licenses` folders. Those packaged notices must remain intact.

The proprietary iniCat license applies only to the original proprietary parts of iniCat. It
does not replace the licenses below.

## FFmpeg / ffprobe — GPLv3 and Corresponding Source

The iniCat 1.0.5 release includes `ffmpeg.exe` and `ffprobe.exe` as separate helper executables.

- FFmpeg / ffprobe version: `n9.0.1-11-ge47273f4d9-20260831`
- FFmpeg source commit: `e47273f4d9227152dcbf543cebaf9e2430ddbcc4`
- FFmpeg-Builds (BtbN) recipe commit: `8267213e26c1031621e6e1210fe3aa4867214f6a` (release `autobuild-2026-08-31-13-27`)
- Build date: `2026-08-31`
- Configure options include `--enable-gpl` and `--enable-version3`; the build includes libx264, libx265 and other external libraries.
- `ffmpeg.exe` SHA-256: `daeea959fd6a400eec29bf1ede560962e92546ec31fe5f60ccdc076a4c3db3fa`
- `ffprobe.exe` SHA-256: `fe3a94d2b2899191234870d95e85fd2bcc9c0cee830e7d8d78fcea8a2375155f`
- The binaries are byte-identical to the official FFmpeg-Builds/BtbN archive `ffmpeg-n9.0.1-11-ge47273f4d9-win64-gpl-9.0.zip`.

The controlling license for this build is the **GNU General Public License, version 3 or later**
(GPLv3); the full text is shipped as `COPYING.GPLv3`. FFmpeg/ffprobe remain separate third-party
works, are not owned by the iniCat right holder, and are not covered by the iniCat proprietary
license.

### Published Corresponding Source

The complete Corresponding Source is published in this repository:

**https://github.com/joinauro/iniCat/tree/main/FFmpeg-GPLv3-1.0.5**

It contains the exact FFmpeg source archive, the exact FFmpeg-Builds recipe archive, and source
archives for **all 72 pinned external source repositories** (68 `scripts.d` entries: 69 Git
commits, 1 Git tag, 2 SVN revisions), with SHA-256 checksums and verification scripts.
Verification: **72/72 archives OK, 15/15 checks PASS**. Four large archives are split into
≤20 MiB parts for GitHub; see the bundle `README.md` for verification and reassembly.

The application does **not** download source archives automatically and the installer does not
embed them. The source link in **About** and **License → FFmpeg / Source / Third-party notices**
opens this public GitHub page in the default browser.

### Official FFmpeg repositories on GitHub

- Official FFmpeg repository: **https://github.com/FFmpeg/FFmpeg**
- Pinned FFmpeg commit: https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9227152dcbf543cebaf9e2430ddbcc4
- FFmpeg project / downloads: https://ffmpeg.org/download.html
- Build recipe used for the binaries (BtbN FFmpeg-Builds): https://github.com/BtbN/FFmpeg-Builds
  and https://github.com/FFmpeg-Builds/FFmpeg-Builds/tree/8267213e26c1031621e6e1210fe3aa4867214f6a
- FFmpeg legal information: https://ffmpeg.org/legal.html
- GNU GPLv3: https://www.gnu.org/licenses/gpl-3.0.html

The official FFmpeg repository is the upstream source for the FFmpeg project itself. The
complete build-specific Corresponding Source, including all statically linked external
libraries used by this build, is the `FFmpeg-GPLv3-1.0.5/` bundle linked above. See
[FFmpeg Corresponding Source](FFMPEG-CORRESPONDING-SOURCE.md).

### Written source offer

For at least three (3) years from the date iniCat 1.0.5 is distributed, the Licensor will
provide the complete Corresponding Source for this FFmpeg build on request at
**JoinAuro@gmail.com**, at no charge beyond reasonable physical delivery cost if a physical
copy is requested. The source is also published in this repository; the email offer is an
additional route, not the sole one.

## Electron and Chromium

The application is built with Electron 40.10.6 and Chromium 144.0.7559.236.

Their respective copyright notices and license texts are included in the packaged application
(including the Electron license and Chromium third-party license page). They remain subject
to their own terms.

- Electron: https://www.electronjs.org/
- Electron license: https://github.com/electron/electron/blob/main/LICENSE
- Chromium: https://www.chromium.org/
- Chromium third-party notices: https://chromium.googlesource.com/chromium/src/+/main/LICENSE

## Fonts

The iniCat 1.0.5 package records 24 bundled font families (43 TTF files) with corresponding
SIL Open Font License texts included in the application resources. Other Google Fonts may be
downloaded on demand by the application at the user's request.

Each font remains subject to its own font license. Do not remove the font license files from
the packaged application.

- SIL Open Font License: https://openfontlicense.org/
- Google Fonts: https://fonts.google.com/

## Other bundled dependencies

The release package includes additional license notices for components under licenses such
as MIT, BSD and ISC. Consult the license directory and `THIRD-PARTY-NOTICES.txt` shipped with
the application for the complete package-level notices. The machine-readable inventory is
`SBOM.json` in the installed `resources/legal/` folder.

This repository summary is not a substitute for the complete notices shipped in the
application. Do not remove or overwrite those files.

## No transfer of third-party ownership

No third-party component is claimed as original proprietary work of the iniCat right holder.
Where a third-party license grants rights that differ from the iniCat Proprietary Freeware
License, that third-party license controls for the relevant component.
