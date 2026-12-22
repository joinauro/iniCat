#requires -Version 5.1
<#
.SYNOPSIS
  Fetch the exact external FFmpeg build-dependency sources pinned by the
  FFmpeg-Builds recipe used for iniCat 1.0.5 (GPLv3 Corresponding Source).

.DESCRIPTION
  Reads FFMPEG-SOURCE-MANIFEST.json next to this script and, for every pinned
  repository, checks out the exact pin from the FFmpeg-Builds recipe and writes
  a source-only .tar.gz archive (without .git/.svn metadata) into
  <OutDir>\external.

  Pin types (see pinTypes/pinNote in the manifest):
    - git-commit: 40-hex commit -> git clone + checkout --detach <commit>
    - git-tag:    e.g. openssl-3.6.3 -> git checkout <tag> (records resolved HEAD)
    - svn-revision: e.g. libmp3lame r6761, xvid r2204 -> svn checkout -r <rev>
                    with the recipe's anonymous empty password (passed through
                    .NET ProcessStartInfo because PowerShell drops empty args).

  Requires Git for Windows + tar.exe + Subversion's svn.exe on PATH.
  -KeepCheckout keeps the checked-out trees so a later -SkipExisting run can
  resume without re-downloading. -Only name1,name2 filters entries for retries.

  This is a release-ops helper, not a legal opinion. Publish <OutDir>\external
  and external-fetch-results.json together with FFmpeg/recipe source archives.
#>
param(
  [string]$OutDir = (Join-Path (Split-Path -Parent $PSScriptRoot) 'iniCat-1.0.5-ffmpeg-corresponding-source'),
  [switch]$SkipExisting,
  [switch]$KeepCheckout,
  [string[]]$Only = @()
)
$ErrorActionPreference = 'Stop'
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'Never'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$manifestPath = Join-Path $scriptDir 'FFMPEG-SOURCE-MANIFEST.json'
if (-not (Test-Path -LiteralPath $manifestPath)) { throw 'FFMPEG-SOURCE-MANIFEST.json not found next to this script.' }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'git not found on PATH. Use the portable Git tools or install Git for Windows.' }
if (-not (Get-Command tar -ErrorAction SilentlyContinue)) { throw 'tar.exe not found on PATH.' }
if (-not (Get-Command svn -ErrorAction SilentlyContinue)) { throw 'svn.exe not found on PATH. Use Apache Subversion command-line tools or install Subversion.' }
$manifest = Get-Content -Raw -Encoding UTF8 -LiteralPath $manifestPath | ConvertFrom-Json
$stamp = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
New-Item -ItemType Directory -Force -Path $OutDir, (Join-Path $OutDir 'external') | Out-Null
$externalRoot = Join-Path $OutDir 'external'

$onlySet = @()
foreach ($item in $Only) {
  foreach ($part in ([string]$item -split ',')) {
    $p = $part.Trim().ToLowerInvariant()
    if ($p) { $onlySet += $p }
  }
}
$onlySet = @($onlySet | Select-Object -Unique)

# Trusted mirrors for upstream hosts that stall on full clones. The commit /
# tag / SVN revision is still verified exactly; results record the mirror used.
$mirrors = @{
  'https://git.savannah.gnu.org/git/gnulib.git' = 'https://github.com/coreutils/gnulib.git'
}

$results = New-Object System.Collections.Generic.List[object]
$failures = 0
$skipped = 0

function Write-Utf8NoBom {
  param([string]$Path, [string]$Text)
  [System.IO.File]::WriteAllText($Path, $Text, (New-Object System.Text.UTF8Encoding($false)))
}

function Invoke-Git {
  param([string[]]$Arguments, [string]$Label)
  $out = & git @Arguments 2>&1
  if ($LASTEXITCODE -ne 0) { throw ("git {0} failed for {1}: {2}" -f ($Arguments -join ' '), $Label, (($out | Out-String).Trim())) }
  return ($out | Out-String).Trim()
}

