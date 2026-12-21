# FFmpeg Corresponding Source — iniCat 1.0.5

## Current compliance status: INCOMPLETE

The FFmpeg and ffprobe binaries bundled with iniCat 1.0.5 are unchanged from the previously documented GPL-enabled build. The release report explicitly identifies an outstanding source-distribution gap: the external dependency source archives referenced by the build recipe (`external/` / `scripts.d`) have not yet been included in the corresponding-source bundle.

**Do not treat the GPL corresponding-source obligation as fully satisfied until the missing external source archives and all other required corresponding materials have been published and verified.**

## Binary identity

- FFmpeg / ffprobe version string: `n9.0.1-11-ge47273f4d9-20260831`
- FFmpeg source revision: `e47273f4d9`
- Build date: `2026-08-31`
- Configure flags include `--enable-gpl` and `--enable-version3`.
- FFmpeg SHA-256: `daeea959fd6a400eec29bf1ede560962e92546ec31fe5f60ccdc076a4c3db3fa`
- FFprobe SHA-256: `fe3a94d2b2899191234870d95e85fd2bcc9c0cee830e7d8d78fcea8a2375155f`

## Available source materials

The iniCat 1.0.5 release evidence directory contains a source bundle and related metadata:

- `source/FFMPEG-SOURCE-MANIFEST.json` — SHA-256 recorded as `68130e1f…`
- `source/README-CORRESPONDING-SOURCE.md` — SHA-256 recorded as `bb2da7a8…`
- `source/fetch-ffmpeg-corresponding-source.ps1` — SHA-256 recorded as `de577b02…`
- `source/SHA256SUMS.txt` — five entries, verified; SHA-256 recorded as `740ed092…`

The report states that the FFmpeg source and recipe inputs in this bundle are unchanged and retain their recorded hashes.

## Outstanding item

The external dependency source archives under `external/` (referenced by the build recipe / `scripts.d`) were not uploaded into the bundle. The fetch script is provided to retrieve the missing materials, but its output still needs to be collected, checked against the exact build manifest and published.

Before marking compliance complete:

1. Run the supplied `fetch-ffmpeg-corresponding-source.ps1` in the documented environment.
2. Collect all external library source archives and any patches needed by the exact build.
3. Verify every archive and source item against the source manifest and checksums.
4. Include the exact FFmpeg source revision, build scripts/recipe, configure options and applicable license texts.
5. Publish the complete source bundle at a stable public URL.
6. Add that URL to this document, the README and the GitHub Release description.

**Verified complete corresponding-source URL:** NOT YET AVAILABLE.

## References

- FFmpeg source revision: https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9
- BtbN FFmpeg-Builds: https://github.com/BtbN/FFmpeg-Builds/releases
- FFmpeg legal information: https://ffmpeg.org/legal.html
- GPLv3: https://www.gnu.org/licenses/gpl-3.0.html

The upstream FFmpeg source commit alone may not be sufficient for this build because external libraries are statically included. The source bundle must match the actual distributed binaries and build recipe.

## Scope

This document concerns the separately distributed FFmpeg and ffprobe helper executables. It does not publish the proprietary iniCat application source. The legal treatment of the complete distribution should be checked against the actual packaging and integration by counsel familiar with GPLv3.
