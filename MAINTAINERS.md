# Maintaining LibreSuiteX

From the root of this repository, run `node tools/check.mjs` with Node.js 22 or newer and the GitHub CLI signed in as an owner. It reads settings without changing them. A nonzero exit means at least one item needs attention. **CHECK** means a rule isn't met. **UNKNOWN** means the API could not confirm it. Verify your access with `gh auth status` and retry.

## Protect sign-in

1. In [personal security settings](https://github.com/settings/security), register two independent sign-in methods and store the current recovery codes privately. Do not send them to anyone.
2. Review the [member list](https://github.com/orgs/libresuitex/people) and outside collaborators before enforcing 2FA. Notify anyone who needs to enroll. Check automation accounts too.
3. In [Authentication security](https://github.com/organizations/libresuitex/settings/security), require two-factor authentication and review GitHub’s impact summary before saving. Run the check again.

[GitHub’s enforcement guide](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization)
