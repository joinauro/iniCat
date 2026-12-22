# Publishing this folder to GitHub

This folder is ready to become a **public GitHub repository** for the iniCat 1.0.5
FFmpeg GPLv3 Corresponding Source. All files are below GitHub's 25 MB web-upload
limit (largest file: 20,971,520 B); no Git LFS or GitHub Releases are required.

## What must be uploaded

Upload the **whole folder** (all files and the `external/` subfolder), including:

- `FFmpeg-e47273….tar.gz` and `FFmpeg-Builds-826721….tar.gz`;
- every archive and every `*.part-NN` file in `external/`;
- `external/SHA256SUMS.txt`, `external/LARGE-ARCHIVES.json`,
  `external/LARGE-ARCHIVE-PARTS.sha256`;
- `README.md`, `PUBLISHING.md`, `COPYING.GPLv3`, `FFMPEG-SOURCE-MANIFEST.json`;
- `EXTERNAL-SOURCES.md`, `EXTERNAL-FETCH-REPORT.md`, `external-fetch-results.json`,
  `external-verify.json`;
- the helper scripts (`fetch-…ps1`, `canonicalize-…cjs`, `finalize-…cjs`,
  `verify-…cjs`, `reassemble-…cjs`) and root `SHA256SUMS.txt`.

Do **not** omit the `*.part-*` files — the four large archives are stored only as parts.
Do not rename `external/` or files inside it: `LARGE-ARCHIVES.json`, `SHA256SUMS.txt`,
`verify-external-sources.cjs` and `README.md` refer to these exact names.

## Option A — git CLI / GitHub Desktop (recommended)

This folder can be published as-is. From the folder:

```bash
git init -b main
git add .
git commit -m "iniCat 1.0.5 — FFmpeg GPLv3 corresponding source (72 external pins)"
git remote add origin https://github.com/<YOUR-ACCOUNT>/<REPO>.git
git push -u origin main
```

Create the repository on GitHub as an **empty public repository** (no auto-generated
README/license), then push. If the folder already contains a `.git` from preparation,
skip `git init/add/commit` and only add the remote and push.

GitHub Desktop: *Add existing repository* → select this folder → *Publish repository*
(uncheck "Keep this code private").

## Option B — GitHub web upload

1. Create a new **public** repository.
2. Open **Add file → Upload files**.
3. Drag the contents of this folder, keeping the `external/` directory structure.
4. Because the bundle has 100+ files, upload may need several passes (GitHub's web
   uploader has a per-batch file limit). Keep all parts together in `external/`.
5. Commit the upload; make sure the default branch contains `README.md` and `external/`.

All files are under 25 MB, so the web uploader accepts them individually.

## After upload — check the public copy

On a fresh clone (or a local copy of the uploaded tree):

```bash
git clone https://github.com/<YOUR-ACCOUNT>/<REPO>.git
cd <REPO>
node reassemble-large-archives.cjs --in-place   # optional; verify does this in temp too
node verify-external-sources.cjs .
```

Expected: **15/15 PASS**, `archives=72`, `bytes=609592657`. The repository should also
show `README.md` on its front page and expose the `external/` archives directly.

## What to send back for iniCat app integration

Send the final public repository URL (e.g. `https://github.com/<account>/<repo>`). The
following will then be updated in iniCat and a new build produced:

- `docs/FFMPEG_COMPLIANCE.md` — replace the "external/ not yet published" gap with the
  public mirror URL and verification summary;
- `THIRD-PARTY-NOTICES.md` and `LICENSE` / `LICENSE.ru.md` / `README-CORRESPONDING-SOURCE.md`
  — publish the same source URL alongside the written offer (JoinAuro@gmail.com, ≥3 years);
- `FFMPEG-SOURCE-MANIFEST.json` and `resources/legal/*` — add the published mirror URL and
  external-fetch verification reference;
- `docs/DOWNLOAD_PAGE_COPY.md` — add the source link to the download page text;
- regenerate `src/shared/legalContent.generated.ts`, `SBOM.json`, legal pages and rebuild
  the installer/portable (version bump recommended so the shipped notice points to the URL).

## Notes

- Recommended repository name: `inicat-1.0.5-ffmpeg-gplv3-source` (or similar clear name).
- Keep the repository public for at least the 3-year written-offer period; do not delete it
  after release — download distributions must keep Corresponding Source available on the
  same channel.
- Do not add a license that restricts the upstream GPL sources; upstream licenses govern
  each archive (see README).
- This folder does not contain iniCat application binaries or application source.
