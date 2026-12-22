# Publish this repository

This folder is prepared as the public **binary-distribution repository** for iniCat. It intentionally contains no application source code and no `.exe` binaries.

## 1. Create the GitHub repository

Create a new **Public** repository on GitHub:

- Repository name: `iniCat`
- Description: `iniCat — free proprietary Windows x64 video editor`
- Do not initialise it with a second README, license or `.gitignore` (these files are already provided here).

## 2. Copy the repository files

Extract this ZIP and upload/commit the contents of the `iniCat-public-repository` folder to the root of the new repository.

Before committing:
- Replace `YOUR_GITHUB_USERNAME` in `README.md` with your GitHub account name.
- Confirm the copyright display name and contact email.
- Read the custom EULA and notices.
- Complete and verify the FFmpeg corresponding-source URL described in `FFMPEG-CORRESPONDING-SOURCE.md`.

## 3. Publish v1.0.0

Create a GitHub Release:

- Tag: `v1.0.0`
- Release title: `iniCat 1.0.0 — Windows x64`
- Release description: paste the contents of `RELEASE_NOTES_v1.0.0.md`.

Attach exactly two application files:

1. `iniCat-1.0.0-x64.exe`
2. `iniCat-1.0.0-portable.exe`

The checksums are already recorded in `SHA256SUMS.txt`.

You do not need to commit either executable to the Git repository. Keep the two EXE files as Release assets only.

## 4. FFmpeg GPLv3 corresponding source (published in this repository)

The bundled FFmpeg build is GPL-enabled. The complete corresponding source is published in the
`FFmpeg-GPLv3-1.0.5/` folder of this repository:

**https://github.com/joinauro/iniCat/tree/main/FFmpeg-GPLv3-1.0.5**

It contains the exact FFmpeg source, exact FFmpeg-Builds recipe and all 72 external dependency
source archives (as full `.tar.gz` files or ≤20 MiB `.part-NN` pieces). Keep `FFmpeg-GPLv3-1.0.5/`
and its `external/` folder intact when uploading; do not omit the part files. Link to it from
`README.md`, `FFMPEG-CORRESPONDING-SOURCE.md`, `THIRD-PARTY-NOTICES.md`, the Release description
and the application About / Licenses dialog. The app must link to this public page and must not
download source archives automatically.

Before publishing, verify a fresh copy with `node verify-external-sources.cjs .` inside
`FFmpeg-GPLv3-1.0.5/` (expected 15/15 PASS, 72 archives, 609,592,657 bytes). Official upstream
FFmpeg repository: https://github.com/FFmpeg/FFmpeg.

## 5. Do not upload

Do not add these to this public repository:
- iniCat application source code;
- private QA data or fixtures;
- internal project files;
- secrets, API keys or signing credentials;
- local build folders;
- `.env` files.

The `.gitignore` included here blocks common source/build folders and executable/archive files,
with an explicit exception for the public `FFmpeg-GPLv3-1.0.5/` GPL source bundle. Review staged
files before the first push.
