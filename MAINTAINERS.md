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

## Recovery and continuity

- Keep a second sign-in method and store [recovery codes](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods) away from your primary device. Confirm access to the recovery email. Never store account recovery material in Git.
- If locked out, use a backup method or a recovery code, then review active sessions, keys and devices. Replace used or exposed recovery codes. For a lost device, use [GitHub account recovery](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/recovering-your-account-if-you-lose-your-2fa-credentials).
- A sole owner can work independently. Only appoint another owner after choosing someone trusted and confirming their account is protected. Invite regular contributors with project permissions instead of owner access.
- Before a transfer or major change, run `node tools/backup.mjs` with Git and Node installed. It saves verified branch and tag bundles for LibreBarber and this repository in `LibreSuiteX-backups` under your home directory. Keep a private copy on another device. Add new projects to the script as they launch.
- Test a restore in an empty folder with `git clone librebarber.bundle review` from the dated backup directory. Run `git -C review fsck --full` and compare the latest commit with GitHub. Use `community.bundle` for this repository. Recover missing work on a new branch, never with a force push.

Bundles preserve Git history. Issues, pull requests, organization access, application databases and hosted files need separate recovery plans.

## Feature a project

In the [organization overview](https://github.com/libresuitex), choose the public view, then **Pin repositories** or **Customize pins**. Select LibreBarber and save. Keep the featured project in the profile README linked directly to the source and demo. Check the public view after any rename.

## Help people find the software

Under **About → Topics**, include `libresuitex`, `open-source` and `small-business` on our public business projects. Add terms people use for the task, such as `appointment-scheduling` or `barbershop`, and the technologies actually in use. Keep the description and topic list current as the project changes.

## Receive security reports

Enable private vulnerability reporting on each public repository. Verify that the private reporting link in its security policy opens the correct repository. Review new reports privately, confirm the impact, test the fix with fictional data and agree on public disclosure with the reporter. Use the [organization policy](SECURITY.md) as the fallback.
