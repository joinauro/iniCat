# iniCat 1.0.5 — FFmpeg GPLv3 Corresponding Source

Public Corresponding Source bundle for the **FFmpeg / ffprobe** executables distributed with
**iniCat 1.0.5 for Windows x64**. It contains the exact FFmpeg source tree, the exact
FFmpeg-Builds (BtbN) build recipe, and source archives for **all 72 pinned external
repositories** (68 `scripts.d` entries) that the recipe fetches and statically links into
FFmpeg.

> This repository/folder contains **third-party FFmpeg Corresponding Source only**.
> It does not contain iniCat application code or the Windows binaries.

**Public location (GitHub):** https://github.com/joinauro/iniCat/tree/main/FFmpeg-GPLv3-1.0.5  
**Official FFmpeg repository on GitHub:** https://github.com/FFmpeg/FFmpeg ·
[pinned commit](https://github.com/FFmpeg/FFmpeg/tree/e47273f4d9227152dcbf543cebaf9e2430ddbcc4) ·
[FFmpeg downloads](https://ffmpeg.org/download.html) ·
[BtbN FFmpeg-Builds recipe](https://github.com/BtbN/FFmpeg-Builds)

## Release identity

| Item | Value |
|---|---|
| Product | iniCat 1.0.5 (Windows x64) |
| Right holder / contact | Ляшко Андрей Викторович (Lyashko Andrew / Liashko A.V.) — JoinAuro@gmail.com |
| Bundled `ffmpeg.exe` SHA-256 | `daeea959fd6a400eec29bf1ede560962e92546ec31fe5f60ccdc076a4c3db3fa` |
| Bundled `ffprobe.exe` SHA-256 | `fe3a94d2b2899191234870d95e85fd2bcc9c0cee830e7d8d78fcea8a2375155f` |
| FFmpeg build | `n9.0.1-11-ge47273f4d9-20260831` (official FFmpeg-Builds/BtbN release `autobuild-2026-08-31-13-27`) |
| FFmpeg source commit | `e47273f4d9227152dcbf543cebaf9e2430ddbcc4` |
| FFmpeg-Builds recipe commit | `8267213e26c1031621e6e1210fe3aa4867214f6a` |
| External pins | 68 entries / **72 repository pins**: 69 Git commits, 1 Git tag (`openssl-3.6.3` → resolved commit in results), 2 SVN revisions (`libmp3lame` r6761, `xvid` r2204) |
| Bundle assembled / verified | 2026-12-21 |
| Verification result | **15/15 checks PASS**, **72/72 archives OK**, 0 failed; full archive bytes **609,592,657** (581.4 MiB) |

## What is in this folder

| Path | Description |
|---|---|
| `FFmpeg-e47273f4d9227152dcbf543cebaf9e2430ddbcc4.tar.gz` | Exact FFmpeg source tree at commit `e47273…` (17,323,649 B; SHA-256 `6491dae95e3cf3cdbac02933b55860e782b0c4f0a6bd8f37cef30fded259283c`) |
| `FFmpeg-Builds-8267213e26c1031621e6e1210fe3aa4867214f6a.tar.gz` | Exact FFmpeg-Builds recipe: `build.sh`, `variants/win64-gpl.sh`, `scripts.d/*.sh`, `patches/`, `images/`, `util/` (SHA-256 `08279484656a586c149e119a20d3853f2596ee08192d97595edd2a5ba3b4fd51`) |
| `FFMPEG-SOURCE-MANIFEST.json` | Machine-readable source manifest: 68 entries / 72 pins, URLs, hashes, FFmpeg/recipe identity |
| `COPYING.GPLv3` | GNU GPL v3 license text |
| `external/` | **All 72 source archives** (source-only `.tar.gz`, no `.git`/`.svn` metadata), `SHA256SUMS.txt`, `LARGE-ARCHIVES.json`, `LARGE-ARCHIVE-PARTS.sha256` |
| `external-fetch-results.json` | Per-repository fetch provenance: canonical URL, pin, pin type, resolved commit/revision, mirror used, bytes, SHA-256, submodule status, archive method, manual notes |
| `external-verify.json` | Machine-readable verification results (15 checks), split-archive info, LFS scan |
| `EXTERNAL-SOURCES.md` | Human-readable 72-row table: entry, recipe script, repository, pin, resolved commit, archive, bytes, SHA-256 |
| `EXTERNAL-FETCH-REPORT.md` | Fetch/verification report, biggest archives, split list, upstream quirks, submodules, mirrors |
| `fetch-ffmpeg-corresponding-source.ps1` | Reproducible fetcher for all pins (PowerShell 5.1+, Git, Subversion, tar) |
| `canonicalize-git-archives.cjs` | Repacks Git pins with `git archive` (preserves modes, symlinks, submodule trees at pinned commits) |
| `finalize-external-archives.cjs` | Reproduces the two manual archives (pulseaudio colon filename; AMF recipe exclusion) |
| `verify-external-sources.cjs` | Self-contained verifier (Node.js + tar); auto-reassembles split archives in a temp directory |
| `reassemble-large-archives.cjs` | Reassembles split archives (`--in-place` or into `reassembled/`) with SHA-256/size checks |
| `SHA256SUMS.txt` | SHA-256 for every file in this folder except itself |
| `PUBLISHING.md` | How to upload this folder to GitHub and what to send back for app-doc integration |

### GitHub-friendly split archives

GitHub's web uploader rejects files over 25 MB and a plain git repository rejects files over
100 MB. Four large archives are therefore stored as ≤20 MiB parts (max file
**20,971,520 bytes**); all other archives and files are already below 25 MB. The complete
archives remain listed with their full SHA-256 in `external/SHA256SUMS.txt` and
`external-fetch-results.json`.

| Full archive | Full size | Parts |
|---|---:|---|
| `openssl-0.tar.gz` | 178,188,332 B | `openssl-0.tar.gz.part-00` … `part-08` (9) |
| `openapv-0.tar.gz` | 137,094,391 B | `openapv-0.tar.gz.part-00` … `part-06` (7) |
| `openh264-0.tar.gz` | 60,381,205 B | `openh264-0.tar.gz.part-00` … `part-02` (3) |
| `openmpt-0.tar.gz` | 31,097,180 B | `openmpt-0.tar.gz.part-00` … `part-01` (2) |

Part hashes are in `external/LARGE-ARCHIVE-PARTS.sha256` and `external/LARGE-ARCHIVES.json`.

## Verify the bundle

Requirements: **Node.js 18+** and a `tar` command (`tar.exe` on Windows, `tar` on
Linux/macOS). No network access is needed.

The verifier automatically verifies every part and reassembles split archives in a temporary
directory (nothing is modified):

```bash
node verify-external-sources.cjs .
```

Expected: **15/15 PASS**, `72/72 archives OK`, `bytes=609592657`.

To restore the four full `.tar.gz` archives in place (checked against their SHA-256):

```bash
node reassemble-large-archives.cjs --in-place
```

To write them into `./reassembled/` instead:

```bash
node reassemble-large-archives.cjs
```

Manual checks:

- `external/SHA256SUMS.txt` — SHA-256 of each of the 72 full archives (run after reassembly);
- `external/LARGE-ARCHIVE-PARTS.sha256` — SHA-256 of each split part;
- `SHA256SUMS.txt` (root) — SHA-256 of every file in this folder except itself.

## How the external sources were fetched

The manifest was taken from the exact FFmpeg-Builds recipe commit used for the binaries:
`8267213e26c1031621e6e1210fe3aa4867214f6a` (release tag `autobuild-2026-08-31-13-27`).

1. **Git commits (69 pins):** `git clone --no-checkout` + `git checkout --detach <40-hex>`;
   `git rev-parse HEAD` was verified equal to the pinned commit before archiving.
2. **Git tag (OpenSSL `openssl-3.6.3`):** checked out and verified with
   `git describe --tags --exact-match`; the resolved commit is recorded in
   `external-fetch-results.json`. The recipe runs
   `git submodule update --init --recursive --depth=1` for OpenSSL; all initialized
   submodules are included in `openssl-0.tar.gz` at their pinned commits.
3. **SVN revisions (2 pins):** `libmp3lame` r6761 (`https://svn.code.sf.net/p/lame/svn/trunk/lame`)
   and `xvid` r2204 (`https://svn.xvid.org/trunk/xvidcore`) checked out with
   `--username anonymous` and the empty password required by Xvid (passed through .NET
   `ProcessStartInfo` because Windows PowerShell drops empty native arguments).
4. **Canonical Git archives (68 archives):** after checkout, Git repositories were repacked
   with `git archive` so that file modes and symlinks are preserved (2,272 executable entries,
   14 symlink entries) and `.git` metadata is omitted. Submodule trees were appended from
   their own `git archive` output at pinned commits (31 submodule trees across 8 repositories:
   openssl 16, avisynth 1, kvazaar 1, libbluray 1, libplacebo 6, snappy 2, srt 1, zimg 3).
5. **SVN archives (2):** source trees from the SVN checkouts, with `.svn` metadata excluded.
6. **Manual handling (2):**
   - **pulseaudio** — pinned commit contains a tracked filename with a colon
     (`src/modules/alsa/mixer/samples/USB Device 0x46d:0x9a4--USB Mixer`) which Windows cannot
     check out. The archive was created directly from the clone with
     `git -c core.protectNTFS=false archive`; the tar entry preserves the original name.
     Extract this archive on Linux/macOS/WSL (or exclude that sample on NTFS).
   - **AMF** — FFmpeg-Builds `50-amf.sh` explicitly runs `rm -rf .git Thirdparty` and installs
     only `amf/public/include`. `amf-0.tar.gz` contains the repository's `amf/` source and
     metadata but excludes `Thirdparty/` (1.18 GB of unrelated third-party binaries/sources
     that the recipe deletes and the FFmpeg build does not use).
7. **Mirror:** the full `gnulib` clone from Savannah stalled on this connection; the pinned
   commit `09b1597470c456aeac7e7d19b214821d4526934d` was fetched from the trusted GitHub
   mirror `https://github.com/coreutils/gnulib.git`. The commit ID is content-addressed and
   was verified before archiving; the mirror is recorded in the results.
8. **Git LFS:** a scan of all checkouts found **0** LFS pointer files and no LFS filter
   attributes; Git LFS is not required for this bundle.

Pin-by-pin details: `EXTERNAL-SOURCES.md`; machine-readable provenance:
`external-fetch-results.json`; reports: `EXTERNAL-FETCH-REPORT.md`.

## Rebuilding from this source

The FFmpeg-Builds recipe archive unpacks to `FFmpeg-Builds-<commit>/`. Its
`variants/win64-gpl.sh`, `scripts.d/*.sh`, `patches/` and `images/` describe the exact
configuration, patches and per-library build steps used by the official BtbN release. The
external archives here are the working trees at the exact pins referenced by those scripts
(with source-only metadata removed as described above).

This bundle was assembled from upstream snapshots; **a full Docker rebuild from these
archives was not re-run as part of this task**, and no claim of bit-for-bit reproducible
binaries is made. The binaries themselves are byte-identical to the official BtbN
`autobuild-2026-08-31-13-27` asset, as documented in iniCat's release evidence
(`FFMPEG_COMPLIANCE.md`, `FFMPEG-SOURCE-MANIFEST.json`).

## License and source offer

- Each archive contains upstream software under its own license(s); the applicable license
  files accompany each tree. `COPYING.GPLv3` is included for the GPLv3 FFmpeg/ffprobe build.
- FFmpeg and the statically linked external libraries are distributed under GPLv3 (and
  compatible upstream licenses). Nothing in this bundle changes your rights under those
  licenses.
- **Written source offer:** for at least three (3) years from the date iniCat 1.0.5 is
  distributed, the Licensor will provide the complete Corresponding Source for this FFmpeg
  build on request at **JoinAuro@gmail.com**, at no charge beyond reasonable physical
  delivery cost if a physical copy is requested. Source is also published in this repository
  (download distribution); the email offer is an additional route, not the sole one.
- This is a technical compliance bundle, not legal advice. The Licensor remains responsible
  for final review of licenses, notices and publication.

## Known limits of this bundle

- Split parts must be reassembled before extraction; see above (the verifier does it
  automatically).
- `pulseaudio-0.tar.gz` contains one colon filename that cannot be extracted on NTFS
  (see above).
- `amf-0.tar.gz` omits `Thirdparty/` per the recipe (see above).
- SVN archives (`libmp3lame-0.tar.gz`, `xvid-0.tar.gz`) were packed from Windows SVN
  checkouts; executable permissions may not be preserved by the SVN client on Windows.
  Use `sh bootstrap.sh` / re-apply `chmod +x` if a POSIX rebuild needs it.
- No iniCat app binaries or app source are included here.
