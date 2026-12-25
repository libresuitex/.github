# Maintaining LibreSuiteX

From the root of this repository, run `node tools/check.mjs` with Node.js 22 or newer and the GitHub CLI signed in as an owner. It reads settings without changing them. A nonzero exit means at least one item needs attention. **CHECK** means a rule isn't met. **UNKNOWN** means the API could not confirm it. Verify your access with `gh auth status` and retry.

## Protect sign-in

1. In [personal security settings](https://github.com/settings/security), register two independent sign-in methods and store the current recovery codes privately. Do not send them to anyone.
2. Review the [member list](https://github.com/orgs/libresuitex/people) and outside collaborators before enforcing 2FA. Notify anyone who needs to enroll. Check automation accounts too.
3. In [Authentication security](https://github.com/organizations/libresuitex/settings/security), require two-factor authentication and review GitHub’s impact summary before saving. Run the check again.

[GitHub’s enforcement guide](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization)

## Protect history

Use an active repository ruleset on the default branch with deletion and force pushes blocked. Keep ordinary pushes available to maintainers. No mandatory second reviewer is needed. Check `git status`, review the diff and run the relevant tests first. Outside contributors use a fork and a pull request.

Undo a mistake with a new revert commit. Never rewrite shared history to correct a typo. Preserve original authors and coauthor trailers.

## Review dependency alerts

On each new public project, enable the dependency graph and Dependabot alerts under repository security settings. Review open alerts in the Security tab. Prioritize affected runtime dependencies and document any dismissal privately. An empty alert queue and disabled alerts are different states.

## Review dependency fixes

Enable Dependabot security updates on each new project. These propose pull requests for eligible fixes. Inspect the dependency diff and test results before merging. If GitHub cannot propose a patch, check the advisory and test the smallest compatible update manually. Never treat a bot proposal as permission to publish a release.

## Keep secrets out of Git

Enable secret scanning and push protection before the first project push. Keep real credentials in private settings. Use invented examples in tests and guides. When a push is blocked, inspect the flagged change locally. Revoke and replace any exposed secret before removing it. Avoid posting the credential in a report or bypassing the block.
