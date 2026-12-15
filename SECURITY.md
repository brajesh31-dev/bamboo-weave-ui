# Security policy

Bamboo Weave publishes a static gallery and browser modules. Its eight runtime elements draw their own local scenes, make no network calls and require no runtime packages. The host page, Pages delivery, repository and package registry still have separate security boundaries.

## Report privately

Use [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/bamboo-weave-ui/security/advisories/new) when available. State which exact tag or commit, package or Pages route, browser, and observed behavior is affected. Use a minimal example with artificial values. Do not post credentials, private user data, or vulnerability details in public issues. If the advisory form isn't available, use an established private channel with a maintainer rather than a public thread.

For ordinary input or rendering problems, use [support](SUPPORT.md). If an archive checksum differs from the release manifest, stop before installing and report the public filename and both digest values. A registry authentication error does not establish a package integrity failure.

## Verify a change

- Validate the consumer's use of reported values at the appropriate boundary. A browser event alone does not authorize an external action.
- Check locked development dependencies, runtime import paths, the actual package bytes, and exact workflow permissions.
- Confirm dependency, code, secret and malware findings separately from workflow success. Respond to findings with actual fixes or a recorded rationale; don't hide them to reach a clean count.
- Use new tags for approved releases and independently verify artifacts. Don't overwrite an existing version to fix earlier bytes.

See [privacy](PRIVACY.md), [security boundaries](docs/SECURITY-BOUNDARIES.md), and the [release gates](RELEASE.md).
