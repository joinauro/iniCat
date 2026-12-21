# FFmpeg Corresponding Source — v1.0.0

This file records the source identity for the FFmpeg executables bundled with iniCat 1.0.0 and the publication step required for GPL compliance.

## Binary identity from the iniCat release manifest

- FFmpeg version string: `n9.0.1-11-ge47273f4d9-20260831`
- FFprobe version string: `n9.0.1-11-ge47273f4d9-20260831`
- FFmpeg source revision: `e47273f4d9`
- Build date: `2026-08-31`
- Configure flags include `--enable-gpl` and `--enable-version3`.
- The release manifest records `gpl: true`.
- `ffmpeg.exe` SHA-256: `daeea959fd6a400eec29bf1ede560962e92546ec31fe5f60ccdc076a4c3db3fa`
- `ffprobe.exe` SHA-256: `fe3a94d2b2899191234870d95e85fd2bcc9c0cee830e7d8d78fcea8a2375155f`

## Source references

- FFmpeg source revision: https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9
- BtbN FFmpeg-Builds release page: https://github.com/BtbN/FFmpeg-Builds/releases
- BtbN build scripts commit/tag: not explicitly recorded in the supplied release manifest. Recover it from the original build archive/config before claiming exact reproducibility.
- FFmpeg legal notes: https://ffmpeg.org/legal.html
- GPLv3: https://www.gnu.org/licenses/gpl-3.0.html

## Publication requirement — do not skip

The FFmpeg build is configured with GPL/version-3 features and a large set of external libraries. Do not assume that linking only the upstream FFmpeg commit is sufficient for a statically built binary.

Before making the iniCat release publicly available, verify and publish the complete corresponding source materials for the exact distributed FFmpeg and ffprobe binaries. The corresponding source package should include, as applicable:

1. Exact FFmpeg source revision `e47273f4d9`.
2. Exact BtbN build scripts/revision used for the recorded build.
3. Exact source archives or pinned source revisions for the external libraries statically included in the binary.
4. Any patches and modifications applied to those sources.
5. The exact configure line and build configuration.
6. Scripts and instructions needed to reproduce the build to the extent required by the applicable GPL terms.
7. The applicable GPL license texts and notices.

The iniCat build manifest records the configure line in `resources/licenses/FFMPEG-BUILD-CONFIG.txt`. That file is included in the installed application, but this repository does not contain the full build-source and dependency-source archives.

### Where to publish the source

To keep the main iniCat Releases page limited to the two iniCat EXE files, the corresponding FFmpeg source can be published in a separate public repository or source archive. Add the final, verified URL here:

**FFmpeg corresponding source URL:** `ADD_VERIFIED_SOURCE_ARCHIVE_URL_BEFORE_PUBLIC_RELEASE`

Also put this URL next to the application download links in `README.md` and in the GitHub Release description.

Do not mark GPL source compliance as complete until the exact source archive has been checked against the distributed FFmpeg/ffprobe build. Do not substitute a current FFmpeg source tree or a different build.

## Important distinction

This source package concerns the separately distributed FFmpeg/ffprobe third-party tools. It does **not** require publishing the proprietary iniCat application source solely because iniCat invokes FFmpeg as a separate helper process. The precise legal treatment of the complete distribution should be confirmed by counsel familiar with GPLv3 and the actual packaging/integration.
