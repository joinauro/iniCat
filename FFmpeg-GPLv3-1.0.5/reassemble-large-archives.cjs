#!/usr/bin/env node
'use strict'
/**
 * Reassemble source archives split into <25 MB GitHub-uploadable parts.
 *
 *   node reassemble-large-archives.cjs            -> ./reassembled/<archive>
 *   node reassemble-large-archives.cjs --in-place -> ./external/<archive>
 *
 * Each output is checked against the full SHA-256/size recorded in
 * external/LARGE-ARCHIVES.json (which also lists each part's SHA-256).
 */
const fs = require('node:fs')
const fsp = fs.promises
const path = require('node:path')
const crypto = require('node:crypto')
const { once } = require('node:events')
const { finished } = require('node:stream/promises')

const bundle = path.resolve(__dirname)
const ext = path.join(bundle, 'external')
const manifestFile = path.join(ext, 'LARGE-ARCHIVES.json')
if (!fs.existsSync(manifestFile)) {
  console.error('external/LARGE-ARCHIVES.json not found — nothing to reassemble.')
  process.exit(1)
}
const meta = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
const inPlace = process.argv.includes('--in-place')
const outDir = inPlace ? ext : path.join(bundle, 'reassembled')
fs.mkdirSync(outDir, { recursive: true })
const shaFile = (f) => new Promise((resolve, reject) => {
  const h = crypto.createHash('sha256')
  fs.createReadStream(f).on('data', (c) => h.update(c)).on('error', reject).on('end', () => resolve(h.digest('hex')))
})

;(async () => {
  let bad = 0
  for (const item of meta.archives) {
    const out = path.join(outDir, item.archive)
    try {
      for (const p of item.parts) {
        const pf = path.join(ext, p.file)
        if (!fs.existsSync(pf)) throw new Error(`missing part ${p.file}`)
        const st = await fsp.stat(pf)
        if (st.size !== p.bytes) throw new Error(`part size mismatch ${p.file}: ${st.size}/${p.bytes}`)
        const h = await shaFile(pf)
        if (h !== p.sha256) throw new Error(`part SHA-256 mismatch ${p.file}`)
      }
      if (fs.existsSync(out) && path.resolve(out) !== path.join(ext, item.archive)) fs.rmSync(out, { force: true })
      const outStream = fs.createWriteStream(out)
      for (const p of item.parts) {
        for await (const chunk of fs.createReadStream(path.join(ext, p.file))) {
          if (!outStream.write(chunk)) await once(outStream, 'drain')
        }
      }
      outStream.end()
      await finished(outStream)
      const st = await fsp.stat(out)
      const h = await shaFile(out)
      if (st.size !== item.bytes || h !== item.sha256) throw new Error(`reassembled archive mismatch: size ${st.size}/${item.bytes} sha ${h}/${item.sha256}`)
      console.log(`[ok] ${out} (${item.bytes} bytes, sha256 ${item.sha256})`)
    } catch (e) {
      bad++
      console.error(`[FAIL] ${item.archive}: ${e.message}`)
    }
  }
  if (bad) { console.error(`[reassemble] ${bad} archive(s) failed`); process.exitCode = 2 }
  else console.log(`[reassemble] ${meta.archives.length} archive(s) OK -> ${outDir}`)
})()
