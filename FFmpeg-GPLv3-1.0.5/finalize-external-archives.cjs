#!/usr/bin/env node
'use strict'
/**
 * Handles two upstream/Windows quirks after fetch-ffmpeg-corresponding-source.ps1:
 *
 * 1. pulseaudio — commit 0cc36279... contains a tracked filename with a colon
 *    ("USB Device 0x46d:0x9a4--USB Mixer"), which cannot be checked out on
 *    Windows. The clone has the commit object; create the archive directly with
 *    `git archive` and `core.protectNTFS=false` (tar entry preserves the name).
 *
 * 2. amf — FFmpeg-Builds 50-amf.sh explicitly runs `rm -rf .git Thirdparty`
 *    and installs only `amf/public/include`. Thirdparty (1.18 GB of unrelated
 *    third-party binaries/sources) is not part of the FFmpeg build; exclude it
 *    from the archive and record that decision.
 *
 * Both archives are created with `git archive` (file modes + symlinks kept).
 * The script marks them manualArchive=true; expected results are then updated
 * and external/SHA256SUMS.txt regenerated.
 */
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const { spawnSync } = require('node:child_process')

const bundle = path.resolve(process.argv[2] || __dirname)
const reportPath = path.join(bundle, 'external-fetch-results.json')
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''))
const report = readJson(reportPath)
const ext = path.join(bundle, 'external')
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')

function git(args) {
  const r = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, windowsHide: true })
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${String(r.stderr || r.stdout || '').trim().slice(0, 500)}`)
}

const errors = []
let changed = 0
for (const x of report.results) {
  const slug = String(x.archive || '').replace(/\.tar\.gz$/, '')
  const checkout = path.join(ext, slug)
  const archive = path.join(ext, x.archive || '')
  try {
    if (x.name === 'pulseaudio' && x.status !== 'OK') {
      if (!fs.existsSync(checkout)) throw new Error('pulseaudio clone not found: ' + checkout)
      git(['-C', checkout, 'cat-file', '-e', x.pin + '^{commit}'])
      git(['-c', 'core.protectNTFS=false', '-C', checkout, 'archive', '--format=tar.gz', '--prefix=' + slug + '/', '-o', archive, x.pin])
      let check = spawnSync('tar.exe', ['-tzf', archive], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 })
      if (check.status !== 0 || !/USB Device 0x46d:0x9a4--USB Mixer/.test(check.stdout || '')) throw new Error('pulseaudio archive listing verification failed')
      x.status = 'OK'
      x.resolvedCommit = x.pin
      x.bytes = fs.statSync(archive).size
      x.sha256 = sha(archive)
      x.archiveMethod = 'git-archive (core.protectNTFS=false)'
      x.manualArchive = true
      x.manualNote = 'Pinned commit contains a tracked colon filename; archive created directly from the clone (no Windows checkout).'
      x.error = null
      x.submoduleStatus = null
      x.submoduleWarning = null
      x.mirrorUsed = false
      x.fetchRepository = x.repository
      changed++
      console.log(`[manual] pulseaudio -> ${x.bytes} bytes sha=${x.sha256.slice(0, 12)}`)
    } else if (x.name === 'amf' && x.status !== 'OK') {
      if (!fs.existsSync(checkout)) throw new Error('amf checkout not found: ' + checkout)
      git(['-C', checkout, 'archive', '--format=tar.gz', '--prefix=' + slug + '/', '-o', archive, x.pin, '--', '.', ':(exclude)Thirdparty'])
      const ls = spawnSync('tar.exe', ['-tzf', archive], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 })
      if (ls.status !== 0) throw new Error('amf archive listing failed')
      if (/^amf-0\/Thirdparty\//m.test(ls.stdout || '')) throw new Error('amf archive unexpectedly contains Thirdparty')
      if (!/^amf-0\/amf\/public\/include\//m.test(ls.stdout || '')) throw new Error('amf archive missing amf/public/include')
      x.status = 'OK'
      x.resolvedCommit = x.pin
      x.bytes = fs.statSync(archive).size
      x.sha256 = sha(archive)
      x.archiveMethod = 'git-archive'
      x.manualArchive = true
      x.excludedPaths = ['Thirdparty']
      x.manualNote = 'FFmpeg-Builds 50-amf.sh removes .git and Thirdparty and installs only amf/public/include; Thirdparty (1.18 GB) is not part of the build.'
      x.error = null
      x.submoduleStatus = null
      x.submoduleWarning = null
      x.mirrorUsed = false
      x.fetchRepository = x.repository
      changed++
      console.log(`[manual] amf (Thirdparty excluded per recipe) -> ${x.bytes} bytes sha=${x.sha256.slice(0, 12)}`)
    } else if (x.status !== 'OK') {
      errors.push(`${x.name} ${x.repository} @ ${x.pin}: ${x.error || 'still failed'}`)
    }
  } catch (e) {
    errors.push(`${x.name}: ${e.message}`)
  }
}
if (!errors.length) {
  report.totalBytes = report.results.filter((x) => x.status === 'OK').reduce((a, x) => a + (x.bytes || 0), 0)
  report.ok = report.results.filter((x) => x.status === 'OK').length
  report.failed = report.results.filter((x) => x.status !== 'OK').length
  report.manualFixes = {
    at: new Date().toISOString(),
    items: report.results.filter((x) => x.manualArchive).map((x) => ({ name: x.name, archive: x.archive, note: x.manualNote, excludedPaths: x.excludedPaths || [] })),
  }
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n')
  const ok = report.results.filter((x) => x.status === 'OK')
  const sums = ok.map((x) => `${x.sha256}  ${x.archive}`).sort((a, b) => a.slice(66).localeCompare(b.slice(66)))
  fs.writeFileSync(path.join(ext, 'SHA256SUMS.txt'), (sums.join('\n') || '') + '\n')
  console.log(`[manual] manual fixes applied: ${changed}; total OK=${ok.length}, failed=${report.failed}; total ${report.totalBytes} bytes`)
} else {
  console.error('[manual] unresolved failures:\n' + errors.join('\n'))
  process.exitCode = 2
}