function Invoke-SvnCheckout {
  param([string]$Repository, [string]$Revision, [string]$CheckoutPath)
  # The Xvid repository requires Basic auth anonymous + empty password; the
  # FFmpeg-Builds recipe passes --username anonymous --password ''. PowerShell
  # 5.1 drops empty native arguments, so invoke through ProcessStartInfo.
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = 'svn.exe'
  $psi.Arguments = ('checkout --non-interactive --quiet --username anonymous --password "" "{0}@{1}" "{2}"' -f $Repository, $Revision, $CheckoutPath)
  $psi.RedirectStandardOutput = $true
  $psi.RedirectStandardError = $true
  $psi.UseShellExecute = $false
  $psi.CreateNoWindow = $true
  $proc = [System.Diagnostics.Process]::Start($psi)
  $stdout = $proc.StandardOutput.ReadToEnd()
  $stderr = $proc.StandardError.ReadToEnd()
  $proc.WaitForExit()
  if ($proc.ExitCode -ne 0) {
    throw ("svn checkout -r {0} failed for {1}: {2} {3}" -f $Revision, $Repository, $stdout.Trim(), $stderr.Trim())
  }
  return $stdout.Trim()
}

$prevByKey = @{}
$prevPath = Join-Path $OutDir 'external-fetch-results.json'
if (Test-Path -LiteralPath $prevPath) {
  try {
    $prev = Get-Content -Raw -Encoding UTF8 -LiteralPath $prevPath | ConvertFrom-Json
    foreach ($r in $prev.results) { $prevByKey[("{0}|{1}|{2}" -f $r.name, $r.repository, $r.pin)] = $r }
  } catch { $prevByKey = @{} }
}

$gitVersion = (& git --version 2>&1 | Out-String).Trim()
$svnVersion = (& svn --version --quiet 2>&1 | Out-String).Trim()
$tarVersion = (& tar --version 2>&1 | Select-Object -First 1 | Out-String).Trim()

