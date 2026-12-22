#!/usr/bin/env node
'use strict'
/**
 * Repack Git checkouts into canonical `git archive` tarballs.
 *
 * Why: `git checkout` on Windows without symlink privilege writes symlinks as
 * plain target files and loses executable bits. `git archive` preserves file
 * modes and symlink entries and excludes .git automatically. Submodule trees
 * are appended from their own `git archive` output at the pinned commits.
 *
 * Run after fetch-ffmpeg-corresponding-source.ps1 -KeepCheckout, before
 * verify-external-sources.cjs. SVN archives (libmp3lame, xvid) are left as
 * exported checkout tarballs (their `.svn` metadata excluded at fetch time).
 *
 * Usage: node canonicalize-git-archives.cjs [bundleDir]
 */
const fs = require('node:fs')
const fsp = fs.promises
const path = require('node:path')
const crypto = require('node:crypto')
const zlib = require('node:zlib')
const { spawnSync } = require('node:child_process')
const { once } = require('node:events')
const { finished } = require('node:stream/promises')

const bundle = path.resolve(process.argv[2] || __dirname)
const reportPath = path.join(bundle, 'external-fetch-results.json')
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''))
const writeJson = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 2) + '\n')
const report = readJson(reportPath)
const ext = path.join(bundle, 'external')
const tmpDir = path.join(bundle, '.repack-tmp')
fs.rmSync(tmpDir, { recursive: true, force: true })
fs.mkdirSync(tmpDir, { recursive: true })

