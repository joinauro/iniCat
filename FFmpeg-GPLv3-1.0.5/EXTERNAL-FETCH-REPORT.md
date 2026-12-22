# iniCat 1.0.5 — FFmpeg GPLv3 external source fetch report

- Date: 2026-12-21T18:01:31.630Z
- Manifest: 72 repository pins across 68 scripts.d entries (pin summary: {"git-commit":69,"git-tag":1,"svn-revision":2,"totalRepositoryPins":72,"entries":68,"explanation":"Each repository pin is either a 40-hex Git commit, a Git tag (openssl-3.6.3), or an SVN revision (libmp3lame r6761, xvid r2204); see pinTypes/pinNote per entry."})
- Fetched: **72/72 OK**, failed **0**
- Archive bytes total: **609 592 657 B** (581.4 MiB) across 72 source-only .tar.gz archives
- Tools: {"git":"git version 2.56.1.windows.2","svn":"1.14.5","tar":"bsdtar 3.8.9 - libarchive 3.8.9 zlib/1.2.13.1-motley liblzma/5.8.3 bz2lib/1.0.8 libzstd/1.5.7 cng/2.0 libb2/bundled"}
- Verification checks: **15/15 PASS** (see external-verify.json)
- Git-LFS: pointers=0, LFS-filter attributes=0
- Archive form: Git pins repacked with `git archive` (68 archives; 2272 executable entries, 14 symlink entries, 31 submodule trees appended); SVN pins kept as checkout tarballs; 2 archives prepared manually (pulseaudio, AMF).
- GitHub upload size: 4 archive(s) split into 21 parts of ≤20 MiB (max file 20,971,520 B); all files are under GitHub's 25 MB web-upload limit.

## Biggest archives

| Archive | MiB |
|---|---:|
| openssl-0.tar.gz | 169.93 |
| openapv-0.tar.gz | 130.74 |
| openh264-0.tar.gz | 57.58 |
| openmpt-0.tar.gz | 29.66 |
| vmaf-0.tar.gz | 17.75 |
| mingw-0.tar.gz | 15.07 |
| onevpl-0.tar.gz | 12.52 |
| svtav1-0.tar.gz | 10.54 |
| avisynth-0.tar.gz | 10.45 |
| whisper-0.tar.gz | 9.17 |

**GitHub:** 2 archive(s) are larger than 100 MB **before splitting** (openssl-0.tar.gz, openapv-0.tar.gz). In this folder they are stored as `*.part-NN` pieces (see above and `external/LARGE-ARCHIVES.json`), so no single file exceeds 20 MiB. Reassemble with `node reassemble-large-archives.cjs --in-place` before extraction; `verify-external-sources.cjs` does this automatically in a temporary directory.

## Split archives (GitHub 25 MB web-upload friendly)

- `openssl-0.tar.gz` (169.9 MiB → 9 parts: `openssl-0.tar.gz.part-00`, `openssl-0.tar.gz.part-01`, `openssl-0.tar.gz.part-02`, `openssl-0.tar.gz.part-03`, `openssl-0.tar.gz.part-04`, `openssl-0.tar.gz.part-05`, `openssl-0.tar.gz.part-06`, `openssl-0.tar.gz.part-07`, `openssl-0.tar.gz.part-08`)
- `openapv-0.tar.gz` (130.7 MiB → 7 parts: `openapv-0.tar.gz.part-00`, `openapv-0.tar.gz.part-01`, `openapv-0.tar.gz.part-02`, `openapv-0.tar.gz.part-03`, `openapv-0.tar.gz.part-04`, `openapv-0.tar.gz.part-05`, `openapv-0.tar.gz.part-06`)
- `openh264-0.tar.gz` (57.6 MiB → 3 parts: `openh264-0.tar.gz.part-00`, `openh264-0.tar.gz.part-01`, `openh264-0.tar.gz.part-02`)
- `openmpt-0.tar.gz` (29.7 MiB → 2 parts: `openmpt-0.tar.gz.part-00`, `openmpt-0.tar.gz.part-01`)

## Upstream quirks / manual handling

- **pulseaudio** — pinned commit contains a tracked filename with a colon (`src/modules/alsa/mixer/samples/USB Device 0x46d:0x9a4--USB Mixer`), which cannot be checked out on Windows. The archive was created directly from the clone with `git -c core.protectNTFS=false archive`; the tar entry keeps the original name. Extract this archive on Linux/macOS/WSL (or exclude that sample on NTFS).
- **AMF** — `50-amf.sh` explicitly runs `rm -rf .git Thirdparty` and installs only `amf/public/include`. The archive includes `amf/` and repository metadata but excludes `Thirdparty/` (1.18 GB of unrelated third-party binaries/sources, not part of the FFmpeg build).
- **Mirror used:** libiconv (https://git.savannah.gnu.org/git/gnulib.git → https://github.com/coreutils/gnulib.git). Commit was verified against the pinned 40-hex SHA-256-equivalent Git object ID, so mirror provenance is content-addressed.
- **Submodules:** openssl: 16 submodule entries; avisynth: 1 submodule entries; kvazaar: 1 submodule entries; libbluray: 1 submodule entries; libplacebo: 6 submodule entries; snappy: 2 submodule entries; srt: 1 submodule entries; zimg: 3 submodule entries. Submodule trees were archived at their pinned commits by `git archive`; see `external-fetch-results.json` for each commit.
- **SVN pins:** libmp3lame r6761 and xvid r2204 checked out with the recipe anonymous empty password; archives contain source without `.svn`.
- **libiconv/gnulib:** libiconv has a `.gitmodules` entry named `subcheckout` but no gitlink; gnulib is a separate repository pin (`libiconv-1`) in the manifest and archive set, as the recipe checks it out separately.

## Pins / provenance

- 69 Git commits were checked out with `git checkout --detach <40-hex>` and verified with `git rev-parse HEAD` before archiving.
- OpenSSL tag `openssl-3.6.3` was checked out and verified with `git describe --tags --exact-match`; resolved commit is recorded.
- SVN pins: libmp3lame r6761 (`https://svn.code.sf.net/p/lame/svn/trunk/lame`), xvid r2204 (`https://svn.xvid.org/trunk/xvidcore`), checked out with anonymous empty password as required by the recipe.
- Submodules: repositories with `.gitmodules` were initialised recursively; each submodule status line is recorded in external-fetch-results.json. Any unresolved/warning entries would fail verification.
- Archives exclude `.git` and `.svn` metadata; the exact commits/revisions and SHA-256 of each archive are recorded here and in external-fetch-results.json.