foreach ($src in $manifest.externalSources) {
  for ($i = 0; $i -lt $src.repositories.Count; $i++) {
    $repo = [string]$src.repositories[$i]
    $pin = [string]$src.commits[$i]
    $pinType = 'git-commit'
    if ($src.PSObject.Properties.Name -contains 'pinTypes' -and $src.pinTypes -and $src.pinTypes[$i]) { $pinType = [string]$src.pinTypes[$i] }
    elseif ($pin -notmatch '^[0-9a-f]{40}$') { $pinType = 'git-tag' }
    $slug = ("{0}-{1}" -f $src.name, $i) -replace '[^A-Za-z0-9._-]', '_'
    if ($onlySet.Count -gt 0 -and -not ($onlySet -contains $src.name.ToLowerInvariant() -or $onlySet -contains $slug.ToLowerInvariant())) { continue }
    $checkout = Join-Path $externalRoot $slug
    $archive = Join-Path $externalRoot ($slug + '.tar.gz')
    $started = Get-Date
    $resolved = $null
    $submoduleStatus = $null
    $submoduleWarning = $null
    $wasSkipped = $false
    $key = ("{0}|{1}|{2}" -f $src.name, $repo, $pin)
    $prior = $prevByKey[$key]
    $fetchRepo = $repo
    if ($mirrors.ContainsKey($repo)) { $fetchRepo = $mirrors[$repo] }
    $mirrorUsed = ($fetchRepo -ne $repo)
    try {
      $hasArchive = Test-Path -LiteralPath $archive
      $priorOk = ($prior -and $prior.status -eq 'OK')
      $checkoutExists = Test-Path -LiteralPath $checkout
      if ($SkipExisting -and $hasArchive -and $priorOk) {
        $wasSkipped = $true
        $resolved = $prior.resolvedCommit
        $submoduleStatus = $prior.submoduleStatus
        $submoduleWarning = $prior.submoduleWarning
        Write-Host ("[{0}] [skip] {1} {2}" -f (Get-Date).ToString('HH:mm:ss'), $slug, $pin)
      } elseif ($SkipExisting -and $hasArchive -and $checkoutExists) {
        # Resume without a prior report row: verify the kept checkout's HEAD.
        $wasSkipped = $true
        if ($pinType -eq 'svn-revision') {
          $resolved = 'svn r' + $pin
        } else {
          $head = (Invoke-Git -Arguments @('-C', $checkout, 'rev-parse', 'HEAD') -Label 'rev-parse existing').Trim().ToLowerInvariant()
          if ($pinType -eq 'git-commit') {
            if ($head -ne $pin.ToLowerInvariant()) { throw ("existing checkout HEAD mismatch: got {0}, expected {1}" -f $head, $pin) }
          } else {
            $tagAtHead = (Invoke-Git -Arguments @('-C', $checkout, 'describe', '--tags', '--exact-match') -Label 'tag verify existing').Trim()
            if ($tagAtHead -ne $pin) { throw ("existing checkout tag mismatch: '{0}' vs '{1}'" -f $tagAtHead, $pin) }
          }
          $resolved = $head
          if (Test-Path -LiteralPath (Join-Path $checkout '.gitmodules')) {
            $subText = Invoke-Git -Arguments @('-C', $checkout, 'submodule', 'status', '--recursive') -Label 'submodule status existing'
            $submoduleStatus = @($subText -split "`r?`n" | Where-Object { $_.Trim() } | ForEach-Object { $_.TrimEnd() })
          }
        }
        Write-Host ("[{0}] [skip-existing] {1} {2} (verified checkout HEAD)" -f (Get-Date).ToString('HH:mm:ss'), $slug, $pin)
      } elseif ($SkipExisting -and $hasArchive -and -not $checkoutExists -and $pinType -eq 'git-commit') {
        # Existing archive for an exact commit pin; resolved provenance is the pin itself.
        $wasSkipped = $true
        $resolved = $pin.ToLowerInvariant()
        Write-Host ("[{0}] [skip-archive] {1} {2}" -f (Get-Date).ToString('HH:mm:ss'), $slug, $pin)
      } else {
        if (Test-Path -LiteralPath $checkout) { Remove-Item -LiteralPath $checkout -Recurse -Force }
        Write-Host ("[{0}] [fetch] {1} {2} @ {3} ({4}){5}" -f (Get-Date).ToString('HH:mm:ss'), $src.name, $repo, $pin, $pinType, $(if ($mirrorUsed) { " [mirror: $fetchRepo]" } else { "" }))
        if ($pinType -eq 'svn-revision') {
          Invoke-SvnCheckout -Repository $repo -Revision $pin -CheckoutPath $checkout | Out-Null
          $resolved = 'svn r' + $pin
        } else {
          Invoke-Git -Arguments @('clone', '--quiet', '--no-checkout', $fetchRepo, $checkout) -Label $fetchRepo | Out-Null
          if ($pinType -eq 'git-commit') {
            Invoke-Git -Arguments @('-C', $checkout, 'checkout', '--quiet', '--detach', $pin) -Label $pin | Out-Null
            $head = (Invoke-Git -Arguments @('-C', $checkout, 'rev-parse', 'HEAD') -Label 'rev-parse').Trim().ToLowerInvariant()
            if ($head -ne $pin.ToLowerInvariant()) { throw ("HEAD mismatch: got {0}, expected {1}" -f $head, $pin) }
            $resolved = $head
          } else {
            Invoke-Git -Arguments @('-C', $checkout, 'checkout', '--quiet', '--detach', $pin) -Label $pin | Out-Null
            $resolved = (Invoke-Git -Arguments @('-C', $checkout, 'rev-parse', 'HEAD') -Label 'rev-parse').Trim().ToLowerInvariant()
            $tagAtHead = (Invoke-Git -Arguments @('-C', $checkout, 'describe', '--tags', '--exact-match') -Label 'tag verify').Trim()
            if ($tagAtHead -ne $pin) { throw ("tag verification failed: HEAD describes as '{0}', expected tag '{1}'" -f $tagAtHead, $pin) }
          }
          if (Test-Path -LiteralPath (Join-Path $checkout '.gitmodules')) {
            try {
              Invoke-Git -Arguments @('-C', $checkout, 'submodule', 'update', '--init', '--recursive', '--quiet') -Label 'submodules' | Out-Null
              $subText = Invoke-Git -Arguments @('-C', $checkout, 'submodule', 'status', '--recursive') -Label 'submodule status'
              $submoduleStatus = @($subText -split "`r?`n" | Where-Object { $_.Trim() } | ForEach-Object { $_.TrimEnd() })
            } catch {
              $submoduleWarning = $_.Exception.Message
              Write-Warning ("submodule update failed for {0}: {1}" -f $slug, $submoduleWarning)
            }
          }
        }
        # Source-only archive: no VCS metadata (smaller, GitHub-friendly, and
        # the exact commit/tag/SVN revision is recorded in the report below).
        & tar -czf $archive --exclude '.git' --exclude '.git/*' --exclude '.svn' --exclude '.svn/*' -C $externalRoot $slug
        if ($LASTEXITCODE -ne 0) { throw ("tar failed for {0}" -f $slug) }
        if (-not (Test-Path -LiteralPath $archive) -or (Get-Item -LiteralPath $archive).Length -le 0) { throw ("archive missing/empty for {0}" -f $slug) }
        if (-not $KeepCheckout) { Remove-Item -LiteralPath $checkout -Recurse -Force }
      }
      $hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $archive).Hash.ToLowerInvariant()
      $bytes = (Get-Item -LiteralPath $archive).Length
      $results.Add([pscustomobject]@{
        name = $src.name; script = $src.script; repository = $repo; pin = $pin; pinType = $pinType
        resolvedCommit = $resolved; archive = (Split-Path -Leaf $archive); bytes = $bytes; sha256 = $hash
        submoduleStatus = $submoduleStatus; submoduleWarning = $submoduleWarning
        fetchRepository = $fetchRepo; mirrorUsed = $mirrorUsed
        status = 'OK'; skipped = $wasSkipped; error = $null; ms = [int]((Get-Date) - $started).TotalMilliseconds
      }) | Out-Null
      Write-Host ("[{0}] [ok] {1} {2} ({3} bytes)" -f (Get-Date).ToString('HH:mm:ss'), $slug, $hash, $bytes)
    } catch {
      $failures++
      $results.Add([pscustomobject]@{
        name = $src.name; script = $src.script; repository = $repo; pin = $pin; pinType = $pinType
        resolvedCommit = $resolved; archive = (Split-Path -Leaf $archive); bytes = $null; sha256 = $null
        submoduleStatus = $submoduleStatus; submoduleWarning = $submoduleWarning
        fetchRepository = $fetchRepo; mirrorUsed = $mirrorUsed
        status = 'FAIL'; skipped = $false; error = $_.Exception.Message; ms = [int]((Get-Date) - $started).TotalMilliseconds
      }) | Out-Null
      Write-Warning ("[FAIL] {0} {1} @ {2}: {3}" -f $src.name, $repo, $pin, $_.Exception.Message)
    }
  }
}

