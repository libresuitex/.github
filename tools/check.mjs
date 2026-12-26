// Run with Node 22+ and GitHub CLI signed in as an owner. Read-only.
import { execFileSync } from 'node:child_process'

const org = 'libresuitex'
function api(path, ...flags) {
  const result = execFileSync('gh', ['api', '--hostname', 'github.com', path, ...flags], {
    encoding: 'utf8',
    maxBuffer: 8 * 1024 * 1024,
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

const repos = []
try {
  for (let page = 1; ; page++) {
    const batch = api(`orgs/${org}/repos?type=public&per_page=100&page=${page}`)
    repos.push(...batch.filter(repo => !repo.archived))
    if (batch.length < 100) break
  }
} catch {
  console.error('UNKNOWN  Cannot list repositories. Check gh auth status and try again.')
  process.exit(1)
}
if (!repos.length) throw new Error('No active public projects found')
for (const repo of repos) {
  const path = `repos/${repo.full_name}`
  check(`${repo.name} project topics`, () =>
    ["libresuitex", "open-source", "small-business"].every(topic => repo.topics.includes(topic)))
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
  check(`${repo.name} private vulnerability reporting`, () =>
    api(`${path}/private-vulnerability-reporting`).enabled)
  const protection = repo.security_and_analysis
  for (const key of ['secret_scanning', 'secret_scanning_push_protection']) {
    check(`${repo.name} ${key.replaceAll('_', ' ')}`, () => {
      const status = protection?.[key]?.status
      return status && status === 'enabled'
    })
  }
}

check('LibreBarber appears in the public pins', () => {
  const query = `query {
    organization(login: "libresuitex") {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes { ... on Repository { nameWithOwner } }
      }
    }
  }`
  const result = api('graphql', '-f', 'query=' + query)
  return result.data.organization.pinnedItems.nodes.some(
    item => item.nameWithOwner === org + '/librebarber')
})
