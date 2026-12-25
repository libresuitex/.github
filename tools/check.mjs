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

const repos = api(`orgs/${org}/repos?type=public&per_page=100`, '--paginate', '--slurp')
  .flat().filter(repo => !repo.archived)
if (!repos.length) throw new Error('No active public projects found')
for (const repo of repos) {
  const path = `repos/${repo.full_name}`
  check(`${repo.name} protects the default branch from deletion and force pushes`, () => {
    const rules = api(`${path}/rules/branches/${encodeURIComponent(repo.default_branch)}`)
    return ['deletion', 'non_fast_forward'].every(type => rules.some(rule => rule.type === type))
  })
  check(`${repo.name} Dependabot alerts`, () => {
    // A 204 has no body. A 404 can mean disabled alerts or insufficient access.
    return api(`${path}/vulnerability-alerts`) === null
  })
  check(`${repo.name} Dependabot security updates`, () => {
    const settings = api(`${path}/automated-security-fixes`)
    return settings.enabled && !settings.paused
  })
  const protection = repo.security_and_analysis
  for (const key of ['secret_scanning', 'secret_scanning_push_protection']) {
    check(`${repo.name} ${key.replaceAll('_', ' ')}`, () => {
      const status = protection?.[key]?.status
      return status && status === 'enabled'
    })
  }
}