$ok = @($results | Where-Object { $_.status -eq 'OK' })
$sums = @($ok | Sort-Object archive | ForEach-Object { "{0}  {1}" -f $_.sha256, $_.archive })
if ($sums.Count -gt 0) { Write-Utf8NoBom -Path (Join-Path $externalRoot 'SHA256SUMS.txt') -Text (($sums -join "`n") + "`n") }

$report = [pscustomobject]@{
  schema = 'inicat-ffmpeg-external-source-fetch/2'
  fetchedAtUtc = $stamp
  manifest = $manifestPath
  outDir = $OutDir
  ffmpegCommit = $manifest.ffmpeg.commit
  ffmpegBuildsRecipeCommit = $manifest.sourceBuild.recipeCommit
  tools = [pscustomobject]@{ git = $gitVersion; svn = $svnVersion; tar = $tarVersion }
  keepCheckout = [bool]$KeepCheckout
  only = @($onlySet)
  totalRepositories = $results.Count
  ok = $ok.Count
  failed = $failures
  skipped = @($results | Where-Object { $_.skipped }).Count
  totalBytes = ($ok | Measure-Object -Property bytes -Sum).Sum
  results = $results
}
Write-Utf8NoBom -Path (Join-Path $OutDir 'external-fetch-results.json') -Text (($report | ConvertTo-Json -Depth 8) + "`n")
Write-Host ("[{0}] [fetch] done: {1}/{2} OK, {3} failed, total {4:N1} MB. Report: {5}" -f (Get-Date).ToString('HH:mm:ss'), $ok.Count, $results.Count, $failures, (($report.totalBytes / 1MB)), (Join-Path $OutDir 'external-fetch-results.json'))
if ($failures -gt 0) { exit 1 }
