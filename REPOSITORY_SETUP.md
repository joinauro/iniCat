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

## 4. Important third-party source step

The bundled FFmpeg build is GPL-enabled. Before making the release public, verify and publish the corresponding source materials for the exact FFmpeg/ffprobe build, including relevant external dependencies and build scripts. A link to the FFmpeg source commit alone may not cover the static dependency sources.

To keep the main iniCat Release limited to the two iniCat EXE files, host the FFmpeg corresponding source separately (for example, in a separate public source repository) and link to it from `FFMPEG-CORRESPONDING-SOURCE.md`, `THIRD-PARTY-NOTICES.md` and the Release description.

## 5. Do not upload

Do not add these to this public repository:
- iniCat application source code;
- private QA data or fixtures;
- internal project files;
- secrets, API keys or signing credentials;
- local build folders;
- `.env` files.

The `.gitignore` included here blocks common source/build folders and executable/archive files, but review staged files before the first push.
