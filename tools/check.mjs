// Run with Node 22+ and GitHub CLI signed in as an owner. Read-only.
import { execFileSync } from 'node:child_process'

const org = 'libresuitex'
function api(path, ...flags) {
  const result = execFileSync('gh', ['api', '--hostname', 'github.com', path, ...flags], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  return result.trim() ? JSON.parse(result) : null
}

function check(name, test) {
  let status
  try {
    const ok = test()
    status = typeof ok !== 'boolean' ? 'UNKNOWN' : ok ? 'PASS' : 'CHECK'
  } catch {
    status = 'UNKNOWN'
  }
  if (status !== 'PASS') process.exitCode = 1
  console.log(status.padEnd(8), name)
}

check('Organization requires two-factor authentication', () =>
  api(`orgs/${org}`).two_factor_requirement_enabled)
