// Back up Git history, without copying account credentials or working files.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, rmSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'

const projects = ['librebarber', '.github']
const home = join(homedir(), 'LibreSuiteX-backups')
mkdirSync(home, { recursive: true, mode: 0o700 })
const dest = mkdtempSync(join(home, new Date().toISOString().slice(0, 10) + '-'))
const git = (...args) => execFileSync('git', args, { stdio: 'inherit' })

for (const project of projects) {
  const name = project === '.github' ? 'community' : project
  const work = mkdtempSync(join(tmpdir(), 'libresuitex-'))
  const bare = join(work, name)
  const bundle = join(dest, name + '.bundle')
  try {
    git('clone', '--bare', 'https://github.com/libresuitex/' + project + '.git', bare)
    git('-C', bare, 'fsck', '--full')
    git('-C', bare, 'bundle', 'create', bundle, '--branches', '--tags', 'HEAD')
    git('-C', bare, 'bundle', 'verify', bundle)
    console.log('Verified', bundle)
  } finally {
    rmSync(work, { recursive: true })
  }
}
