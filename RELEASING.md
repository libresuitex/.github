# Versions and releases

Each project has its own version history. A change on `main` is work in progress. Identify test builds by commit SHA. Keep changes under **Unreleased** until the owner approves publishing a specific commit and version.

## Choose the version

Use `MAJOR.MINOR.PATCH` and a matching Git tag such as `v1.2.3`. For stable versions, increase the first applicable number and reset lower numbers to zero.

| Change | Example |
| --- | --- |
| Breaking change to a supported API, configuration or upgrade path | 1.2.3 → 2.0.0 |
| Backward-compatible feature | 1.2.3 → 1.3.0 |
| Backward-compatible fix | 1.2.3 → 1.2.4 |

Use a suffix such as `-rc.1` for an approved test release. Mark it as a prerelease on GitHub. Document any breaking changes explicitly, including during early 0.x development.

## Before publishing

1. Review changes since the last release. Group the notes under **Added**, **Changed**, **Fixed**, **Security** and **Upgrade steps** as needed. Credit contributors and link relevant issues. Coordinate security disclosures privately.
2. Test the exact commit from a clean checkout. Check fresh setup, upgrade from the last supported version if any, backups and recovery. Document any irreversible migrations and required configuration. Check the license, credits and artifacts for errors or private data.
3. For LibreBarber, run the [CI workflow](https://github.com/libresuitex/librebarber/actions/workflows/ci.yml) on that commit. Check the build, database tests, browser flows and repeat demo startup on Windows, macOS and Linux. Follow the [project changelog](https://github.com/libresuitex/librebarber/blob/main/CHANGELOG.md) for migration notes.
4. Confirm the repository, version, commit and release notes with the owner. A solo owner can review and approve their own work. Stop here until publication is explicitly approved.

## After approval

Tag the approved commit and publish the matching GitHub release. List prerequisites, the contents of each download, setup, upgrade and recovery steps. For a web project, explain how to run the source archive and where its database lives. Include checksums for any separately built installers.

Test the download, link the published release from the changelog and begin a fresh **Unreleased** section. Preserve published tags and history. Issue a new patch version for a correction.
