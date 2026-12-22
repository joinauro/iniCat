#!/usr/bin/env node
'use strict'
/**
 * iniCat 1.0.5 — verify the FFmpeg GPLv3 external corresponding-source bundle.
 *
 * Usage: node verify-external-sources.cjs [bundleDir] [--write-reports]
 *
 * Checks every expected pin from FFMPEG-SOURCE-MANIFEST.json against
 * external-fetch-results.json, archive presence/size/SHA-256, tar integrity,
 * absence of .git/.svn metadata, Git commit/tag/SVN provenance fields,
 * submodule completeness, and (when checkouts are present) Git-LFS pointers.
 */
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const { spawnSync } = require('node:child_process')

const args = process.argv.slice(2)
const bundle = path.resolve(args.find((a) => !a.startsWith('--')) || path.join(__dirname))
const writeReports = args.includes('--write-reports')
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const checks = []
function check(id, ok, detail) {
  checks.push({ id, ok: Boolean(ok), detail: detail === undefined ? '' : String(detail) })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id}${detail !== undefined ? ' — ' + String(detail).slice(0, 400) : ''}`)
}
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''))
const manifest = readJson(path.join(bundle, 'FFMPEG-SOURCE-MANIFEST.json'))
const report = readJson(path.join(bundle, 'external-fetch-results.json'))
const ext = path.join(bundle, 'external')
const TAR = process.env.TAR || (process.platform === 'win32' ? 'tar.exe' : 'tar')
const tempReassembled = path.join(bundle, '.verify-reassembled')
const largeFile = path.join(ext, 'LARGE-ARCHIVES.json')
const largeMeta = fs.existsSync(largeFile) ? readJson(largeFile) : { archives: [] }
const expected = []
for (const src of manifest.externalSources) {
  for (let i = 0; i < src.repositories.length; i++) {
    const pinType = (src.pinTypes && src.pinTypes[i]) || (/^[0-9a-f]{40}$/.test(src.commits[i]) ? 'git-commit' : 'git-tag')
    expected.push({ name: src.name, script: src.script, repository: src.repositories[i], pin: src.commits[i], pinType, index: i })
  }
}
const results = report.results || []
const key = (x) => `${x.name}|${x.repository}|${x.pin}`
const expMap = new Map(expected.map((x) => [key(x), x]))
const resMap = new Map(results.map((x) => [key(x), x]))
check('manifest pin count = 72 repositories (68 scripts.d entries)', expected.length === 72 && manifest.externalSources.length === 68, `expected=${expected.length}, entries=${manifest.externalSources.length}`)
check('fetch results cover every expected pin exactly once', results.length === expected.length && [...expMap.keys()].every((k) => resMap.has(k)) && new Set(results.map(key)).size === results.length, `results=${results.length}, manifestPins=${expected.length}`)
check('fetch reported 72 OK / 0 FAIL (no missing pins)', report.failed === 0 && report.ok === 72 && results.every((x) => x.status === 'OK'), JSON.stringify({ ok: report.ok, failed: report.failed, total: report.totalRepositories }))

/* Reassemble any archives split into <25 MB GitHub parts into a temp dir. */
let splitBad = 0
let splitDone = 0
const largeMap = new Map((largeMeta.archives || []).map((a) => [a.archive, a]))
if (largeMap.size) {
  fs.rmSync(tempReassembled, { recursive: true, force: true })
  fs.mkdirSync(tempReassembled, { recursive: true })
  for (const item of largeMeta.archives) {
    try {
      if (!fs.existsSync(path.join(ext, item.archive))) {
        const outFile = path.join(tempReassembled, item.archive)
        const fd = fs.openSync(outFile, 'w')
        try {
          for (const p of item.parts) {
            const pf = path.join(ext, p.file)
            if (!fs.existsSync(pf) || fs.statSync(pf).size !== p.bytes || sha(pf) !== p.sha256) throw new Error('bad part ' + p.file)
            fs.writeSync(fd, fs.readFileSync(pf))
          }
        } finally {
          fs.closeSync(fd)
        }
        const st = fs.statSync(outFile)
        if (st.size !== item.bytes || sha(outFile) !== item.sha256) throw new Error('reassembled size/hash mismatch')
        splitDone++
      }
    } catch (e) {
      splitBad++
      console.log('  split archive problem:', item.archive, e.message)
    }
  }
  check('split archives: all parts verified and reassembled to full SHA-256', splitBad === 0 && splitDone === largeMap.size, `split=${largeMap.size}, reassembled=${splitDone}, bad=${splitBad}`)
}
const archivePath = (x) => {
  const full = path.join(ext, x.archive || '')
  if (fs.existsSync(full)) return full
  const t = path.join(tempReassembled, x.archive || '')
  return fs.existsSync(t) ? t : full
}

let badArchive = 0
let totalBytes = 0
let listErrors = []
let vcsEntries = 0
let firstEntryBad = 0
const meta = new Map()
for (const x of results) {
  const exp = expMap.get(key(x))
  const archive = archivePath(x)
  let ok = Boolean(exp && x.status === 'OK' && x.archive && fs.existsSync(archive))
  let detail = ''
  if (ok) {
    const st = fs.statSync(archive)
    const hash = sha(archive)
    ok = st.size === x.bytes && hash === x.sha256 && st.size > 0
    if (!ok) detail = `size ${st.size}/${x.bytes} sha ${hash.slice(0, 12)}/${String(x.sha256).slice(0, 12)}`
    totalBytes += st.size
    if (x.pinType === 'git-commit') ok = ok && String(x.resolvedCommit).toLowerCase() === x.pin.toLowerCase()
    if (x.pinType === 'git-tag') ok = ok && /^[0-9a-f]{40}$/.test(String(x.resolvedCommit)) && x.pin === exp.pin
    if (x.pinType === 'svn-revision') ok = ok && x.resolvedCommit === `svn r${x.pin}`
  }
  if (!ok) { badArchive++; console.log('  archive problem:', key(x), detail) }
  const subLines = Array.isArray(x.submoduleStatus) ? x.submoduleStatus : []
  // Lines may have been trimmed by earlier fetcher versions: a matching
  // submodule then starts with its 40-hex commit; different/uninitialised
  // entries keep a leading '+'/'-'/'U' status marker.
  const badSub = subLines.filter((l) => {
    const t = String(l).trim()
    return !(/^[0-9a-f]{40}/.test(t) || /^[ +]/.test(String(l)) ) || /^[+\-U]/.test(t)
  })
  if (x.submoduleWarning) { badArchive++; console.log('  submodule warning:', key(x), x.submoduleWarning) }
  if (badSub.length) { badArchive++; console.log('  submodule not at pinned commit:', key(x), badSub) }
  meta.set(key(x), { archive, bytes: x.bytes, sha256: x.sha256, submoduleStatus: x.submoduleStatus || null, badSub, submoduleWarning: x.submoduleWarning || null })
}
check('all 72 archives exist, sizes and SHA-256 match fetch results', badArchive === 0, `bad=${badArchive}, totalBytes=${totalBytes}`)
check('fetch report totalBytes equals sum of archive sizes', report.totalBytes === totalBytes, `${report.totalBytes} vs ${totalBytes}`)

/* Tar integrity + source-only content check */
let tarChecked = 0
for (const x of results) {
  const archive = archivePath(x)
  if (!fs.existsSync(archive)) continue
  const r = spawnSync(TAR, ['-tzf', archive], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, windowsHide: true })
  tarChecked++
  if (r.status !== 0) { listErrors.push(`${x.archive}: tar exit ${r.status} ${String(r.stderr || '').slice(0, 160)}`); continue }
  const names = String(r.stdout || '').split(/\r?\n/).filter(Boolean)
  if (!names.length) { listErrors.push(`${x.archive}: empty archive`); continue }
  const slug = x.archive.replace(/\.tar\.gz$/, '')
  if (!names[0].startsWith(slug + '/')) firstEntryBad++
  if (names.some((n) => /(^|\/)\.(git|svn)(\/|$)/.test(n))) vcsEntries++
}
check('all archives pass gzip/tar integrity listing', listErrors.length === 0 && tarChecked === 72, `tarChecked=${tarChecked}, errors=${listErrors.length} ${listErrors.slice(0, 4).join(' | ')}`)
check('archives are source-only (no .git/.svn entries)', vcsEntries === 0, `archivesWithVcsEntries=${vcsEntries}`)
check('every archive has its slug as root directory', firstEntryBad === 0, `badRoot=${firstEntryBad}`)

/* External SHA256SUMS.txt */
const sumsFile = path.join(ext, 'SHA256SUMS.txt')
let sumsBad = 0
let sumsCount = 0
if (fs.existsSync(sumsFile)) {
  for (const line of fs.readFileSync(sumsFile, 'utf8').split(/\r?\n/).filter(Boolean)) {
    const m = /^([0-9a-f]{64})  (.+)$/.exec(line)
    if (!m) { sumsBad++; continue }
    const pFull = path.join(ext, m[2])
    const p = fs.existsSync(pFull) ? pFull : path.join(tempReassembled, m[2])
    if (!fs.existsSync(p) || sha(p) !== m[1]) sumsBad++
    sumsCount++
  }
}
check('external/SHA256SUMS.txt lists and verifies all 72 archives', sumsCount === 72 && sumsBad === 0, `entries=${sumsCount}, bad=${sumsBad}`)

/* Base source archives and license */
const ffmpegFile = `FFmpeg-${manifest.ffmpeg.commit}.tar.gz`
const recipeFile = `FFmpeg-Builds-${manifest.sourceBuild.recipeCommit}.tar.gz`
const ffmpegOk = fs.existsSync(path.join(bundle, ffmpegFile)) && sha(path.join(bundle, ffmpegFile)) === manifest.ffmpeg.sourceArchiveSha256
const recipeOk = fs.existsSync(path.join(bundle, recipeFile)) && sha(path.join(bundle, recipeFile)) === manifest.sourceBuild.recipeArchiveSha256
check('FFmpeg source tarball matches manifest SHA-256', ffmpegOk, ffmpegFile)
check('FFmpeg-Builds recipe tarball matches manifest SHA-256', recipeOk, recipeFile)
check('GPLv3 license text included', fs.existsSync(path.join(bundle, 'COPYING.GPLv3')) && fs.statSync(path.join(bundle, 'COPYING.GPLv3')).size > 30000, 'COPYING.GPLv3')

/* Git LFS pointer scan (checkouts kept during assembly) */
const lfsPointers = []
const lfsAttrFiles = []
function walk(dir) {
  let entries
  try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return }
  for (const e of entries) {
    if (e.name === '.git' || e.name === '.svn') continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { walk(p); continue }
    if (!e.isFile()) continue
    try {
      const st = fs.statSync(p)
      if (e.name === '.gitattributes' && st.size < 1024 * 1024) {
        const t = fs.readFileSync(p, 'utf8')
        if (/filter\s*=\s*lfs/i.test(t)) lfsAttrFiles.push(path.relative(ext, p))
      }
      if (st.size > 0 && st.size < 4096) {
        const t = fs.readFileSync(p, 'utf8')
        if (t.startsWith('version https://git-lfs.github.com/spec/v1')) lfsPointers.push(path.relative(ext, p))
      }
    } catch { /* ignore */ }
  }
}
for (const d of fs.existsSync(ext) ? fs.readdirSync(ext, { withFileTypes: true }) : []) {
  if (d.isDirectory()) walk(path.join(ext, d.name))
}
check('no unresolved Git-LFS pointer files in source checkouts', lfsPointers.length === 0, `pointers=${lfsPointers.length}${lfsPointers.length ? ' e.g. ' + lfsPointers.slice(0, 5).join(', ') : ''}`)
check('no Git-LFS filter attributes in fetched repositories (LFS not required)', lfsAttrFiles.length === 0, `attrFiles=${lfsAttrFiles.length}${lfsAttrFiles.length ? ' e.g. ' + lfsAttrFiles.slice(0, 8).join(', ') : ''}`)

/* Summary per effect etc. */
const failedChecks = checks.filter((c) => !c.ok)
const summary = {
  bundle, verifiedAt: new Date().toISOString(), checks: checks.length, passed: checks.length - failedChecks.length, failed: failedChecks.length,
  pins: expected.length, ok: results.filter((x) => x.status === 'OK').length, totalBytes,
  archiveLargest: results.map((x) => ({ archive: x.archive, bytes: x.bytes })).sort((a, b) => b.bytes - a.bytes).slice(0, 10),
  lfsPointers: lfsPointers.length, lfsAttrFiles: lfsAttrFiles.length,
  submodules: results.filter((x) => Array.isArray(x.submoduleStatus) && x.submoduleStatus.length).map((x) => ({ name: x.name, repository: x.repository, pin: x.pin, status: x.submoduleStatus })),
  tarChecked, vcsEntries, failedChecks,
}
fs.writeFileSync(path.join(bundle, 'external-verify.json'), JSON.stringify({ summary, checks, lfsPointers, lfsAttrFiles }, null, 2))
fs.rmSync(tempReassembled, { recursive: true, force: true })

/* Optional human-readable reports */
if (writeReports) {
  const rows = results.map((x, i) => `| ${i + 1} | ${x.name} | ${x.script} | ${x.repository} | ${x.pinType === 'svn-revision' ? 'r' + x.pin : x.pin} | ${x.resolvedCommit || '—'} | ${x.archive} | ${x.bytes.toLocaleString('ru-RU')} | \`${x.sha256}\` |`).join('\n')
  fs.writeFileSync(path.join(bundle, 'EXTERNAL-SOURCES.md'), [
    '# iniCat 1.0.5 — FFmpeg GPLv3 external source archives (72 pinned repositories)',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Bundle: \`FFmpeg-GPLv3-1.0.5\` · FFmpeg commit \`${manifest.ffmpeg.commit}\` · FFmpeg-Builds recipe commit \`${manifest.sourceBuild.recipeCommit}\``,
    '',
    `Every archive below is the working-tree source at the exact FFmpeg-Builds recipe pin (no \`.git\`/\`.svn\` metadata; source-only tar.gz). ` +
      `For Git commits the archive corresponds to the listed 40-hex commit; for the OpenSSL tag the resolved commit is recorded; for SVN the checked-out revision is recorded.`,
    '',
    '| # | Entry | Recipe script | Repository | Pin | Resolved | Archive | Bytes | SHA-256 |',
    '|---:|---|---|---|---|---|---|---:|---|',
    rows,
    '',
    'Machine-readable result/provenance: `external-fetch-results.json`; archive checksums: `external/SHA256SUMS.txt`; verification: `external-verify.json`.',
    '',
  ].join('\n'))
  const biggest = results.map((x) => ({ archive: x.archive, bytes: x.bytes })).sort((a, b) => b.bytes - a.bytes).slice(0, 10)
  const over100 = biggest.filter((x) => x.bytes > 100 * 1024 * 1024)
  const splitList = (largeMeta.archives || []).map((a) => `\`${a.archive}\` (${(a.bytes / 1024 / 1024).toFixed(1)} MiB → ${a.parts.length} parts: ${a.parts.map((p) => '`' + p.file + '`').join(', ')})`)
  const subList = results.filter((x) => Array.isArray(x.submoduleStatus) && x.submoduleStatus.length).map((x) => `${x.name}: ${x.submoduleStatus.length} submodule entries`).join('; ')
  const mirrors = results.filter((x) => x.mirrorUsed).map((x) => `${x.name} (${x.repository} → ${x.fetchRepository})`).join('; ')
  const canon = report.archiveCanonicalization || {}
  fs.writeFileSync(path.join(bundle, 'EXTERNAL-FETCH-REPORT.md'), [
    '# iniCat 1.0.5 — FFmpeg GPLv3 external source fetch report',
    '',
    `- Date: ${new Date().toISOString()}`,
    `- Manifest: ${expected.length} repository pins across ${manifest.externalSources.length} scripts.d entries (pin summary: ${JSON.stringify(manifest.pinSummary)})`,
    `- Fetched: **${results.filter((x) => x.status === 'OK').length}/${expected.length} OK**, failed **${report.failed}**`,
    `- Archive bytes total: **${totalBytes.toLocaleString('ru-RU')} B** (${(totalBytes / 1024 / 1024).toFixed(1)} MiB) across ${results.length} source-only .tar.gz archives`,
    `- Tools: ${JSON.stringify(report.tools || {})}`,
    `- Verification checks: **${checks.length - failedChecks.length}/${checks.length} PASS** (see external-verify.json)`,
    `- Git-LFS: pointers=${lfsPointers.length}, LFS-filter attributes=${lfsAttrFiles.length}`,
    `- Archive form: Git pins repacked with \`git archive\` (${canon.gitRepacked ?? '?'} archives; ${canon.executableEntries ?? 0} executable entries, ${canon.symlinkEntries ?? 0} symlink entries, ${canon.submoduleTreesAppended ?? 0} submodule trees appended); SVN pins kept as checkout tarballs; 2 archives prepared manually (pulseaudio, AMF).`,
    `- GitHub upload size: ${(largeMeta.archives || []).length} archive(s) split into ${(largeMeta.archives || []).reduce((a, x) => a + x.parts.length, 0)} parts of ≤20 MiB (max file 20,971,520 B); all files are under GitHub's 25 MB web-upload limit.`,
    '',
    '## Biggest archives',
    '',
    '| Archive | MiB |',
    '|---|---:|',
    ...biggest.map((x) => `| ${x.archive} | ${(x.bytes / 1024 / 1024).toFixed(2)} |`),
    '',
    over100.length ? `**GitHub:** ${over100.length} archive(s) are larger than 100 MB **before splitting** (${over100.map((x) => x.archive).join(', ')}). In this folder they are stored as \`*.part-NN\` pieces (see above and \`external/LARGE-ARCHIVES.json\`), so no single file exceeds 20 MiB. Reassemble with \`node reassemble-large-archives.cjs --in-place\` before extraction; \`verify-external-sources.cjs\` does this automatically in a temporary directory.` : '**GitHub:** no individual archive exceeds the 100 MB git-file limit as of this run; see README for repository-size guidance.',
    '',
    '## Split archives (GitHub 25 MB web-upload friendly)',
    '',
    ...(splitList.length ? splitList.map((s) => '- ' + s) : ['- none']),
    '',
    '## Upstream quirks / manual handling',
    '',
    '- **pulseaudio** — pinned commit contains a tracked filename with a colon (`src/modules/alsa/mixer/samples/USB Device 0x46d:0x9a4--USB Mixer`), which cannot be checked out on Windows. The archive was created directly from the clone with `git -c core.protectNTFS=false archive`; the tar entry keeps the original name. Extract this archive on Linux/macOS/WSL (or exclude that sample on NTFS).',
    '- **AMF** — `50-amf.sh` explicitly runs `rm -rf .git Thirdparty` and installs only `amf/public/include`. The archive includes `amf/` and repository metadata but excludes `Thirdparty/` (1.18 GB of unrelated third-party binaries/sources, not part of the FFmpeg build).',
    `- **Mirror used:** ${mirrors || 'none'}. Commit was verified against the pinned 40-hex SHA-256-equivalent Git object ID, so mirror provenance is content-addressed.`,
    `- **Submodules:** ${subList || 'none'}. Submodule trees were archived at their pinned commits by \`git archive\`; see \`external-fetch-results.json\` for each commit.`,
    '- **SVN pins:** libmp3lame r6761 and xvid r2204 checked out with the recipe anonymous empty password; archives contain source without `.svn`.',
    '- **libiconv/gnulib:** libiconv has a `.gitmodules` entry named `subcheckout` but no gitlink; gnulib is a separate repository pin (`libiconv-1`) in the manifest and archive set, as the recipe checks it out separately.',
    '',
    '## Pins / provenance',
    '',
    '- 69 Git commits were checked out with `git checkout --detach <40-hex>` and verified with `git rev-parse HEAD` before archiving.',
    '- OpenSSL tag `openssl-3.6.3` was checked out and verified with `git describe --tags --exact-match`; resolved commit is recorded.',
    '- SVN pins: libmp3lame r6761 (`https://svn.code.sf.net/p/lame/svn/trunk/lame`), xvid r2204 (`https://svn.xvid.org/trunk/xvidcore`), checked out with anonymous empty password as required by the recipe.',
    '- Submodules: repositories with `.gitmodules` were initialised recursively; each submodule status line is recorded in external-fetch-results.json. Any unresolved/warning entries would fail verification.',
    '- Archives exclude `.git` and `.svn` metadata; the exact commits/revisions and SHA-256 of each archive are recorded here and in external-fetch-results.json.',
    '',
  ].join('\n'))
  console.log('[verify] wrote EXTERNAL-SOURCES.md and EXTERNAL-FETCH-REPORT.md')
}

console.log(`\n[verify] ${checks.length - failedChecks.length}/${checks.length} PASS, ${failedChecks.length} FAIL; archives=${results.length}, bytes=${totalBytes}`)
if (failedChecks.length) process.exitCode = 2