function git(args, cwd) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, windowsHide: true })
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${String(r.stderr || r.stdout || '').trim().slice(0, 500)}`)
  return String(r.stdout || '')
}

async function trimmedTarLength(file) {
  const st = await fsp.stat(file)
  if (st.size === 0) return 0
  const fh = await fsp.open(file, 'r')
  try {
    const chunk = 64 * 1024
    let pos = st.size
    let lastNonZero = -1
    const tail = Buffer.alloc(chunk)
    while (pos > 0 && lastNonZero < 0) {
      const start = Math.max(0, pos - chunk)
      const len = pos - start
      const { bytesRead } = await fh.read(tail, 0, len, start)
      for (let i = bytesRead - 1; i >= 0; i--) {
        if (tail[i] !== 0) { lastNonZero = start + i; break }
      }
      pos = start
    }
    if (lastNonZero < 0) return 0
    return Math.ceil((lastNonZero + 1) / 512) * 512
  } finally {
    await fh.close()
  }
}

async function writeCombinedGzip(parts, outFile) {
  const gz = zlib.createGzip({ level: 6 })
  const out = fs.createWriteStream(outFile)
  gz.pipe(out)
  for (const part of parts) {
    const len = await trimmedTarLength(part)
    if (len <= 0) continue
    const rs = fs.createReadStream(part, { start: 0, end: len - 1 })
    for await (const chunk of rs) {
      if (!gz.write(chunk)) await once(gz, 'drain')
    }
  }
  gz.write(Buffer.alloc(10240))
  gz.end()
  await finished(out)
}

async function sha256File(f) {
  const h = crypto.createHash('sha256')
  for await (const chunk of fs.createReadStream(f)) h.update(chunk)
  return h.digest('hex')
}

function parseSubmoduleLines(text) {
  const out = []
  for (const raw of String(text || '').split(/\r?\n/)) {
    if (!raw.trim()) continue
    const m = /^([ +\-U]?)([0-9a-f]{40}) (.+?)(?: \([^()]*\))?$/.exec(raw)
    if (!m) throw new Error('cannot parse submodule status line: ' + raw)
    out.push({ status: m[1] || ' ', commit: m[2].toLowerCase(), path: m[3], raw })
  }
  return out
}

async function main() {
const errors = []
let repacked = 0
let symlinkTotal = 0
let execTotal = 0
let submoduleArchives = 0

for (const x of report.results) {
  if (x.status !== 'OK') { errors.push(`${x.name}: fetch status ${x.status}`); continue }
  if (x.pinType === 'svn-revision') {
    x.archiveMethod = x.archiveMethod || 'svn-checkout-tar'
    if (!fs.existsSync(path.join(ext, x.archive))) errors.push(`${x.archive}: missing SVN archive`)
    continue
  }
  if (x.manualArchive) {
    // Repacked separately (pulseaudio colon filename; AMF Thirdparty excluded).
    if (!fs.existsSync(path.join(ext, x.archive))) errors.push(`${x.archive}: missing manually canonicalized archive`)
    continue
  }
  const slug = String(x.archive).replace(/\.tar\.gz$/, '')
  const checkout = path.join(ext, slug)
  try {
    if (!fs.existsSync(checkout)) throw new Error('checkout missing: ' + checkout)
    const head = git(['-C', checkout, 'rev-parse', 'HEAD']).trim().toLowerCase()
    if (head !== String(x.resolvedCommit || x.pin).toLowerCase()) throw new Error(`checkout HEAD ${head} != ${x.resolvedCommit || x.pin}`)
    const dirty = git(['-C', checkout, 'status', '--porcelain', '--untracked-files=no']).trim()
    if (dirty) console.warn(`[warn] ${slug}: tracked changes present in checkout:\n${dirty.slice(0, 400)}`)
    const ls = git(['-C', checkout, 'ls-files', '-s', '-z'])
    let symlinks = 0
    let executables = 0
    let gitlinks = 0
    for (const rec of ls.split('\0')) {
      if (!rec) continue
      const m = /^(\d{6}) [0-9a-f]+ \d\t(.+)$/.exec(rec)
      if (!m) continue
      if (m[1] === '120000') symlinks++
      else if (m[1] === '160000') gitlinks++
      else if (m[1] === '100755') executables++
    }
    const topSubs = parseSubmoduleLines(git(['-C', checkout, 'submodule', 'status']))
    if (topSubs.length !== gitlinks) throw new Error(`gitlinks ${gitlinks} != top-level submodule status entries ${topSubs.length}`)
    const subs = parseSubmoduleLines(git(['-C', checkout, 'submodule', 'status', '--recursive']))
    for (const s of subs) {
      if (s.status === '-' || s.status === 'U' || s.status === '+') throw new Error(`submodule not clean at pin: ${s.raw}`)
      const subDir = path.join(checkout, s.path)
      const subHead = git(['-C', subDir, 'rev-parse', 'HEAD']).trim().toLowerCase()
      if (subHead !== s.commit) throw new Error(`submodule ${s.path} HEAD ${subHead} != ${s.commit}`)
    }
    const mainTar = path.join(tmpDir, slug + '-main.tar')
    git(['-C', checkout, 'archive', '--format=tar', '--prefix=' + slug + '/', '-o', mainTar, x.resolvedCommit || x.pin])
    const parts = [mainTar]
    const subArchiveCommits = []
    let n = 0
    for (const s of [...subs].sort((a, b) => a.path.split('/').length - b.path.split('/').length)) {
      const subTar = path.join(tmpDir, `${slug}-sub-${n++}.tar`)
      const prefix = slug + '/' + s.path.replace(/\\/g, '/') + '/'
      git(['-C', path.join(checkout, s.path), 'archive', '--format=tar', '--prefix=' + prefix, '-o', subTar, s.commit])
      parts.push(subTar)
      subArchiveCommits.push({ path: s.path, commit: s.commit })
      submoduleArchives++
    }
    const archive = path.join(ext, x.archive)
    const tmpOut = archive + '.new'
    await writeCombinedGzip(parts, tmpOut)
    fs.renameSync(tmpOut, archive)
    const st = await fsp.stat(archive)
    x.bytes = st.size
    x.sha256 = await sha256File(archive)
    x.archiveMethod = 'git-archive'
    x.archiveSymlinks = symlinks
    x.archiveExecutableFiles = executables
    x.archiveGitlinks = gitlinks
    x.archiveSubmoduleCommits = subArchiveCommits
    x.submoduleStatus = subs.length ? subs.map((s) => s.raw) : null
    x.submoduleWarning = null
    x.canonicalizedAt = new Date().toISOString()
    symlinkTotal += symlinks
    execTotal += executables
    repacked++
    console.log(`[repack] ${slug}: bytes=${st.size} symlinks=${symlinks} exec=${executables} submodules=${subs.length} sha=${x.sha256.slice(0, 12)}`)
  } catch (e) {
    errors.push(`${slug}: ${e.message}`)
    console.error(`[FAIL] ${slug}: ${e.message}`)
  }
}

if (!errors.length) {
  report.totalBytes = report.results.filter((x) => x.status === 'OK').reduce((a, x) => a + (x.bytes || 0), 0)
  report.archiveCanonicalization = {
    at: new Date().toISOString(),
    method: 'git archive for Git pins (modes + symlinks + submodule trees preserved); checkout tar for SVN pins',
    gitRepacked: repacked,
    svnLeftAsCheckoutTar: report.results.filter((x) => x.pinType === 'svn-revision').length,
    symlinkEntries: symlinkTotal,
    executableEntries: execTotal,
    submoduleTreesAppended: submoduleArchives,
  }
  writeJson(reportPath, report)
  const sums = report.results.filter((x) => x.status === 'OK').map((x) => `${x.sha256}  ${x.archive}`).sort((a, b) => a.slice(66).localeCompare(b.slice(66)))
  fs.writeFileSync(path.join(ext, 'SHA256SUMS.txt'), sums.join('\n') + '\n')
  console.log(`\n[repack] ${repacked} Git archives canonicalized; ${report.results.filter((x) => x.pinType === 'svn-revision').length} SVN archives kept; total ${report.totalBytes} bytes`)
  console.log(`[repack] symlink entries=${symlinkTotal}, executable entries=${execTotal}, submodule trees=${submoduleArchives}`)
} else {
  console.error(`\n[repack] ${errors.length} error(s):\n` + errors.join('\n'))
  process.exitCode = 2
}
fs.rmSync(tmpDir, { recursive: true, force: true })
}

main().catch((e) => {
  console.error(e)
  process.exitCode = 2
  try { fs.rmSync(tmpDir, { recursive: true, force: true }) } catch {}
})
